import PdfPage from './PdfPage';

type PreviewGridProps = {
  pages: number[];
  onSelect: (page: number) => void;
};

const PreviewGrid = ({ pages, onSelect }: PreviewGridProps) => (
  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
    {pages.map((page) => (
      <button
        key={page}
        type="button"
        onClick={() => onSelect(page)}
        className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-coral/50 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
        aria-label={`Open page ${page} in the reader`}
      >
        <PdfPage
          pageNumber={page}
          maxWidth={340}
          renderWhenVisible
          className="aspect-[17/22]"
          canvasClassName="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-2 right-2 rounded-full bg-ink/75 px-2 py-0.5 text-[10px] font-bold text-white">
          p. {page}
        </span>
        <span className="absolute inset-x-0 bottom-0 translate-y-full bg-coral/95 py-1.5 text-center text-[11px] font-bold uppercase tracking-widest text-white transition-transform duration-300 group-hover:translate-y-0">
          Open
        </span>
      </button>
    ))}
  </div>
);

export default PreviewGrid;
