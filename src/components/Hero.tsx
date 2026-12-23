import { useEffect, useState, type MouseEvent } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  RotateCcw,
} from 'lucide-react';
import {
  ASSETS,
  FOCUS_PILLARS,
  HERO_FOCUS_PHRASES,
  IDENTITY,
  PUBLISHED_BOOKS,
} from '../data/portfolio';
import { MarqueeRibbon } from './MarqueeRibbon';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const [bookThumbError, setBookThumbError] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [portraitFlipped, setPortraitFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const featuredBook = PUBLISHED_BOOKS[0];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const id = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HERO_FOCUS_PHRASES.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const handlePhotoMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 6;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -6;
    setTilt({ x, y });
  };

  const currentPhrase = HERO_FOCUS_PHRASES[phraseIndex];
  const [firstName, ...restName] = IDENTITY.name.split(' ');
  const lastName = restName.join(' ');

  return (
    <>
      <section
        id="home"
        className="hero-warm-canvas relative pt-24 pb-10 sm:pt-28 md:pb-12"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
          {/* Editorial top hairline rule */}
          <div
            className="hero-rise mb-8 flex flex-wrap items-center justify-between gap-2 border-y border-[#DED4C5] py-2.5 text-[12.5px] text-[#6C6158] sm:mb-10"
            style={{ animationDelay: '0ms' }}
          >
            <span className="font-medium text-[#6E2130]">
              {IDENTITY.credentials}
            </span>
            <span className="hidden sm:inline">
              AI &amp; ML · Science (PCB) · Published Author
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left column: Dramatic editorial welcome */}
            <div className="lg:col-span-7">
              <p
                className="hero-rise font-serif text-[clamp(1.3rem,2vw,1.6rem)] italic text-[#6C6158]"
                style={{ animationDelay: '70ms' }}
              >
                {IDENTITY.greeting}
              </p>

              <h1
                className="hero-rise mt-1 font-serif text-[clamp(3.35rem,7.2vw,6.1rem)] font-medium leading-[0.9] tracking-[-0.03em] text-[#1C1817]"
                style={{ animationDelay: '130ms' }}
              >
                <span className="block">{firstName}</span>
                {lastName && (
                  <span className="block italic text-[#6E2130] sm:pl-[0.42em]">
                    {lastName}
                  </span>
                )}
              </h1>

              {/* Auto-rotating focus phrase */}
              <div
                className="hero-rise mt-7 inline-flex flex-wrap items-baseline gap-2.5 text-[15px] text-[#4B433E]"
                style={{ animationDelay: '210ms' }}
              >
                <span>Currently exploring</span>
                <span className="inline-flex min-h-[30px] items-center border-b border-[#B08456] pb-0.5 font-serif text-[22px] font-semibold italic leading-none text-[#6E2130]">
                  <span key={phraseIndex} className="animate-phrase-in">
                    {currentPhrase.label}
                  </span>
                </span>
              </div>

              <p
                className="hero-rise mt-5 max-w-[50ch] text-[15.5px] leading-[1.7] text-[#4B433E]"
                style={{ animationDelay: '270ms' }}
              >
                {IDENTITY.intro}
              </p>

              {/* Primary actions */}
              <div
                className="hero-rise mt-7 flex flex-wrap items-center gap-3"
                style={{ animationDelay: '330ms' }}
              >
                <a
                  href={IDENTITY.primaryAction.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('projects');
                  }}
                  className="group inline-flex min-h-[46px] items-center gap-2 bg-[#6E2130] px-6 py-2.5 text-[14px] font-medium text-[#FAF6F0] shadow-[0_10px_24px_rgba(110,33,48,0.22)] hover:bg-[#4F1520] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
                >
                  <span>{IDENTITY.primaryAction.label}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={IDENTITY.secondaryAction.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="inline-flex min-h-[46px] items-center border-b border-[#1C1817] px-2 py-2.5 text-[14px] font-medium text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors whitespace-nowrap"
                >
                  {IDENTITY.secondaryAction.label}
                </a>
              </div>

              {/* Compact interactive book spotlight card right on the welcome view */}
              {featuredBook && (
                <button
                  type="button"
                  onClick={() => onNavigate('published-work')}
                  style={{ animationDelay: '400ms' }}
                  className="hero-rise interactive-card group mt-8 flex w-full max-w-[400px] items-center gap-4 border border-[#DED4C5] bg-[#FFFDFA] p-3 text-left hover:border-[#6E2130] cursor-pointer"
                >
                  <div className="h-16 w-11 shrink-0 overflow-hidden border border-[#DED4C5] bg-[#ECE3D6]">
                    {!bookThumbError ? (
                      <img
                        src={featuredBook.coverImage}
                        alt={featuredBook.coverAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setBookThumbError(true)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#6E2130] text-[#FAF6F0]">
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] font-medium text-[#B08456]">
                      Published book · {featuredBook.authorCredit}
                    </p>
                    <p className="truncate font-serif text-[19px] font-medium leading-tight text-[#1C1817] group-hover:text-[#6E2130] transition-colors">
                      {featuredBook.title}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mr-1 h-4 w-4 shrink-0 text-[#6C6158] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#6E2130]"
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>

            {/* Right column: Flippable portrait with atmospheric burgundy glow */}
            <figure
              className="hero-rise mx-auto w-full max-w-[350px] lg:col-span-5 lg:max-w-[420px]"
              style={{ animationDelay: '180ms' }}
            >
              <div className="relative">
                {/* Soft atmospheric glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-5 rounded-3xl bg-[radial-gradient(65%_60%_at_50%_45%,rgba(110,33,48,0.22),rgba(176,132,86,0.12)_55%,transparent_80%)] blur-2xl transition-transform duration-500 ease-out"
                  style={{
                    transform: `translate(${tilt.x * -2.2}px, ${tilt.y * 2.2}px)`,
                  }}
                />

                {/* Subtle architectural offset corner hairline (minimal, refined) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-full w-full rounded-xl border border-[#B08456]/45"
                />

                <div
                  onMouseMove={handlePhotoMove}
                  onMouseLeave={() => setTilt({ x: 0, y: 0 })}
                  className="flip-scene relative aspect-[3/4] w-full transition-transform duration-300 ease-out"
                  style={{
                    transform: `perspective(1100px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
                  }}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setPortraitFlipped((prev) => !prev)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setPortraitFlipped((prev) => !prev);
                      }
                    }}
                    aria-label={
                      portraitFlipped
                        ? 'Flip card back to portrait photo'
                        : 'Flip portrait card to view quick facts'
                    }
                    className={`flip-card h-full w-full cursor-pointer ${
                      portraitFlipped ? 'is-flipped' : ''
                    }`}
                  >
                    {/* Front: Portrait */}
                    <div className="flip-face absolute inset-0 overflow-hidden rounded-xl bg-[#1C1A19] shadow-[0_30px_68px_-14px_rgba(28,24,23,0.42)] ring-1 ring-[#1C1817]/15">
                      {imageError ? (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-[#F2EBE1] p-10 text-center">
                          <BookOpen
                            className="h-8 w-8 text-[#6E2130]/70"
                            aria-hidden="true"
                          />
                          <p className="mt-4 font-serif text-xl italic text-[#4B433E]">
                            {IDENTITY.tagline}
                          </p>
                        </div>
                      ) : (
                        <>
                          <img
                            src={ASSETS.portrait}
                            alt="Portrait of Divyanshi Dhingra wearing round glasses, a white collared shirt, and a dark blazer against a charcoal backdrop"
                            referrerPolicy="no-referrer"
                            onError={() => setImageError(true)}
                            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10 bg-gradient-to-t from-[#141211]/40 via-transparent to-transparent"
                          />
                        </>
                      )}
                    </div>

                    {/* Back: Verified Quick Snapshot */}
                    <div className="flip-face flip-face-back absolute inset-0 flex flex-col justify-between overflow-hidden rounded-xl border border-[#581825] bg-[#6E2130] p-7 text-[#FAF6F0] shadow-[0_30px_68px_-14px_rgba(28,24,23,0.42)]">
                      <div>
                        <p className="text-[12px] font-medium text-[#E5C6A0]">
                          Quick snapshot
                        </p>
                        <p className="mt-2 font-serif text-[30px] font-medium leading-tight">
                          {IDENTITY.name}
                        </p>
                      </div>

                      <dl className="space-y-3.5 border-y border-[#FAF6F0]/20 py-5 text-[14px]">
                        <div>
                          <dt className="text-[11.5px] text-[#E5C6A0]">Degree</dt>
                          <dd className="mt-0.5 font-medium">
                            BCA in AI &amp; Machine Learning (2nd year)
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11.5px] text-[#E5C6A0]">University</dt>
                          <dd className="mt-0.5 font-medium">
                            Birla Institute of Technology, Mesra
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11.5px] text-[#E5C6A0]">Foundation</dt>
                          <dd className="mt-0.5 font-medium">
                            CBSE Science (PCB) · 2025
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11.5px] text-[#E5C6A0]">Book</dt>
                          <dd className="mt-0.5 font-medium">
                            Questioning Patriarchy (as Divya D.)
                          </dd>
                        </div>
                      </dl>

                      <p className="font-serif text-[16px] italic text-[#F2DFC4]">
                        Tap to flip back
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4 text-[12px] text-[#6C6158]">
                <span className="italic font-serif text-[15px] text-[#6E2130]">
                  “{IDENTITY.tagline}”
                </span>
                <button
                  type="button"
                  onClick={() => setPortraitFlipped((prev) => !prev)}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 border border-[#D8CEBE] bg-[#FFFDFA] px-3 py-1 text-[12px] font-medium text-[#4B433E] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{portraitFlipped ? 'Photo' : 'Flip'}</span>
                </button>
              </div>
            </figure>
          </div>

          {/* Full-width hairline-divided jump strip */}
          <div className="mt-12 grid grid-cols-2 divide-y divide-[#DED4C5] border-t border-[#DED4C5] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {FOCUS_PILLARS.map((pillar, index) => (
              <button
                key={pillar.title}
                type="button"
                onClick={() => onNavigate(pillar.href.replace('#', ''))}
                className="group flex flex-col items-start px-3 py-5 text-left transition-colors hover:bg-[#FFFDFA]/80 sm:px-5 first:sm:pl-1 cursor-pointer"
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-[11.5px] font-medium tabular-nums text-[#B08456]">
                    0{index + 1}
                  </span>
                  <ArrowDownRight
                    className="h-3.5 w-3.5 text-[#6C6158] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#6E2130]"
                    aria-hidden="true"
                  />
                </div>
                <span className="mt-2 font-serif text-[22px] font-medium leading-tight text-[#1C1817] group-hover:text-[#6E2130] transition-colors">
                  {pillar.title}
                </span>
                <span className="mt-1 text-[12.5px] text-[#6C6158]">
                  {pillar.summary}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <MarqueeRibbon />
    </>
  );
}
