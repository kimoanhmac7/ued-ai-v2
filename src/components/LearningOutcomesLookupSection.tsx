import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  CurriculumSubjectId,
  PrimaryGrade,
} from '../data/curriculumMapData';
import {
  KnowledgeDocument,
  getDocumentByCode,
} from '../data/knowledgeRepository';
import {
  LEARNING_OUTCOMES_INDEX,
  LearningOutcomeRecord,
  buildOutcomesCsvContent,
  filterLearningOutcomes,
  getAvailableStrandsForFilter,
  splitTextWithHighlights,
} from '../data/outcomesLookup';
import { PdfReaderModal } from './PdfReaderModal';

interface LearningOutcomesLookupSectionProps {
  onBackHome: () => void;
}

const PAGE_SIZE = 10;
const GRADES: PrimaryGrade[] = [3, 4, 5];

const HighlightedText: React.FC<{ text: string; query: string }> = ({
  text,
  query,
}) => {
  const segments = useMemo(
    () => splitTextWithHighlights(text, query),
    [text, query]
  );

  return (
    <>
      {segments.map((seg, idx) =>
        seg.matched ? (
          <mark
            key={idx}
            className="bg-[#D9A62E]/35 text-[#102B46] font-semibold px-0.5 rounded-[2px]"
          >
            {seg.text}
          </mark>
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        )
      )}
    </>
  );
};

export const LearningOutcomesLookupSection: React.FC<
  LearningOutcomesLookupSectionProps
> = ({ onBackHome }) => {
  const [query, setQuery] = useState<string>('');
  const [subjectFilter, setSubjectFilter] = useState<'all' | CurriculumSubjectId>('all');
  const [gradeFilter, setGradeFilter] = useState<'all' | PrimaryGrade>('all');
  const [strandFilter, setStrandFilter] = useState<'all' | string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [exportNotice, setExportNotice] = useState<string>('');

  const [readerState, setReaderState] = useState<{
    document: KnowledgeDocument;
    page: number;
  } | null>(null);

  // Chủ đề khả dụng theo môn học và khối lớp đã chọn
  const availableStrands = useMemo(
    () => getAvailableStrandsForFilter(subjectFilter, gradeFilter),
    [subjectFilter, gradeFilter]
  );

  // Tự động đặt lại chủ đề nếu chủ đề đang chọn không thuộc môn/lớp mới
  useEffect(() => {
    if (
      strandFilter !== 'all' &&
      !availableStrands.some((s) => s.id === strandFilter)
    ) {
      setStrandFilter('all');
    }
  }, [availableStrands, strandFilter]);

  // Lọc danh sách yêu cầu cần đạt
  const matchedOutcomes = useMemo(
    () =>
      filterLearningOutcomes({
        query,
        subject: subjectFilter,
        grade: gradeFilter,
        strandId: strandFilter,
      }),
    [query, subjectFilter, gradeFilter, strandFilter]
  );

  // Reset trang về 1 khi thay đổi điều kiện lọc
  useEffect(() => {
    setCurrentPage(1);
  }, [query, subjectFilter, gradeFilter, strandFilter]);

  const totalPages = Math.max(1, Math.ceil(matchedOutcomes.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedOutcomes = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return matchedOutcomes.slice(start, start + PAGE_SIZE);
  }, [matchedOutcomes, safePage]);

  const hasActiveFilter =
    query.trim().length > 0 ||
    subjectFilter !== 'all' ||
    gradeFilter !== 'all' ||
    strandFilter !== 'all';

  const handleResetFilters = useCallback(() => {
    setQuery('');
    setSubjectFilter('all');
    setGradeFilter('all');
    setStrandFilter('all');
    setCurrentPage(1);
  }, []);

  const toggleSelectRecord = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const allOnPageSelected =
    paginatedOutcomes.length > 0 &&
    paginatedOutcomes.every((rec) => selectedIds.has(rec.id));

  const toggleSelectCurrentPage = useCallback(() => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allOnPageSelected) {
        for (const rec of paginatedOutcomes) {
          next.delete(rec.id);
        }
      } else {
        for (const rec of paginatedOutcomes) {
          next.add(rec.id);
        }
      }
      return next;
    });
  }, [allOnPageSelected, paginatedOutcomes]);

  const clearAllSelection = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  const handleCopyCitation = useCallback(async (record: LearningOutcomeRecord) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(record.citationText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = record.citationText;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedId(record.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === record.id ? null : prev));
      }, 2200);
    } catch {
      // Fallback: không làm gián đoạn giao diện nếu trình duyệt chặn clipboard
    }
  }, []);

  const handleExportCsv = useCallback(() => {
    const selectedRecords = LEARNING_OUTCOMES_INDEX.filter((rec) =>
      selectedIds.has(rec.id)
    );
    if (selectedRecords.length === 0) return;

    const csvContent = buildOutcomesCsvContent(selectedRecords);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'UED-AI-Yeu-cau-can-dat-GDPT-2018.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportNotice(`Đã xuất ${selectedRecords.length} yêu cầu cần đạt ra tệp CSV.`);
    window.setTimeout(() => {
      setExportNotice('');
    }, 3500);
  }, [selectedIds]);

  const handleOpenPdf = useCallback((record: LearningOutcomeRecord) => {
    const doc = getDocumentByCode(record.docCode);
    if (!doc) return;
    setReaderState({ document: doc, page: record.pageStart });
  }, []);

  const paginationNumbers = useMemo(() => {
    const pages: number[] = [];
    const maxButtons = 5;
    let start = Math.max(1, safePage - 2);
    const end = Math.min(totalPages, start + maxButtons - 1);
    start = Math.max(1, end - maxButtons + 1);
    for (let p = start; p <= end; p += 1) {
      pages.push(p);
    }
    return pages;
  }, [safePage, totalPages]);

  return (
    <div id="tra-cuu-yeu-cau-can-dat" className="w-full bg-[#F7F6F2] flex-1 ued-page-enter">
      {/* Banner Phân hệ 05 */}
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
              Phân hệ 05 · Tra cứu chuẩn đầu ra CTGDPT 2018
            </span>
          </div>

          <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold uppercase tracking-[0.02em] text-white">
                TRA CỨU YÊU CẦU CẦN ĐẠT
              </h1>
              <p className="mt-1.5 text-sm text-white/85 max-w-2xl leading-relaxed">
                Tìm kiếm nhanh nguyên văn yêu cầu cần đạt môn Tin học và Công nghệ cấp tiểu học
                (Lớp 3–5) phục vụ nghiên cứu và xây dựng kế hoạch bài dạy.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 shrink-0">
              <div className="bg-[#102B46]/85 border border-white/20 px-3.5 py-2">
                <p className="text-[11px] font-semibold text-[#D9A62E]">Yêu cầu cần đạt</p>
                <p className="mt-0.5 text-base font-extrabold tabular-nums text-white">
                  {LEARNING_OUTCOMES_INDEX.length}
                </p>
              </div>
              <div className="bg-[#102B46]/85 border border-white/20 px-3.5 py-2">
                <p className="text-[11px] font-semibold text-[#D9A62E]">Phạm vi lớp</p>
                <p className="mt-0.5 text-base font-extrabold tabular-nums text-white">
                  Lớp 3–5
                </p>
              </div>
              <div className="bg-[#102B46]/85 border border-white/20 px-3.5 py-2">
                <p className="text-[11px] font-semibold text-[#D9A62E]">Văn bản gốc</p>
                <p className="mt-0.5 text-base font-extrabold tabular-nums text-white">
                  TL02 · TL03
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vùng tìm kiếm, lọc và kết quả */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 space-y-6">
        {/* Bộ tìm kiếm & Bộ lọc tập trung phía trên */}
        <section
          aria-label="Thanh tìm kiếm và bộ lọc yêu cầu cần đạt"
          className="bg-white border border-[#102B46]/15 rounded-xl p-5 sm:p-6 shadow-[0_2px_12px_rgba(16,43,70,0.04)] space-y-4"
        >
          {/* Thanh tìm kiếm từ khóa tiếng Việt */}
          <div>
            <label
              htmlFor="outcomes-search-input"
              className="block text-xs font-bold text-[#102B46] mb-1.5"
            >
              Tìm kiếm theo từ khóa (hỗ trợ tiếng Việt có dấu và không dấu)
            </label>
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 text-[#164B82] absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="outcomes-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ví dụ: lập trình trực quan, bàn phím, cây thư mục, quạt điện, mô hình..."
                className="w-full h-11 pl-10 pr-10 bg-[#F7F6F2]/60 border border-[#102B46]/25 rounded-lg text-sm text-[#102B46] placeholder:text-[#102B46]/45 focus:outline-2 focus:outline-[#164B82] focus:bg-white transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 w-7 h-7 flex items-center justify-center text-[#102B46]/60 hover:text-[#102B46] cursor-pointer"
                  aria-label="Xóa từ khóa tìm kiếm"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* 3 Bộ lọc: Môn học, Khối lớp, Chủ đề + Đặt lại */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end pt-1">
            {/* Môn học */}
            <div className="md:col-span-4">
              <span className="block text-xs font-bold text-[#102B46]/80 mb-1.5">
                Môn học
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F7F6F2] border border-[#102B46]/15 rounded-lg">
                {(
                  [
                    { value: 'all', label: 'Tất cả' },
                    { value: 'tin-hoc', label: 'Tin học' },
                    { value: 'cong-nghe', label: 'Công nghệ' },
                  ] as const
                ).map((item) => {
                  const active = subjectFilter === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setSubjectFilter(item.value)}
                      className={`py-1.5 px-2 text-xs font-bold rounded transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#164B82] text-white'
                          : 'text-[#102B46]/80 hover:text-[#102B46] hover:bg-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Khối lớp */}
            <div className="md:col-span-3">
              <span className="block text-xs font-bold text-[#102B46]/80 mb-1.5">
                Khối lớp
              </span>
              <div className="grid grid-cols-4 gap-1 p-1 bg-[#F7F6F2] border border-[#102B46]/15 rounded-lg">
                <button
                  type="button"
                  onClick={() => setGradeFilter('all')}
                  className={`py-1.5 px-1.5 text-xs font-bold rounded transition-colors cursor-pointer ${
                    gradeFilter === 'all'
                      ? 'bg-[#164B82] text-white'
                      : 'text-[#102B46]/80 hover:text-[#102B46] hover:bg-white'
                  }`}
                >
                  Tất cả
                </button>
                {GRADES.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGradeFilter(g)}
                    className={`py-1.5 px-1.5 text-xs font-bold rounded transition-colors cursor-pointer tabular-nums ${
                      gradeFilter === g
                        ? 'bg-[#164B82] text-white'
                        : 'text-[#102B46]/80 hover:text-[#102B46] hover:bg-white'
                    }`}
                  >
                    L{g}
                  </button>
                ))}
              </div>
            </div>

            {/* Chủ đề / Mạch nội dung */}
            <div className="md:col-span-3">
              <label
                htmlFor="outcomes-strand-select"
                className="block text-xs font-bold text-[#102B46]/80 mb-1.5"
              >
                Chủ đề / Mạch nội dung
              </label>
              <select
                id="outcomes-strand-select"
                value={strandFilter}
                onChange={(e) => setStrandFilter(e.target.value)}
                className="w-full h-[38px] px-3 bg-[#F7F6F2] border border-[#102B46]/20 rounded-lg text-xs font-semibold text-[#102B46] focus:outline-2 focus:outline-[#164B82] focus:bg-white cursor-pointer"
              >
                <option value="all">
                  Tất cả chủ đề ({availableStrands.length})
                </option>
                {availableStrands.map((strand) => (
                  <option key={strand.id} value={strand.id}>
                    {strand.subjectId === 'tin-hoc' ? 'Tin học' : 'Công nghệ'} ·{' '}
                    {strand.code}: {strand.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Nút đặt lại bộ lọc */}
            <div className="md:col-span-2">
              <button
                type="button"
                onClick={handleResetFilters}
                disabled={!hasActiveFilter}
                className="w-full h-[38px] inline-flex items-center justify-center gap-1.5 px-3 bg-white hover:bg-[#F7F6F2] text-[#102B46] text-xs font-bold border border-[#102B46]/25 rounded-lg disabled:opacity-45 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#164B82]" aria-hidden="true" />
                <span>Đặt lại</span>
              </button>
            </div>
          </div>
        </section>

        {/* Thanh thống kê kết quả & Xuất CSV */}
        <section className="bg-white border border-[#102B46]/15 rounded-xl px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-[13px] text-[#102B46]">
            <span>
              Tìm thấy{' '}
              <strong className="text-[#164B82] font-extrabold tabular-nums">
                {matchedOutcomes.length}
              </strong>{' '}
              / <span className="tabular-nums">{LEARNING_OUTCOMES_INDEX.length}</span> yêu cầu
              cần đạt
            </span>

            {paginatedOutcomes.length > 0 && (
              <>
                <span className="text-[#102B46]/25" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  onClick={toggleSelectCurrentPage}
                  className="font-bold text-[#164B82] hover:underline cursor-pointer text-xs"
                >
                  {allOnPageSelected
                    ? 'Bỏ chọn trang này'
                    : `Chọn tất cả trang này (${paginatedOutcomes.length})`}
                </button>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {selectedIds.size > 0 && (
              <>
                <span className="text-xs font-semibold text-[#102B46]/80 tabular-nums">
                  Đã chọn: <strong>{selectedIds.size}</strong>
                </span>
                <button
                  type="button"
                  onClick={clearAllSelection}
                  className="text-xs font-semibold text-[#102B46]/65 hover:text-[#102B46] hover:underline cursor-pointer"
                >
                  Xóa chọn
                </button>
              </>
            )}

            <button
              type="button"
              onClick={handleExportCsv}
              disabled={selectedIds.size === 0}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#164B82] hover:bg-[#102B46] text-white text-xs font-bold rounded-lg disabled:opacity-45 disabled:pointer-events-none transition-colors cursor-pointer tabular-nums"
            >
              <Download className="w-3.5 h-3.5 text-[#D9A62E]" aria-hidden="true" />
              <span>Xuất CSV ({selectedIds.size})</span>
            </button>
          </div>
        </section>

        {exportNotice && (
          <div className="bg-[#EDF2F8] border border-[#164B82]/30 rounded-lg px-4 py-2.5 text-xs font-semibold text-[#164B82]">
            {exportNotice}
          </div>
        )}

        {/* Danh sách thẻ kết quả đồng nhất */}
        {matchedOutcomes.length === 0 ? (
          <section className="bg-white border border-[#102B46]/15 rounded-xl p-8 sm:p-10 text-center space-y-3">
            <p className="text-base font-bold text-[#102B46]">
              Không tìm thấy yêu cầu cần đạt phù hợp
            </p>
            <p className="text-xs sm:text-sm text-[#102B46]/70 max-w-md mx-auto leading-relaxed">
              Không có nội dung nào khớp với từ khóa hoặc bộ lọc hiện tại trong phạm vi CTGDPT 2018
              môn Tin học và Công nghệ Lớp 3–5.
            </p>
            <div>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#164B82] hover:bg-[#102B46] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Đặt lại bộ lọc</span>
              </button>
            </div>
          </section>
        ) : (
          <section aria-label="Kết quả tra cứu yêu cầu cần đạt" className="space-y-3.5">
            {paginatedOutcomes.map((record) => {
              const isSelected = selectedIds.has(record.id);
              const isCopied = copiedId === record.id;

              return (
                <article
                  key={record.id}
                  className={`bg-white rounded-xl border p-4 sm:p-5 transition-colors ${
                    isSelected
                      ? 'border-[#164B82] bg-[#FCFDFE]'
                      : 'border-[#102B46]/15 hover:border-[#102B46]/30'
                  }`}
                >
                  {/* Dòng siêu dữ liệu gọn, không dùng pill thừa */}
                  <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[#102B46]/10">
                    <label className="flex items-start gap-2.5 cursor-pointer select-none min-w-0">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelectRecord(record.id)}
                        className="mt-0.5 w-4 h-4 accent-[#164B82] cursor-pointer shrink-0"
                        aria-label={`Chọn yêu cầu: ${record.topicTitle}`}
                      />
                      <span className="text-xs font-semibold text-[#164B82] leading-snug">
                        {record.subjectLabel}
                        <span className="mx-1.5 text-[#102B46]/30" aria-hidden="true">
                          ·
                        </span>
                        <span className="tabular-nums">Lớp {record.grade}</span>
                        <span className="mx-1.5 text-[#102B46]/30" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#102B46]/80">
                          {record.strandCode}: {record.strandTitle}
                        </span>
                        {record.isOptional && (
                          <>
                            <span className="mx-1.5 text-[#102B46]/30" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#8A6008]">Chủ đề con tự chọn</span>
                          </>
                        )}
                      </span>
                    </label>

                    <span className="text-xs font-bold text-[#102B46]/70 tabular-nums shrink-0">
                      {record.sourceLabel}
                    </span>
                  </div>

                  {/* Nội dung chương trình & Yêu cầu cần đạt nguyên văn */}
                  <div className="mt-3 space-y-2">
                    <h2 className="text-sm font-extrabold text-[#102B46]">
                      Nội dung: <HighlightedText text={record.topicTitle} query={query} />
                    </h2>

                    <p className="text-[14.5px] text-[#102B46] leading-relaxed">
                      <HighlightedText text={record.outcomeText} query={query} />
                    </p>

                    {record.competencySummary && (
                      <p className="text-xs text-[#102B46]/65">
                        Thành phần năng lực liên quan: {record.competencySummary}
                      </p>
                    )}
                  </div>

                  {/* Thao tác sao chép & mở PDF gốc */}
                  <div className="mt-4 pt-3 border-t border-[#102B46]/10 flex flex-wrap items-center justify-between gap-2.5">
                    <span className="text-[11.5px] text-[#102B46]/55 tabular-nums">
                      Mục #{record.outcomeIndex} trong nội dung · CTGDPT 2018
                    </span>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyCitation(record)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded border transition-colors cursor-pointer ${
                          isCopied
                            ? 'bg-[#EDF2F8] text-[#164B82] border-[#164B82]'
                            : 'bg-[#F7F6F2] text-[#102B46] border-[#102B46]/20 hover:border-[#164B82] hover:bg-white'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Đã sao chép</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#164B82]" aria-hidden="true" />
                            <span>Sao chép kèm nguồn</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenPdf(record)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#164B82] hover:bg-[#102B46] text-white text-xs font-bold rounded transition-colors cursor-pointer tabular-nums"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[#D9A62E]" aria-hidden="true" />
                        <span>Xem PDF gốc ({record.sourceLabel})</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Phân trang */}
            {totalPages > 1 && (
              <nav
                aria-label="Phân trang kết quả tra cứu"
                className="pt-2 flex flex-wrap items-center justify-between gap-3 bg-white border border-[#102B46]/15 rounded-xl px-4 py-3"
              >
                <span className="text-xs text-[#102B46]/70 tabular-nums">
                  Trang <strong>{safePage}</strong> / {totalPages}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={safePage <= 1}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold border border-[#102B46]/20 rounded bg-white text-[#102B46] hover:border-[#164B82] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Trước</span>
                  </button>

                  {paginationNumbers.map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      className={`min-w-[32px] h-8 px-2 text-xs font-bold rounded border tabular-nums transition-colors cursor-pointer ${
                        pageNum === safePage
                          ? 'bg-[#164B82] text-white border-[#164B82]'
                          : 'bg-white text-[#102B46] border-[#102B46]/20 hover:border-[#164B82]'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={safePage >= totalPages}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold border border-[#102B46]/20 rounded bg-white text-[#102B46] hover:border-[#164B82] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                  >
                    <span>Sau</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </nav>
            )}
          </section>
        )}

        {/* Ghi chú nguồn dữ liệu chuẩn xác */}
        <p className="text-xs text-[#102B46]/65 text-center leading-relaxed">
          Toàn bộ yêu cầu cần đạt được trích nguyên văn từ văn bản Chương trình GDPT 2018 môn Tin
          học (TL02, Trang 18–27) và môn Công nghệ (TL03, Trang 11–16) thuộc phạm vi Lớp 3–5.
        </p>
      </div>

      {/* Trình đọc PDF gốc */}
      <PdfReaderModal
        documentItem={readerState?.document ?? null}
        initialPage={readerState?.page ?? 1}
        onClose={() => setReaderState(null)}
      />
    </div>
  );
};
