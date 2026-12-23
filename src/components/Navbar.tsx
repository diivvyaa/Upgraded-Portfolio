import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Search, Sparkles, X } from 'lucide-react';
import { IDENTITY, NAV_ITEMS } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenSearch: () => void;
  onOpenIntro: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  onOpenSearch,
  onOpenIntro,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollProgress(Math.min(100, Math.max(0, (y / maxScroll) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          scrolled || menuOpen
            ? 'bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#DED4C5]'
            : 'bg-[#FAF6F0]/80 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        {/* Subtle scroll progress bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-[#6E2130] to-[#B08456] transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${scrollProgress / 100})` }}
          />
        </div>

        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="font-serif text-[22px] font-semibold tracking-[-0.015em] text-[#1C1817] whitespace-nowrap shrink-0 hover:text-[#6E2130] transition-colors"
          >
            {IDENTITY.name}
          </a>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenIntro();
              }}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 border border-[#DED4C5] bg-[#FFFDFA] px-4 py-2 text-[13px] font-medium text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#B08456]" aria-hidden="true" />
              Welcome
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className="hidden sm:inline-flex items-center justify-center bg-[#6E2130] px-5 py-2 text-[13px] font-medium text-[#FAF6F0] hover:bg-[#4F1520] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="site-navigation-drawer"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#DED4C5] bg-[#FFFDFA] text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio navigation menu"
          id="site-navigation-drawer"
        >
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-[#1C1817]/45 backdrop-blur-[2px] cursor-pointer"
          />
          <nav
            aria-label="All portfolio sections"
            className="relative z-10 flex h-full w-full max-w-[420px] flex-col overflow-y-auto border-l border-[#DED4C5] bg-[#FAF6F0] shadow-[0_20px_60px_rgba(28,24,23,0.22)] animate-panel-swap"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#DED4C5] px-6 sm:px-8">
              <span className="font-sans text-[13px] font-medium text-[#6C6158]">
                Explore Portfolio
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#DED4C5] bg-[#FFFDFA] text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between px-6 py-6 sm:px-8">
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenIntro();
                  }}
                  className="mb-3 flex w-full min-h-[44px] items-center justify-between gap-2 border border-[#DED4C5] bg-[#F2EBE1]/60 px-3.5 text-[13.5px] font-medium text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#B08456]" aria-hidden="true" />
                    <span>Back to Welcome Page</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#B08456]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenSearch();
                  }}
                  className="mb-5 flex w-full min-h-[44px] items-center justify-between gap-2 border border-[#DED4C5] bg-[#FFFDFA] px-3.5 text-[13.5px] text-[#6C6158] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Search className="h-4 w-4 text-[#6E2130]" aria-hidden="true" />
                    <span>Search sections, skills, or links...</span>
                  </span>
                </button>

                <ul className="divide-y divide-[#EAE1D5] border-b border-[#DED4C5]">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(item.id);
                        }}
                        className={`group flex min-h-[48px] items-center justify-between py-2.5 transition-colors ${
                          isActive
                            ? 'text-[#6E2130]'
                            : 'text-[#1C1817] hover:text-[#6E2130]'
                        }`}
                      >
                        <span className="flex items-baseline gap-4">
                          <span
                            className={`text-[12px] font-medium tabular-nums ${
                              isActive ? 'text-[#6E2130]' : 'text-[#B08456]'
                            }`}
                          >
                            {item.index}
                          </span>
                          <span className="font-serif text-[25px] font-medium leading-tight">
                            {item.label}
                          </span>
                        </span>
                        {isActive ? (
                          <span className="text-[12px] font-medium text-[#6E2130]">
                            Current
                          </span>
                        ) : (
                          <ArrowUpRight
                            className="h-4 w-4 text-[#B08456] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
                </ul>
              </div>

              <p className="mt-8 font-serif text-[17px] italic leading-relaxed text-[#6C6158]">
                “{IDENTITY.tagline}”
              </p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
