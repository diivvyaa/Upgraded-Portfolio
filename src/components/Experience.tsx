import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  EXPERIENCE_SUMMARY,
  EXPERIENCES,
  OPEN_TO_ITEMS,
} from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface ExperienceProps {
  onNavigate: (sectionId: string) => void;
}

export function Experience({ onNavigate }: ExperienceProps) {
  const [openToExpanded, setOpenToExpanded] = useState(false);

  return (
    <section
      id="experience"
      className="border-t border-[#DED4C5] bg-[#F2EBE1] py-14 md:py-18"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="06"
            title="Experience"
            subtitle="Learning beyond the classroom"
            className="mb-7 md:mb-8"
          />
        </Reveal>

        {EXPERIENCES.length === 0 && (
          <Reveal>
            <div className="border border-[#DED4C5] bg-[#FFFDFA] p-6 sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[56ch] text-[15.5px] leading-[1.65] text-[#2F2A27]">
                  {EXPERIENCE_SUMMARY}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setOpenToExpanded((prev) => !prev)}
                    aria-expanded={openToExpanded}
                    className={`inline-flex min-h-[42px] items-center gap-2 border px-4 py-2 text-[13.5px] font-medium transition-colors cursor-pointer ${
                      openToExpanded
                        ? 'border-[#6E2130] bg-[#6E2130] text-[#FAF6F0]'
                        : 'border-[#DED4C5] bg-[#FAF6F0] text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130]'
                    }`}
                  >
                    <span>What I’m open to</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        openToExpanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#6E2130] bg-[#6E2130] px-4 py-2 text-[13.5px] font-medium text-[#FAF6F0] hover:bg-[#4F1520] transition-colors cursor-pointer"
                  >
                    <span>Reach out</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {openToExpanded && (
                <div className="animate-panel-swap mt-5 flex flex-wrap gap-2 border-t border-[#E4DACB] pt-5">
                  {OPEN_TO_ITEMS.map((item) => (
                    <span
                      key={item}
                      className="border border-[#E4DACB] bg-[#FAF6F0] px-3.5 py-1.5 text-[13.5px] text-[#2F2A27]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
