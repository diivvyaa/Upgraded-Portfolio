import { NAV_ITEMS } from '../data/portfolio';

interface SectionRailProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function SectionRail({ activeSection, onNavigate }: SectionRailProps) {
  return (
    <nav
      aria-label="Section progress rail"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-label={`Jump to ${item.label}`}
            aria-current={isActive ? 'location' : undefined}
            className="group flex items-center gap-2.5 cursor-pointer"
          >
            <span
              className={`pointer-events-none whitespace-nowrap border border-[#DED4C5] bg-[#FFFDFA] px-2.5 py-0.5 text-[11.5px] font-medium text-[#1C1817] shadow-xs transition-all duration-200 ${
                isActive
                  ? 'opacity-100 translate-x-0 text-[#6E2130]'
                  : 'opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {item.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? 'h-2.5 w-2.5 bg-[#6E2130] ring-4 ring-[#6E2130]/15'
                  : 'h-2 w-2 bg-[#C7BAA8] group-hover:scale-125 group-hover:bg-[#6E2130]'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
