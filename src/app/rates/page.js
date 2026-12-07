import Link from 'next/link';
import { getRatesList } from '@/services/ratesService';
import SectionHeader from '@/components/shared/SectionHeader';

export const metadata = {
  title: 'Rates',
  description: 'Honorarium details and engagement durations.',
};

export default async function RatesPage() {
  const { data: rates } = await getRatesList();

  return (
    <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <SectionHeader
        eyebrow="Honorarium"
        title="Rates & Engagements"
        subtitle="Honorariums reflect time and companionship only. Extended and travel arrangements may be tailored upon inquiry."
      />

      {rates.length === 0 ? (
        <p className="mt-14 text-center text-sm text-[#78716c]">
          Rate details are currently being updated. Please inquire directly.
        </p>
      ) : (
        <div className="mt-14 divide-y divide-[#e7e2da] border-y border-[#e7e2da] bg-white">
          {rates.map((rate) => (
            <div
              key={rate._id}
              className="flex flex-col justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center sm:px-10"
            >
              <div className="max-w-xl">
                <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#a68a64]">
                  {rate.duration || 'Arrangement'}
                </p>
                <h2 className="mt-1.5 font-editorial text-2xl text-[#1c1917] sm:text-3xl">
                  {rate.title}
                </h2>
                {rate.description && (
                  <p className="mt-2 text-sm font-light leading-relaxed text-[#57534e]">
                    {rate.description}
                  </p>
                )}
                {rate.additionalInfo && (
                  <p className="mt-2 text-xs italic text-[#78716c]">{rate.additionalInfo}</p>
                )}
              </div>

              <div className="shrink-0 sm:text-right">
                <p className="font-editorial text-3xl text-[#1c1917] sm:text-4xl">
                  {rate.currency || 'USD'} {Number(rate.price || 0).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-14 text-center">
        <p className="text-xs font-light text-[#57534e]">
          Please review the deposit guidelines prior to confirming your reservation.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link
            href="/deposit-policy"
            className="bg-[#1c1917] px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#faf8f5] transition-colors hover:bg-[#a68a64]"
          >
            Deposit Policy
          </Link>
          <Link
            href="/contract"
            className="border border-[#1c1917] px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#1c1917] transition-colors hover:bg-[#1c1917] hover:text-[#faf8f5]"
          >
            View Contract
          </Link>
        </div>
      </div>
    </section>
  );
}
