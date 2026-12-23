import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const CATEGORIES = ['All', 'Sports & Stage', 'Creative', 'Ideas & Science'] as const;

export function Achievements() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [openTitles, setOpenTitles] = useState<string[]>([ACHIEVEMENTS[0].title]);

  const visibleGroups =
    activeCategory === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((g) => g.category === activeCategory);

  const toggleItem = (title: string) => {
    setOpenTitles((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const allExpanded =
    visibleGroups.length > 0 &&
    visibleGroups.every((g) => openTitles.includes(g.title));

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenTitles((prev) =>
        prev.filter((t) => !visibleGroups.some((g) => g.title === t))
      );
    } else {
      const next = new Set(openTitles);
      visibleGroups.forEach((g) => next.add(g.title));
      setOpenTitles(Array.from(next));
    }
  };

  return (
    <section
      id="achievements"
      className="border-t border-[#DED4C5] bg-[#FAF6F0] py-16 md:py-22"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="07"
            title="Beyond Academics"
            subtitle="Sports, stage, creativity & science"
            className="mb-7 md:mb-9"
          />
        </Reveal>

        <Reveal className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter activities"
            className="flex flex-wrap gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] border px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#6E2130] bg-[#6E2130] text-[#FAF6F0]'
                      : 'border-[#DED4C5] bg-[#FFFDFA] text-[#4B433E] hover:border-[#6E2130] hover:text-[#6E2130]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="min-h-[38px] border border-[#D8CEBE] bg-[#F2EBE1] px-3.5 py-1.5 text-[12.5px] font-medium text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
          >
            {allExpanded ? 'Collapse all' : 'Expand all'}
          </button>
        </Reveal>

        <div
          key={activeCategory}
          className="animate-panel-swap grid grid-cols-1 gap-3 md:grid-cols-2"
        >
          {visibleGroups.map((group) => {
            const isOpen = openTitles.includes(group.title);
            return (
              <div
                key={group.title}
                className={`border transition-colors ${
                  isOpen
                    ? 'border-[#6E2130]/55 bg-[#FFFDFA]'
                    : 'border-[#DED4C5] bg-[#FFFDFA]/80 hover:border-[#B08456]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(group.title)}
                  aria-expanded={isOpen}
                  className="flex w-full min-h-[54px] items-center justify-between gap-4 px-5 py-3 text-left cursor-pointer"
                >
                  <div>
                    <span className="font-serif text-[22px] font-medium text-[#1C1817]">
                      {group.title}
                    </span>
                    <span className="ml-2.5 text-[12px] text-[#6C6158]">
                      ({group.items.length})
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
                  <ul className="animate-panel-swap flex flex-wrap gap-2 border-t border-[#EBE2D6] px-5 py-4">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="border border-[#E4DACB] bg-[#FAF6F0] px-3 py-1 text-[13.5px] text-[#2F2A27]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
