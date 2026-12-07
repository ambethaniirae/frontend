import Link from 'next/link';
import SectionHeader from '@/components/shared/SectionHeader';

export default function ContactSection({ contact = {} }) {
  return (
    <section className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 lg:py-28">
      <SectionHeader
        eyebrow="Direct Correspondence"
        title={contact.heading || 'Inquiries & Booking'}
        subtitle={contact.description}
      />

      <div className="mt-10 grid grid-cols-1 gap-6 border border-[#e7e2da] bg-white p-8 sm:grid-cols-2 sm:p-10">
        <div>
          <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#a68a64]">Email</p>
          <p className="mt-2 font-editorial text-xl text-[#1c1917]">
            {contact.email || 'inquiries@example.com'}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#a68a64]">
            Direct Line
          </p>
          <p className="mt-2 font-editorial text-xl text-[#1c1917]">
            {contact.phone || 'Available upon screening'}
          </p>
        </div>
      </div>

      {contact.locationNote && (
        <p className="mt-6 text-xs font-light tracking-wide text-[#78716c]">{contact.locationNote}</p>
      )}

      <div className="mt-8">
        <Link
          href="/private-delights-profile"
          className="inline-block border-b border-[#1c1917] pb-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#1c1917] transition-colors hover:border-[#a68a64] hover:text-[#a68a64]"
        >
          View Private Delights Profile
        </Link>
      </div>
    </section>
  );
}
