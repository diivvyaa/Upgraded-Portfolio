import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Layers } from 'lucide-react';
import {
  ASSETS,
  LEARNING_PROFILES,
  PROJECT_APPROACH_STEPS,
  PROJECTS,
  PROJECTS_SUMMARY,
} from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  const [imageError, setImageError] = useState(false);
  const [openStepId, setOpenStepId] = useState<string | null>(
    PROJECT_APPROACH_STEPS[0].id
  );

  const githubUrl = LEARNING_PROFILES.find((p) => p.id === 'github')?.url;

  return (
    <section
      id="projects"
      className="border-t border-[#DED4C5] bg-[#FAF6F0] py-16 md:py-22"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="05"
            title="Projects"
            subtitle="Work in progress"
            className="mb-8 md:mb-10"
          />
        </Reveal>

        {PROJECTS.length === 0 && (
          <Reveal>
            <div className="grid grid-cols-1 overflow-hidden border border-[#DED4C5] bg-[#FFFDFA] lg:grid-cols-12">
              <div className="group relative aspect-[16/10] overflow-hidden bg-[#ECE3D6] lg:col-span-4 lg:aspect-auto">
                {imageError ? (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <Layers className="h-8 w-8 text-[#6E2130]/70" aria-hidden="true" />
                  </div>
                ) : (
                  <img
                    src={ASSETS.researchDesk}
                    alt="Minimalist study desk with a closed burgundy notebook and ceramic cup"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                )}
              </div>

              <div className="p-6 sm:p-8 lg:col-span-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <p className="max-w-[52ch] text-[15.5px] leading-[1.68] text-[#4B433E]">
                    {PROJECTS_SUMMARY}
                  </p>
                  {githubUrl && (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 bg-[#6E2130] px-4 py-2 text-[13px] font-medium text-[#FAF6F0] hover:bg-[#4F1520] transition-colors"
                    >
                      <span>View GitHub</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {/* Expandable approach dropdowns */}
                <div className="mt-6 divide-y divide-[#E4DACB] border-y border-[#E4DACB]">
                  {PROJECT_APPROACH_STEPS.map((step, idx) => {
                    const isOpen = openStepId === step.id;
                    return (
                      <div key={step.id}>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenStepId((prev) =>
                              prev === step.id ? null : step.id
                            )
                          }
                          aria-expanded={isOpen}
                          className="flex w-full min-h-[46px] items-center justify-between gap-4 py-3 text-left transition-colors hover:text-[#6E2130] cursor-pointer"
                        >
                          <span className="flex items-baseline gap-3">
                            <span className="text-[11.5px] font-medium tabular-nums text-[#B08456]">
                              0{idx + 1}
                            </span>
                            <span className="font-serif text-[20px] font-medium text-[#1C1817]">
                              {step.label}
                            </span>
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#6E2130] transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen && (
                          <p className="animate-panel-swap pb-4 pl-7 text-[14.5px] leading-[1.62] text-[#4B433E]">
                            {step.prompt}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
