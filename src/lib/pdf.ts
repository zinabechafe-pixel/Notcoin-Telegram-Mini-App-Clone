import * as pdfjsLib from 'pdfjs-dist';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

export const BOOK_PDF_FILE = 'little-wonders-magical-creatures-coloring-book.pdf';
export const BOOK_PDF_URL = `${import.meta.env.BASE_URL}${BOOK_PDF_FILE}`;

/** First illustration page and the stride: front matter is pages 1-5. */
export const FIRST_SCENE_PAGE = 6;
export const SCENE_COUNT = 40;

export const SCENE_PAGES: number[] = Array.from(
  { length: SCENE_COUNT },
  (_, index) => FIRST_SCENE_PAGE + index * 2,
);

let pdfPromise: Promise<PDFDocumentProxy> | null = null;

export function getPdf(): Promise<PDFDocumentProxy> {
  if (!pdfPromise) {
    pdfPromise = pdfjsLib.getDocument({ url: BOOK_PDF_URL, isEvalSupported: false }).promise;
  }
  return pdfPromise;
}

// pdf.js refuses concurrent renders on the same canvas, so renders per canvas are chained.
const canvasQueues = new WeakMap<HTMLCanvasElement, Promise<void>>();

async function drawPage(
  pdf: PDFDocumentProxy,
  pageNumber: number,
  canvas: HTMLCanvasElement,
  maxWidth: number,
): Promise<void> {
  const page = await pdf.getPage(pageNumber);
  const base = page.getViewport({ scale: 1 });
  const cssScale = Math.min(maxWidth / base.width, 3);
  const viewport = page.getViewport({ scale: cssScale });
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.floor(viewport.width * dpr);
  canvas.height = Math.floor(viewport.height * dpr);

  const context = canvas.getContext('2d');
  if (!context) {
    throw new Error('Canvas 2D context unavailable');
  }

  await page.render({
    canvasContext: context,
    viewport,
    transform: dpr === 1 ? undefined : [dpr, 0, 0, dpr, 0, 0],
  }).promise;
  page.cleanup();
}

export function renderPageToCanvas(
  pdf: PDFDocumentProxy,
  pageNumber: number,
  canvas: HTMLCanvasElement,
  maxWidth = 900,
): Promise<void> {
  const previous = canvasQueues.get(canvas) ?? Promise.resolve();
  const next = previous
    .catch(() => undefined)
    .then(() => drawPage(pdf, pageNumber, canvas, maxWidth));
  canvasQueues.set(canvas, next);
  return next;
}
