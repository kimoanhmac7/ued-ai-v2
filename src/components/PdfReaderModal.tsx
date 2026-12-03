import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  List,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { loadPdfDocument } from '../utils/pdfClient';

export interface PdfQuickAnchor {
  id: string;
  label: string;
  pageRangeLabel: string;
  startPage: number;
  endPage: number;
}

export interface ReadablePdfDocument {
  code: string;
  title: string;
  shortTitle: string;
  legalDocument: string;
  pageCount: number;
  fileUrl: string;
  downloadFileName: string;
  quickAnchors: PdfQuickAnchor[];
  sampleNotice?: string;
}

interface PdfReaderModalProps {
  documentItem: ReadablePdfDocument | null;
  initialPage?: number;
  onClose: () => void;
}

const MIN_READER_ZOOM = 50;
const MAX_READER_ZOOM = 200;
const READER_ZOOM_STEP = 15;

export const PdfReaderModal: React.FC<PdfReaderModalProps> = ({
  documentItem,
  initialPage = 1,
  onClose,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [totalPages, setTotalPages] = useState<number>(documentItem?.pageCount ?? 1);
  const [currentPage, setCurrentPage] = useState<number>(initialPage);
  const [pageInput, setPageInput] = useState<string>(String(initialPage));
  const [zoomPercent, setZoomPercent] = useState<number>(100);
  const [showSidebar, setShowSidebar] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [loadingState, setLoadingState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Sync page when modal opens or initialPage changes
  useEffect(() => {
    if (!documentItem) return;
    const clamped = Math.max(1, Math.min(documentItem.pageCount, initialPage));
    setCurrentPage(clamped);
    setPageInput(String(clamped));
    setTotalPages(documentItem.pageCount);
    setZoomPercent(100);
    setShowSidebar(documentItem.quickAnchors.length > 0);
    setLoadingState('loading');
    setErrorMessage('');
  }, [documentItem, initialPage]);

  // Load PDF document
  useEffect(() => {
    if (!documentItem) {
      setPdfDoc(null);
      return;
    }

    let cancelled = false;
    setLoadingState('loading');

    loadPdfDocument(documentItem.fileUrl)
      .then((doc) => {
        if (cancelled) return;
        setPdfDoc(doc);
        setTotalPages(doc.numPages);
        setCurrentPage((prev) => Math.max(1, Math.min(doc.numPages, prev)));
      })
      .catch(() => {
        if (cancelled) return;
        setLoadingState('error');
        setErrorMessage('Không thể khởi tạo trình đọc PDF. Bạn có thể tải trực tiếp file PDF gốc.');
      });

    return () => {
      cancelled = true;
    };
  }, [documentItem]);

  // Render current page onto canvas
  useEffect(() => {
    if (!pdfDoc || !documentItem) return;

    let cancelled = false;
    let renderTask: RenderTask | null = null;

    async function renderPage() {
      const canvas = canvasRef.current;
      if (!canvas || !pdfDoc) return;

      setLoadingState('loading');
      try {
        const page = await pdfDoc.getPage(currentPage);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        // Base comfortable reading width ~780px at 100%, scaled by zoomPercent
        const responsiveTargetWidth = Math.min(780, Math.max(320, window.innerWidth - 120));
        const baseScale = responsiveTargetWidth / baseViewport.width;
        const displayScale = baseScale * (zoomPercent / 100);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const cssViewport = page.getViewport({ scale: displayScale });
        const renderViewport = page.getViewport({ scale: displayScale * dpr });

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${Math.floor(cssViewport.width)}px`;
        canvas.style.height = `${Math.floor(cssViewport.height)}px`;

        renderTask = page.render({
          canvas,
          viewport: renderViewport,
        });

        await renderTask.promise;
        if (!cancelled) {
          setLoadingState('ready');
        }
      } catch (err) {
        if (
          !cancelled &&
          !(err instanceof Error && err.name === 'RenderingCancelledException')
        ) {
          setLoadingState('error');
          setErrorMessage('Đã xảy ra lỗi khi hiển thị trang tài liệu.');
        }
      }
    }

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, documentItem, currentPage, zoomPercent]);

  // Keep pageInput synchronized with currentPage
  useEffect(() => {
    setPageInput(String(currentPage));
  }, [currentPage]);

  // Listen to browser fullscreen exit
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const goToPage = useCallback(
    (pageNum: number) => {
      const clamped = Math.max(1, Math.min(totalPages, pageNum));
      setCurrentPage(clamped);
    },
    [totalPages]
  );

  // Keyboard shortcuts
  useEffect(() => {
    if (!documentItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA');

      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
        return;
      }

      if (isInput) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPage(currentPage - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToPage(currentPage + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [documentItem, currentPage, goToPage, onClose]);

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;

    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Fallback: expand reader container to full viewport
      setIsFullscreen((prev) => !prev);
    }
  };

  const handlePageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number.parseInt(pageInput, 10);
    if (!Number.isNaN(parsed)) {
      goToPage(parsed);
    } else {
      setPageInput(String(currentPage));
    }
  };

  if (!documentItem) return null;

  const activeAnchor = documentItem.quickAnchors.find(
    (a) => currentPage >= a.startPage && currentPage <= a.endPage
  );

  return (
    <div
      className="fixed inset-0 z-[90] bg-[#102B46]/80 flex items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Trình đọc tài liệu ${documentItem.title}`}
      onClick={onClose}
    >
      <div
        ref={containerRef}
        onClick={(e) => e.stopPropagation()}
        className={`bg-white flex flex-col border border-[#102B46] shadow-[0_24px_60px_rgba(16,43,70,0.45)] overflow-hidden ${
          isFullscreen
            ? 'w-full h-full max-w-none max-h-none'
            : 'w-full h-full sm:w-[96vw] sm:h-[92vh] sm:max-w-[1400px]'
        }`}
      >
        {/* Top Header */}
        <div className="bg-[#102B46] text-white px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-3 border-b-2 border-[#D9A62E] shrink-0">
          <div className="min-w-0 flex items-center gap-3">
            <span className="px-2 py-0.5 bg-[#D9A62E] text-[#102B46] text-[11px] font-extrabold tracking-[0.1em] uppercase shrink-0">
              {documentItem.code}
            </span>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-white truncate">
                {documentItem.shortTitle}
              </h3>
              <p className="text-[11px] text-white/75 truncate">
                {documentItem.legalDocument}
                {documentItem.sampleNotice ? ` · ${documentItem.sampleNotice}` : ''} ·{' '}
                {totalPages} trang
                {activeAnchor ? ` · Đang xem: ${activeAnchor.label}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={documentItem.fileUrl}
              download={documentItem.downloadFileName}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-[#164B82] hover:bg-[#1e5fa3] text-white text-[11px] font-bold uppercase tracking-[0.06em] border border-white/20 transition-colors"
              title="Tải file PDF gốc"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Tải PDF</span>
            </a>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex items-center justify-center w-8 h-8 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              title={isFullscreen ? 'Thu gọn cửa sổ đọc' : 'Mở toàn màn hình'}
              aria-label={isFullscreen ? 'Thu gọn cửa sổ đọc' : 'Mở toàn màn hình'}
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center w-8 h-8 bg-[#D71920]/85 hover:bg-[#D71920] text-white transition-colors cursor-pointer"
              title="Đóng trình đọc tài liệu"
              aria-label="Đóng trình đọc tài liệu"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Control Toolbar */}
        <div className="bg-[#F7F6F2] border-b border-[#102B46]/15 px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            {documentItem.quickAnchors.length > 0 && (
              <button
                type="button"
                onClick={() => setShowSidebar((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] border transition-colors cursor-pointer ${
                  showSidebar
                    ? 'bg-[#164B82] text-white border-[#164B82]'
                    : 'bg-white text-[#102B46] border-[#102B46]/25 hover:border-[#164B82]'
                }`}
              >
                <List className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Mục lục nhanh</span>
              </button>
            )}
          </div>

          {/* Page Navigation */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage <= 1}
              className="w-8 h-8 flex items-center justify-center bg-white border border-[#102B46]/25 text-[#102B46] hover:bg-[#164B82] hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              title="Trang trước"
              aria-label="Trang trước"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <form onSubmit={handlePageSubmit} className="flex items-center gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#102B46]/70 hidden sm:inline">
                Trang
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value)}
                onBlur={() => {
                  const parsed = Number.parseInt(pageInput, 10);
                  if (!Number.isNaN(parsed)) {
                    goToPage(parsed);
                  } else {
                    setPageInput(String(currentPage));
                  }
                }}
                aria-label="Số trang hiện tại"
                className="w-12 h-8 text-center text-xs font-bold tabular-nums bg-white border border-[#102B46]/30 text-[#102B46] focus:outline-2 focus:outline-[#164B82]"
              />
              <span className="text-xs font-bold tabular-nums text-[#102B46]/75">
                / {totalPages}
              </span>
            </form>

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className="w-8 h-8 flex items-center justify-center bg-white border border-[#102B46]/25 text-[#102B46] hover:bg-[#164B82] hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              title="Trang sau"
              aria-label="Trang sau"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() =>
                setZoomPercent((prev) => Math.max(MIN_READER_ZOOM, prev - READER_ZOOM_STEP))
              }
              disabled={zoomPercent <= MIN_READER_ZOOM}
              className="w-8 h-8 flex items-center justify-center bg-white border border-[#102B46]/25 text-[#102B46] hover:bg-[#164B82] hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              title="Thu nhỏ trang PDF"
              aria-label="Thu nhỏ trang PDF"
            >
              <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <span className="min-w-[50px] h-8 px-2 flex items-center justify-center bg-white border border-[#102B46]/25 text-xs font-bold tabular-nums text-[#102B46]">
              {zoomPercent}%
            </span>

            <button
              type="button"
              onClick={() =>
                setZoomPercent((prev) => Math.min(MAX_READER_ZOOM, prev + READER_ZOOM_STEP))
              }
              disabled={zoomPercent >= MAX_READER_ZOOM}
              className="w-8 h-8 flex items-center justify-center bg-white border border-[#102B46]/25 text-[#102B46] hover:bg-[#164B82] hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              title="Phóng to trang PDF"
              aria-label="Phóng to trang PDF"
            >
              <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setZoomPercent(100)}
              disabled={zoomPercent === 100}
              className="w-8 h-8 flex items-center justify-center bg-white border border-[#102B46]/25 text-[#164B82] hover:bg-[#164B82] hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              title="Khôi phục tỷ lệ 100%"
              aria-label="Khôi phục tỷ lệ 100%"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main Workspace */}
        <div className="flex-1 flex min-h-0 overflow-hidden bg-[#1D2D3E]">
          {/* Quick Content Jump Sidebar */}
          {showSidebar && documentItem.quickAnchors.length > 0 && (
            <aside className="w-64 sm:w-72 bg-white border-r border-[#102B46]/20 flex flex-col shrink-0 overflow-y-auto">
              <div className="px-4 py-3 bg-[#164B82] text-white border-b border-[#102B46]/15">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#D9A62E]">
                  TRUY CẬP NHANH THEO NỘI DUNG
                </p>
                <p className="mt-0.5 text-xs font-semibold text-white">
                  {documentItem.code} · {documentItem.quickAnchors.length} mục trọng tâm
                </p>
              </div>

              <div className="p-2.5 space-y-1.5">
                {documentItem.quickAnchors.map((anchor) => {
                  const isActive =
                    currentPage >= anchor.startPage && currentPage <= anchor.endPage;
                  return (
                    <button
                      key={anchor.id}
                      type="button"
                      onClick={() => goToPage(anchor.startPage)}
                      className={`w-full text-left px-3 py-2.5 border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#164B82] text-white border-[#102B46]'
                          : 'bg-[#F7F6F2] text-[#102B46] border-[#102B46]/15 hover:border-[#164B82] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12.5px] font-bold leading-snug">
                          {anchor.label}
                        </span>
                        <span
                          className={`text-[10.5px] font-extrabold tabular-nums shrink-0 px-1.5 py-0.5 ${
                            isActive
                              ? 'bg-[#D9A62E] text-[#102B46]'
                              : 'bg-[#102B46]/10 text-[#164B82]'
                          }`}
                        >
                          {anchor.pageRangeLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-auto p-3 border-t border-[#102B46]/12 bg-[#F7F6F2] text-[11px] text-[#102B46]/75 leading-relaxed">
                Sử dụng phím mũi tên trái / phải để chuyển trang nhanh khi đọc văn bản gốc.
              </div>
            </aside>
          )}

          {/* PDF Canvas Viewport */}
          <div className="flex-1 overflow-auto p-4 sm:p-6 flex flex-col items-center">
            {loadingState === 'error' ? (
              <div className="w-full max-w-3xl bg-white border-2 border-[#102B46] p-6 text-center space-y-4">
                <p className="text-sm font-bold text-[#D71920]">{errorMessage}</p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={documentItem.fileUrl}
                    download={documentItem.downloadFileName}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#164B82] text-white text-xs font-bold uppercase tracking-[0.08em]"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Tải PDF gốc ({documentItem.code})</span>
                  </a>
                </div>
                <div className="pt-2 border-t border-[#102B46]/12">
                  <iframe
                    src={`${documentItem.fileUrl}#page=${currentPage}`}
                    title={documentItem.title}
                    className="w-full h-[65vh] border border-[#102B46]/20"
                  />
                </div>
              </div>
            ) : (
              <div className="relative inline-block shadow-[0_14px_38px_rgba(0,0,0,0.45)] bg-white border border-[#102B46]">
                {loadingState === 'loading' && (
                  <div className="absolute inset-0 z-10 bg-white/80 flex flex-col items-center justify-center">
                    <div className="w-8 h-8 border-2 border-[#164B82] border-t-[#D9A62E] rounded-full animate-spin" />
                    <p className="mt-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#102B46]">
                      Đang tải trang {currentPage}...
                    </p>
                  </div>
                )}
                <canvas ref={canvasRef} className="block bg-white" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
