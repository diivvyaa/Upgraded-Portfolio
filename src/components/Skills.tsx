import { useState } from 'react';
import { Shuffle } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const ALL_SKILLS = SKILL_GROUPS.flatMap((group) =>
  group.items.map((name) => ({ name, group: group.title, tag: group.tag }))
);

export function Skills() {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string;
    group: string;
    tag: string;
  } | null>(null);

  const tabs = ['All', ...SKILL_GROUPS.map((g) => g.title)];
  const visibleGroups =
    activeTab === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.title === activeTab);

  const handleShuffle = () => {
    const pool = ALL_SKILLS.filter((s) => s.name !== selectedSkill?.name);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!pick) return;
    setActiveTab(pick.group);
    setSelectedSkill(pick);
  };

  return (
    <section
      id="skills"
      className="border-t border-[#DED4C5] bg-[#F2EBE1] py-16 md:py-22"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="04"
            title="Skills"
            subtitle="Tap a category, pick a skill, or shuffle"
            className="mb-7 md:mb-9"
          />
        </Reveal>

        <Reveal className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap gap-1.5"
          >
            {tabs.map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-[40px] border px-4 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#6E2130] bg-[#6E2130] text-[#FAF6F0]'
                      : 'border-[#D8CEBE] bg-[#FFFDFA] text-[#4B433E] hover:border-[#6E2130] hover:text-[#6E2130]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#D8CEBE] bg-[#FFFDFA] px-3.5 py-1.5 text-[12.5px] font-medium text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
          >
            <Shuffle className="h-3.5 w-3.5 text-[#6E2130]" aria-hidden="true" />
            <span>Highlight one</span>
          </button>
        </Reveal>

        {selectedSkill && (
          <p
            key={selectedSkill.name}
            aria-live="polite"
            className="animate-panel-swap mb-5 inline-flex items-center gap-2 border border-[#6E2130]/35 bg-[#FFFDFA] px-4 py-2 text-[13.5px] text-[#4B433E]"
          >
            <strong className="font-medium text-[#6E2130]">
              {selectedSkill.name}
            </strong>
            <span>
              · {selectedSkill.group} ({selectedSkill.tag})
            </span>
          </p>
        )}

        <div
          key={activeTab}
          className={`animate-panel-swap grid grid-cols-1 gap-4 ${
            visibleGroups.length === 1
              ? 'max-w-3xl md:grid-cols-1'
              : 'md:grid-cols-2'
          }`}
        >
          {visibleGroups.map((group) => (
            <article
              key={group.title}
              className="border border-[#DED4C5] bg-[#FFFDFA] p-5 sm:p-6"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-[#EFE7DC] pb-3">
                <h3 className="font-serif text-[25px] font-medium leading-none text-[#1C1817]">
                  {group.title}
                </h3>
                <span className="text-[12px] text-[#6C6158]">{group.tag}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const isPicked = selectedSkill?.name === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={isPicked}
                      onClick={() =>
                        setSelectedSkill((prev) =>
                          prev?.name === item
                            ? null
                            : { name: item, group: group.title, tag: group.tag }
                        )
                      }
                      className={`min-h-[38px] border px-3.5 py-1.5 text-[13.5px] font-medium transition-colors cursor-pointer ${
                        isPicked
                          ? 'border-[#6E2130] bg-[#6E2130] text-[#FAF6F0]'
                          : 'border-[#E4DACB] bg-[#FAF6F0] text-[#2F2A27] hover:border-[#6E2130] hover:text-[#6E2130]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
