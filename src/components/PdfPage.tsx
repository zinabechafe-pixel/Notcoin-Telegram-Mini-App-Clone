import { useEffect, useRef, useState } from 'react';
import { getPdf, renderPageToCanvas } from '../lib/pdf';

type PdfPageProps = {
  pageNumber: number;
  /** Rendered width of the page bitmap in CSS pixels. */
  maxWidth?: number;
  className?: string;
  canvasClassName?: string;
  canvasRef?: React.MutableRefObject<HTMLCanvasElement | null>;
  /** Defer rendering until the page scrolls into view (used by the preview grid). */
  renderWhenVisible?: boolean;
};

type RenderState = 'idle' | 'loading' | 'ready' | 'error';

const PdfPage = ({
  pageNumber,
  maxWidth = 900,
  className = '',
  canvasClassName = '',
  canvasRef,
  renderWhenVisible = false,
}: PdfPageProps) => {
  const localCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<RenderState>('idle');
  const [visible, setVisible] = useState(!renderWhenVisible);

  useEffect(() => {
    if (visible || !renderWhenVisible) return;
    const element = wrapperRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
        }
      },
      { rootMargin: '400px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [renderWhenVisible, visible]);

  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef?.current ?? localCanvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    setState('loading');

    (async () => {
      try {
        const pdf = await getPdf();
        if (cancelled) return;
        await renderPageToCanvas(pdf, pageNumber, canvas, maxWidth);
        if (!cancelled) setState('ready');
      } catch {
        if (!cancelled) setState('error');
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [visible, pageNumber, maxWidth, canvasRef]);

  return (
    <div
      ref={wrapperRef}
      data-render-state={state}
      aria-busy={state !== 'ready'}
      className={`relative aspect-[17/22] w-full overflow-hidden bg-white ${className}`}
    >
      <canvas
        ref={canvasRef ?? localCanvasRef}
        className={`h-full w-full transition-opacity duration-300 ${
          state === 'ready' ? 'opacity-100' : 'opacity-0'
        } ${canvasClassName}`}
        aria-label={`Little Wonders coloring book page ${pageNumber}`}
      />
      {state !== 'ready' && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-white via-[#fff8ef] to-[#f6efff]">
          {state === 'error' ? (
            <span className="px-4 text-center text-xs font-semibold text-ink/50">
              Page {pageNumber} could not be previewed — download the PDF to view it.
            </span>
          ) : (
            <span className="flex flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/35">
              <span className="h-6 w-6 animate-spin rounded-full border-2 border-ink/15 border-t-coral" />
              Loading
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default PdfPage;
