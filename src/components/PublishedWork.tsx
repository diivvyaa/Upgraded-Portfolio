import { useEffect, useState } from 'react';
import { ArrowUpRight, Maximize2, RotateCcw, X } from 'lucide-react';
import { PUBLISHED_BOOKS, type PublishedBook } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

type BookTab = 'overview' | 'excerpt' | 'themes';

function BookLightbox({
  book,
  initialFlipped,
  onClose,
}: {
  book: PublishedBook;
  initialFlipped: boolean;
  onClose: () => void;
}) {
  const [showBack, setShowBack] = useState(initialFlipped);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        setShowBack((prev) => !prev);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${book.title} cover preview`}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#1C1817]/82 p-4 backdrop-blur-xs"
    >
      <div
        className="relative flex max-h-[90vh] flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={showBack ? book.backCoverImage : book.coverImage}
          alt={showBack ? book.backCoverAlt : book.coverAlt}
          referrerPolicy="no-referrer"
          className="max-h-[76vh] w-auto border border-[#DED4C5]/40 object-contain shadow-[0_28px_70px_rgba(0,0,0,0.45)]"
        />

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowBack((prev) => !prev)}
            className="inline-flex min-h-[40px] items-center gap-2 bg-[#FAF6F0] px-4 py-2 text-[13px] font-medium text-[#1C1817] hover:bg-[#6E2130] hover:text-[#FAF6F0] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showBack ? 'Front cover' : 'Back cover'}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cover preview"
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#FAF6F0]/40 bg-[#1C1817] px-4 py-2 text-[13px] font-medium text-[#FAF6F0] hover:border-[#FAF6F0] transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function BookCover({
  book,
  onZoom,
}: {
  book: PublishedBook;
  onZoom: (flipped: boolean) => void;
}) {
  const [frontFailed, setFrontFailed] = useState(false);
  const [backFailed, setBackFailed] = useState(false);
  const [flipped, setFlipped] = useState(false);

  const canFlip = Boolean(book.backCoverImage && !backFailed);

  if (book.coverImage && !frontFailed) {
    return (
      <div className="flex w-full max-w-[270px] flex-col items-center">
        <div
          className={`flip-scene w-full ${canFlip ? 'cursor-pointer' : ''}`}
          onClick={canFlip ? () => setFlipped((prev) => !prev) : undefined}
          onKeyDown={
            canFlip
              ? (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFlipped((prev) => !prev);
                  }
                }
              : undefined
          }
          role={canFlip ? 'button' : undefined}
          tabIndex={canFlip ? 0 : undefined}
          aria-label={
            canFlip
              ? `Flip ${book.title} to view ${flipped ? 'front' : 'back'} cover`
              : book.coverAlt
          }
        >
          <div className={`flip-card aspect-[2/3] w-full ${flipped ? 'is-flipped' : ''}`}>
            <div className="flip-face absolute inset-0 overflow-hidden border border-[#DED4C5] bg-[#ECE3D6] shadow-[0_20px_42px_rgba(28,24,23,0.16)]">
              <img
                src={book.coverImage}
                alt={book.coverAlt}
                referrerPolicy="no-referrer"
                onError={() => setFrontFailed(true)}
                className="h-full w-full object-cover"
              />
            </div>
            {canFlip && (
              <div className="flip-face flip-face-back absolute inset-0 overflow-hidden border border-[#DED4C5] bg-[#ECE3D6] shadow-[0_20px_42px_rgba(28,24,23,0.16)]">
                <img
                  src={book.backCoverImage}
                  alt={book.backCoverAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setBackFailed(true)}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {canFlip && (
            <button
              type="button"
              onClick={() => setFlipped((prev) => !prev)}
              className="inline-flex min-h-[38px] items-center gap-2 border border-[#D8CEBE] bg-[#FFFDFA] px-3.5 py-1.5 text-[12.5px] font-medium text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{flipped ? 'Front cover' : 'Flip cover'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onZoom(flipped)}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#D8CEBE] bg-[#F2EBE1] px-3.5 py-1.5 text-[12.5px] font-medium text-[#4B433E] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Zoom</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[2/3] w-full max-w-[260px] flex-col justify-between bg-[#6E2130] p-7 text-[#FAF6F0]">
      <p className="font-serif text-[26px] font-medium">{book.title}</p>
      <p className="font-serif text-[19px]">{book.authorCredit}</p>
    </div>
  );
}

export function PublishedWork() {
  const [activeTab, setActiveTab] = useState<BookTab>('overview');
  const [lightbox, setLightbox] = useState<{
    book: PublishedBook;
    flipped: boolean;
  } | null>(null);

  return (
    <section
      id="published-work"
      className="border-t border-[#DED4C5] bg-[#FAF6F0] py-16 md:py-22"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="09"
            title="Published Work"
            subtitle="Author credit: Divya D."
            className="mb-8 md:mb-10"
          />
        </Reveal>

        {PUBLISHED_BOOKS.map((book) => (
          <Reveal key={book.id}>
            <article className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
              <div className="flex justify-center md:col-span-5 md:justify-start lg:col-span-4">
                <BookCover
                  book={book}
                  onZoom={(flipped) => setLightbox({ book, flipped })}
                />
              </div>

              <div className="md:col-span-7 lg:col-span-8">
                <p className="text-[13px] font-medium text-[#6E2130]">
                  By {book.authorCredit}
                  {book.authorNote && (
                    <span className="font-normal text-[#6C6158]">
                      {' '}
                      · {book.authorNote}
                    </span>
                  )}
                </p>

                <h3 className="mt-1.5 font-serif text-[clamp(1.95rem,3.4vw,2.75rem)] font-medium leading-[1.08] text-[#1C1817]">
                  {book.title}
                </h3>

                <p className="mt-3 font-serif text-[20px] italic text-[#6E2130]">
                  “{book.tagline}”
                </p>

                <div
                  role="tablist"
                  aria-label="Book details"
                  className="mt-6 flex flex-wrap gap-1.5"
                >
                  {(
                    [
                      ['overview', 'About'],
                      ['excerpt', 'Back-Cover Quote'],
                      ['themes', 'Themes'],
                    ] as const
                  ).map(([id, label]) => {
                    const isSelected = activeTab === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveTab(id)}
                        className={`min-h-[38px] border px-4 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#6E2130] bg-[#6E2130] text-[#FAF6F0]'
                            : 'border-[#DED4C5] bg-[#FFFDFA] text-[#4B433E] hover:border-[#6E2130] hover:text-[#6E2130]'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                <div
                  key={activeTab}
                  role="tabpanel"
                  className="animate-panel-swap mt-4 min-h-[104px] border border-[#E4DACB] bg-[#FFFDFA] p-5"
                >
                  {activeTab === 'overview' && (
                    <p className="text-[15px] leading-[1.68] text-[#4B433E]">
                      {book.description}
                    </p>
                  )}
                  {activeTab === 'excerpt' && (
                    <blockquote className="font-serif text-[18px] leading-[1.55] text-[#2F2A27]">
                      “{book.excerpt}”
                      <footer className="mt-2 font-sans text-[12.5px] text-[#6C6158]">
                        {book.closingInvite} · {book.authorCredit}
                      </footer>
                    </blockquote>
                  )}
                  {activeTab === 'themes' && (
                    <div className="flex flex-wrap gap-2">
                      {book.themes.map((theme) => (
                        <span
                          key={theme}
                          className="border border-[#E4DACB] bg-[#FAF6F0] px-3 py-1.5 text-[13px] text-[#2F2A27]"
                        >
                          {theme}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={book.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] items-center gap-2 bg-[#1C1817] px-6 py-2.5 text-[13.5px] font-medium text-[#FAF6F0] hover:bg-[#6E2130] transition-colors"
                  >
                    <span>{book.ctaLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {lightbox && (
        <BookLightbox
          book={lightbox.book}
          initialFlipped={lightbox.flipped}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  );
}
