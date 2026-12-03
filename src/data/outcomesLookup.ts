import {
  CURRICULUM_NODES,
  CURRICULUM_STRANDS,
  CurriculumSubjectId,
  PrimaryGrade,
  formatSourceRef,
} from './curriculumMapData';
import { DocumentCode } from './knowledgeRepository';

export interface LearningOutcomeRecord {
  id: string;
  nodeId: string;
  subjectId: CurriculumSubjectId;
  subjectLabel: string;
  grade: PrimaryGrade;
  strandId: string;
  strandCode: string;
  strandTitle: string;
  topicTitle: string;
  isOptional: boolean;
  optionalGroupNote?: string;
  outcomeIndex: number;
  outcomeText: string;
  docCode: DocumentCode;
  pageStart: number;
  pageEnd?: number;
  sourceLabel: string;
  competencySummary: string;
  citationText: string;
}

export interface TextHighlightSegment {
  text: string;
  matched: boolean;
}

const SUBJECT_LABELS: Record<CurriculumSubjectId, string> = {
  'tin-hoc': 'Tin học',
  'cong-nghe': 'Công nghệ',
};

const DOC_FULL_TITLES: Record<DocumentCode, string> = {
  TL01: 'TL01 – Chương trình giáo dục phổ thông Tổng thể',
  TL02: 'TL02 – Chương trình giáo dục phổ thông môn Tin học',
  TL03: 'TL03 – Chương trình giáo dục phổ thông môn Công nghệ',
};

/**
 * Chuẩn hóa chuỗi tiếng Việt về dạng không dấu, chữ thường để hỗ trợ tìm kiếm linh hoạt.
 */
export function stripVietnameseAccents(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

function buildStrippedWithIndexMap(original: string): {
  stripped: string;
  indexMap: number[];
} {
  let stripped = '';
  const indexMap: number[] = [];

  for (let i = 0; i < original.length; i += 1) {
    const ch = original[i];
    const cleanCh = ch
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase();

    if (!cleanCh) continue;
    for (let j = 0; j < cleanCh.length; j += 1) {
      stripped += cleanCh[j];
      indexMap.push(i);
    }
  }

  return { stripped, indexMap };
}

/**
 * Tìm các đoạn văn bản cần làm nổi bật trong chuỗi gốc (hỗ trợ cả từ khóa có dấu và không dấu).
 */
export function splitTextWithHighlights(
  original: string,
  rawQuery: string
): TextHighlightSegment[] {
  const trimmed = rawQuery.trim();
  if (!trimmed) {
    return [{ text: original, matched: false }];
  }

  const normalizedQuery = stripVietnameseAccents(trimmed).replace(/\s+/g, ' ');
  const tokens = normalizedQuery
    .split(' ')
    .map((t) => t.trim())
    .filter((t) => t.length > 0);

  if (tokens.length === 0) {
    return [{ text: original, matched: false }];
  }

  const { stripped, indexMap } = buildStrippedWithIndexMap(original);
  const ranges: Array<[number, number]> = [];

  const collectRangesForNeedle = (needle: string) => {
    if (!needle) return;
    let searchFrom = 0;
    while (searchFrom < stripped.length) {
      const idx = stripped.indexOf(needle, searchFrom);
      if (idx === -1) break;
      const endStrippedIdx = idx + needle.length - 1;
      const origStart = indexMap[idx];
      const origEnd = (indexMap[endStrippedIdx] ?? origStart) + 1;
      ranges.push([origStart, origEnd]);
      searchFrom = idx + needle.length;
    }
  };

  // Ưu tiên cụm từ đầy đủ trước, sau đó từng từ khóa riêng lẻ
  collectRangesForNeedle(normalizedQuery);
  if (tokens.length > 1) {
    for (const token of tokens) {
      if (token.length >= 2) {
        collectRangesForNeedle(token);
      }
    }
  }

  if (ranges.length === 0) {
    return [{ text: original, matched: false }];
  }

  // Hợp nhất các khoảng trùng/giao nhau
  ranges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const merged: Array<[number, number]> = [];
  for (const range of ranges) {
    const last = merged[merged.length - 1];
    if (!last || range[0] > last[1]) {
      merged.push([...range]);
    } else {
      last[1] = Math.max(last[1], range[1]);
    }
  }

  const segments: TextHighlightSegment[] = [];
  let cursor = 0;
  for (const [start, end] of merged) {
    if (start > cursor) {
      segments.push({ text: original.slice(cursor, start), matched: false });
    }
    segments.push({ text: original.slice(start, end), matched: true });
    cursor = end;
  }
  if (cursor < original.length) {
    segments.push({ text: original.slice(cursor), matched: false });
  }

  return segments;
}

/**
 * Danh sách đầy đủ toàn bộ Yêu cầu cần đạt cấp tiểu học (Lớp 3–5) trích nguyên văn từ TL02 & TL03.
 */
export const LEARNING_OUTCOMES_INDEX: LearningOutcomeRecord[] = CURRICULUM_NODES.flatMap(
  (node) => {
    const subjectLabel = SUBJECT_LABELS[node.subjectId];
    const sourceLabel = formatSourceRef(node.source);
    const docFullTitle = DOC_FULL_TITLES[node.source.docCode];
    const competencySummary = node.competencyRefs.map((c) => c.code).join(', ');
    const pageLabel =
      node.source.pageEnd && node.source.pageEnd !== node.source.pageStart
        ? `Trang ${node.source.pageStart}–${node.source.pageEnd}`
        : `Trang ${node.source.pageStart}`;

    return node.officialOutcomes.map((outcomeText, idx) => {
      const citationText = `[${subjectLabel} · Lớp ${node.grade} · ${node.strandCode}: ${node.strandTitle} · Nội dung: ${node.title}] Yêu cầu cần đạt: "${outcomeText}" (Nguồn: ${docFullTitle}, ${pageLabel}).`;

      return {
        id: `${node.id}-yc-${idx + 1}`,
        nodeId: node.id,
        subjectId: node.subjectId,
        subjectLabel,
        grade: node.grade,
        strandId: node.strandId,
        strandCode: node.strandCode,
        strandTitle: node.strandTitle,
        topicTitle: node.title,
        isOptional: Boolean(node.isOptional),
        optionalGroupNote: node.optionalGroupNote,
        outcomeIndex: idx + 1,
        outcomeText,
        docCode: node.source.docCode,
        pageStart: node.source.pageStart,
        pageEnd: node.source.pageEnd,
        sourceLabel,
        competencySummary,
        citationText,
      };
    });
  }
);

export interface OutcomeFilterCriteria {
  query: string;
  subject: 'all' | CurriculumSubjectId;
  grade: 'all' | PrimaryGrade;
  strandId: 'all' | string;
}

export function getAvailableStrandsForFilter(
  subject: 'all' | CurriculumSubjectId,
  grade: 'all' | PrimaryGrade
) {
  return CURRICULUM_STRANDS.filter((strand) => {
    if (subject !== 'all' && strand.subjectId !== subject) return false;
    if (grade === 'all') return true;
    return CURRICULUM_NODES.some(
      (n) => n.strandId === strand.id && n.grade === grade
    );
  });
}

export function filterLearningOutcomes(
  criteria: OutcomeFilterCriteria
): LearningOutcomeRecord[] {
  const rawTrimmed = criteria.query.trim();
  const normalizedQuery = stripVietnameseAccents(rawTrimmed).replace(/\s+/g, ' ');
  const tokens = normalizedQuery
    .split(' ')
    .map((t) => t.trim())
    .filter((t) => t.length > 0);
  const lowerExactQuery = rawTrimmed.toLowerCase();

  const filtered = LEARNING_OUTCOMES_INDEX.filter((record) => {
    if (criteria.subject !== 'all' && record.subjectId !== criteria.subject) {
      return false;
    }
    if (criteria.grade !== 'all' && record.grade !== criteria.grade) {
      return false;
    }
    if (criteria.strandId !== 'all' && record.strandId !== criteria.strandId) {
      return false;
    }

    if (tokens.length === 0) return true;

    const haystack = stripVietnameseAccents(
      `${record.outcomeText} ${record.topicTitle} ${record.strandCode} ${record.strandTitle} ${record.subjectLabel} lớp ${record.grade} ${record.competencySummary}`
    );

    if (haystack.includes(normalizedQuery)) return true;
    return tokens.every((token) => haystack.includes(token));
  });

  if (!rawTrimmed) return filtered;

  // Ưu tiên kết quả khớp chính xác cụm từ có dấu hoặc xuất hiện trực tiếp trong Yêu cầu cần đạt
  return [...filtered].sort((a, b) => {
    const score = (rec: LearningOutcomeRecord): number => {
      let s = 0;
      const exactOutcome = rec.outcomeText.toLowerCase();
      const normOutcome = stripVietnameseAccents(rec.outcomeText);
      const normTitle = stripVietnameseAccents(rec.topicTitle);
      if (exactOutcome.includes(lowerExactQuery)) s += 4;
      if (normOutcome.includes(normalizedQuery)) s += 3;
      if (normTitle.includes(normalizedQuery)) s += 2;
      return s;
    };
    return score(b) - score(a);
  });
}

function escapeCsvCell(value: string | number): string {
  const raw = String(value ?? '');
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

/**
 * Tạo nội dung file CSV có UTF-8 BOM để hiển thị tiếng Việt chuẩn trên Excel.
 */
export function buildOutcomesCsvContent(records: LearningOutcomeRecord[]): string {
  const headers = [
    'STT',
    'Môn học',
    'Khối lớp',
    'Chủ đề / Mạch nội dung',
    'Nội dung chương trình',
    'Tính chất',
    'Yêu cầu cần đạt (Nguyên văn)',
    'Năng lực liên quan',
    'Mã tài liệu',
    'Trang PDF gốc',
  ];

  const rows = records.map((rec, idx) => {
    const pageText =
      rec.pageEnd && rec.pageEnd !== rec.pageStart
        ? `${rec.pageStart}-${rec.pageEnd}`
        : `${rec.pageStart}`;

    return [
      idx + 1,
      rec.subjectLabel,
      `Lớp ${rec.grade}`,
      `${rec.strandCode}: ${rec.strandTitle}`,
      rec.topicTitle,
      rec.isOptional ? 'Chủ đề con tự chọn' : 'Bắt buộc',
      rec.outcomeText,
      rec.competencySummary || '-',
      rec.docCode,
      pageText,
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  return `\uFEFF${headers.map(escapeCsvCell).join(',')}\r\n${rows.join('\r\n')}`;
}
