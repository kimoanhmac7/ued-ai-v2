import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  FileText,
  GitBranch,
  Layers,
  Monitor,
  Settings,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  CURRICULUM_NODES,
  CURRICULUM_STRANDS,
  CURRICULUM_SUBJECTS_META,
  CurriculumNodeItem,
  CurriculumSubjectId,
  PROGRESSION_EDGES,
  PrimaryGrade,
  ProgressionEdge,
  SourceRef,
  formatSourceRef,
} from '../data/curriculumMapData';
import {
  DocumentCode,
  getDocumentByCode,
} from '../data/knowledgeRepository';
import { getTextbookBySubjectAndGrade } from '../data/textbookData';
import { PdfReaderModal, ReadablePdfDocument } from './PdfReaderModal';
import { ReferenceTextbookCard } from './ReferenceTextbookCard';

interface CurriculumMapSectionProps {
  onBackHome: () => void;
  initialSubject?: CurriculumSubjectId;
  onSubjectChange?: (subject: CurriculumSubjectId) => void;
}

type MapTab = 'overview' | 'progression';

interface MeasuredEdge {
  edge: ProgressionEdge;
  path: string;
  midX: number;
  midY: number;
}

const GRADES: PrimaryGrade[] = [3, 4, 5];

const GRADE_DEFAULT_PAGE: Record<CurriculumSubjectId, Record<PrimaryGrade, number>> = {
  'tin-hoc': { 3: 18, 4: 22, 5: 25 },
  'cong-nghe': { 3: 11, 4: 13, 5: 14 },
};

const getStrandBadgeCode = (strandCode: string): string => {
  if (strandCode.startsWith('Chủ đề ')) {
    return strandCode.replace('Chủ đề ', '').trim();
  }
  if (strandCode.startsWith('Mạch ')) {
    return strandCode.replace('Mạch ', '').trim().padStart(2, '0');
  }
  return strandCode;
};

const getFirstStrandForGrade = (
  subject: CurriculumSubjectId,
  grade: PrimaryGrade
): string | null => {
  const firstStrand = CURRICULUM_STRANDS.find(
    (strand) =>
      strand.subjectId === subject &&
      CURRICULUM_NODES.some((n) => n.strandId === strand.id && n.grade === grade)
  );
  return firstStrand ? firstStrand.id : null;
};

export const CurriculumMapSection: React.FC<CurriculumMapSectionProps> = ({
  onBackHome,
  initialSubject = 'tin-hoc',
  onSubjectChange,
}) => {
  // Active top-level tab
  const [activeTab, setActiveTab] = useState<MapTab>('overview');

  // Tier 1 & Tier 2 state (opens directly into Grade 3 and first strand of selected subject)
  const [selectedSubject, setSelectedSubject] = useState<CurriculumSubjectId>(initialSubject);
  const [selectedGrade, setSelectedGrade] = useState<PrimaryGrade>(3);
  const [expandedStrandId, setExpandedStrandId] = useState<string | null>(() =>
    getFirstStrandForGrade(initialSubject, 3)
  );
  const [selectedNodeIdByStrand, setSelectedNodeIdByStrand] = useState<Record<string, string>>({});

  // Tab 2 (Progression mode: single selected strand across Grades 3 -> 5)
  const [progSubject, setProgSubject] = useState<CurriculumSubjectId>(initialSubject);
  const [progStrandId, setProgStrandId] = useState<string>(() => {
    const first = CURRICULUM_STRANDS.find((s) => s.subjectId === initialSubject);
    return first ? first.id : 'th-a';
  });
  const [progSelectedNodeId, setProgSelectedNodeId] = useState<string>(() => {
    const firstNode = CURRICULUM_NODES.find((n) => n.subjectId === initialSubject);
    return firstNode ? firstNode.id : 'th-3-a1';
  });
  const [progSelectedEdgeId, setProgSelectedEdgeId] = useState<string | null>(null);

  // Embedded PDF Reader state
  const [readerState, setReaderState] = useState<{
    document: ReadablePdfDocument;
    page: number;
  } | null>(null);

  // Refs for smooth scroll & Tab 2 SVG connectors
  const tier2Ref = useRef<HTMLDivElement | null>(null);
  const progCanvasRef = useRef<HTMLDivElement | null>(null);
  const progNodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [progSvgSize, setProgSvgSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });
  const [progMeasuredEdges, setProgMeasuredEdges] = useState<MeasuredEdge[]>([]);

  // Sync if initialSubject prop changes from Homepage CTAs
  useEffect(() => {
    setSelectedSubject(initialSubject);
    setSelectedGrade(3);
    setExpandedStrandId(getFirstStrandForGrade(initialSubject, 3));

    setProgSubject(initialSubject);
    const firstStrand = CURRICULUM_STRANDS.find((s) => s.subjectId === initialSubject);
    if (firstStrand) {
      setProgStrandId(firstStrand.id);
      const firstNode = CURRICULUM_NODES.find((n) => n.strandId === firstStrand.id);
      if (firstNode) setProgSelectedNodeId(firstNode.id);
    }
    setProgSelectedEdgeId(null);
  }, [initialSubject]);

  const openPdfPage = useCallback((docCode: DocumentCode, pageNumber: number) => {
    const doc = getDocumentByCode(docCode);
    if (!doc) return;
    setReaderState({ document: doc, page: pageNumber });
  }, []);

  const openSourceRef = useCallback(
    (ref: SourceRef) => {
      openPdfPage(ref.docCode, ref.pageStart);
    },
    [openPdfPage]
  );

  const findNodeById = useCallback(
    (nodeId: string): CurriculumNodeItem | undefined =>
      CURRICULUM_NODES.find((n) => n.id === nodeId),
    []
  );

  // Tier 1 Handlers
  const handleSelectGrade = useCallback(
    (subject: CurriculumSubjectId, grade: PrimaryGrade) => {
      setSelectedSubject(subject);
      setSelectedGrade(grade);
      setExpandedStrandId(getFirstStrandForGrade(subject, grade));
      onSubjectChange?.(subject);
    },
    [onSubjectChange]
  );

  const handleToggleStrand = useCallback((strandId: string) => {
    setExpandedStrandId((prev) => (prev === strandId ? null : strandId));
  }, []);

  const handleJumpToStrandProgression = useCallback(
    (subject: CurriculumSubjectId, strandId: string, activeNodeId?: string) => {
      setProgSubject(subject);
      setProgStrandId(strandId);
      if (activeNodeId) {
        setProgSelectedNodeId(activeNodeId);
      } else {
        const firstNode = CURRICULUM_NODES.find((n) => n.strandId === strandId);
        if (firstNode) setProgSelectedNodeId(firstNode.id);
      }
      setProgSelectedEdgeId(null);
      setActiveTab('progression');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  // Strands available in Tier 2 for (selectedSubject, selectedGrade)
  const tier2Strands = useMemo(() => {
    return CURRICULUM_STRANDS.filter((strand) => {
      if (strand.subjectId !== selectedSubject) return false;
      return CURRICULUM_NODES.some(
        (n) => n.strandId === strand.id && n.grade === selectedGrade
      );
    });
  }, [selectedSubject, selectedGrade]);

  // Tab 2 derived data (single strand progression)
  const progSubjectStrands = useMemo(
    () => CURRICULUM_STRANDS.filter((s) => s.subjectId === progSubject),
    [progSubject]
  );

  const activeProgStrand = useMemo(
    () =>
      progSubjectStrands.find((s) => s.id === progStrandId) ??
      progSubjectStrands[0] ??
      CURRICULUM_STRANDS[0],
    [progSubjectStrands, progStrandId]
  );

  const activeProgNodes = useMemo(
    () =>
      activeProgStrand
        ? CURRICULUM_NODES.filter((n) => n.strandId === activeProgStrand.id)
        : [],
    [activeProgStrand]
  );

  const activeProgEdges = useMemo(
    () =>
      activeProgStrand
        ? PROGRESSION_EDGES.filter((e) => e.strandId === activeProgStrand.id)
        : [],
    [activeProgStrand]
  );

  const activeProgSelectedNode = useMemo(
    () =>
      activeProgNodes.find((n) => n.id === progSelectedNodeId) ??
      activeProgNodes[0] ??
      CURRICULUM_NODES[0],
    [activeProgNodes, progSelectedNodeId]
  );

  const activeProgSelectedEdge = useMemo(
    () => activeProgEdges.find((e) => e.id === progSelectedEdgeId) ?? null,
    [activeProgEdges, progSelectedEdgeId]
  );

  const handleSwitchProgSubject = useCallback(
    (nextSub: CurriculumSubjectId) => {
      setProgSubject(nextSub);
      setSelectedSubject(nextSub);
      setExpandedStrandId(getFirstStrandForGrade(nextSub, selectedGrade));
      onSubjectChange?.(nextSub);
      const firstStrand = CURRICULUM_STRANDS.find((s) => s.subjectId === nextSub);
      if (firstStrand) {
        setProgStrandId(firstStrand.id);
        const firstNode = CURRICULUM_NODES.find((n) => n.strandId === firstStrand.id);
        if (firstNode) setProgSelectedNodeId(firstNode.id);
      }
      setProgSelectedEdgeId(null);
    },
    [onSubjectChange, selectedGrade]
  );

  const handleSelectProgStrand = useCallback((strandId: string) => {
    setProgStrandId(strandId);
    const firstNode = CURRICULUM_NODES.find((n) => n.strandId === strandId);
    if (firstNode) setProgSelectedNodeId(firstNode.id);
    setProgSelectedEdgeId(null);
  }, []);

  // Recompute SVG paths for Tab 2 single-strand progression
  const recomputeProgConnectors = useCallback(() => {
    const canvas = progCanvasRef.current;
    if (!canvas || activeTab !== 'progression') {
      setProgMeasuredEdges([]);
      return;
    }

    const canvasRect = canvas.getBoundingClientRect();
    const offsetWidth = canvas.offsetWidth || canvasRect.width || 1;
    const offsetHeight = canvas.offsetHeight || canvasRect.height || 1;
    const scaleX = canvasRect.width / offsetWidth || 1;
    const scaleY = canvasRect.height / offsetHeight || 1;

    setProgSvgSize({ width: offsetWidth, height: offsetHeight });

    const measured: MeasuredEdge[] = [];
    for (const edge of activeProgEdges) {
      const fromNode = activeProgNodes.find((n) => n.id === edge.fromNodeId);
      const toNode = activeProgNodes.find((n) => n.id === edge.toNodeId);
      if (!fromNode || !toNode) continue;

      const fromEl = progNodeRefs.current[edge.fromNodeId];
      const toEl = progNodeRefs.current[edge.toNodeId];
      if (!fromEl || !toEl) continue;

      const fromRect = fromEl.getBoundingClientRect();
      const toRect = toEl.getBoundingClientRect();
      if (fromRect.width === 0 || toRect.width === 0) continue;

      const x1 = (fromRect.right - canvasRect.left) / scaleX;
      const y1 = (fromRect.top + fromRect.height / 2 - canvasRect.top) / scaleY;
      const x2 = (toRect.left - canvasRect.left) / scaleX;
      const y2 = (toRect.top + toRect.height / 2 - canvasRect.top) / scaleY;

      const gradeGap = toNode.grade - fromNode.grade;
      let path = '';
      let midX = (x1 + x2) / 2;
      let midY = (y1 + y2) / 2;

      if (gradeGap > 1) {
        const archDirection = edge.id === 'e-cn-1-1' ? -1 : 1;
        const archOffset = archDirection * 52;
        const cx1 = x1 + (x2 - x1) * 0.28;
        const cx2 = x1 + (x2 - x1) * 0.72;
        path = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${(y1 + archOffset).toFixed(1)}, ${cx2.toFixed(1)} ${(y2 + archOffset).toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
        midY = (y1 + y2) / 2 + archOffset * 0.74;
      } else {
        const dx = Math.max(26, (x2 - x1) * 0.5);
        path = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      }

      measured.push({ edge, path, midX, midY });
    }
    setProgMeasuredEdges(measured);
  }, [activeTab, activeProgEdges, activeProgNodes]);

  useLayoutEffect(() => {
    const raf = window.requestAnimationFrame(recomputeProgConnectors);
    return () => window.cancelAnimationFrame(raf);
  }, [recomputeProgConnectors, progStrandId, progSubject]);

  useEffect(() => {
    const canvas = progCanvasRef.current;
    if (!canvas || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => recomputeProgConnectors());
    observer.observe(canvas);
    window.addEventListener('resize', recomputeProgConnectors);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', recomputeProgConnectors);
    };
  }, [recomputeProgConnectors]);

  const setProgNodeRef = useCallback((nodeId: string) => {
    return (el: HTMLButtonElement | null) => {
      progNodeRefs.current[nodeId] = el;
    };
  }, []);

  const selectedSubjectMeta = CURRICULUM_SUBJECTS_META[selectedSubject];
  const progSubjectMeta = CURRICULUM_SUBJECTS_META[progSubject];
  const activeTextbook = useMemo(
    () => getTextbookBySubjectAndGrade(selectedSubject, selectedGrade),
    [selectedSubject, selectedGrade]
  );

  return (
    <div id="ban-do-chuong-trinh" className="w-full bg-[#F7F6F2] flex-1 ued-page-enter">
      {/* Banner Phân hệ 04 gọn gàng, đồng bộ nhận diện UED AI */}
      <section className="w-full bg-[#164B82] text-white border-b-4 border-[#D9A62E]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/15">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#102B46] hover:bg-[#0b1f33] text-white text-xs font-bold border border-[#D9A62E]/70 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#D9A62E]" aria-hidden="true" />
              <span>Quay lại Trang chủ</span>
            </button>

            <span className="text-xs font-semibold text-[#D9A62E]">
              Phân hệ 04 · Chương trình GDPT 2018 cấp tiểu học
            </span>
          </div>

          <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold uppercase tracking-[0.02em] text-white">
                {selectedSubject === 'tin-hoc'
                  ? 'Bản đồ chương trình môn Tin học'
                  : 'Bản đồ chương trình môn Công nghệ'}
              </h1>
              <p className="mt-1.5 text-sm text-white/85 max-w-2xl leading-relaxed">
                Khám phá cấu trúc chương trình Lớp 3, Lớp 4, Lớp 5 từ tổng quan đến chi tiết yêu
                cầu cần đạt và đối chiếu văn bản gốc ({selectedSubjectMeta.officialDocCode}).
              </p>
            </div>

            {/* Chuyển 2 chế độ: Sơ đồ theo khối lớp vs Tiến trình phát triển */}
            <div
              className="inline-flex p-1 bg-[#102B46] border border-white/15 rounded-md shrink-0 self-start md:self-auto"
              role="tablist"
              aria-label="Chế độ xem bản đồ chương trình"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'overview'}
                onClick={() => setActiveTab('overview')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'overview'
                    ? 'bg-[#D9A62E] text-[#102B46]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Nội dung theo lớp</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'progression'}
                onClick={() => {
                  handleSwitchProgSubject(selectedSubject);
                  setActiveTab('progression');
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'progression'
                    ? 'bg-[#D9A62E] text-[#102B46]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tiến trình phát triển (Lớp 3 → 5)</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* NỘI DUNG CHÍNH */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 space-y-6">
        {activeTab === 'overview' ? (
          <>
            {/* ================================================================= */}
            {/* TẦNG 1: SƠ ĐỒ MÔN HỌC ĐÃ CHỌN & BỘ CHỌN LỚP 3, LỚP 4, LỚP 5       */}
            {/* ================================================================= */}
            <section
              aria-label="Chọn khối lớp theo môn học"
              className="bg-white border border-[#102B46]/15 rounded-xl p-5 sm:p-7 shadow-[0_2px_14px_rgba(16,43,70,0.04)]"
            >
              <div className="max-w-4xl mx-auto">
                {/* Thanh chuyển nhanh giữa Tin học và Công nghệ */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#102B46]/10">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#102B46]/70">Môn học đang xem:</span>
                    <div className="inline-flex p-1 bg-[#F7F6F2] border border-[#102B46]/12 rounded-lg gap-1">
                      <button
                        type="button"
                        onClick={() => handleSelectGrade('tin-hoc', selectedGrade)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                          selectedSubject === 'tin-hoc'
                            ? 'bg-[#164B82] text-white'
                            : 'text-[#102B46] hover:bg-white'
                        }`}
                      >
                        Tin học (TL02)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectGrade('cong-nghe', selectedGrade)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                          selectedSubject === 'cong-nghe'
                            ? 'bg-[#E9B638] text-[#102B46]'
                            : 'text-[#102B46] hover:bg-white'
                        }`}
                      >
                        Công nghệ (TL03)
                      </button>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#102B46]/65">
                    Chọn Lớp 3, Lớp 4 hoặc Lớp 5 để xem chi tiết
                  </span>
                </div>

                {/* Khối môn học đang xem */}
                <div
                  className={`rounded-lg px-6 py-4 text-center border-2 ${
                    selectedSubject === 'tin-hoc'
                      ? 'bg-[#164B82] text-white border-[#102B46] shadow-[0_6px_18px_rgba(22,75,130,0.18)]'
                      : 'bg-[#E9B638] text-[#102B46] border-[#B48216] shadow-[0_6px_18px_rgba(217,166,46,0.24)]'
                  }`}
                >
                  {selectedSubject === 'tin-hoc' ? (
                    <Monitor className="w-6 h-6 mx-auto text-white/95" strokeWidth={1.8} aria-hidden="true" />
                  ) : (
                    <Settings className="w-6 h-6 mx-auto text-[#102B46]" strokeWidth={1.8} aria-hidden="true" />
                  )}
                  <h2 className="mt-2 text-base sm:text-lg font-extrabold uppercase tracking-[0.04em]">
                    {selectedSubject === 'tin-hoc' ? 'CHƯƠNG TRÌNH TIN HỌC' : 'CHƯƠNG TRÌNH CÔNG NGHỆ'}
                  </h2>
                  <p
                    className={`mt-0.5 text-xs font-medium ${
                      selectedSubject === 'tin-hoc' ? 'text-white/80' : 'text-[#102B46]/80'
                    }`}
                  >
                    CTGDPT 2018 · Cấp tiểu học ({selectedSubjectMeta.officialDocCode})
                  </p>
                </div>

                {/* Đường nối nhánh từ Môn học -> Lớp 3, Lớp 4, Lớp 5 */}
                <div className="w-[1.5px] h-4 bg-[#D9A62E] mx-auto" />
                <div className="relative h-4">
                  <div className="absolute top-0 left-[16.6667%] right-[16.6667%] h-[1.5px] bg-[#D9A62E]" />
                  <div className="absolute top-0 left-[16.6667%] w-[1.5px] h-full bg-[#D9A62E]" />
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1.5px] h-full bg-[#D9A62E]" />
                  <div className="absolute top-0 right-[16.6667%] w-[1.5px] h-full bg-[#D9A62E]" />
                </div>

                {/* 3 khối Lớp 3, Lớp 4, Lớp 5 */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  {GRADES.map((grade) => {
                    const isActive = selectedGrade === grade;
                    const gradeStrandCount = CURRICULUM_STRANDS.filter(
                      (strand) =>
                        strand.subjectId === selectedSubject &&
                        CURRICULUM_NODES.some((n) => n.strandId === strand.id && n.grade === grade)
                    ).length;

                    return (
                      <button
                        key={`${selectedSubject}-${grade}`}
                        type="button"
                        onClick={() => handleSelectGrade(selectedSubject, grade)}
                        className={`rounded-xl py-3.5 px-3 text-center border transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                          isActive
                            ? selectedSubject === 'tin-hoc'
                              ? 'bg-[#E7F1FF] border-2 border-[#164B82] text-[#164B82] shadow-[0_4px_12px_rgba(22,75,130,0.16)]'
                              : 'bg-[#FFF3D9] border-2 border-[#C98417] text-[#102B46] shadow-[0_4px_12px_rgba(217,166,46,0.22)]'
                            : 'bg-white border-[#102B46]/15 text-[#102B46] hover:border-[#164B82] hover:bg-[#F7F6F2]'
                        }`}
                      >
                        <BookOpen
                          className={`w-4 h-4 ${
                            selectedSubject === 'tin-hoc' ? 'text-[#164B82]' : 'text-[#B48216]'
                          }`}
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                        <span className="text-sm sm:text-[15px] font-extrabold tabular-nums">
                          Lớp {grade}
                        </span>
                        <span className="text-[11px] font-medium opacity-75 tabular-nums">
                          {gradeStrandCount} chủ đề
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* ================================================================= */}
            {/* TẦNG 2 & TẦNG 3: NỘI DUNG CHI TIẾT CỦA KHỐI LỚP ĐANG CHỌN         */}
            {/* ================================================================= */}
            <section
              ref={tier2Ref}
              aria-label="Nội dung chương trình theo khối lớp"
              className="bg-white border border-[#102B46]/15 rounded-xl p-5 sm:p-8 shadow-[0_2px_14px_rgba(16,43,70,0.04)] scroll-mt-6"
            >
              <div className="max-w-4xl mx-auto">
                {/* Header khối lớp đã chọn */}
                <div
                  className={`rounded-lg px-5 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    selectedSubject === 'tin-hoc'
                      ? 'bg-[#164B82] text-white'
                      : 'bg-[#E9B638] text-[#102B46]'
                  }`}
                >
                  <div>
                    <div
                      className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
                        selectedSubject === 'tin-hoc' ? 'text-white/80' : 'text-[#102B46]/80'
                      }`}
                    >
                      <span>{selectedSubject === 'tin-hoc' ? 'Tin học' : 'Công nghệ'}</span>
                      <span aria-hidden="true">/</span>
                      <span>Lớp {selectedGrade}</span>
                    </div>

                    <h2 className="mt-1.5 text-xl sm:text-2xl font-extrabold uppercase tracking-[0.02em]">
                      {selectedSubject === 'tin-hoc' ? 'TIN HỌC' : 'CÔNG NGHỆ'} – LỚP{' '}
                      {selectedGrade}
                    </h2>

                    <p
                      className={`mt-1 text-xs sm:text-[13px] ${
                        selectedSubject === 'tin-hoc' ? 'text-white/85' : 'text-[#102B46]/85'
                      }`}
                    >
                      Khám phá nội dung và yêu cầu cần đạt · 35 tiết/năm học (
                      {selectedSubjectMeta.officialDocCode})
                    </p>
                  </div>

                    <button
                      type="button"
                      onClick={() =>
                        openPdfPage(
                          selectedSubjectMeta.officialDocCode,
                          GRADE_DEFAULT_PAGE[selectedSubject][selectedGrade]
                        )
                      }
                      className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded border transition-colors cursor-pointer shrink-0 self-start sm:self-center ${
                        selectedSubject === 'tin-hoc'
                          ? 'bg-white text-[#164B82] border-white hover:bg-[#F7F6F2]'
                          : 'bg-[#102B46] text-white border-[#102B46] hover:bg-[#164B82]'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        Mở PDF {selectedSubjectMeta.officialDocCode} – Trang{' '}
                        {GRADE_DEFAULT_PAGE[selectedSubject][selectedGrade]}
                      </span>
                    </button>
                  </div>

                  {/* Danh sách thanh ngang chủ đề (mặc định thu gọn toàn bộ, chỉ mở 1 chủ đề) */}
                  <div className="mt-5 space-y-2.5">
                    {tier2Strands.map((strand) => {
                      const isExpanded = expandedStrandId === strand.id;
                      const badgeCode = getStrandBadgeCode(strand.code);
                      const strandNodesInGrade = CURRICULUM_NODES.filter(
                        (n) => n.strandId === strand.id && n.grade === selectedGrade
                      );

                      const activeTopicId =
                        selectedNodeIdByStrand[`${strand.id}-${selectedGrade}`] ??
                        strandNodesInGrade[0]?.id;
                      const activeTopic =
                        strandNodesInGrade.find((n) => n.id === activeTopicId) ??
                        strandNodesInGrade[0];

                      const topicIncomingEdges = activeTopic
                        ? PROGRESSION_EDGES.filter((e) => e.toNodeId === activeTopic.id)
                        : [];
                      const topicOutgoingEdges = activeTopic
                        ? PROGRESSION_EDGES.filter((e) => e.fromNodeId === activeTopic.id)
                        : [];

                      return (
                        <div
                          key={strand.id}
                          className={`rounded-lg border transition-colors ${
                            isExpanded
                              ? selectedSubject === 'tin-hoc'
                                ? 'border-[#164B82]/50 bg-white'
                                : 'border-[#D9A62E] bg-white'
                              : 'border-[#102B46]/15 bg-white hover:border-[#102B46]/35'
                          }`}
                        >
                          {/* Thanh tiêu đề chủ đề */}
                          <button
                            type="button"
                            onClick={() => handleToggleStrand(strand.id)}
                            aria-expanded={isExpanded}
                            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`w-8 h-8 rounded flex items-center justify-center text-xs font-extrabold tabular-nums shrink-0 transition-colors ${
                                  isExpanded
                                    ? selectedSubject === 'tin-hoc'
                                      ? 'bg-[#164B82] text-white'
                                      : 'bg-[#102B46] text-[#E9B638]'
                                    : 'bg-[#F7F6F2] text-[#164B82] border border-[#102B46]/12'
                                }`}
                              >
                                {badgeCode}
                              </span>
                              <div className="min-w-0">
                                <span className="block text-sm sm:text-[15px] font-bold text-[#102B46] truncate">
                                  {strand.title}
                                </span>
                                <span className="text-[11.5px] text-[#102B46]/60 tabular-nums">
                                  {strandNodesInGrade.length} nội dung
                                  {strand.timeShareByGrade
                                    ? ` · Tỉ lệ tham khảo: ${strand.timeShareByGrade[selectedGrade]} (TL02 Tr. 73)`
                                    : ''}
                                </span>
                              </div>
                            </div>

                            <ChevronDown
                              className={`w-4 h-4 text-[#102B46]/65 shrink-0 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180 text-[#164B82]' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>

                          {/* TẦNG 3: NỘI DUNG CHI TIẾT KHI MỞ MỘT CHỦ ĐỀ */}
                          {isExpanded && activeTopic && (
                            <div className="border-t border-[#102B46]/12 bg-[#F7F6F2]/65 p-4 sm:p-6 space-y-5">
                              {/* 1. Nội dung chương trình */}
                              <div className="bg-white border border-[#102B46]/12 rounded-lg p-4 sm:p-5">
                                <div className="flex items-center gap-2 text-xs font-bold text-[#164B82]">
                                  <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                                  <span>Nội dung chương trình</span>
                                </div>

                                {/* Nếu chủ đề có từ 2 nội dung trở lên trong cùng lớp, chọn từng nội dung để tránh dàn trải */}
                                {strandNodesInGrade.length > 1 && (
                                  <div className="mt-3 flex flex-wrap gap-2">
                                    {strandNodesInGrade.map((topicItem) => {
                                      const isSelectedTopic = topicItem.id === activeTopic.id;
                                      return (
                                        <button
                                          key={topicItem.id}
                                          type="button"
                                          onClick={() =>
                                            setSelectedNodeIdByStrand((prev) => ({
                                              ...prev,
                                              [`${strand.id}-${selectedGrade}`]: topicItem.id,
                                            }))
                                          }
                                          className={`px-3 py-1.5 text-xs font-semibold rounded border transition-colors cursor-pointer text-left ${
                                            isSelectedTopic
                                              ? selectedSubject === 'tin-hoc'
                                                ? 'bg-[#164B82] text-white border-[#164B82]'
                                                : 'bg-[#102B46] text-[#E9B638] border-[#102B46]'
                                              : 'bg-[#F7F6F2] text-[#102B46] border-[#102B46]/15 hover:border-[#164B82]'
                                          }`}
                                        >
                                          {topicItem.title}
                                          {topicItem.isOptional ? ' (Tự chọn)' : ''}
                                        </button>
                                      );
                                    })}
                                  </div>
                                )}

                                <div className="mt-3">
                                  <h3 className="text-base font-extrabold text-[#102B46]">
                                    {activeTopic.title}
                                  </h3>
                                  <p className="mt-1 text-xs text-[#102B46]/65">
                                    {activeTopic.isOptional
                                      ? 'Chủ đề con tự chọn'
                                      : 'Nội dung bắt buộc'}
                                    {activeTopic.optionalGroupNote
                                      ? ` · ${activeTopic.optionalGroupNote}`
                                      : ''}
                                  </p>
                                  <p className="mt-2.5 text-[13.5px] text-[#102B46]/85 leading-relaxed">
                                    {activeTopic.systemAnalysis.roleInGrade}
                                  </p>
                                </div>
                              </div>

                              {/* 2. Yêu cầu cần đạt (nguyên văn) */}
                              <div className="bg-white border border-[#102B46]/12 rounded-lg p-4 sm:p-5">
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-2 text-xs font-bold text-[#164B82]">
                                    <Target className="w-4 h-4 shrink-0" aria-hidden="true" />
                                    <span>Yêu cầu cần đạt (Nguyên văn CTGDPT 2018)</span>
                                  </div>
                                  <span className="text-xs text-[#102B46]/60 tabular-nums">
                                    {activeTopic.officialOutcomes.length} yêu cầu
                                  </span>
                                </div>

                                <ul className="mt-3 space-y-2.5">
                                  {activeTopic.officialOutcomes.map((outcome, idx) => (
                                    <li
                                      key={idx}
                                      className="flex items-start gap-2.5 text-[13.5px] text-[#102B46] leading-relaxed"
                                    >
                                      <span className="mt-0.5 w-5 h-5 rounded bg-[#EDF2F8] text-[#164B82] text-[11px] font-bold tabular-nums flex items-center justify-center shrink-0">
                                        {idx + 1}
                                      </span>
                                      <span>{outcome}</span>
                                    </li>
                                  ))}
                                </ul>

                                {activeTopic.competencyRefs.length > 0 && (
                                  <div className="mt-4 pt-3 border-t border-[#102B46]/10 space-y-1.5">
                                    <p className="text-xs font-bold text-[#102B46]/75">
                                      Liên hệ thành phần năng lực đặc thù:
                                    </p>
                                    {activeTopic.competencyRefs.map((comp, idx) => (
                                      <div
                                        key={`${comp.code}-${idx}`}
                                        className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#102B46]/85"
                                      >
                                        <span>
                                          <strong className="text-[#164B82]">{comp.code}</strong> ·{' '}
                                          {comp.label}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() => openSourceRef(comp.source)}
                                          className="font-semibold text-[#164B82] hover:underline cursor-pointer tabular-nums"
                                        >
                                          {formatSourceRef(comp.source)}
                                        </button>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>

                              {/* 3. Nhận định phát triển nội dung giữa các lớp & Nguồn PDF */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Tiến trình phát triển */}
                                <div className="bg-white border border-[#102B46]/12 rounded-lg p-4 sm:p-5 flex flex-col justify-between">
                                  <div>
                                    <div className="flex items-center gap-2 text-xs font-bold text-[#164B82]">
                                      <TrendingUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                                      <span>Nhận định tiến trình giữa các lớp</span>
                                    </div>

                                    {topicIncomingEdges.length === 0 &&
                                    topicOutgoingEdges.length === 0 ? (
                                      <p className="mt-3 text-xs text-[#102B46]/75 leading-relaxed">
                                        Văn bản gốc chưa xác lập liên kết tiên quyết trực tiếp với
                                        nội dung lớp khác cho mục này.
                                      </p>
                                    ) : (
                                      <div className="mt-3 space-y-3">
                                        {topicIncomingEdges.map((edge) => {
                                          const prev = findNodeById(edge.fromNodeId);
                                          return (
                                            <div
                                              key={edge.id}
                                              className="text-xs text-[#102B46]/85 leading-relaxed"
                                            >
                                              <p className="font-bold text-[#102B46]">
                                                {edge.relationType === 'inherited'
                                                  ? 'Kế thừa'
                                                  : 'Mở rộng'}{' '}
                                                từ Lớp {prev?.grade}: {prev?.title}
                                              </p>
                                              <p className="mt-0.5 text-[#102B46]/75">
                                                {edge.evidenceBasis}
                                              </p>
                                            </div>
                                          );
                                        })}
                                        {topicOutgoingEdges.map((edge) => {
                                          const next = findNodeById(edge.toNodeId);
                                          return (
                                            <div
                                              key={edge.id}
                                              className="text-xs text-[#102B46]/85 leading-relaxed"
                                            >
                                              <p className="font-bold text-[#102B46]">
                                                {edge.relationType === 'inherited'
                                                  ? 'Kế thừa'
                                                  : 'Mở rộng'}{' '}
                                                lên Lớp {next?.grade}: {next?.title}
                                              </p>
                                              <p className="mt-0.5 text-[#102B46]/75">
                                                {edge.evidenceBasis}
                                              </p>
                                            </div>
                                          );
                                        })}
                                      </div>
                                    )}

                                    {activeTopic.systemAnalysis.unverifiedOrGapNote && (
                                      <div className="mt-3 pt-3 border-t border-[#102B46]/10 flex items-start gap-2 text-xs text-[#8A6008]">
                                        <AlertCircle
                                          className="w-4 h-4 shrink-0 mt-0.5"
                                          aria-hidden="true"
                                        />
                                        <span>{activeTopic.systemAnalysis.unverifiedOrGapNote}</span>
                                      </div>
                                    )}
                                  </div>

                                  <div className="mt-4 pt-3 border-t border-[#102B46]/10">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleJumpToStrandProgression(
                                          selectedSubject,
                                          strand.id,
                                          activeTopic.id
                                        )
                                      }
                                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#164B82] hover:underline cursor-pointer"
                                    >
                                      <span>Xem tiến trình chủ đề này (Lớp 3 → 5)</span>
                                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </button>
                                  </div>
                                </div>

                                {/* Nguồn tài liệu PDF */}
                                <div className="bg-white border border-[#102B46]/12 rounded-lg p-4 sm:p-5 flex flex-col justify-between">
                                  <div>
                                    <div className="flex items-center gap-2 text-xs font-bold text-[#164B82]">
                                      <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                                      <span>Nguồn tài liệu &amp; Kiểm chứng PDF</span>
                                    </div>
                                    <p className="mt-3 text-sm font-bold text-[#102B46] tabular-nums">
                                      {formatSourceRef(activeTopic.source)}
                                    </p>
                                    <p className="mt-1 text-xs text-[#102B46]/75 leading-relaxed">
                                      {selectedSubjectMeta.officialDocTitle}
                                    </p>
                                    {!selectedSubjectMeta.timeShareVerified && (
                                      <p className="mt-2 text-xs text-[#102B46]/65 leading-relaxed">
                                        {selectedSubjectMeta.timeShareNote}
                                      </p>
                                    )}
                                  </div>

                                  <div className="mt-4 pt-3 border-t border-[#102B46]/10">
                                    <button
                                      type="button"
                                      onClick={() => openSourceRef(activeTopic.source)}
                                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#164B82] hover:bg-[#102B46] text-white text-xs font-bold rounded transition-colors cursor-pointer"
                                    >
                                      <BookOpen className="w-3.5 h-3.5 text-[#D9A62E]" aria-hidden="true" />
                                      <span>
                                        Xem trang PDF gốc ({formatSourceRef(activeTopic.source)})
                                      </span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <p className="mt-5 text-center text-xs text-[#102B46]/60">
                    Bấm vào tên từng chủ đề để mở rộng hoặc thu gọn chi tiết yêu cầu cần đạt.
                  </p>
                </div>
              </section>

            {/* ================================================================= */}
            {/* SÁCH GIÁO KHOA THAM KHẢO (HIỂN THỊ TỰ ĐỘNG THEO MÔN & KHỐI LỚP)   */}
            {/* ================================================================= */}
            {activeTextbook && (
              <ReferenceTextbookCard
                textbook={activeTextbook}
                onReadBook={(book) => setReaderState({ document: book, page: 1 })}
              />
            )}
          </>
        ) : activeProgStrand && activeProgSelectedNode ? (
          /* ================================================================= */
          /* TAB RIÊNG: CHẾ ĐỘ XEM TIẾN TRÌNH PHÁT TRIỂN (LỚP 3 -> LỚP 5)       */
          /* Chỉ hiển thị tiến trình của 1 chủ đề được người dùng lựa chọn     */
          /* ================================================================= */
          <section
            aria-label="Chế độ xem tiến trình phát triển theo chủ đề"
            className="space-y-6"
          >
            {/* Bộ chọn Môn học & 01 Chủ đề duy nhất */}
            <div className="bg-white border border-[#102B46]/15 rounded-xl p-5 sm:p-6 shadow-[0_2px_12px_rgba(16,43,70,0.04)] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[#102B46]/70 mr-1">Môn học:</span>
                  <button
                    type="button"
                    onClick={() => handleSwitchProgSubject('tin-hoc')}
                    className={`px-3.5 py-2 text-xs font-bold rounded border transition-colors cursor-pointer ${
                      progSubject === 'tin-hoc'
                        ? 'bg-[#164B82] text-white border-[#164B82]'
                        : 'bg-[#F7F6F2] text-[#102B46] border-[#102B46]/20 hover:border-[#164B82]'
                    }`}
                  >
                    Tin học (TL02)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchProgSubject('cong-nghe')}
                    className={`px-3.5 py-2 text-xs font-bold rounded border transition-colors cursor-pointer ${
                      progSubject === 'cong-nghe'
                        ? 'bg-[#E9B638] text-[#102B46] border-[#102B46]'
                        : 'bg-[#F7F6F2] text-[#102B46] border-[#102B46]/20 hover:border-[#D9A62E]'
                    }`}
                  >
                    Công nghệ (TL03)
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => openSourceRef(activeProgStrand.source)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#164B82] bg-[#F7F6F2] hover:bg-[#EDF2F8] border border-[#102B46]/15 rounded transition-colors cursor-pointer tabular-nums"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{formatSourceRef(activeProgStrand.source)}</span>
                </button>
              </div>

              <div className="pt-3 border-t border-[#102B46]/10">
                <p className="text-xs font-bold text-[#102B46]/70 mb-2">
                  Chọn 01 chủ đề để xem tiến trình Lớp 3 → Lớp 5:
                </p>
                <div className="flex flex-wrap gap-2">
                  {progSubjectStrands.map((strand) => {
                    const isActive = strand.id === activeProgStrand.id;
                    return (
                      <button
                        key={strand.id}
                        type="button"
                        onClick={() => handleSelectProgStrand(strand.id)}
                        className={`px-3 py-2 text-xs font-semibold rounded border transition-colors cursor-pointer ${
                          isActive
                            ? progSubject === 'tin-hoc'
                              ? 'bg-[#164B82] text-white border-[#164B82]'
                              : 'bg-[#102B46] text-[#E9B638] border-[#102B46]'
                            : 'bg-white text-[#102B46] border-[#102B46]/18 hover:border-[#164B82]'
                        }`}
                      >
                        {strand.code}: {strand.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sơ đồ tiến trình của DUY NHẤT chủ đề đã chọn */}
            <div className="bg-white border border-[#102B46]/15 rounded-xl p-5 sm:p-7 shadow-[0_2px_12px_rgba(16,43,70,0.04)]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#102B46]/10">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-[#102B46]">
                    {activeProgStrand.code}: {activeProgStrand.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#102B46]/75 leading-relaxed">
                    {activeProgStrand.overviewNote}
                  </p>
                </div>
                <span className="text-xs text-[#102B46]/65 tabular-nums">
                  {activeProgStrand.timeShareByGrade
                    ? `Tỉ lệ tham khảo (TL02 Tr. 73): L3 ${activeProgStrand.timeShareByGrade[3]} · L4 ${activeProgStrand.timeShareByGrade[4]} · L5 ${activeProgStrand.timeShareByGrade[5]}`
                    : progSubjectMeta.timeShareNote}
                </span>
              </div>

              {/* Chú giải mảnh */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-[#102B46]/75">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-5 h-0.5 bg-[#164B82] inline-block" />
                  <span>Kế thừa trực tiếp</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-5 h-0.5 bg-[#B48216] inline-block" />
                  <span>Mở rộng &amp; nâng cấp</span>
                </span>
                <span>
                  Bấm vào từng mục hoặc đường nối để xem yêu cầu cần đạt và căn cứ gốc.
                </span>
              </div>

              {/* Lưới 3 cột Lớp 3 -> Lớp 4 -> Lớp 5 */}
              <div className="mt-5 overflow-x-auto pb-2">
                <div ref={progCanvasRef} className="relative min-w-[720px] py-2">
                  {progSvgSize.width > 0 && progSvgSize.height > 0 && (
                    <svg
                      width={progSvgSize.width}
                      height={progSvgSize.height}
                      viewBox={`0 0 ${progSvgSize.width} ${progSvgSize.height}`}
                      className="absolute inset-0 z-10 pointer-events-none overflow-visible"
                      aria-hidden="true"
                    >
                      <defs>
                        <marker
                          id="prog-arrow-inherited"
                          viewBox="0 0 10 10"
                          refX="8.5"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto-start-reverse"
                        >
                          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#164B82" />
                        </marker>
                        <marker
                          id="prog-arrow-expanded"
                          viewBox="0 0 10 10"
                          refX="8.5"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto-start-reverse"
                        >
                          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#B48216" />
                        </marker>
                      </defs>

                      {progMeasuredEdges.map(({ edge, path, midX, midY }) => {
                        const isEdgeActive =
                          progSelectedEdgeId === edge.id ||
                          edge.fromNodeId === activeProgSelectedNode.id ||
                          edge.toNodeId === activeProgSelectedNode.id;
                        const stroke =
                          edge.relationType === 'inherited' ? '#164B82' : '#B48216';
                        return (
                          <g key={edge.id}>
                            <path
                              d={path}
                              fill="none"
                              stroke="transparent"
                              strokeWidth={14}
                              className="pointer-events-auto cursor-pointer"
                              onClick={() => {
                                setProgSelectedEdgeId(edge.id);
                                setProgSelectedNodeId(edge.toNodeId);
                              }}
                            />
                            <path
                              d={path}
                              fill="none"
                              stroke={stroke}
                              strokeOpacity={isEdgeActive ? 1 : 0.38}
                              strokeWidth={isEdgeActive ? 2.2 : 1.5}
                              markerEnd={
                                edge.relationType === 'inherited'
                                  ? 'url(#prog-arrow-inherited)'
                                  : 'url(#prog-arrow-expanded)'
                              }
                            />
                            {isEdgeActive && (
                              <g
                                transform={`translate(${midX}, ${midY})`}
                                className="pointer-events-auto cursor-pointer"
                                onClick={() => {
                                  setProgSelectedEdgeId(edge.id);
                                  setProgSelectedNodeId(edge.toNodeId);
                                }}
                              >
                                <rect
                                  x={-28}
                                  y={-9}
                                  width={56}
                                  height={18}
                                  rx={3}
                                  fill="#FFFFFF"
                                  stroke={stroke}
                                  strokeWidth={1.2}
                                />
                                <text
                                  x={0}
                                  y={3.2}
                                  textAnchor="middle"
                                  fontSize="9.5"
                                  fontWeight="700"
                                  fill={
                                    edge.relationType === 'inherited' ? '#164B82' : '#8A6008'
                                  }
                                >
                                  {edge.relationType === 'inherited' ? 'Kế thừa' : 'Mở rộng'}
                                </text>
                              </g>
                            )}
                          </g>
                        );
                      })}
                    </svg>
                  )}

                  <div className="grid grid-cols-3 gap-10 relative z-20">
                    {GRADES.map((grade) => {
                      const nodes = activeProgNodes.filter((n) => n.grade === grade);
                      return (
                        <div key={grade} className="space-y-3">
                          <div className="pb-2 border-b border-[#102B46]/15 flex items-center justify-between">
                            <span className="text-xs font-extrabold uppercase tracking-[0.06em] text-[#164B82]">
                              Lớp {grade}
                            </span>
                            <span className="text-[11px] text-[#102B46]/60 tabular-nums">
                              {nodes.length} nội dung
                            </span>
                          </div>

                          {nodes.map((node) => {
                            const isSelected = activeProgSelectedNode.id === node.id;
                            return (
                              <button
                                key={node.id}
                                ref={setProgNodeRef(node.id)}
                                type="button"
                                onClick={() => {
                                  setProgSelectedNodeId(node.id);
                                  setProgSelectedEdgeId(null);
                                }}
                                className={`w-full text-left p-3.5 rounded-lg transition-all cursor-pointer relative z-20 ${
                                  isSelected
                                    ? 'bg-[#FFF8E6] border-2 border-[#D9A62E] shadow-[0_3px_12px_rgba(217,166,46,0.18)]'
                                    : node.isOptional
                                      ? 'bg-[#F7F6F2] border border-dashed border-[#164B82]/60 hover:border-[#164B82] hover:bg-white'
                                      : 'bg-white border border-[#102B46]/20 hover:border-[#164B82]'
                                }`}
                              >
                                <p className="text-[11px] font-semibold text-[#164B82] tabular-nums">
                                  {formatSourceRef(node.source)}
                                  {node.isOptional ? ' · Tự chọn' : ''}
                                </p>
                                <h3 className="mt-1 text-[13.5px] font-bold text-[#102B46] leading-snug">
                                  {node.title}
                                </h3>
                              </button>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Chi tiết nút / đường liên kết đang chọn trong Tab Tiến trình */}
            <div className="bg-white border border-[#102B46]/15 rounded-xl p-5 sm:p-6 shadow-[0_2px_12px_rgba(16,43,70,0.04)] space-y-4">
              {activeProgSelectedEdge && (
                <div className="bg-[#FFF8E6] border border-[#D9A62E] rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <p className="font-extrabold text-[#102B46]">
                      {activeProgSelectedEdge.relationType === 'inherited'
                        ? 'Kế thừa trực tiếp'
                        : 'Mở rộng & nâng cấp'}
                      : {findNodeById(activeProgSelectedEdge.fromNodeId)?.title} (Lớp{' '}
                      {findNodeById(activeProgSelectedEdge.fromNodeId)?.grade}) →{' '}
                      {findNodeById(activeProgSelectedEdge.toNodeId)?.title} (Lớp{' '}
                      {findNodeById(activeProgSelectedEdge.toNodeId)?.grade})
                    </p>
                    <p className="mt-1 text-[#102B46]/85 leading-relaxed">
                      {activeProgSelectedEdge.evidenceBasis}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openSourceRef(activeProgSelectedEdge.evidenceSource)}
                    className="px-3 py-2 bg-[#102B46] text-white font-bold rounded shrink-0 cursor-pointer tabular-nums"
                  >
                    Đối chiếu {formatSourceRef(activeProgSelectedEdge.evidenceSource)}
                  </button>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#102B46]/10">
                <div>
                  <p className="text-xs font-semibold text-[#164B82]">
                    Lớp {activeProgSelectedNode.grade} · {activeProgSelectedNode.strandTitle}
                  </p>
                  <h3 className="mt-0.5 text-base sm:text-lg font-extrabold text-[#102B46]">
                    {activeProgSelectedNode.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => openSourceRef(activeProgSelectedNode.source)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#164B82] hover:bg-[#102B46] text-white text-xs font-bold rounded transition-colors cursor-pointer tabular-nums"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#D9A62E]" aria-hidden="true" />
                  <span>Xem trang PDF gốc ({formatSourceRef(activeProgSelectedNode.source)})</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-5">
                <div>
                  <h4 className="text-xs font-bold text-[#164B82] mb-2">
                    Yêu cầu cần đạt (Nguyên văn CTGDPT 2018)
                  </h4>
                  <ul className="space-y-2">
                    {activeProgSelectedNode.officialOutcomes.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#102B46] leading-relaxed"
                      >
                        <span className="mt-0.5 w-5 h-5 rounded bg-[#EDF2F8] text-[#164B82] text-[11px] font-bold tabular-nums flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#F7F6F2] border border-[#102B46]/10 rounded-lg p-4 space-y-2.5 text-xs leading-relaxed">
                  <p className="font-bold text-[#164B82]">Nhận định phân tích</p>
                  <p className="text-[#102B46]/85">
                    {activeProgSelectedNode.systemAnalysis.roleInGrade}
                  </p>
                  {activeProgSelectedNode.systemAnalysis.unverifiedOrGapNote && (
                    <p className="pt-2 border-t border-[#102B46]/10 text-[#8A6008]">
                      {activeProgSelectedNode.systemAnalysis.unverifiedOrGapNote}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>
        ) : null}
      </div>

      {/* Trình đọc PDF gốc (giữ nguyên chức năng mở đúng trang nguồn) */}
      <PdfReaderModal
        documentItem={readerState?.document ?? null}
        initialPage={readerState?.page ?? 1}
        onClose={() => setReaderState(null)}
      />
    </div>
  );
};
