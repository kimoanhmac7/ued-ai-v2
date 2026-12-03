import React, { useEffect, useRef, useState } from 'react';
import type { RenderTask } from 'pdfjs-dist';
import { BookOpen, Building2, FileText, Layers } from 'lucide-react';
import { TextbookItem } from '../data/textbookData';
import { loadPdfDocument } from '../utils/pdfClient';

interface ReferenceTextbookCardProps {
  textbook: TextbookItem;
  onReadBook: (textbook: TextbookItem) => void;
}

export const ReferenceTextbookCard: React.FC<ReferenceTextbookCardProps> = ({
  textbook,
  onReadBook,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [coverStatus, setCoverStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    let renderTask: RenderTask | null = null;

    async function renderCover() {
      setCoverStatus('loading');
      try {
        const pdfDoc = await loadPdfDocument(textbook.fileUrl);
        if (cancelled) return;

        const page = await pdfDoc.getPage(1);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const targetWidth = 240;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const scale = (targetWidth / baseViewport.width) * dpr;
        const viewport = page.getViewport({ scale });

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        renderTask = page.render({
          canvas,
          viewport,
        });

        await renderTask.promise;
        if (!cancelled) {
          setCoverStatus('ready');
        }
      } catch (err) {
        if (
          !cancelled &&
          !(err instanceof Error && err.name === 'RenderingCancelledException')
        ) {
          setCoverStatus('error');
        }
      }
    }

    renderCover();

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [textbook.fileUrl]);

  const isTinHoc = textbook.subjectId === 'tin-hoc';

  return (
    <section
      aria-label="Sách giáo khoa tham khảo"
      className="bg-white border border-[#102B46]/15 rounded-xl p-5 sm:p-8 shadow-[0_2px_14px_rgba(16,43,70,0.04)]"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#102B46]/10">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold uppercase tracking-[0.03em] text-[#102B46]">
              Sách giáo khoa tham khảo
            </h2>
            <p className="mt-1 text-xs text-[#102B46]/70">
              Hiển thị sách giáo khoa tương ứng với môn {isTinHoc ? 'Tin học' : 'Công nghệ'} · Lớp{' '}
              {textbook.grade}
            </p>
          </div>
          <span className="text-xs font-semibold text-[#102B46]/70 tabular-nums">
            {textbook.sampleNotice} · {textbook.pageCount} trang
          </span>
        </div>

        {/* Pastel Textbook Card */}
        <article
          className={`mt-5 rounded-2xl border p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 ${
            isTinHoc
              ? 'bg-[#E7F1FF] border-[#9BC1F7] shadow-[0_6px_18px_rgba(22,75,130,0.1)] hover:shadow-[0_10px_24px_rgba(22,75,130,0.16)]'
              : 'bg-[#FFF3D9] border-[#EAC066] shadow-[0_6px_18px_rgba(180,130,22,0.12)] hover:shadow-[0_10px_24px_rgba(180,130,22,0.18)]'
          }`}
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-5">
            {/* Bìa sách gốc trích xuất từ trang 1 file PDF */}
            <button
              type="button"
              onClick={() => onReadBook(textbook)}
              className="group relative w-[144px] sm:w-[152px] aspect-[210/297] shrink-0 rounded-xl overflow-hidden bg-white border border-[#102B46]/20 shadow-[0_6px_16px_rgba(16,43,70,0.14)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B82]"
              aria-label={`Xem bìa và đọc sách ${textbook.title}`}
              title={`Mở ${textbook.title}`}
            >
              <canvas
                ref={canvasRef}
                className={`w-full h-full object-contain block transition-transform duration-200 group-hover:scale-[1.02] ${
                  coverStatus === 'ready' ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {coverStatus === 'loading' && (
                <div className="absolute inset-0 bg-[#F7F6F2] flex flex-col items-center justify-center p-3 text-center">
                  <div className="w-6 h-6 border-2 border-[#164B82] border-t-[#D9A62E] rounded-full animate-spin" />
                  <span className="mt-2 text-[11px] font-semibold text-[#164B82]">
                    Đang tải bìa...
                  </span>
                </div>
              )}

              {coverStatus === 'error' && (
                <div className="absolute inset-0 bg-[#102B46] text-white flex flex-col items-center justify-center p-3 text-center">
                  <FileText className="w-8 h-8 text-[#D9A62E]" strokeWidth={1.7} />
                  <span className="mt-2 text-xs font-bold">{textbook.title}</span>
                  <span className="mt-1 text-[10.5px] text-white/75">
                    {textbook.sampleNotice}
                  </span>
                </div>
              )}
            </button>

            {/* Thông tin sách giáo khoa */}
            <div className="flex-1 min-w-0 flex flex-col justify-between text-center sm:text-left">
              <div>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs font-semibold text-[#164B82]">
                  <span>{textbook.sampleNotice}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{textbook.pageCount} trang từ PDF gốc</span>
                </div>

                <h3 className="mt-1.5 text-lg sm:text-xl font-extrabold text-[#102B46] leading-snug">
                  {textbook.title}
                </h3>

                <dl className="mt-3 space-y-1.5 text-[13px] text-[#102B46]/85">
                  <div className="flex items-start justify-center sm:justify-start gap-2">
                    <Layers
                      className="w-4 h-4 text-[#164B82] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="inline font-semibold text-[#102B46]">Bộ sách: </dt>
                      <dd className="inline">{textbook.series}</dd>
                    </div>
                  </div>
                  <div className="flex items-start justify-center sm:justify-start gap-2">
                    <Building2
                      className="w-4 h-4 text-[#164B82] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="inline font-semibold text-[#102B46]">Nhà xuất bản: </dt>
                      <dd className="inline">{textbook.publisher}</dd>
                    </div>
                  </div>
                </dl>

                <p className="mt-2.5 text-xs text-[#102B46]/70 leading-relaxed">
                  Tài liệu đính kèm là bản đọc thử ({textbook.pageCount} trang đầu). Toàn bộ nội
                  dung hiển thị trực tiếp từ file PDF gốc.
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#102B46]/12 flex flex-wrap items-center justify-center sm:justify-between gap-3">
                <span className="text-xs font-medium text-[#102B46]/70">
                  Môn {isTinHoc ? 'Tin học' : 'Công nghệ'} · Lớp {textbook.grade}
                </span>

                <button
                  type="button"
                  onClick={() => onReadBook(textbook)}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-[13px] font-bold transition-colors cursor-pointer shadow-sm ${
                    isTinHoc
                      ? 'bg-[#164B82] hover:bg-[#102B46] text-white'
                      : 'bg-[#102B46] hover:bg-[#164B82] text-white'
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-[#D9A62E]" aria-hidden="true" />
                  <span>Đọc sách</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
