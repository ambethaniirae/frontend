'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/constants/navigation';
import MobileNavigation from './MobileNavigation';

export default function Header({ brandName = 'Ayah Bella' }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#e7e2da]/90 bg-[#faf8f5]/92 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Logo on the left */}
          <Link
            href="/"
            className="font-editorial text-2xl font-normal tracking-[0.16em] uppercase text-[#1c1917] transition-opacity hover:opacity-75 sm:text-[26px]"
          >
            {brandName}
          </Link>

          {/* Desktop Navigation on the right */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7 xl:gap-9">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative py-2 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                        isActive
                          ? 'text-[#1c1917]'
                          : 'text-[#57534e] hover:text-[#1c1917]'
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#a68a64]"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center gap-2 border border-[#e7e2da] px-3.5 py-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[#1c1917] transition-colors hover:border-[#a68a64] lg:hidden"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <span>Menu</span>
          </button>
        </div>
      </header>

      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
