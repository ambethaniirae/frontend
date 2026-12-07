import Link from 'next/link';

export default function HeroSection({ homepage }) {
  const heroUrl = homepage?.heroImage?.url;
  const heroAlt = homepage?.heroImage?.alt || homepage?.title || 'Editorial hero portrait';

  return (
    <section className="relative overflow-hidden bg-[#1c1917]">
      <div className="relative mx-auto flex min-h-[72vh] max-w-7xl items-end px-5 py-20 sm:min-h-[82vh] sm:px-8 lg:px-12 lg:py-28">
        {heroUrl && (
          <img
            src={heroUrl}
            alt={heroAlt}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1c1917]/85 via-[#1c1917]/30 to-[#1c1917]/20"
        />

        <div className="relative z-10 max-w-2xl text-[#faf8f5]">
          <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#e6d5bc]">
            {homepage?.brandName || 'Ayah Bella'}
          </p>
          <h1 className="mt-4 font-editorial text-4xl font-light leading-[1.12] tracking-wide sm:text-5xl lg:text-6xl">
            {homepage?.title}
          </h1>
          {homepage?.subtitle && (
            <p className="mt-5 max-w-xl text-sm font-light leading-relaxed text-[#f4efea]/90 sm:text-base">
              {homepage.subtitle}
            </p>
          )}

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/about"
              className="bg-[#faf8f5] px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#1c1917] transition-colors hover:bg-[#a68a64] hover:text-white"
            >
              Introduction
            </Link>
            <Link
              href="/gallery"
              className="border border-[#faf8f5]/70 px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#faf8f5] transition-colors hover:border-[#faf8f5] hover:bg-[#faf8f5]/10"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
