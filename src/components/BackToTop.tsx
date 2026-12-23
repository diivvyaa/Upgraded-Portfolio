import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface BackToTopProps {
  onClick: () => void;
}

export function BackToTop({ onClick }: BackToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-30 inline-flex h-11 w-11 items-center justify-center border border-[#DDD6CA] bg-[#FAF8F4]/95 text-[#1C1A19] shadow-[0_8px_24px_rgba(28,26,25,0.1)] backdrop-blur-sm hover:border-[#63222E] hover:bg-[#63222E] hover:text-[#FAF8F4] transition-all duration-200 cursor-pointer ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
