interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  index,
  title,
  subtitle,
  description,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 md:mb-16 ${className}`}>
      <div className="flex items-baseline gap-4 border-b border-[#DDD6CA] pb-5">
        <span className="font-sans text-[13px] font-medium text-[#63222E] tabular-nums shrink-0">
          {index}.
        </span>
        <div className="flex-1 min-w-0">
          <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#1C1A19]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1.5 font-serif text-lg italic text-[#6B635C]">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {description && (
        <p className="mt-6 max-w-[65ch] text-[15.5px] leading-[1.7] text-[#4D4742]">
          {description}
        </p>
      )}
    </div>
  );
}
