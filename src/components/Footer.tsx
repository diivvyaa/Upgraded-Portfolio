import { ArrowUp } from 'lucide-react';
import { IDENTITY, NAV_ITEMS } from '../data/portfolio';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#DDD6CA] bg-[#1C1A19] text-[#EAE5DD]">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 lg:px-10 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-serif text-[26px] font-medium tracking-[-0.01em] text-[#FAF8F4]"
            >
              {IDENTITY.name}
            </a>
            <p className="mt-3 max-w-[40ch] font-serif text-[17px] italic leading-relaxed text-[#CFC8BE]">
              “{IDENTITY.tagline}”
            </p>
          </div>

          <div className="md:col-span-5">
            <p className="text-[12.5px] font-medium text-[#BDB5AA]">Sections</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-[13.5px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-[#EAE5DD]/85 hover:text-[#FAF8F4] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between md:col-span-2 md:items-end">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#4D4742] px-4 py-2 text-[12.5px] font-medium text-[#FAF8F4] hover:border-[#FAF8F4] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#34302D] pt-6 text-[12.5px] text-[#BDB5AA] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {IDENTITY.name}. All rights reserved.
          </p>
          <p>Birla Institute of Technology, Mesra</p>
        </div>
      </div>
    </footer>
  );
}
