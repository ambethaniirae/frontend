import { getPrivateDelightsContent } from '@/services/privateDelightsService';
import SectionHeader from '@/components/shared/SectionHeader';

export const metadata = {
  title: 'Private Delights Profile',
  description: 'Verified Private Delights profile details and external link.',
};

export default async function PrivateDelightsProfilePage() {
  const { data: profile } = await getPrivateDelightsContent();

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <SectionHeader
        eyebrow="Verified Presence"
        title={profile.title || 'Private Delights Profile'}
        subtitle={profile.location}
      />

      <div className="mt-14 grid grid-cols-1 items-center gap-12 border border-[#e7e2da] bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
        <div className="lg:col-span-5">
          {profile.featuredImage?.url ? (
            <div className="overflow-hidden bg-[#f4efea]">
              <img
                src={profile.featuredImage.url}
                alt={profile.featuredImage.alt || profile.displayName || profile.title}
                fetchPriority="high"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-[3/4] w-full bg-[#f4efea]" />
          )}
        </div>

        <div className="space-y-6 lg:col-span-7">
          {profile.displayName && (
            <h2 className="font-editorial text-3xl text-[#1c1917] sm:text-4xl">
              {profile.displayName}
            </h2>
          )}

          {profile.description && (
            <p className="whitespace-pre-line text-sm font-light leading-[1.95] text-[#57534e]">
              {profile.description}
            </p>
          )}

          {profile.details && profile.details.length > 0 && (
            <dl className="grid grid-cols-1 gap-4 border-y border-[#e7e2da] py-6 sm:grid-cols-2">
              {profile.details.map((detail, idx) => (
                <div key={idx}>
                  <dt className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#a68a64]">
                    {detail.label}
                  </dt>
                  <dd className="mt-1 text-sm text-[#1c1917]">{detail.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {profile.profileUrl && (
            <div className="pt-2">
              <a
                href={profile.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1c1917] px-8 py-4 text-[11px] font-medium tracking-[0.22em] uppercase text-[#faf8f5] transition-colors hover:bg-[#a68a64]"
              >
                <span>{profile.ctaLabel || 'Visit Private Delights Profile'}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
