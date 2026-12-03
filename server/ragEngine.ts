import fs from 'node:fs';
import path from 'node:path';

export type DocumentCode = 'TL01' | 'TL02' | 'TL03';
export type SubjectSlug = 'tong-the' | 'tin-hoc' | 'cong-nghe';
export type SubjectFilter = 'all' | SubjectSlug;
export type GradeFilter = 'all' | 'Lớp 3' | 'Lớp 4' | 'Lớp 5';
export type QueryMode =
  | 'auto'
  | 'retrieve'
  | 'compare'
  | 'synthesize'
  | 'analyze'
  | 'outcome-analysis'
  | 'teaching-activities';
export type EffectiveQueryMode = Exclude<QueryMode, 'auto'>;

export interface V3CorpusChunk {
  id: string;
  docCode: DocumentCode;
  docTitle: string;
  fileUrl: string;
  pageNumber: number;
  v3FileCode: string;
  v3FileName: string;
  subject: SubjectSlug;
  subjectLabel: string;
  grades: string[];
  sectionTitle: string;
  inPrimaryScope: boolean;
  content: string;
}

export interface V3IndexEntry {
  v3FileCode: string;
  v3FileName: string;
  docCode: DocumentCode;
  subject: SubjectSlug;
  subjectLabel: string;
  grades: string[];
  pageRange: string;
  pageCount: number;
  sectionTitle: string;
}

export interface V3CorpusData {
  generatedAt: string;
  methodology: string;
  totalPagesIndexed: number;
  primaryScopePagesCount: number;
  indexTable: V3IndexEntry[];
  chunks: V3CorpusChunk[];
}

export interface RetrievedCitation {
  id: string;
  docCode: DocumentCode;
  docTitle: string;
  fileUrl: string;
  pageNumber: number;
  v3FileCode: string;
  v3FileName: string;
  subjectLabel: string;
  grades: string[];
  sectionTitle: string;
  excerpt: string;
  score: number;
  isBoundaryReference?: boolean;
}

export interface QueryAnalysis {
  requestedMode: QueryMode;
  effectiveMode: EffectiveQueryMode;
  modeReason: string;
  detectedSubjects: SubjectSlug[];
  detectedGrades: ('Lớp 3' | 'Lớp 4' | 'Lớp 5')[];
  isMultiScopeComparison: boolean;
  asksTimeAllocation: boolean;
  asksCompetenciesOrGeneral: boolean;
  asksMethodOrAssessment: boolean;
  asksSpecificGradeRequirements: boolean;
  asksBoundaryOrFalsePremiseCheck: boolean;
}

const CORPUS_PATH = path.resolve(process.cwd(), 'server', 'data', 'v3Corpus.json');

let cachedCorpus: V3CorpusData | null = null;

const VIETNAMESE_STOPWORDS = new Set([
  'la', 'va', 'cua', 'cho', 'cac', 'nhung', 'trong', 'theo', 'voi', 've', 'khi',
  'nao', 'nhu', 'the', 'duoc', 'mot', 'nhieu', 'hay', 'neu', 'day', 'hoc', 'mon',
  'chuong', 'trinh', 'tai', 'lieu', 'giao', 'duc', 'pho', 'thong', 'tieu', 'cap',
  'gi', 'bao', 'nhieu', 'gom', 'co', 'ban', 'thanh', 'phan', 'nay', 'do', 'thi',
  'ma', 'bang', 'tren', 'duoi', 'tu', 'den', 'len', 'qua', 'giua',
]);

export function foldVietnamese(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s%]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function loadV3Corpus(): V3CorpusData {
  if (cachedCorpus) return cachedCorpus;
  if (!fs.existsSync(CORPUS_PATH)) {
    throw new Error(
      'Chưa tìm thấy tệp dữ liệu chỉ mục V3 (server/data/v3Corpus.json). Vui lòng chạy scripts/build-v3-corpus.mjs.'
    );
  }
  const raw = fs.readFileSync(CORPUS_PATH, 'utf8');
  cachedCorpus = JSON.parse(raw) as V3CorpusData;
  return cachedCorpus;
}

function tokenizeFolded(text: string): string[] {
  const folded = foldVietnamese(text);
  if (!folded) return [];
  return folded
    .split(' ')
    .filter((tok) => tok.length >= 2 && !VIETNAMESE_STOPWORDS.has(tok));
}

function buildBigrams(tokens: string[]): string[] {
  const result: string[] = [];
  for (let i = 0; i < tokens.length - 1; i++) {
    result.push(`${tokens[i]} ${tokens[i + 1]}`);
  }
  return result;
}

export function resolveEffectiveQueryMode(
  rawQuery: string,
  requestedMode: QueryMode,
  detectedSubjects: SubjectSlug[],
  detectedGrades: ('Lớp 3' | 'Lớp 4' | 'Lớp 5')[]
): { effectiveMode: EffectiveQueryMode; modeReason: string } {
  if (requestedMode !== 'auto') {
    return {
      effectiveMode: requestedMode,
      modeReason: 'user_selected',
    };
  }

  const folded = foldVietnamese(rawQuery);

  // 1. Explicit analysis / verification / false-premise detection cues
  const hasExplicitAnalyzeVerb = /^(phan tich|danh gia|nhan xet|binh luan|kiem chung|ly giai)\b/.test(
    folded
  );
  const hasPremiseOrScenarioCues =
    /\b(nhan dinh|dung hay sai|co dung khong|chinh xac khong|hop ly khong|tinh huong|vi sao|tai sao|y nghia|tinh ke thua|logic phat trien|luu y|nham lan|tien de|bat buoc hay tu chon|tu chon o tieu hoc|sach giao khoa|sgk|bo sach)\b/.test(
      folded
    ) ||
    /\b(lop 6|lop 7|lop 8|lop 9|lop 10|thcs|thpt|trung hoc co so|trung hoc pho thong|python|pascal|c\+\+|co so du lieu|csdl|nong nghiep|trong trot|chan nuoi|lam nghiep|thuy san)\b/.test(
      folded
    );

  // 2. Explicit comparison cues
  const hasCompareCues =
    /\b(so sanh|doi chieu|khac nhau|giong nhau|diem khac|diem giong|tuong dong|khac biet|doi sanh)\b/.test(
      folded
    ) ||
    /\bgiua\s+(hai\s+mon|mon|tin hoc|cong nghe|lop\s*[345]|tl0[123])/.test(folded) ||
    /\btu\s+lop\s*[34]\s*(len|den|sang)\s*lop\s*[45]\b/.test(folded) ||
    (detectedSubjects.includes('tin-hoc') &&
      detectedSubjects.includes('cong-nghe') &&
      /\b(khac|giong|va)\b/.test(folded) &&
      !/^tong hop\b/.test(folded));

  // 3. Explicit synthesis cues
  const hasSynthesizeCues =
    /\b(tong hop|he thong hoa|toan bo|xuyen suot|khai quat|bang tom tat|tong quan|cac mach noi dung|5 thanh phan|nam thanh phan|nguyen tac chung|toan cap)\b/.test(
      folded
    );

  if (/^(so sanh|doi chieu)\b/.test(folded)) {
    return { effectiveMode: 'compare', modeReason: 'auto_detected_compare_verb' };
  }
  if (/^(tong hop|he thong hoa|tom tat)\b/.test(folded)) {
    return { effectiveMode: 'synthesize', modeReason: 'auto_detected_synthesize_verb' };
  }
  if (hasExplicitAnalyzeVerb || hasPremiseOrScenarioCues) {
    return { effectiveMode: 'analyze', modeReason: 'auto_detected_analysis_or_premise' };
  }
  if (hasCompareCues) {
    return { effectiveMode: 'compare', modeReason: 'auto_detected_comparison' };
  }
  if (hasSynthesizeCues || (detectedGrades.length >= 2 && /\b(tom tat|he thong|toan cap)\b/.test(folded))) {
    return { effectiveMode: 'synthesize', modeReason: 'auto_detected_synthesis' };
  }

  return { effectiveMode: 'retrieve', modeReason: 'auto_detected_lookup' };
}

export function analyzeQueryMetadata(
  rawQuery: string,
  subjectFilter: SubjectFilter,
  gradeFilter: GradeFilter,
  requestedMode: QueryMode = 'auto'
): QueryAnalysis {
  const folded = foldVietnamese(rawQuery);

  const detectedSubjects: SubjectSlug[] = [];
  if (
    /tin hoc|may tinh|ban phim|chuot|thuat toan|lap trinh|nla|nlb|nlc|nld|nle|moi truong so|scratch|tl02/.test(
      folded
    )
  ) {
    detectedSubjects.push('tin-hoc');
  }
  if (
    /cong nghe|den hoc|quat dien|may thu thanh|may thu hinh|thu cong|sang che|xe dien|dien gio|ten lua|thiet ke ki thuat|cong nghe va doi song|tl03/.test(
      folded
    )
  ) {
    detectedSubjects.push('cong-nghe');
  }
  if (
    /tong the|ke hoach giao duc|ke hoach day hoc|pham chat|nang luc chung|stem|bat buoc|tu chon|tl01/.test(
      folded
    )
  ) {
    detectedSubjects.push('tong-the');
  }

  const asksTimeAllocation =
    /bao nhieu tiet|so tiet|thoi luong|tiet nam|tiet lop|ti le %|phan tram|%/.test(folded);
  if (asksTimeAllocation && !detectedSubjects.includes('tong-the')) {
    detectedSubjects.push('tong-the');
  }

  const detectedGrades: ('Lớp 3' | 'Lớp 4' | 'Lớp 5')[] = [];
  if (/\b(lop|khoi)\s*3\b/.test(folded)) detectedGrades.push('Lớp 3');
  if (/\b(lop|khoi)\s*4\b/.test(folded)) detectedGrades.push('Lớp 4');
  if (/\b(lop|khoi)\s*5\b/.test(folded)) detectedGrades.push('Lớp 5');

  if (/\blop\s*3\s*4\s*5\b|\blop\s*3\s*(den|toi)\s*(lop\s*)?5\b/.test(folded)) {
    for (const g of ['Lớp 3', 'Lớp 4', 'Lớp 5'] as const) {
      if (!detectedGrades.includes(g)) detectedGrades.push(g);
    }
  }

  const { effectiveMode, modeReason } = resolveEffectiveQueryMode(
    rawQuery,
    requestedMode,
    detectedSubjects,
    detectedGrades
  );

  const isMultiScopeComparison =
    effectiveMode === 'compare' ||
    effectiveMode === 'synthesize' ||
    detectedGrades.length > 1 ||
    /so sanh|doi chieu|tong hop|ke thua|lien mon|qua cac lop|cac khoi lop|toan cap/.test(folded);

  const asksMethodOrAssessment =
    effectiveMode === 'teaching-activities' ||
    effectiveMode === 'outcome-analysis' ||
    /phuong phap|hinh thuc|danh gia|thiet bi|do dung day hoc|giao an|phuong tien/.test(folded);

  const asksCompetenciesOrGeneral =
    effectiveMode === 'outcome-analysis' ||
    /thanh phan|nang luc|muc tieu|quan diem|dac diem/.test(folded) ||
    asksTimeAllocation ||
    asksMethodOrAssessment;

  const asksBoundaryOrFalsePremiseCheck =
    effectiveMode === 'analyze' ||
    /\b(lop 6|lop 7|lop 8|lop 9|lop 10|thcs|thpt|trung hoc|python|c\+\+|co so du lieu|nong nghiep|trong trot|chan nuoi|tu chon|bat buoc|sach giao khoa|sgk|bo sach|dung hay sai|co dung khong|nhan dinh)\b/.test(
      folded
    );

  const asksSpecificGradeRequirements =
    (gradeFilter !== 'all' || detectedGrades.length === 1) &&
    !isMultiScopeComparison &&
    (/yeu cau can dat|noi dung|chu de|dao duc|phap luat|van hoa|may tinh va em|mang may tinh|luu tru|ung dung|giai quyet van de|cong nghe va doi song|thu cong/.test(
      folded
    ) ||
      !asksCompetenciesOrGeneral);

  if (subjectFilter !== 'all') {
    return {
      requestedMode,
      effectiveMode,
      modeReason,
      detectedSubjects: [subjectFilter],
      detectedGrades: gradeFilter !== 'all' ? [gradeFilter] : detectedGrades,
      isMultiScopeComparison,
      asksTimeAllocation,
      asksCompetenciesOrGeneral,
      asksMethodOrAssessment,
      asksSpecificGradeRequirements,
      asksBoundaryOrFalsePremiseCheck,
    };
  }

  return {
    requestedMode,
    effectiveMode,
    modeReason,
    detectedSubjects,
    detectedGrades: gradeFilter !== 'all' ? [gradeFilter] : detectedGrades,
    isMultiScopeComparison,
    asksTimeAllocation,
    asksCompetenciesOrGeneral,
    asksMethodOrAssessment,
    asksSpecificGradeRequirements,
    asksBoundaryOrFalsePremiseCheck,
  };
}

function createExcerpt(content: string, rawQuery: string): string {
  const clean = content.trim();
  if (clean.length <= 260) return clean;

  const queryTokens = tokenizeFolded(rawQuery);
  const foldedContent = foldVietnamese(clean);

  let bestIndex = -1;
  for (const token of queryTokens) {
    if (token.length < 3) continue;
    const idx = foldedContent.indexOf(token);
    if (idx !== -1) {
      bestIndex = idx;
      break;
    }
  }

  if (bestIndex === -1) {
    return `${clean.slice(0, 255).trim()}…`;
  }

  const ratio = bestIndex / Math.max(foldedContent.length, 1);
  const approxStart = Math.max(0, Math.floor(ratio * clean.length) - 65);
  const slice = clean.slice(approxStart, approxStart + 260).trim();
  const prefix = approxStart > 0 ? '…' : '';
  const suffix = approxStart + 260 < clean.length ? '…' : '';
  return `${prefix}${slice}${suffix}`;
}

function scoreChunk(
  chunk: V3CorpusChunk,
  queryTokens: string[],
  queryBigrams: string[],
  foldedQuery: string,
  analysis: QueryAnalysis
): number {
  const foldedContent = foldVietnamese(chunk.content);
  const spacelessContent = foldedContent.replace(/\s+/g, '');
  const foldedSection = foldVietnamese(chunk.sectionTitle);
  let score = 0;

  for (const token of queryTokens) {
    let count = 0;
    let searchFrom = 0;
    while (count < 6) {
      const idx = foldedContent.indexOf(token, searchFrom);
      if (idx === -1) break;
      count++;
      searchFrom = idx + token.length;
    }
    if (count > 0) {
      score += 4 + Math.min(count, 4) * 1.5;
    }
    if (foldedSection.includes(token)) {
      score += 5;
    }
  }

  for (const bigram of queryBigrams) {
    if (foldedContent.includes(bigram)) {
      score += 9;
    } else if (spacelessContent.includes(bigram.replace(/\s+/g, ''))) {
      score += 7;
    }
    if (foldedSection.includes(bigram)) {
      score += 10;
    }
  }

  // Direct document code mentions
  if (foldedQuery.includes('tl01') && chunk.docCode === 'TL01') score += 30;
  if (foldedQuery.includes('tl02') && chunk.docCode === 'TL02') score += 30;
  if (foldedQuery.includes('tl03') && chunk.docCode === 'TL03') score += 30;

  // Time allocation & curriculum plan precision boost (verified page anchors)
  if (analysis.asksTimeAllocation || analysis.asksBoundaryOrFalsePremiseCheck) {
    if (
      /tiet\s*\/\s*(?:lop\s*\/\s*)?nam|bang tong hop ke hoach giao duc cap tieu hoc|thoi luong thuc hien chuong trinh/.test(
        foldedContent
      )
    ) {
      score += analysis.asksTimeAllocation ? 55 : 22;
    }
    if (chunk.docCode === 'TL01' && (chunk.pageNumber === 8 || chunk.pageNumber === 9)) {
      score += analysis.asksTimeAllocation ? 55 : 28;
    }
    if (chunk.docCode === 'TL02' && (chunk.pageNumber === 73 || chunk.pageNumber === 74)) {
      score += analysis.asksTimeAllocation ? 58 : 26;
    }
    if (chunk.docCode === 'TL03' && (chunk.pageNumber === 53 || chunk.pageNumber === 54)) {
      score += analysis.asksTimeAllocation ? 58 : 26;
    }
    if (
      analysis.asksTimeAllocation &&
      /trung hoc co so|trung hoc pho thong|lop 6|lop 10/.test(foldedContent) &&
      !/tieu hoc/.test(foldedContent)
    ) {
      score -= 30;
    }
  }

  // Overview matrix boosts for synthesis, comparison, and boundary verification
  if (
    analysis.effectiveMode === 'synthesize' ||
    analysis.effectiveMode === 'compare' ||
    analysis.asksBoundaryOrFalsePremiseCheck
  ) {
    if (chunk.docCode === 'TL02' && chunk.pageNumber === 17) score += 28;
    if (chunk.docCode === 'TL03' && (chunk.pageNumber === 10 || chunk.pageNumber === 11)) {
      score += 24;
    }
  }

  // Competency framework precision boost
  if (/thanh phan.*nang luc|nang luc tin hoc|nla|nlb|nlc|nld|nle/.test(foldedQuery)) {
    if (chunk.docCode === 'TL02' && chunk.pageNumber >= 8 && chunk.pageNumber <= 10) score += 48;
  }
  if (/nang luc cong nghe|nhan thuc cong nghe|giao tiep cong nghe|su dung cong nghe|danh gia cong nghe|thiet ke ki thuat/.test(foldedQuery)) {
    if (chunk.docCode === 'TL03' && chunk.pageNumber >= 6 && chunk.pageNumber <= 9) score += 48;
  }

  // Method / Assessment / Equipment boosts
  if (analysis.asksMethodOrAssessment) {
    if (chunk.docCode === 'TL01' && chunk.pageNumber >= 32 && chunk.pageNumber <= 36) score += 32;
    if (chunk.docCode === 'TL02' && chunk.pageNumber >= 63 && chunk.pageNumber <= 71) score += 38;
    if (chunk.docCode === 'TL03' && chunk.pageNumber >= 48 && chunk.pageNumber <= 52) score += 38;
    if (chunk.docCode === 'TL03' && (chunk.pageNumber === 57 || chunk.pageNumber === 58)) score += 32;
    if (chunk.docCode === 'TL02' && (chunk.pageNumber === 79 || chunk.pageNumber === 80)) score += 28;
  }

  // Exact single-grade boost
  if (analysis.detectedGrades.length === 1) {
    const targetGrade = analysis.detectedGrades[0];
    if (chunk.grades.includes(targetGrade) && chunk.grades.length === 1) {
      score += 36;
    } else if (chunk.grades.includes(targetGrade)) {
      score += 18;
    }
  }

  // Specific topic boosts
  if (
    /dao duc|phap luat|van hoa/.test(foldedQuery) &&
    (foldedContent.includes('dao duc phap luat') || spacelessContent.includes('daoducphapluat'))
  ) {
    score += 32;
  }
  if (/muc tieu/.test(foldedQuery) && /muc tieu/.test(foldedSection)) score += 14;
  if (/phuong phap/.test(foldedQuery) && /phuong phap/.test(foldedSection)) score += 14;
  if (/danh gia/.test(foldedQuery) && /danh gia/.test(foldedSection)) score += 14;
  if (/thiet bi/.test(foldedQuery) && /thiet bi/.test(foldedSection)) score += 14;

  // Downweight cover/TOC pages unless explicitly asked
  if (chunk.pageNumber <= 2) {
    score -= 10;
  }

  return score;
}

export interface RetrievalOptions {
  query: string;
  subjectFilter: SubjectFilter;
  gradeFilter: GradeFilter;
  queryMode?: QueryMode;
  maxChunks?: number;
}

export interface RetrievalResult {
  chunks: V3CorpusChunk[];
  citations: RetrievedCitation[];
  indexTable: V3IndexEntry[];
  analysis: QueryAnalysis;
}

export function retrieveRelevantChunks(options: RetrievalOptions): RetrievalResult {
  const corpus = loadV3Corpus();
  const requestedMode: QueryMode = options.queryMode ?? 'auto';
  const analysis = analyzeQueryMetadata(
    options.query,
    options.subjectFilter,
    options.gradeFilter,
    requestedMode
  );

  const modeDefaultLimit =
    analysis.effectiveMode === 'synthesize'
      ? 16
      : analysis.effectiveMode === 'compare'
        ? 15
        : analysis.effectiveMode === 'analyze'
          ? 14
          : analysis.effectiveMode === 'outcome-analysis' ||
              analysis.effectiveMode === 'teaching-activities'
            ? 12
            : analysis.asksTimeAllocation
              ? 10
              : 8;

  const maxChunks = options.maxChunks ?? modeDefaultLimit;

  const foldedQuery = foldVietnamese(options.query);
  const queryTokens = tokenizeFolded(options.query);
  const queryBigrams = buildBigrams(queryTokens);

  let candidates = corpus.chunks.filter((c) => c.inPrimaryScope);

  // 1. Metadata filter by subject
  if (options.subjectFilter !== 'all') {
    candidates = candidates.filter((c) => c.subject === options.subjectFilter);
  } else if (
    analysis.detectedSubjects.length > 0 &&
    (analysis.effectiveMode === 'retrieve' ||
      (!analysis.detectedSubjects.includes('tong-the') &&
        !analysis.asksTimeAllocation &&
        !analysis.asksMethodOrAssessment &&
        !analysis.asksBoundaryOrFalsePremiseCheck))
  ) {
    // When user asks specifically about Tin học or Công nghệ (without asking Tổng thể / cross-subject comparison), scope to detected subject(s)
    candidates = candidates.filter((c) => analysis.detectedSubjects.includes(c.subject));
  }

  // 2. Metadata filter by grade BEFORE content search (strict in single-grade retrieval)
  const explicitSingleGrade =
    options.gradeFilter !== 'all'
      ? options.gradeFilter
      : analysis.detectedGrades.length === 1 && !analysis.isMultiScopeComparison
        ? analysis.detectedGrades[0]
        : null;

  if (explicitSingleGrade) {
    const otherGrades = (['Lớp 3', 'Lớp 4', 'Lớp 5'] as const).filter(
      (g) => g !== explicitSingleGrade
    );

    candidates = candidates.filter((c) => {
      const hasTargetGrade = c.grades.includes(explicitSingleGrade);
      const hasOtherGradeOnly =
        otherGrades.some((og) => c.grades.includes(og)) && !hasTargetGrade;

      if (hasOtherGradeOnly) return false;
      return hasTargetGrade || c.grades.includes('Tiểu học');
    });
  }

  const scored = candidates
    .map((chunk) => ({
      chunk,
      score: scoreChunk(chunk, queryTokens, queryBigrams, foldedQuery, analysis),
    }))
    .sort((a, b) => b.score - a.score);

  const selectedMap = new Map<
    string,
    { chunk: V3CorpusChunk; score: number; isBoundaryReference?: boolean }
  >();

  // Guarantee explicit grade chunks when user mentions a specific grade even in analyze/compare mode
  if (analysis.detectedGrades.length === 1) {
    const targetGrade = analysis.detectedGrades[0];
    const targetDocFilter =
      options.subjectFilter === 'tin-hoc'
        ? 'TL02'
        : options.subjectFilter === 'cong-nghe'
          ? 'TL03'
          : analysis.detectedSubjects.length === 1 && analysis.detectedSubjects[0] === 'tin-hoc'
            ? 'TL02'
            : analysis.detectedSubjects.length === 1 && analysis.detectedSubjects[0] === 'cong-nghe'
              ? 'TL03'
              : null;

    const gradeSpecificHits = scored
      .filter(
        (item) =>
          item.chunk.grades.includes(targetGrade) &&
          item.chunk.grades.length <= 2 &&
          (!targetDocFilter || item.chunk.docCode === targetDocFilter)
      )
      .slice(0, 3);
    for (const item of gradeSpecificHits) {
      selectedMap.set(item.chunk.id, item);
    }
  }

  // Guarantee competency framework / method / assessment reference pages for instructional design modes
  if (
    analysis.effectiveMode === 'outcome-analysis' ||
    analysis.effectiveMode === 'teaching-activities'
  ) {
    const targetDocCode: DocumentCode | null =
      options.subjectFilter === 'tin-hoc'
        ? 'TL02'
        : options.subjectFilter === 'cong-nghe'
          ? 'TL03'
          : analysis.detectedSubjects.includes('tin-hoc') &&
              !analysis.detectedSubjects.includes('cong-nghe')
            ? 'TL02'
            : analysis.detectedSubjects.includes('cong-nghe') &&
                !analysis.detectedSubjects.includes('tin-hoc')
              ? 'TL03'
              : null;

    if (analysis.effectiveMode === 'outcome-analysis' && targetDocCode) {
      const competencyChunks = corpus.chunks
        .filter(
          (c) =>
            c.inPrimaryScope &&
            c.docCode === targetDocCode &&
            ((targetDocCode === 'TL02' && c.pageNumber >= 8 && c.pageNumber <= 10) ||
              (targetDocCode === 'TL03' && c.pageNumber >= 6 && c.pageNumber <= 9))
        )
        .slice(0, 2);
      for (const compChunk of competencyChunks) {
        selectedMap.set(compChunk.id, { chunk: compChunk, score: 25 });
      }
    }

    if (analysis.effectiveMode === 'teaching-activities' && targetDocCode) {
      const methodChunks = corpus.chunks
        .filter(
          (c) =>
            c.inPrimaryScope &&
            c.docCode === targetDocCode &&
            ((targetDocCode === 'TL02' && c.pageNumber >= 63 && c.pageNumber <= 71) ||
              (targetDocCode === 'TL03' && c.pageNumber >= 48 && c.pageNumber <= 52))
        )
        .slice(0, 2);
      for (const mChunk of methodChunks) {
        selectedMap.set(mChunk.id, { chunk: mChunk, score: 22 });
      }
    }
  }

  const needsBalancedCoverage =
    analysis.effectiveMode === 'compare' ||
    analysis.effectiveMode === 'synthesize' ||
    analysis.effectiveMode === 'analyze' ||
    analysis.isMultiScopeComparison ||
    analysis.asksTimeAllocation;

  if (needsBalancedCoverage) {
    const targetDocs: DocumentCode[] =
      options.subjectFilter === 'tin-hoc'
        ? ['TL02']
        : options.subjectFilter === 'cong-nghe'
          ? ['TL03']
          : options.subjectFilter === 'tong-the'
            ? ['TL01']
            : analysis.detectedSubjects.length > 0
              ? Array.from(
                  new Set(
                    analysis.detectedSubjects.map((s) =>
                      s === 'tong-the' ? 'TL01' : s === 'tin-hoc' ? 'TL02' : 'TL03'
                    )
                  )
                )
              : ['TL01', 'TL02', 'TL03'];

    const perDocCap =
      analysis.effectiveMode === 'compare' || analysis.effectiveMode === 'synthesize'
        ? targetDocs.length >= 3
          ? 3
          : 4
        : targetDocs.length >= 3
          ? 2
          : 3;

    for (const docCode of targetDocs) {
      const topForDoc = scored
        .filter((item) => item.chunk.docCode === docCode && item.score > 0)
        .slice(0, perDocCap);
      for (const item of topForDoc) {
        selectedMap.set(item.chunk.id, item);
      }
    }

    // Ensure balanced grade-level hits across Lớp 3, Lớp 4, Lớp 5 when multi-grade scope
    if (!explicitSingleGrade) {
      const gradesToCover =
        analysis.detectedGrades.length > 0
          ? analysis.detectedGrades
          : (['Lớp 3', 'Lớp 4', 'Lớp 5'] as const);

      const subjectDocCount = targetDocs.filter((d) => d !== 'TL01').length;
      const perGradePerSubjectCap =
        subjectDocCount === 1
          ? gradesToCover.length <= 2
            ? 4
            : 2
          : 1;

      for (const docCode of targetDocs.filter((d) => d !== 'TL01')) {
        for (const grade of gradesToCover) {
          const topForDocGrade = scored
            .filter(
              (item) =>
                item.chunk.docCode === docCode &&
                item.chunk.grades.includes(grade) &&
                item.chunk.grades.length <= 2 &&
                item.score > 0
            )
            .slice(0, perGradePerSubjectCap);
          for (const item of topForDocGrade) {
            selectedMap.set(item.chunk.id, item);
          }
        }
      }
    }
  }

  const topScore = scored[0]?.score ?? 0;
  const minThreshold = topScore > 40 ? Math.max(10, topScore * 0.25) : 5;

  // Reserve up to 2 slots for secondary-school boundary reference chunks ONLY in analyze/premise-check mode
  const boundaryReferenceItems: Array<{
    chunk: V3CorpusChunk;
    score: number;
    isBoundaryReference: boolean;
  }> = [];

  if (analysis.asksBoundaryOrFalsePremiseCheck && options.gradeFilter === 'all') {
    const outOfScopeQueryMatch =
      /\b(lop 6|lop 7|lop 8|lop 9|lop 10|lop 11|lop 12|thcs|thpt|trung hoc|python|pascal|c\+\+|co so du lieu|csdl|nong nghiep|trong trot|chan nuoi|lam nghiep|thuy san|co khi|dien tu|huong nghiep)\b/.test(
        foldedQuery
      );

    if (outOfScopeQueryMatch) {
      const outScopeCandidates = corpus.chunks
        .filter((c) => !c.inPrimaryScope)
        .filter((c) =>
          options.subjectFilter === 'all' ? true : c.subject === options.subjectFilter
        )
        .map((chunk) => ({
          chunk,
          score: scoreChunk(chunk, queryTokens, queryBigrams, foldedQuery, analysis),
          isBoundaryReference: true,
        }))
        .filter((item) => item.score >= 14)
        .sort((a, b) => b.score - a.score)
        .slice(0, 2);

      boundaryReferenceItems.push(...outScopeCandidates);
    }
  }

  const primaryLimit = Math.max(4, maxChunks - boundaryReferenceItems.length);

  for (const item of scored) {
    if (selectedMap.size >= primaryLimit) break;
    if (selectedMap.has(item.chunk.id)) continue;

    if (
      explicitSingleGrade &&
      analysis.asksSpecificGradeRequirements &&
      !analysis.asksTimeAllocation &&
      analysis.effectiveMode !== 'outcome-analysis' &&
      analysis.effectiveMode !== 'teaching-activities' &&
      !item.chunk.grades.includes(explicitSingleGrade) &&
      item.score < topScore * 0.55
    ) {
      continue;
    }

    if (item.score >= minThreshold || selectedMap.size < 3) {
      selectedMap.set(item.chunk.id, item);
    }
  }

  for (const bItem of boundaryReferenceItems) {
    if (!selectedMap.has(bItem.chunk.id)) {
      selectedMap.set(bItem.chunk.id, bItem);
    }
  }

  const finalSelection = Array.from(selectedMap.values())
    .sort((a, b) => {
      if (Boolean(a.isBoundaryReference) !== Boolean(b.isBoundaryReference)) {
        return a.isBoundaryReference ? 1 : -1;
      }
      if (b.score !== a.score) return b.score - a.score;
      return a.chunk.pageNumber - b.chunk.pageNumber;
    })
    .slice(0, maxChunks);

  const chunks = finalSelection.map((item) => item.chunk);
  const citations: RetrievedCitation[] = finalSelection.map((item) => ({
    id: item.chunk.id,
    docCode: item.chunk.docCode,
    docTitle: item.chunk.docTitle,
    fileUrl: item.chunk.fileUrl,
    pageNumber: item.chunk.pageNumber,
    v3FileCode: item.chunk.v3FileCode,
    v3FileName: item.chunk.v3FileName,
    subjectLabel: item.chunk.subjectLabel,
    grades: item.chunk.grades,
    sectionTitle: item.chunk.sectionTitle,
    excerpt: createExcerpt(item.chunk.content, options.query),
    score: Math.round(item.score * 10) / 10,
    ...(item.isBoundaryReference ? { isBoundaryReference: true } : {}),
  }));

  return {
    chunks,
    citations,
    indexTable: corpus.indexTable,
    analysis,
  };
}

const CITATION_NOISE_TOKENS = new Set([
  'tl01', 'tl02', 'tl03', 'trang', 'lop', 'muc', 'chuong', 'trinh', 'gdpt',
  '2018', 'nguon', 'trich', 'dan', 'chinh', 'thuc', 'noi', 'dung', 'yeu',
  'cau', 'can', 'dat', 'giao', 'duc', 'tieu', 'hoc', 'phan', 'tich',
]);

function extractDomainTokens(text: string): string[] {
  return tokenizeFolded(text).filter(
    (tok) => tok.length >= 2 && !CITATION_NOISE_TOKENS.has(tok)
  );
}

function extractQuotedSegments(text: string): string[] {
  const quotes: string[] = [];
  const quoteRegex = /["“«]([^"”»\n]{10,160})["”»]|^>\s*(.{10,180})$/gm;
  let m: RegExpExecArray | null;
  while ((m = quoteRegex.exec(text)) !== null) {
    const raw = (m[1] || m[2] || '').trim();
    const folded = foldVietnamese(raw);
    if (folded.length >= 10) {
      quotes.push(folded);
    }
  }
  return quotes;
}

function isNegativeDisclaimerContext(foldedCtx: string): boolean {
  return /\b(chua thay|chua tim thay|khong tim thay|khong co du lieu|chua co du lieu|chua du can cu|chua neu truc tiep|khong de cap)\b/.test(
    foldedCtx
  );
}

function doesContextSupportCitation(
  contexts: string[],
  cit: RetrievedCitation,
  chunkContent: string,
  mainBody: string
): boolean {
  const foldedChunk = foldVietnamese(`${cit.sectionTitle} ${chunkContent}`);
  if (!foldedChunk) return false;

  const chunkTokens = new Set(extractDomainTokens(foldedChunk));

  // Kiểm tra các đoạn ngữ cảnh trích dẫn trực tiếp trong phần thân câu trả lời
  for (const ctx of contexts) {
    const foldedCtx = foldVietnamese(ctx);
    if (!foldedCtx) continue;

    if (isNegativeDisclaimerContext(foldedCtx)) {
      continue;
    }

    // Kiểm tra xung đột khối lớp đơn lẻ (bỏ qua nếu là câu so sánh hoặc đối chứng ranh giới)
    const mentionedGrades: string[] = [];
    if (/\blop\s*3\b/.test(foldedCtx)) mentionedGrades.push('Lớp 3');
    if (/\blop\s*4\b/.test(foldedCtx)) mentionedGrades.push('Lớp 4');
    if (/\blop\s*5\b/.test(foldedCtx)) mentionedGrades.push('Lớp 5');
    const isComparativeCtx = /\b(so sanh|doi chieu|khac voi|khac nhau|tu lop|len lop)\b/.test(
      foldedCtx
    );
    if (
      !cit.isBoundaryReference &&
      !isComparativeCtx &&
      mentionedGrades.length === 1 &&
      cit.grades.length === 1 &&
      cit.grades[0] !== mentionedGrades[0]
    ) {
      continue;
    }

    // 1. Khớp cụm trích dẫn nguyên văn trong đoạn ngữ cảnh
    const quotes = extractQuotedSegments(ctx);
    if (quotes.some((q) => foldedChunk.includes(q.slice(0, 48)))) {
      return true;
    }

    // 2. Khớp từ khóa nội dung thực chất giữa câu trích dẫn và nội dung trang nguồn
    const ctxTokens = Array.from(new Set(extractDomainTokens(ctx)));
    if (ctxTokens.length === 0) continue;

    let overlap = 0;
    for (const tok of ctxTokens) {
      if (chunkTokens.has(tok)) overlap += 1;
    }

    const requiredOverlap = ctxTokens.length <= 3 ? 1 : 2;
    if (overlap >= requiredOverlap) {
      return true;
    }
  }

  // Nếu nguồn chỉ xuất hiện ở mục "Căn cứ đối chiếu nguồn", vẫn yêu cầu bằng chứng hỗ trợ trong phần thân
  if (contexts.length === 0 && mainBody.trim().length > 0) {
    const foldedBody = foldVietnamese(mainBody);
    const bodyQuotes = extractQuotedSegments(mainBody);
    if (bodyQuotes.some((q) => foldedChunk.includes(q.slice(0, 48)))) {
      return true;
    }

    const bodyTokens = Array.from(new Set(extractDomainTokens(foldedBody)));
    let bodyOverlap = 0;
    for (const tok of bodyTokens) {
      if (chunkTokens.has(tok)) bodyOverlap += 1;
    }
    return bodyOverlap >= 3;
  }

  return false;
}

/**
 * Trích xuất các cặp (docCode, pageNumber) xuất hiện trong câu trả lời,
 * kiểm chứng chéo nội dung nguồn thực sự hỗ trợ câu/đoạn trích dẫn và chỉ giữ lại nguồn xác thực.
 */
export function filterVerifiedCitations(
  answerText: string,
  retrievedCitations: RetrievedCitation[]
): RetrievedCitation[] {
  if (!answerText.trim() || retrievedCitations.length === 0) return [];

  const sourceHeadingMatch = /^(?:#{1,4}\s*|\*\*)?(?:Căn cứ đối chiếu nguồn|Nguồn trích dẫn đối chiếu)\b/im.exec(
    answerText
  );
  const splitIdx = sourceHeadingMatch?.index ?? -1;
  const mainBody = splitIdx >= 0 ? answerText.slice(0, splitIdx) : answerText;
  const sourceFooter = splitIdx >= 0 ? answerText.slice(splitIdx) : '';

  const referencedKeys = new Map<string, number>();
  const bodyContextsMap = new Map<string, string[]>();
  let orderCounter = 0;

  const markReferenced = (
    docCode: DocumentCode,
    pageNumber: number,
    contextSnippet?: string
  ) => {
    const key = `${docCode}:${pageNumber}`;
    if (!referencedKeys.has(key)) {
      referencedKeys.set(key, orderCounter++);
    }
    if (contextSnippet) {
      const list = bodyContextsMap.get(key) ?? [];
      list.push(contextSnippet);
      bodyContextsMap.set(key, list);
    }
  };

  const scanTextForCitations = (text: string, captureBodyContext: boolean) => {
    const citationSpanRegex =
      /\b(TL0[123])\b[^.\n;\]]{0,50}?\b(?:Trang|trang|Tr\.?|tr\.?)\s*([^.\n;\]]{1,45})/g;

    let match: RegExpExecArray | null;
    while ((match = citationSpanRegex.exec(text)) !== null) {
      const docCode = match[1].toUpperCase() as DocumentCode;
      const tail = match[2];

      let contextSnippet: string | undefined;
      if (captureBodyContext) {
        const lineStart = text.lastIndexOf('\n', match.index);
        const lineEnd = text.indexOf('\n', match.index + match[0].length);
        const start = Math.max(lineStart >= 0 ? lineStart + 1 : 0, match.index - 220);
        const end = Math.min(
          lineEnd >= 0 ? lineEnd : text.length,
          match.index + match[0].length + 140
        );
        contextSnippet = text.slice(start, end).trim();
      }

      const rangeMatches = tail.matchAll(/(\d{1,3})\s*[–—-]\s*(\d{1,3})/g);
      for (const r of rangeMatches) {
        const start = Number(r[1]);
        const end = Number(r[2]);
        if (start >= 1 && end >= start && end - start <= 12) {
          for (let p = start; p <= end; p++) {
            markReferenced(docCode, p, contextSnippet);
          }
        }
      }

      const nums = tail.match(/\b\d{1,3}\b/g) ?? [];
      for (const numStr of nums) {
        const pageNum = Number(numStr);
        if (pageNum >= 1 && pageNum <= 100) {
          markReferenced(docCode, pageNum, contextSnippet);
        }
      }
    }
  };

  scanTextForCitations(mainBody, true);
  if (sourceFooter) {
    scanTextForCitations(sourceFooter, false);
  }

  if (referencedKeys.size === 0) {
    return [];
  }

  let chunkContentMap = new Map<string, string>();
  try {
    const corpus = loadV3Corpus();
    chunkContentMap = new Map(corpus.chunks.map((c) => [c.id, c.content]));
  } catch {
    chunkContentMap = new Map();
  }

  return retrievedCitations
    .filter((cit) => {
      const key = `${cit.docCode}:${cit.pageNumber}`;
      if (!referencedKeys.has(key)) return false;
      const fullContent = chunkContentMap.get(cit.id) ?? cit.excerpt;
      const contexts = bodyContextsMap.get(key) ?? [];
      return doesContextSupportCitation(contexts, cit, fullContent, mainBody);
    })
    .sort((a, b) => {
      const orderA = referencedKeys.get(`${a.docCode}:${a.pageNumber}`) ?? 999;
      const orderB = referencedKeys.get(`${b.docCode}:${b.pageNumber}`) ?? 999;
      return orderA - orderB;
    });
}

export function formatV3ContextForModel(result: RetrievalResult): string {
  const indexSummary = result.indexTable
    .map(
      (entry) =>
        `- ${entry.v3FileCode} | Tài liệu: ${entry.docCode} | Môn: ${entry.subjectLabel} | Khối: ${entry.grades.join(', ')} | Trang gốc: ${entry.pageRange} | Mục: ${entry.sectionTitle}`
    )
    .join('\n');

  const citationMap = new Map(result.citations.map((c) => [c.id, c]));

  const chunkBlocks = result.chunks
    .map((chunk) => {
      const cit = citationMap.get(chunk.id);
      const scopeTag = cit?.isBoundaryReference
        ? 'NGOÀI PHẠM VI TIỂU HỌC — CHỈ DÙNG ĐỐI CHỨNG RANH GIỚI CẤP HỌC'
        : 'TRONG PHẠM VI TIỂU HỌC (LỚP 3–5)';
      return `=== [NGUỒN: ${chunk.docCode} | PHÂN VÙNG: ${chunk.v3FileCode} | TRANG GỐC: ${chunk.pageNumber} | PHẠM VI: ${scopeTag} | MÔN: ${chunk.subjectLabel} | KHỐI: ${chunk.grades.join(', ')} | MỤC: ${chunk.sectionTitle}] ===\n${chunk.content}`;
    })
    .join('\n\n');

  const retrievedPagesList = result.citations
    .map(
      (c) =>
        `${c.docCode} Tr.${c.pageNumber}${c.isBoundaryReference ? ' (Đối chứng THCS/THPT)' : ''}`
    )
    .join(', ');

  return `BẢNG CHỈ MỤC NGUỒN V3 (12 phân vùng từ 03 tài liệu gốc):
${indexSummary}

TỔNG HỢP TRANG ĐÃ TRUY XUẤT CHO TRUY VẤN NÀY (${result.citations.length} trang):
${retrievedPagesList}

CÁC ĐOẠN TRÍCH NGUYÊN VĂN ĐƯỢC TRUY XUẤT TỪ KHO TÀI LIỆU CHÍNH THỨC:
${chunkBlocks}`;
}
