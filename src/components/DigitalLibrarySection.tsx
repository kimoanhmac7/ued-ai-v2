import React, { useCallback, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Copy,
  Download,
  Eye,
  FileText,
  Info,
  Layers,
  Search,
  X,
} from 'lucide-react';
import {
  KnowledgeDocument,
  REPOSITORY_ACADEMIC_NOTICE,
  REPOSITORY_HEADER,
  REPOSITORY_STATS,
  searchKnowledgeDocuments,
} from '../data/knowledgeRepository';
import { PdfCoverThumbnail } from './PdfCoverThumbnail';
import { PdfReaderModal } from './PdfReaderModal';

interface DigitalLibrarySectionProps {
  onBackHome: () => void;
}

export const DigitalLibrarySection: React.FC<DigitalLibrarySectionProps> = ({
  onBackHome,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [readerState, setReaderState] = useState<{
    document: KnowledgeDocument;
    page: number;
  } | null>(null);
  const [detailDoc, setDetailDoc] = useState<KnowledgeDocument | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const filteredDocuments = useMemo(
    () => searchKnowledgeDocuments(searchQuery),
    [searchQuery]
  );

  const handleOpenReader = useCallback((doc: KnowledgeDocument, page = 1) => {
    setReaderState({ document: doc, page });
  }, []);

  const handleCopyCitation = useCallback(async (doc: KnowledgeDocument) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(doc.citationText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = doc.citationText;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedCode(doc.code);
      window.setTimeout(() => {
        setCopiedCode((prev) => (prev === doc.code ? null : prev));
      }, 2400);
    } catch {
      // Fallback: open detail modal so user can manually select the citation
      setDetailDoc(doc);
    }
  }, []);

  return (
    <div id="kho-tai-lieu-so" className="w-full bg-[#F7F6F2] flex-1 ued-page-enter">
      {/* Banner tiêu đề KHO TÀI LIỆU SỐ */}
      <section className="w-full bg-[#164B82] text-white border-b-4 border-[#D9A62E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/15">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#102B46] hover:bg-[#0b1f33] text-white text-[11.5px] font-bold uppercase tracking-[0.08em] border border-[#D9A62E]/70 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9A62E]"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#D9A62E]" aria-hidden="true" />
              <span>Quay lại Trang chủ</span>
            </button>

            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D9A62E]">
              {REPOSITORY_HEADER.kicker}
            </span>
          </div>

          <div className="mt-6 max-w-4xl">
            <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold uppercase tracking-[0.02em] text-white leading-tight">
              {REPOSITORY_HEADER.title}
            </h1>
            <div className="mt-3 w-20 h-[3px] bg-[#D9A62E]" aria-hidden="true" />
            <p className="mt-4 text-sm sm:text-base text-white/92 leading-relaxed max-w-3xl">
              {REPOSITORY_HEADER.description}
            </p>
          </div>
        </div>
      </section>

      {/* Khu vực 3 ô thống kê + Thanh tìm kiếm */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-5 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {REPOSITORY_STATS.map((stat, idx) => {
            const icons = [
              <BookOpen className="w-6 h-6 text-[#D9A62E]" strokeWidth={1.8} aria-hidden="true" />,
              <FileText className="w-6 h-6 text-[#D9A62E]" strokeWidth={1.8} aria-hidden="true" />,
              <Layers className="w-6 h-6 text-[#D9A62E]" strokeWidth={1.8} aria-hidden="true" />,
            ];
            return (
              <div
                key={stat.id}
                className="bg-white border-2 border-[#102B46] shadow-[0_8px_20px_rgba(16,43,70,0.12)] px-5 py-4 flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-[#102B46] flex items-center justify-center shrink-0">
                  {icons[idx]}
                </div>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-[28px] font-extrabold tabular-nums text-[#164B82] leading-none">
                      {stat.value}
                    </span>
                    <span className="text-[13px] font-extrabold uppercase tracking-[0.04em] text-[#102B46]">
                      {stat.label}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#102B46]/75 truncate">
                    {stat.sublabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Thanh tìm kiếm tài liệu */}
        <div className="mt-6 bg-white border-2 border-[#102B46] shadow-[0_6px_16px_rgba(16,43,70,0.08)] p-4 sm:p-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <label
              htmlFor="library-search-input"
              className="text-xs font-extrabold uppercase tracking-[0.1em] text-[#164B82]"
            >
              Tìm kiếm tài liệu chính thức (mã TL01–TL03, tên văn bản, nội dung lớp 3–5)
            </label>
            <span className="text-xs font-semibold text-[#102B46]/75 tabular-nums">
              Hiển thị {filteredDocuments.length} / 03 tài liệu
            </span>
          </div>

          <div className="mt-2.5 relative flex items-center">
            <Search
              className="w-4 h-4 text-[#164B82] absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="library-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Nhập từ khóa tìm kiếm (ví dụ: TL01, Tin học, Công nghệ, Lớp 4, đánh giá)..."
              className="w-full pl-10 pr-10 py-2.5 bg-[#F7F6F2] border border-[#102B46]/30 text-sm text-[#102B46] placeholder:text-[#102B46]/50 focus:bg-white focus:outline-2 focus:outline-[#164B82]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 w-7 h-7 flex items-center justify-center text-[#102B46]/65 hover:text-[#102B46] cursor-pointer"
                aria-label="Xóa từ khóa tìm kiếm"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Danh sách 3 thẻ tài liệu chính thức */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {filteredDocuments.length === 0 ? (
          <div className="bg-white border-2 border-[#102B46] p-8 text-center">
            <p className="text-base font-bold text-[#102B46]">
              Không tìm thấy tài liệu phù hợp với từ khóa “{searchQuery}”.
            </p>
            <p className="mt-1.5 text-sm text-[#102B46]/75">
              Kho tài liệu hiện lưu trữ 03 văn bản gốc: TL01 (Chương trình tổng thể), TL02 (Môn Tin học) và TL03 (Môn Công nghệ).
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-4 px-5 py-2.5 bg-[#164B82] hover:bg-[#102B46] text-white text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer"
            >
              Hiển thị tất cả tài liệu
            </button>
          </div>
        ) : (
          <div className="space-y-7">
            {filteredDocuments.map((doc, idx) => {
              const isPrimaryAccent = idx % 2 === 0;
              const isCopied = copiedCode === doc.code;

              return (
                <article
                  key={doc.code}
                  className="bg-white border-2 border-[#102B46] shadow-[0_10px_26px_rgba(16,43,70,0.12)] overflow-hidden"
                >
                  {/* Thanh tiêu đề nổi bật trên từng thẻ tài liệu */}
                  <div
                    className={`px-5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#102B46] ${
                      isPrimaryAccent
                        ? 'bg-[#164B82] text-white'
                        : 'bg-[#102B46] text-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-2.5 py-0.5 bg-[#D9A62E] text-[#102B46] text-xs font-extrabold uppercase tracking-[0.1em]">
                        {doc.code}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D9A62E]">
                        {doc.subjectTag}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-[11.5px] font-bold text-white/95">
                      <span>{doc.legalDocument}</span>
                      <span className="text-[#D9A62E]" aria-hidden="true">
                        •
                      </span>
                      <span className="tabular-nums">{doc.pageCount} trang</span>
                      <span className="text-[#D9A62E]" aria-hidden="true">
                        •
                      </span>
                      <span>{doc.format}</span>
                    </div>
                  </div>

                  {/* Nội dung chính thẻ tài liệu */}
                  <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Cột trái: Ảnh bìa thật trích xuất từ trang đầu PDF */}
                    <div className="lg:col-span-3 flex flex-col items-center lg:items-stretch">
                      <div className="w-48 sm:w-52 lg:w-full">
                        <PdfCoverThumbnail
                          documentItem={doc}
                          onClick={() => handleOpenReader(doc, 1)}
                        />
                      </div>
                      <p className="mt-2.5 text-[11px] font-semibold text-center text-[#102B46]/70">
                        Trang bìa gốc trích từ {doc.code} ({doc.version})
                      </p>
                    </div>

                    {/* Cột phải: Siêu dữ liệu, mô tả, truy cập nhanh theo nội dung và nút tác vụ */}
                    <div className="lg:col-span-9 flex flex-col justify-between space-y-5">
                      <div>
                        <h2 className="text-lg sm:text-xl font-extrabold text-[#102B46] leading-snug">
                          {doc.title}
                        </h2>

                        {/* Bảng siêu dữ liệu chính thức */}
                        <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 bg-[#102B46]/5 border border-[#102B46]/15 p-3.5">
                          <div>
                            <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#164B82]">
                              Cơ quan ban hành
                            </dt>
                            <dd className="mt-0.5 text-[13px] font-bold text-[#102B46]">
                              {doc.issuingAuthority}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#164B82]">
                              Ngày ban hành
                            </dt>
                            <dd className="mt-0.5 text-[13px] font-bold text-[#102B46] tabular-nums">
                              {doc.issuedDate}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#164B82]">
                              Phiên bản
                            </dt>
                            <dd className="mt-0.5 text-[13px] font-bold text-[#102B46]">
                              {doc.version}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#164B82]">
                              Phạm vi nghiên cứu
                            </dt>
                            <dd className="mt-0.5 text-[13px] font-bold text-[#102B46]">
                              {doc.researchScope}
                            </dd>
                          </div>
                        </dl>

                        <p className="mt-4 text-[14.5px] text-[#102B46]/90 leading-relaxed">
                          {doc.description}
                        </p>
                      </div>

                      {/* Truy cập nhanh theo nội dung */}
                      <div className="border-t border-[#102B46]/15 pt-4">
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#164B82]">
                          Truy cập nhanh theo nội dung (mở trực tiếp đúng trang tài liệu)
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {doc.quickAnchors.map((anchor) => (
                            <button
                              key={anchor.id}
                              type="button"
                              onClick={() => handleOpenReader(doc, anchor.startPage)}
                              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white hover:bg-[#164B82] text-[#102B46] hover:text-white border border-[#102B46]/35 hover:border-[#164B82] text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B82]"
                            >
                              <span>{anchor.label}</span>
                              <span className="px-1.5 py-0.5 bg-[#D9A62E] text-[#102B46] text-[10.5px] font-extrabold tabular-nums">
                                {anchor.pageRangeLabel}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* 4 chức năng trên mỗi tài liệu */}
                      <div className="border-t border-[#102B46]/15 pt-4 flex flex-wrap items-center gap-2.5 sm:gap-3">
                        <button
                          type="button"
                          onClick={() => handleOpenReader(doc, 1)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#164B82] hover:bg-[#102B46] text-white text-xs font-extrabold uppercase tracking-[0.06em] border border-[#102B46] transition-colors cursor-pointer"
                        >
                          <Eye className="w-4 h-4 text-[#D9A62E]" aria-hidden="true" />
                          <span>XEM TÀI LIỆU</span>
                        </button>

                        <a
                          href={doc.fileUrl}
                          download={doc.downloadFileName}
                          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#D9A62E] hover:bg-[#e5b53d] text-[#102B46] text-xs font-extrabold uppercase tracking-[0.06em] border border-[#102B46] transition-colors"
                        >
                          <Download className="w-4 h-4" aria-hidden="true" />
                          <span>TẢI PDF</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => setDetailDoc(doc)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-[#F7F6F2] text-[#102B46] text-xs font-extrabold uppercase tracking-[0.06em] border border-[#102B46] transition-colors cursor-pointer"
                        >
                          <Info className="w-4 h-4 text-[#164B82]" aria-hidden="true" />
                          <span>THÔNG TIN CHI TIẾT</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopyCitation(doc)}
                          className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-extrabold uppercase tracking-[0.06em] border transition-colors cursor-pointer ${
                            isCopied
                              ? 'bg-[#102B46] text-[#D9A62E] border-[#102B46]'
                              : 'bg-white hover:bg-[#F7F6F2] text-[#102B46] border-[#102B46]'
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-4 h-4 text-[#D9A62E]" aria-hidden="true" />
                              <span>ĐÃ SAO CHÉP TRÍCH DẪN</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4 text-[#164B82]" aria-hidden="true" />
                              <span>SAO CHÉP TRÍCH DẪN</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Ghi chú học thuật bắt buộc cuối trang Kho tài liệu số */}
        <div className="mt-9 bg-[#102B46] text-white border-l-4 border-[#D9A62E] p-5 sm:p-6 shadow-[0_6px_16px_rgba(16,43,70,0.12)]">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#D9A62E]">
            GHI CHÚ HỌC THUẬT &amp; PHẠM VI DỮ LIỆU
          </p>
          <p className="mt-2 text-sm text-white/92 leading-relaxed">
            {REPOSITORY_ACADEMIC_NOTICE}
          </p>
        </div>
      </section>

      {/* Modal Thông tin chi tiết tài liệu */}
      {detailDoc && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center bg-[#102B46]/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-doc-title"
          onClick={() => setDetailDoc(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white border-2 border-[#102B46] shadow-[0_24px_48px_rgba(16,43,70,0.35)] max-h-[90vh] overflow-y-auto"
          >
            <div className="bg-[#164B82] text-white px-5 py-3.5 flex items-center justify-between gap-4 border-b-2 border-[#D9A62E]">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#D9A62E]">
                THÔNG TIN CHI TIẾT TÀI LIỆU · {detailDoc.code}
              </p>
              <button
                type="button"
                onClick={() => setDetailDoc(null)}
                className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Đóng thông tin chi tiết"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-5">
              <h3
                id="detail-doc-title"
                className="text-lg sm:text-xl font-extrabold text-[#102B46]"
              >
                {detailDoc.title}
              </h3>

              <dl className="divide-y divide-[#102B46]/12 border-y border-[#102B46]/15 text-sm">
                <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-bold text-[#164B82]">Mã tài liệu</dt>
                  <dd className="sm:col-span-2 font-semibold text-[#102B46]">{detailDoc.code}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-bold text-[#164B82]">Cơ quan ban hành</dt>
                  <dd className="sm:col-span-2 text-[#102B46]">{detailDoc.issuingAuthority}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-bold text-[#164B82]">Văn bản pháp quy</dt>
                  <dd className="sm:col-span-2 text-[#102B46]">{detailDoc.legalDocument}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-bold text-[#164B82]">Ngày ban hành</dt>
                  <dd className="sm:col-span-2 tabular-nums text-[#102B46]">
                    {detailDoc.issuedDate}
                  </dd>
                </div>
                <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-bold text-[#164B82]">Phiên bản</dt>
                  <dd className="sm:col-span-2 text-[#102B46]">{detailDoc.version}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-bold text-[#164B82]">Số trang / Định dạng</dt>
                  <dd className="sm:col-span-2 tabular-nums text-[#102B46]">
                    {detailDoc.pageCount} trang · {detailDoc.format}
                  </dd>
                </div>
                <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-bold text-[#164B82]">Phạm vi nghiên cứu</dt>
                  <dd className="sm:col-span-2 font-semibold text-[#102B46]">
                    {detailDoc.researchScope}
                  </dd>
                </div>
                <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-bold text-[#164B82]">Mô tả nội dung</dt>
                  <dd className="sm:col-span-2 text-[#102B46]/90 leading-relaxed">
                    {detailDoc.description}
                  </dd>
                </div>
              </dl>

              <div className="bg-[#F7F6F2] border border-[#102B46]/20 p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#164B82]">
                  Trích dẫn học thuật chuẩn
                </p>
                <p className="mt-1.5 text-xs sm:text-[13px] text-[#102B46] leading-relaxed select-all">
                  {detailDoc.citationText}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleCopyCitation(detailDoc)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-[#F7F6F2] text-[#102B46] text-xs font-bold uppercase tracking-[0.06em] border border-[#102B46] cursor-pointer"
                >
                  {copiedCode === detailDoc.code ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#164B82]" aria-hidden="true" />
                      <span>Đã sao chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#164B82]" aria-hidden="true" />
                      <span>Sao chép trích dẫn</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = detailDoc;
                    setDetailDoc(null);
                    handleOpenReader(target, 1);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#164B82] hover:bg-[#102B46] text-white text-xs font-bold uppercase tracking-[0.06em] cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#D9A62E]" aria-hidden="true" />
                  <span>Mở trình đọc PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Trình đọc PDF tích hợp trong ứng dụng */}
      <PdfReaderModal
        documentItem={readerState?.document ?? null}
        initialPage={readerState?.page ?? 1}
        onClose={() => setReaderState(null)}
      />
    </div>
  );
};
