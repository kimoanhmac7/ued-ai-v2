import * as pdfjsLib from 'pdfjs-dist';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const documentCache = new Map<string, Promise<PDFDocumentProxy>>();

export function loadPdfDocument(fileUrl: string): Promise<PDFDocumentProxy> {
  const existing = documentCache.get(fileUrl);
  if (existing) {
    return existing;
  }

  const loadingTask = pdfjsLib.getDocument({
    url: fileUrl,
    disableAutoFetch: false,
    disableStream: false,
  });

  const promise = loadingTask.promise.catch((err) => {
    documentCache.delete(fileUrl);
    throw err;
  });

  documentCache.set(fileUrl, promise);
  return promise;
}

export { pdfjsLib };
