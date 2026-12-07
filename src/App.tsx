import { useState } from 'react';
import BookReader from './components/BookReader';
import PdfPage from './components/PdfPage';
import PreviewGrid from './components/PreviewGrid';
import { BOOK_PDF_FILE, BOOK_PDF_URL, SCENE_PAGES } from './lib/pdf';

const TOTAL_PAGES = 85;

const facts = [
  { value: '84', label: 'printable pages' },
  { value: '40', label: 'magical scenes' },
  { value: '4–8', label: 'years old' },
  { value: '8.5×11', label: 'US Letter in' },
];

const inside = [
  {
    icon: '🖍️',
    title: 'One scene per page',
    body: 'Every magical friend gets a full page of their own, with a friendly caption to read aloud before the coloring begins.',
  },
  {
    icon: '✨',
    title: 'Blank back on every sheet',
    body: 'Each picture has an empty reverse side, so markers, crayons and paint never bleed through onto the next drawing.',
  },
  {
    icon: '🖨️',
    title: 'Print it again and again',
    body: 'The PDF is yours to reprint — one copy for the kitchen table, one for the car, one more because someone spilled juice.',
  },
  {
    icon: '🌈',
    title: 'Drawn for small hands',
    body: 'Bold outlines and big friendly shapes designed for ages 4–8, from unicorns and fairies to dragons and cosy cottages.',
  },
];

const steps = [
  { step: '01', title: 'Download', body: 'Grab the 84-page PDF straight to your phone or computer.' },
  { step: '02', title: 'Print', body: 'Print all of it or just the page your little artist is asking for.' },
  { step: '03', title: 'Color', body: 'Crayons out, imagination on. Share the finished masterpiece.' },
];

const App = () => {
  const [page, setPage] = useState(2);

  const openPage = (nextPage: number) => {
    setPage(nextPage);
    window.setTimeout(() => {
      document.getElementById('reader')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-cream/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#top" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-base font-black text-cream">
              A
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight">AMAiAS</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-ink/70 md:flex">
            <a className="transition hover:text-coral" href="#inside">Inside the book</a>
            <a className="transition hover:text-coral" href="#reader">Read it</a>
            <a className="transition hover:text-coral" href="#preview">Preview</a>
          </nav>
          <a
            href={BOOK_PDF_URL}
            download={BOOK_PDF_FILE}
            className="rounded-full bg-coral px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-coral/90"
          >
            Get the PDF
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-lavender/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 top-40 h-80 w-80 rounded-full bg-sun/30 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-ink/60">
                <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                AMAiAS · Digital printable
              </p>
              <h1 className="mt-5 font-display text-5xl font-black leading-[1.03] tracking-tight sm:text-6xl">
                Little Wonders
              </h1>
              <p className="mt-2 font-display text-2xl font-bold text-ink/75 sm:text-3xl">
                Magical Creatures Coloring Book
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
                Forty hand-drawn magical friends — unicorns, fairies, dragons and cosy snow
                cottages — waiting for a little artist with a big imagination. One picture per
                page, a blank back on every sheet, and a PDF you can print as often as you like.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#reader"
                  className="rounded-full bg-ink px-6 py-3 text-sm font-bold text-white shadow-lg shadow-ink/20 transition hover:bg-ink/90"
                >
                  Flip through the book
                </a>
                <a
                  href={BOOK_PDF_URL}
                  download={BOOK_PDF_FILE}
                  className="rounded-full border border-ink/20 bg-white px-6 py-3 text-sm font-bold text-ink transition hover:border-ink/40 hover:bg-cream"
                >
                  Download the PDF
                </a>
              </div>

              <p className="mt-4 text-xs font-semibold text-ink/45">
                Written and illustrated by AminaEL Maouloue · First edition, 2026
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-0 -rotate-3 rounded-[2rem] bg-lavender/30" />
              <div className="absolute inset-0 rotate-2 rounded-[2rem] bg-sun/40" />
              <div className="relative overflow-hidden rounded-[1.6rem] border border-ink/10 bg-white shadow-[0_35px_70px_-30px_rgba(46,33,64,0.5)]">
                <PdfPage pageNumber={2} maxWidth={760} className="aspect-[17/22]" />
              </div>
              <p className="mt-4 text-center text-xs font-semibold text-ink/45">
                Real page from the printable file — rendered live in your browser
              </p>
            </div>
          </div>

          <div className="relative mx-auto max-w-6xl px-5 pb-12">
            <dl className="grid grid-cols-2 gap-3 rounded-3xl border border-ink/10 bg-white/80 p-4 sm:grid-cols-4">
              {facts.map((fact) => (
                <div key={fact.label} className="rounded-2xl px-3 py-4 text-center">
                  <dt className="font-display text-2xl font-black text-ink">{fact.value}</dt>
                  <dd className="mt-1 text-[11px] font-bold uppercase tracking-[0.15em] text-ink/50">
                    {fact.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="inside" className="scroll-mt-24 border-y border-ink/10 bg-white/60 py-16">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-display text-3xl font-black tracking-tight sm:text-4xl">
              Inside the book
            </h2>
            <p className="mt-3 max-w-2xl text-ink/70">
              A printable made to survive real life with small children: bold lines, generous
              space, and no wasted paper.
            </p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {inside.map((item) => (
                <article
                  key={item.title}
                  className="rounded-3xl border border-ink/10 bg-cream p-6 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span className="text-2xl" aria-hidden="true">{item.icon}</span>
                  <h3 className="mt-3 font-display text-xl font-extrabold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-black tracking-tight sm:text-4xl">
                  Flip through the book
                </h2>
                <p className="mt-3 max-w-2xl text-ink/70">
                  All {TOTAL_PAGES} pages of the actual PDF. Use the arrows, the slider or your
                  keyboard, then print just the page you want.
                </p>
              </div>
              <p className="rounded-full bg-lavender/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-ink/60">
                Live PDF preview
              </p>
            </div>
            <div className="mt-8">
              <BookReader page={page} totalPages={TOTAL_PAGES} onChange={setPage} />
            </div>
          </div>
        </section>

        <section id="preview" className="scroll-mt-24 border-y border-ink/10 bg-white/60 py-16">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-display text-3xl font-black tracking-tight sm:text-4xl">
              Meet the magical creatures
            </h2>
            <p className="mt-3 max-w-2xl text-ink/70">
              Every coloring page in the book. Tap any picture to open it in the reader.
            </p>
            <div className="mt-8">
              <PreviewGrid pages={SCENE_PAGES} onSelect={openPage} />
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-display text-3xl font-black tracking-tight sm:text-4xl">
              How it works
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {steps.map((item) => (
                <div key={item.step} className="rounded-3xl border border-ink/10 bg-white p-6">
                  <span className="font-display text-sm font-black tracking-[0.2em] text-coral">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-extrabold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center gap-4 rounded-[2rem] bg-ink px-6 py-12 text-center text-cream">
              <h2 className="font-display text-3xl font-black sm:text-4xl">
                Ready when the crayons are
              </h2>
              <p className="max-w-xl text-sm text-cream/70 sm:text-base">
                Download the full 84-page printable — {BOOK_PDF_FILE}.
              </p>
              <a
                href={BOOK_PDF_URL}
                download={BOOK_PDF_FILE}
                className="rounded-full bg-coral px-7 py-3 text-sm font-bold text-white transition hover:bg-coral/90"
              >
                Download the coloring book
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink/10 bg-white/60 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 text-sm text-ink/60 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-base font-extrabold text-ink">AMAiAS · Little Wonders</p>
            <p className="mt-1 text-xs">
              © 2026 AminaEL Maouloue. Personal use only — no part of this book may be copied,
              reproduced or distributed without written permission.
            </p>
          </div>
          <a
            href={BOOK_PDF_URL}
            download={BOOK_PDF_FILE}
            className="w-fit rounded-full border border-ink/20 px-4 py-2 text-xs font-bold text-ink transition hover:border-ink/40"
          >
            Download PDF
          </a>
        </div>
      </footer>
    </div>
  );
};

export default App;
