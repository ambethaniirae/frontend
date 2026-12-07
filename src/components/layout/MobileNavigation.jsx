'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/constants/navigation';

export default function MobileNavigation({ open, onClose }) {
  const pathname = usePathname();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        className="fixed inset-0 bg-[#1c1917]/50 backdrop-blur-[2px]"
      />
      <div className="relative z-10 ml-auto flex h-full w-80 max-w-[85vw] flex-col bg-[#faf8f5] px-8 py-8 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e7e2da] pb-5">
          <span className="font-editorial text-xl tracking-[0.14em] uppercase text-[#1c1917]">
            Navigation
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-2 text-[#57534e] transition-colors hover:text-[#1c1917]"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav aria-label="Mobile Primary" className="mt-8 flex-1">
          <ul className="space-y-5">
            <li>
              <Link
                href="/"
                onClick={onClose}
                aria-current={pathname === '/' ? 'page' : undefined}
                className={`block text-xs font-medium tracking-[0.2em] uppercase transition-colors ${
                  pathname === '/'
                    ? 'text-[#a68a64]'
                    : 'text-[#57534e] hover:text-[#1c1917]'
                }`}
              >
                Home
              </Link>
            </li>
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block border-l-2 py-1 pl-3 text-xs font-medium tracking-[0.2em] uppercase transition-colors ${
                      isActive
                        ? 'border-[#a68a64] text-[#1c1917]'
                        : 'border-transparent text-[#57534e] hover:border-[#e7e2da] hover:text-[#1c1917]'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <p className="border-t border-[#e7e2da] pt-5 text-[11px] tracking-wide text-[#78716c]">
          18+ Adults Only · Private &amp; Discreet
        </p>
      </div>
    </div>
  );
}
