import Link from 'next/link';
import { getDepositPolicyContent } from '@/services/depositPolicyService';
import SectionHeader from '@/components/shared/SectionHeader';

export const metadata = {
  title: 'Deposit Policy',
  description: 'Booking deposit requirements, payment instructions, and rescheduling policy.',
};

export default async function DepositPolicyPage() {
  const { data: policy } = await getDepositPolicyContent();

  return (
    <article className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <SectionHeader
        eyebrow="Booking Guidelines"
        title={policy.title || 'Deposit Policy'}
        subtitle={policy.introduction}
      />

      <div className="mt-14 space-y-10">
        {policy.depositInfo && (
          <section className="border border-[#e7e2da] bg-white p-8 sm:p-10">
            <h2 className="font-editorial text-2xl text-[#1c1917]">Deposit Requirements</h2>
            <p className="mt-3 whitespace-pre-line text-sm font-light leading-[1.9] text-[#57534e]">
              {policy.depositInfo}
            </p>
          </section>
        )}

        {policy.paymentInstructions && (
          <section className="border border-[#e7e2da] bg-[#f4efea]/70 p-8 sm:p-10">
            <h2 className="font-editorial text-2xl text-[#1c1917]">Payment Instructions</h2>
            <p className="mt-3 whitespace-pre-line text-sm font-light leading-[1.9] text-[#57534e]">
              {policy.paymentInstructions}
            </p>
          </section>
        )}

        {policy.sections && policy.sections.length > 0 && (
          <div className="space-y-8 pt-2">
            {policy.sections.map((section, idx) => (
              <section key={idx} className="border-b border-[#e7e2da] pb-8 last:border-b-0">
                <h2 className="font-editorial text-2xl text-[#1c1917]">{section.heading}</h2>
                <p className="mt-3 whitespace-pre-line text-sm font-light leading-[1.9] text-[#57534e]">
                  {section.content}
                </p>
              </section>
            ))}
          </div>
        )}

        {policy.notices && policy.notices.length > 0 && (
          <aside className="border-l-2 border-[#a68a64] bg-white px-6 py-5">
            <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#a68a64]">
              Important Notices
            </p>
            <ul className="mt-3 space-y-2 text-xs font-light leading-relaxed text-[#57534e]">
              {policy.notices.map((notice, idx) => (
                <li key={idx}>• {notice}</li>
              ))}
            </ul>
          </aside>
        )}
      </div>

      <div className="mt-14 text-center">
        <Link
          href="/contract"
          className="inline-block border-b border-[#1c1917] pb-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#1c1917] transition-colors hover:border-[#a68a64] hover:text-[#a68a64]"
        >
          Continue to Contract &amp; Etiquette
        </Link>
      </div>
    </article>
  );
}
