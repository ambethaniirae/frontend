export default function SectionHeader({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center';

  return (
    <div className={`flex flex-col ${alignment}`}>
      {eyebrow && (
        <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#a68a64]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 font-editorial text-3xl font-normal tracking-wide text-[#1c1917] sm:text-4xl lg:text-[44px] lg:leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-sm font-light leading-relaxed text-[#57534e]">
          {subtitle}
        </p>
      )}
      <div className="mt-6 h-px w-16 bg-[#d6cec2]" />
    </div>
  );
}
