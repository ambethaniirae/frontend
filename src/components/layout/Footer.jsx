import Link from 'next/link';
import { NAV_LINKS } from '@/constants/navigation';

export default function Footer({ brandName = 'Ayah Bella', footer = {} }) {
  const tagline =
    footer.tagline || 'Curated editorial presence — discretion, elegance, and authenticity.';
  const disclaimer =
    footer.disclaimer || 'This website is intended strictly for consenting adults (18+).';
  const copyright =
    footer.copyright || `© ${new Date().getFullYear()} ${brandName}. All rights reserved.`;

  return (
    <footer className="border-t border-[#e7e2da] bg-[#f4efea]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <Link
            href="/"
            className="font-editorial text-2xl tracking-[0.18em] uppercase text-[#1c1917]"
          >
            {brandName}
          </Link>
          <p className="mt-3 max-w-md text-xs font-light tracking-wide text-[#57534e]">
            {tagline}
          </p>

          <nav aria-label="Footer navigation" className="mt-8">
            <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#57534e] transition-colors hover:text-[#1c1917]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 h-px w-24 bg-[#d6cec2]" />

          <p className="mt-6 text-[11px] tracking-wide text-[#78716c]">{disclaimer}</p>
          <p className="mt-2 text-[11px] tracking-wider text-[#78716c]">{copyright}</p>
        </div>
      </div>
    </footer>
  );
}
