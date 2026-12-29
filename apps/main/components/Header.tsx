'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { trackNavigation } from '@/lib/analytics';

const NAV_LINKS = [
  { href: '/start-here', label: 'Start Here' },
  { href: '/learn', label: 'Learn' },
  { href: '/resources', label: 'Resources' },
  { href: '/grounding', label: 'Grounding' },
  { href: '/mental-health-professionals', label: 'Therapists' },
  { href: '/stories', label: 'Stories' },
  { href: '/about', label: 'About' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="glass sticky top-0 z-[70]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            href="/"
            onClick={() => trackNavigation('/', 'Home')}
            className="flex items-center gap-2 text-xl font-semibold text-on-surface hover:text-primary no-underline"
          >
            <Image
              src="/logo-final.svg"
              alt="CPTSD.in"
              width={40}
              height={40}
              className="h-9 w-9"
              priority
            />
            <span className="font-serif">CPTSD.in</span>
          </Link>

          <div className="hidden lg:flex items-center space-x-6 text-sm">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => trackNavigation(item.href, item.label)}
                className="text-on-surface-variant hover:text-primary no-underline font-medium"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/find-help"
              onClick={() => trackNavigation('/find-help', 'Find Help')}
              className="inline-flex items-center rounded-lg bg-gradient-to-r from-primary to-primary-container px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity no-underline"
            >
              Find Help
            </Link>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <Link
              href="/find-help"
              onClick={() => trackNavigation('/find-help', 'Find Help Mobile')}
              className="inline-flex items-center rounded-lg bg-gradient-to-r from-primary to-primary-container px-3 py-1.5 text-xs font-medium text-white no-underline"
            >
              Find Help
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-on-surface-variant hover:text-primary focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu: background shift instead of border */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-surface-container-low rounded-b-xl pb-3">
            <div className="px-2 pt-2 space-y-1">
              <Link
                href="/"
                className="block px-3 py-2 text-base font-medium text-on-surface-variant hover:text-primary hover:bg-surface-variant rounded-lg no-underline"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-2 text-base font-medium text-on-surface-variant hover:text-primary hover:bg-surface-variant rounded-lg no-underline"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/find-help"
                className="block px-3 py-2 text-base font-medium text-primary hover:bg-surface-variant rounded-lg no-underline"
                onClick={() => setMobileMenuOpen(false)}
              >
                Find Help &amp; Helplines
              </Link>
              <Link
                href="/blog"
                className="block px-3 py-2 text-base font-medium text-on-surface-variant hover:text-primary hover:bg-surface-variant rounded-lg no-underline"
                onClick={() => setMobileMenuOpen(false)}
              >
                Blog
              </Link>
              <Link
                href="/mental-health-professionals/submit"
                className="block px-3 py-2 text-base font-medium text-on-surface-variant hover:text-primary hover:bg-surface-variant rounded-lg no-underline"
                onClick={() => setMobileMenuOpen(false)}
              >
                List Your Practice (Free)
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
