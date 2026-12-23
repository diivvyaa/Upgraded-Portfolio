import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  ACADEMIC_INTERESTS,
  COURSEWORK_EXPOSURE,
  EDUCATION,
} from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Education() {
  const [openStageId, setOpenStageId] = useState<string | null>(EDUCATION[0].id);
  const [drawerTab, setDrawerTab] = useState<'none' | 'coursework' | 'interests'>(
    'none'
  );

  const toggleStage = (id: string) => {
    setOpenStageId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="education"
      className="border-t border-[#DED4C5] bg-[#FAF6F0] py-16 md:py-22"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="03"
            title="Education"
            subtitle="Academic path"
            className="mb-8 md:mb-10"
          />
        </Reveal>

        {/* Expandable accordion timeline */}
        <Reveal className="space-y-4">
          {EDUCATION.map((stage, index) => {
            const isOpen = openStageId === stage.id;
            return (
              <div
                key={stage.id}
                className={`border transition-colors ${
                  isOpen
                    ? 'border-[#6E2130]/60 bg-[#FFFDFA] shadow-[0_10px_24px_rgba(28,24,23,0.05)]'
                    : 'border-[#E2D9CB] bg-[#FFFDFA]/70 hover:border-[#B08456]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleStage(stage.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6 cursor-pointer"
                >
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="text-[12px] font-medium tabular-nums text-[#B08456]">
                      0{index + 1}
                    </span>
                    <span className="font-serif text-[clamp(1.4rem,2.4vw,1.9rem)] font-medium text-[#1C1817]">
                      {stage.title}
                    </span>
                    <span className="text-[13px] font-medium text-[#6E2130]">
                      {stage.period}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#6E2130] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="animate-panel-swap border-t border-[#EBE2D6] px-5 pb-6 pt-4 sm:px-6">
                    {stage.institution && (
                      <p className="text-[15px] font-medium text-[#1C1817]">
                        {stage.institution}
                      </p>
                    )}
                    <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {stage.details.map((detail) => (
                        <div key={detail.label}>
                          <dt className="text-[12px] text-[#6C6158]">
                            {detail.label}
                          </dt>
                          <dd className="mt-0.5 text-[14.5px] text-[#1C1817]">
                            {detail.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </div>
            );
          })}
        </Reveal>

        {/* Compact toggle buttons for Coursework / Academic Interests */}
        <Reveal className="mt-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                setDrawerTab((prev) =>
                  prev === 'coursework' ? 'none' : 'coursework'
                )
              }
              aria-expanded={drawerTab === 'coursework'}
              className={`inline-flex min-h-[42px] items-center gap-2 border px-4 py-2 text-[13.5px] font-medium transition-colors cursor-pointer ${
                drawerTab === 'coursework'
                  ? 'border-[#6E2130] bg-[#6E2130] text-[#FAF6F0]'
                  : 'border-[#DED4C5] bg-[#FFFDFA] text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130]'
              }`}
            >
              <span>Coursework</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  drawerTab === 'coursework' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() =>
                setDrawerTab((prev) =>
                  prev === 'interests' ? 'none' : 'interests'
                )
              }
              aria-expanded={drawerTab === 'interests'}
              className={`inline-flex min-h-[42px] items-center gap-2 border px-4 py-2 text-[13.5px] font-medium transition-colors cursor-pointer ${
                drawerTab === 'interests'
                  ? 'border-[#6E2130] bg-[#6E2130] text-[#FAF6F0]'
                  : 'border-[#DED4C5] bg-[#FFFDFA] text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130]'
              }`}
            >
              <span>Academic Interests</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  drawerTab === 'interests' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {drawerTab === 'coursework' && (
            <div className="animate-panel-swap mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {COURSEWORK_EXPOSURE.map((group) => (
                <div
                  key={group.category}
                  className="border border-[#E2D9CB] bg-[#FFFDFA] p-4"
                >
                  <p className="text-[12px] font-medium text-[#6E2130]">
                    {group.category}
                  </p>
                  <p className="mt-1.5 text-[14.5px] text-[#1C1817]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          )}

          {drawerTab === 'interests' && (
            <div className="animate-panel-swap mt-4 flex flex-wrap gap-2 border border-[#E2D9CB] bg-[#FFFDFA] p-5">
              {ACADEMIC_INTERESTS.map((interest) => (
                <span
                  key={interest}
                  className="border border-[#E4DACB] bg-[#FAF6F0] px-3 py-1.5 text-[13.5px] text-[#2F2A27]"
                >
                  {interest}
                </span>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
