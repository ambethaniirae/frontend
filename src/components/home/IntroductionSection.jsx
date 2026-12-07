import Link from 'next/link';
import SectionHeader from '@/components/shared/SectionHeader';

export default function IntroductionSection({ introduction = {} }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          {introduction.portraitImage ? (
            <div className="overflow-hidden bg-[#f4efea]">
              <img
                src={introduction.portraitImage}
                alt={introduction.heading || 'Editorial portrait'}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          ) : (
            <div className="aspect-[3/4] w-full bg-[#f4efea]" />
          )}
        </div>

        <div className="lg:col-span-7">
          <SectionHeader
            eyebrow={introduction.subheading || 'Introduction'}
            title={introduction.heading || 'A Quiet Invitation'}
            align="left"
          />

          <p className="mt-7 whitespace-pre-line text-sm font-light leading-[1.95] text-[#57534e] sm:text-[15px]">
            {introduction.body}
          </p>

          <div className="mt-9">
            <Link
              href={introduction.ctaHref || '/about'}
              className="inline-block border-b border-[#1c1917] pb-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#1c1917] transition-colors hover:border-[#a68a64] hover:text-[#a68a64]"
            >
              {introduction.ctaLabel || 'Read Full Introduction'}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
