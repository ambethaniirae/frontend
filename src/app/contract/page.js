import Link from 'next/link';
import { getContractContent } from '@/services/contractService';
import SectionHeader from '@/components/shared/SectionHeader';

export const metadata = {
  title: 'Contract',
  description: 'Engagement agreement, etiquette, confidentiality, and terms.',
};

export default async function ContractPage() {
  const { data: contract } = await getContractContent();

  return (
    <article className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <SectionHeader
        eyebrow={contract.effectiveDate ? `Effective · ${contract.effectiveDate}` : 'Agreement'}
        title={contract.title || 'Engagement Agreement'}
        subtitle={contract.introduction}
      />

      <div className="mt-14 space-y-10">
        {contract.sections && contract.sections.length > 0 && (
          <div className="space-y-8 border border-[#e7e2da] bg-white p-8 sm:p-12">
            {contract.sections.map((section, idx) => (
              <section key={idx} className="border-b border-[#e7e2da] pb-8 last:border-b-0 last:pb-0">
                <h2 className="font-editorial text-2xl text-[#1c1917]">{section.heading}</h2>
                <p className="mt-3 whitespace-pre-line text-sm font-light leading-[1.9] text-[#57534e]">
                  {section.content}
                </p>
              </section>
            ))}
          </div>
        )}

        {contract.termsAndConditions && contract.termsAndConditions.length > 0 && (
          <section className="border border-[#e7e2da] bg-[#f4efea]/70 p-8 sm:p-10">
            <h2 className="font-editorial text-2xl text-[#1c1917]">Terms &amp; Conditions</h2>
            <ul className="mt-4 space-y-3 text-sm font-light leading-relaxed text-[#57534e]">
              {contract.termsAndConditions.map((term, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-[#a68a64]">—</span>
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {contract.notices && contract.notices.length > 0 && (
          <aside className="border-l-2 border-[#a68a64] bg-white px-6 py-5 text-xs font-light leading-relaxed text-[#57534e]">
            {contract.notices.map((notice, idx) => (
              <p key={idx}>{notice}</p>
            ))}
          </aside>
        )}
      </div>

      <div className="mt-14 text-center">
        <Link
          href="/private-delights-profile"
          className="inline-block bg-[#1c1917] px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#faf8f5] transition-colors hover:bg-[#a68a64]"
        >
          View Private Delights Profile
        </Link>
      </div>
    </article>
  );
}
