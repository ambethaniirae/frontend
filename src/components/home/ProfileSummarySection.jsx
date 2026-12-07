import SectionHeader from '@/components/shared/SectionHeader';

export default function ProfileSummarySection({ profileSummary = {} }) {
  const attributes = profileSummary.attributes || [];

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
      <SectionHeader
        eyebrow="Profile"
        title={profileSummary.heading || 'At a Glance'}
        subtitle={profileSummary.availability}
      />

      {attributes.length > 0 && (
        <dl className="mt-12 grid grid-cols-2 divide-y divide-[#e7e2da] border-y border-[#e7e2da] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {attributes.map((attr, idx) => (
            <div key={idx} className="px-4 py-6 text-center">
              <dt className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#a68a64]">
                {attr.label}
              </dt>
              <dd className="mt-2 font-editorial text-xl text-[#1c1917]">{attr.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {profileSummary.location && (
        <p className="mt-8 text-center text-xs tracking-[0.18em] uppercase text-[#78716c]">
          {profileSummary.location}
        </p>
      )}
    </section>
  );
}
