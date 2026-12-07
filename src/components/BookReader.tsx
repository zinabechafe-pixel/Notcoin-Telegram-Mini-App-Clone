import { useCallback, useEffect, useRef, useState } from 'react';
import PdfPage from './PdfPage';
import { BOOK_PDF_FILE, BOOK_PDF_URL } from '../lib/pdf';

type BookReaderProps = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

const BookReader = ({ page, totalPages, onChange }: BookReaderProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [notice, setNotice] = useState('');

  const goTo = useCallback(
    (next: number) => onChange(Math.min(Math.max(next, 1), totalPages)),
    [onChange, totalPages],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (event.key === 'ArrowRight') goTo(page + 1);
      if (event.key === 'ArrowLeft') goTo(page - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goTo, page]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 6000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handlePrint = () => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.width) {
      setNotice('This page is still loading — try again in a moment.');
      return;
    }
    const dataUrl = canvas.toDataURL('image/png');
    const printWindow = window.open('', '_blank', 'width=900,height=1100');
    if (!printWindow) {
      setNotice('Allow pop-ups to print this page, or download the PDF and print from there.');
      return;
    }
    printWindow.document.open();
    printWindow.document.write(
      `<!doctype html><html><head><title>Little Wonders — page ${page}</title>` +
        '<style>@page{margin:0}html,body{margin:0;background:#fff}img{display:block;width:100%}</style>' +
        `</head><body><img src="${dataUrl}" alt="Little Wonders page ${page}" ` +
        'onload="window.focus();window.print();" /></body></html>',
    );
    printWindow.document.close();
    setNotice(`Print dialog opened for page ${page}.`);
  };

  const isFrontMatter = page < 6;
  const isColoringPage = page >= 6 && page % 2 === 0;
  const pageKind = isFrontMatter ? 'Front matter' : isColoringPage ? 'Coloring page' : 'Blank back';

  return (
    <div id="reader" className="scroll-mt-24">
      <div className="rounded-[2rem] border border-ink/10 bg-white p-4 shadow-[0_30px_70px_-40px_rgba(46,33,64,0.45)] sm:p-6">
        <div className="relative">
          <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-ink/10 bg-white">
            <PdfPage
              pageNumber={page}
              maxWidth={1100}
              canvasRef={canvasRef}
              className="aspect-[17/22]"
            />
          </div>

          <button
            type="button"
            onClick={() => goTo(page - 1)}
            disabled={page <= 1}
            aria-label="Previous page"
            className="absolute left-1 top-1/2 -translate-y-1/2 rounded-full bg-white/95 px-3 py-3 text-lg font-bold text-ink shadow-lg transition hover:bg-coral hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:-left-4"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => goTo(page + 1)}
            disabled={page >= totalPages}
            aria-label="Next page"
            className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-white/95 px-3 py-3 text-lg font-bold text-ink shadow-lg transition hover:bg-coral hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:-right-4"
          >
            ›
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-lavender/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-ink/70">
              {pageKind}
            </span>
            <label className="flex items-center gap-2 text-sm font-semibold text-ink/70">
              Page
              <input
                type="number"
                min={1}
                max={totalPages}
                value={page}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  if (Number.isFinite(next)) goTo(next);
                }}
                className="w-16 rounded-lg border border-ink/15 bg-cream px-2 py-1 text-center text-sm font-bold text-ink outline-none focus:border-coral"
                aria-label="Page number"
              />
              <span className="text-ink/40">of {totalPages}</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white transition hover:bg-ink/85"
            >
              Print this page
            </button>
            <a
              href={BOOK_PDF_URL}
              download={BOOK_PDF_FILE}
              className="rounded-full border border-ink/15 px-5 py-2.5 text-sm font-bold text-ink transition hover:border-ink/40 hover:bg-cream"
            >
              Download PDF
            </a>
          </div>
        </div>

        <input
          type="range"
          min={1}
          max={totalPages}
          value={page}
          onChange={(event) => goTo(Number(event.target.value))}
          aria-label="Browse pages"
          className="mt-4 w-full accent-coral"
        />

        {notice && (
          <p className="mt-2 text-center text-xs font-semibold text-ink/60" role="status">
            {notice}
          </p>
        )}
      </div>
    </div>
  );
};

export default BookReader;
