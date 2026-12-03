import React, { useEffect, useRef, useState } from 'react';
import type { RenderTask } from 'pdfjs-dist';
import { FileText } from 'lucide-react';
import { KnowledgeDocument } from '../data/knowledgeRepository';
import { loadPdfDocument } from '../utils/pdfClient';

interface PdfCoverThumbnailProps {
  documentItem: KnowledgeDocument;
  onClick?: () => void;
}

export const PdfCoverThumbnail: React.FC<PdfCoverThumbnailProps> = ({
  documentItem,
  onClick,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    let renderTask: RenderTask | null = null;

    async function renderCoverPage() {
      setStatus('loading');
      try {
        const pdfDoc = await loadPdfDocument(documentItem.fileUrl);
        if (cancelled) return;

        const page = await pdfDoc.getPage(1);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const targetWidth = 260;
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
          setStatus('ready');
        }
      } catch (err) {
        if (
          !cancelled &&
          !(err instanceof Error && err.name === 'RenderingCancelledException')
        ) {
          setStatus('error');
        }
      }
    }

    renderCoverPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [documentItem.fileUrl]);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative w-full aspect-[210/297] bg-white border-2 border-[#102B46] shadow-[0_6px_16px_rgba(16,43,70,0.16)] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B82]"
      title={`Mở ${documentItem.title} tại trang 1`}
      aria-label={`Xem trang bìa và mở ${documentItem.title}`}
    >
      {/* Canvas rendered directly from Page 1 of the attached PDF */}
      <canvas
        ref={canvasRef}
        className={`w-full h-full object-contain block transition-transform duration-200 group-hover:scale-[1.015] ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Loading State */}
      {status === 'loading' && (
        <div className="absolute inset-0 bg-[#F7F6F2] flex flex-col items-center justify-center p-4 text-center">
          <div className="w-8 h-8 border-2 border-[#164B82] border-t-[#D9A62E] rounded-full animate-spin" />
          <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[#164B82]">
            Đang tải trang bìa {documentItem.code}
          </p>
        </div>
      )}

      {/* Fallback if PDF cover fails to render */}
      {status === 'error' && (
        <div className="absolute inset-0 bg-[#102B46] text-white flex flex-col items-center justify-center p-4 text-center">
          <FileText className="w-10 h-10 text-[#D9A62E]" strokeWidth={1.6} />
          <p className="mt-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#D9A62E]">
            {documentItem.code} · {documentItem.pageCount} TRANG
          </p>
          <p className="mt-1.5 text-[11px] text-white/85 leading-snug">
            {documentItem.shortTitle}
          </p>
        </div>
      )}

      {/* Subtle corner badge showing code + page count */}
      <div className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#102B46]/92 text-[#D9A62E] text-[10px] font-extrabold uppercase tracking-[0.12em] border border-[#D9A62E]/60">
        {documentItem.code} · {documentItem.pageCount} TRANG
      </div>

      {/* Hover action bar */}
      <div className="absolute inset-x-0 bottom-0 bg-[#164B82]/95 text-white px-3 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-center translate-y-full group-hover:translate-y-0 transition-transform duration-150">
        Đọc bản gốc PDF →
      </div>
    </button>
  );
};
