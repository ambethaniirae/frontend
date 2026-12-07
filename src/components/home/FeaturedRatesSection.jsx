import Link from 'next/link';
import SectionHeader from '@/components/shared/SectionHeader';

export default function FeaturedRatesSection({ rates = [] }) {
  const preview = rates.slice(0, 3);
  if (preview.length === 0) return null;

  return (
    <section className="border-t border-[#e7e2da] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="Honorarium"
          title="Featured Rates"
          subtitle="Thoughtfully structured engagements for unhurried time together."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {preview.map((rate) => (
            <div
              key={rate._id}
              className="flex flex-col justify-between border border-[#e7e2da] bg-[#faf8f5] p-8 text-center"
            >
              <div>
                <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#a68a64]">
                  {rate.duration || 'Arrangement'}
                </p>
                <h3 className="mt-3 font-editorial text-2xl text-[#1c1917]">{rate.title}</h3>
                <p className="mt-4 font-editorial text-3xl text-[#1c1917]">
                  {rate.currency || 'USD'} {Number(rate.price || 0).toLocaleString()}
                </p>
                {rate.description && (
                  <p className="mt-4 text-xs font-light leading-relaxed text-[#57534e]">
                    {rate.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/rates"
            className="inline-block border-b border-[#1c1917] pb-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#1c1917] transition-colors hover:border-[#a68a64] hover:text-[#a68a64]"
          >
            View Complete Rates
          </Link>
        </div>
      </div>
    </section>
  );
}
