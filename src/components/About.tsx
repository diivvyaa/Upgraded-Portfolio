import { useState } from 'react';
import { ChevronDown, Compass } from 'lucide-react';
import { ABOUT, ASSETS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function About() {
  const [imageError, setImageError] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [beyondOpen, setBeyondOpen] = useState(false);
  const activeTheme = ABOUT.themes[activeIndex];

  return (
    <section id="about" className="bg-[#F2EBE1] py-16 md:py-22">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="02"
            title="About Me"
            subtitle="An interdisciplinary perspective"
            className="mb-8 md:mb-10"
          />
        </Reveal>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <p className="max-w-[58ch] font-serif text-[clamp(1.45rem,2.4vw,1.95rem)] font-normal leading-[1.38] text-[#1C1817]">
              {ABOUT.summary}
            </p>

            {/* Compact interactive theme selector buttons — detail shown once below */}
            <div className="mt-7">
              <p className="mb-2.5 text-[12px] font-medium text-[#6C6158]">
                Click a theme to explore
              </p>
              <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
                {ABOUT.themes.map((theme, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={theme.title}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-pressed={isActive}
                      className={`flex min-h-[42px] items-center justify-center border px-1.5 py-2 text-center text-[11px] font-medium leading-[1.2] tracking-[-0.01em] transition-colors cursor-pointer sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-[13.5px] sm:leading-normal sm:tracking-normal ${
                        isActive
                          ? 'border-[#6E2130] bg-[#6E2130] text-[#FAF6F0]'
                          : 'border-[#D8CEBE] bg-[#FFFDFA] text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130]'
                      }`}
                    >
                      {theme.title}
                    </button>
                  );
                })}
              </div>

              <div
                key={activeTheme.title}
                aria-live="polite"
                className="animate-panel-swap mt-4 border border-[#DED4C5] bg-[#FFFDFA] p-5"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-serif text-[22px] font-medium text-[#6E2130]">
                    {activeTheme.title}
                  </p>
                  <span className="text-[12px] font-medium tabular-nums text-[#B08456]">
                    0{activeIndex + 1} / 0{ABOUT.themes.length}
                  </span>
                </div>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#4B433E]">
                  {activeTheme.description}
                </p>
              </div>
            </div>

            {/* Collapsible Beyond the Resume dropdown */}
            <div className="mt-5 border border-[#D8CEBE] bg-[#FAF6F0]">
              <button
                type="button"
                onClick={() => setBeyondOpen((prev) => !prev)}
                aria-expanded={beyondOpen}
                className="flex w-full min-h-[48px] items-center justify-between gap-4 px-5 py-3 text-left text-[14px] font-medium text-[#1C1817] hover:text-[#6E2130] transition-colors cursor-pointer"
              >
                <span className="font-serif text-[20px] font-medium">
                  {ABOUT.beyondTitle}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#6E2130] transition-transform duration-200 ${
                    beyondOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {beyondOpen && (
                <div className="animate-panel-swap border-t border-[#E4DACB] px-5 py-4 text-[14.5px] leading-[1.7] text-[#4B433E]">
                  {ABOUT.reflection}
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-5">
            <figure>
              <div className="group aspect-[4/3] w-full overflow-hidden border border-[#DED4C5] bg-[#E5DBCE] shadow-[0_14px_34px_rgba(28,24,23,0.08)]">
                {imageError ? (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <Compass className="h-8 w-8 text-[#6E2130]/70" aria-hidden="true" />
                    <p className="mt-3 font-serif text-lg italic text-[#4B433E]">
                      Technology, life sciences, and writing.
                    </p>
                  </div>
                ) : (
                  <img
                    src={ASSETS.aboutInterdisciplinary}
                    alt="Minimalist editorial composition of an optical glass prism, botanical microscope slide, open cream notebook, and matte pen on warm limestone"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                )}
              </div>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
