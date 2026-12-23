import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { LEARNING_PROFILES } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const FILTERS = ['All', 'Coding & DSA', 'Coursework'] as const;

export function LearningProfiles() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visible =
    filter === 'All'
      ? LEARNING_PROFILES
      : LEARNING_PROFILES.filter((p) => p.group === filter);

  const handleCopy = async (id: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="learning-profiles"
      className="border-t border-[#DED4C5] bg-[#F2EBE1] py-16 md:py-22"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="08"
            title="Learning Profiles"
            subtitle="Practice & coursework links"
            className="mb-7 md:mb-9"
          />
        </Reveal>

        <Reveal className="mb-6 flex flex-wrap gap-1.5">
          {FILTERS.map((tab) => {
            const isSelected = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                aria-pressed={isSelected}
                className={`min-h-[38px] border px-4 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#6E2130] bg-[#6E2130] text-[#FAF6F0]'
                    : 'border-[#D8CEBE] bg-[#FFFDFA] text-[#4B433E] hover:border-[#6E2130] hover:text-[#6E2130]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </Reveal>

        <div
          key={filter}
          className="animate-panel-swap grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visible.map((profile) => {
            const isCopied = copiedId === profile.id;
            return (
              <article
                key={profile.id}
                className="interactive-card flex flex-col justify-between border border-[#DED4C5] bg-[#FFFDFA] p-5 hover:border-[#6E2130]"
              >
                <div>
                  <span className="text-[11.5px] font-medium text-[#B08456]">
                    {profile.group}
                  </span>
                  <h3 className="mt-1 font-serif text-[25px] font-medium leading-tight text-[#1C1817]">
                    {profile.platform}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#4B433E]">
                    {profile.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-[#EFE7DC] pt-4">
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 bg-[#6E2130] px-3 py-2 text-[13px] font-medium text-[#FAF6F0] hover:bg-[#4F1520] transition-colors"
                  >
                    <span>{profile.buttonLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.id, profile.url)}
                    aria-label={`Copy ${profile.platform} link`}
                    className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center border border-[#DED4C5] bg-[#FAF6F0] text-[#4B433E] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
                  >
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5 text-[#6E2130]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
