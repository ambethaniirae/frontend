import Link from 'next/link';
import { getAboutContent } from '@/services/aboutService';
import SectionHeader from '@/components/shared/SectionHeader';

export const metadata = {
  title: 'About — Introduction',
  description: 'Personal introduction, editorial photography, profile attributes, and philosophy.',
};

export default async function AboutPage() {
  const { data: about } = await getAboutContent();
  const paragraphs = (about.description || '').split('\n').filter(Boolean);
  const visibleBlocks = (about.contentBlocks || []).filter((block) => block.visible !== false);

  return (
    <article className="bg-[#faf8f5]">
      {/* Editorial Header & Portrait */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <SectionHeader
          eyebrow={about.subheading || 'Introduction'}
          title={about.heading || about.title || 'About Me'}
        />

        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            {about.mainImage?.url && (
              <figure className="overflow-hidden bg-[#f4efea]">
                <img
                  src={about.mainImage.url}
                  alt={about.mainImage.alt || about.heading || 'Editorial portrait'}
                  fetchPriority="high"
                  className="aspect-[3/4] w-full object-cover"
                />
                {about.mainImage.caption && (
                  <figcaption className="px-4 py-3 text-center text-[11px] tracking-wider text-[#78716c]">
                    {about.mainImage.caption}
                  </figcaption>
                )}
              </figure>
            )}
          </div>

          <div className="space-y-6 lg:col-span-7">
            {paragraphs.map((text, idx) => (
              <p
                key={idx}
                className="text-sm font-light leading-[1.95] text-[#57534e] sm:text-[15px]"
              >
                {text}
              </p>
            ))}

            {/* Dynamic Profile Attributes */}
            {about.attributes && about.attributes.length > 0 && (
              <div className="pt-6">
                <h2 className="font-editorial text-2xl text-[#1c1917]">Profile Details</h2>
                <dl className="mt-4 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-[#e7e2da] pt-5 sm:grid-cols-2">
                  {about.attributes.map((attr, idx) => (
                    <div key={idx} className="flex items-baseline justify-between border-b border-[#e7e2da]/70 pb-2.5">
                      <dt className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#a68a64]">
                        {attr.label}
                      </dt>
                      <dd className="text-sm font-normal text-[#1c1917]">{attr.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Interests */}
            {about.interests && about.interests.length > 0 && (
              <div className="pt-4">
                <h2 className="font-editorial text-2xl text-[#1c1917]">Interests &amp; Curations</h2>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {about.interests.map((interest, idx) => (
                    <li
                      key={idx}
                      className="border border-[#e7e2da] bg-white px-4 py-1.5 text-[11px] tracking-[0.14em] uppercase text-[#57534e]"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Additional Editorial Photography */}
      {about.additionalImages && about.additionalImages.length > 0 && (
        <section className="border-y border-[#e7e2da] bg-[#f4efea]/70 py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {about.additionalImages.map((img, idx) => (
                <figure key={idx} className="overflow-hidden bg-white">
                  <img
                    src={img.url}
                    alt={img.alt || img.caption || `Editorial photograph ${idx + 1}`}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  {img.caption && (
                    <figcaption className="px-4 py-3 text-center text-[11px] tracking-wider text-[#78716c]">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Flexible Content Blocks */}
      {visibleBlocks.length > 0 && (
        <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="space-y-12">
            {visibleBlocks.map((block, idx) => (
              <div key={idx} className="border-b border-[#e7e2da] pb-10 last:border-b-0">
                {block.heading && (
                  <h2 className="font-editorial text-2xl text-[#1c1917] sm:text-3xl">
                    {block.heading}
                  </h2>
                )}
                {block.body && (
                  <p className="mt-4 whitespace-pre-line text-sm font-light leading-[1.95] text-[#57534e]">
                    {block.body}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              href="/gallery"
              className="bg-[#1c1917] px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#faf8f5] transition-colors hover:bg-[#a68a64]"
            >
              View Gallery
            </Link>
            <Link
              href="/rates"
              className="border border-[#1c1917] px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#1c1917] transition-colors hover:bg-[#1c1917] hover:text-[#faf8f5]"
            >
              View Rates
            </Link>
          </div>
        </section>
      )}
    </article>
  );
}
