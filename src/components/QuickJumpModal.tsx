import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CONTACT,
  LEARNING_PROFILES,
  NAV_ITEMS,
  PUBLISHED_BOOKS,
  SKILL_GROUPS,
} from '../data/portfolio';

interface QuickJumpItem {
  id: string;
  label: string;
  meta: string;
  kind: 'section' | 'external' | 'email';
  target: string;
}

interface QuickJumpModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

export function QuickJumpModal({ open, onClose, onNavigate }: QuickJumpModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<QuickJumpItem[]>(() => {
    const sections: QuickJumpItem[] = NAV_ITEMS.map((item) => ({
      id: `sec-${item.id}`,
      label: item.label,
      meta: `Section ${item.index}`,
      kind: 'section',
      target: item.id,
    }));

    const profiles: QuickJumpItem[] = LEARNING_PROFILES.map((p) => ({
      id: `prof-${p.id}`,
      label: p.platform,
      meta: `External · ${p.group}`,
      kind: 'external',
      target: p.url,
    }));

    const books: QuickJumpItem[] = PUBLISHED_BOOKS.map((b) => ({
      id: `book-${b.id}`,
      label: b.title,
      meta: `Book by ${b.authorCredit} · Amazon`,
      kind: 'external',
      target: b.amazonUrl,
    }));

    const skills: QuickJumpItem[] = SKILL_GROUPS.flatMap((g) =>
      g.items.map((skill) => ({
        id: `skill-${g.title}-${skill}`,
        label: skill,
        meta: `Skill · ${g.title}`,
        kind: 'section',
        target: 'skills',
      }))
    );

    const activities: QuickJumpItem[] = ACHIEVEMENTS.flatMap((a) =>
      a.items.map((item) => ({
        id: `act-${a.title}-${item}`,
        label: item,
        meta: a.title,
        kind: 'section',
        target: 'achievements',
      }))
    );

    const contact: QuickJumpItem[] = [
      {
        id: 'contact-email-direct',
        label: CONTACT.email,
        meta: 'Send email',
        kind: 'email',
        target: `mailto:${CONTACT.email}`,
      },
      ...CONTACT.links
        .filter((l) => l.id === 'linkedin' && l.href)
        .map((l) => ({
          id: 'contact-linkedin',
          label: 'LinkedIn',
          meta: 'External profile',
          kind: 'external' as const,
          target: l.href!,
        })),
    ];

    return [...sections, ...books, ...profiles, ...contact, ...skills, ...activities];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.meta.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [items, query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const executeItem = (item: QuickJumpItem) => {
    onClose();
    if (item.kind === 'section') {
      onNavigate(item.target);
    } else if (item.kind === 'email') {
      window.location.href = item.target;
    } else {
      const link = document.createElement('a');
      link.href = item.target;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        executeItem(filtered[activeIndex]);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  });

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick search and jump menu"
      className="fixed inset-0 z-[70] flex items-start justify-center bg-[#1C1817]/50 px-4 pt-20 backdrop-blur-[2px] sm:pt-28"
      onClick={onClose}
    >
      <div
        className="animate-panel-swap w-full max-w-lg overflow-hidden border border-[#DED4C5] bg-[#FAF6F0] shadow-[0_24px_60px_rgba(28,24,23,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#DED4C5] bg-[#FFFDFA] px-4">
          <Search className="h-4 w-4 shrink-0 text-[#6E2130]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, skill, book, or link..."
            aria-label="Search portfolio"
            className="h-12 flex-1 bg-transparent text-[14.5px] text-[#1C1817] placeholder:text-[#8E857C] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick jump"
            className="inline-flex h-8 w-8 items-center justify-center text-[#6C6158] hover:text-[#6E2130] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[340px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-[14px] text-[#6C6158]">
              No matches for “{query}”.
            </p>
          ) : (
            <ul role="listbox" className="space-y-0.5">
              {filtered.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => executeItem(item)}
                      className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#6E2130] text-[#FAF6F0]'
                          : 'text-[#1C1817] hover:bg-[#F2EBE1]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-medium">
                          {item.label}
                        </p>
                        <p
                          className={`truncate text-[11.5px] ${
                            isActive ? 'text-[#F2DFC4]' : 'text-[#6C6158]'
                          }`}
                        >
                          {item.meta}
                        </p>
                      </div>
                      {item.kind !== 'section' && (
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#DED4C5] bg-[#F2EBE1] px-4 py-2 text-[11.5px] text-[#6C6158]">
          <span>Use ↑ ↓ and Enter to jump</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
