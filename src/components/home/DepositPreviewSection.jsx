import Link from 'next/link';
import SectionHeader from '@/components/shared/SectionHeader';

export default function DepositPreviewSection({ depositPreview = {} }) {
  return (
    <section className="border-y border-[#e7e2da] bg-[#f4efea] py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <SectionHeader
          eyebrow="Arrangements"
          title={depositPreview.heading || 'Deposit & Etiquette'}
        />
        <p className="mt-6 text-sm font-light leading-[1.9] text-[#57534e]">
          {depositPreview.summary}
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            href="/deposit-policy"
            className="bg-[#1c1917] px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#faf8f5] transition-colors hover:bg-[#a68a64]"
          >
            {depositPreview.ctaLabel || 'View Deposit Policy'}
          </Link>
          <Link
            href="/contract"
            className="border border-[#1c1917] px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#1c1917] transition-colors hover:bg-[#1c1917] hover:text-[#faf8f5]"
          >
            Read Contract
          </Link>
        </div>
      </div>
    </section>
  );
}
