import Link from 'next/link';
import SectionHeader from '@/components/shared/SectionHeader';

export default function FeaturedGallerySection({ items = [] }) {
  const preview = items.slice(0, 4);
  if (preview.length === 0) return null;

  return (
    <section className="border-y border-[#e7e2da] bg-[#f4efea]/65 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="Photography"
          title="Featured Gallery"
          subtitle="A curated selection of recent editorial portraits and moments."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {preview.map((item) => (
            <Link
              key={item._id}
              href="/gallery"
              className="group block overflow-hidden bg-white"
            >
              <div className="overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.alt || item.title}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              {item.caption && (
                <p className="px-4 py-3 text-center text-[11px] tracking-wider text-[#57534e]">
                  {item.caption}
                </p>
              )}
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/gallery"
            className="inline-block border border-[#1c1917] px-8 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#1c1917] transition-colors hover:bg-[#1c1917] hover:text-[#faf8f5]"
          >
            Explore Complete Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
