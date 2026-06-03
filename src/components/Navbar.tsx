'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/context';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: '#start', label: t.nav.start },
    { href: '#how-to-start', label: t.nav.howToStart },
    { href: '#etfs', label: t.nav.etfs },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#calculator', label: t.nav.calculator },
    { href: '#test', label: t.nav.test },
    { href: '#security', label: t.nav.security },
    { href: '#ebooks', label: t.nav.ebooks },
    { href: '#faq', label: t.nav.faq },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#start" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center">
              <span className="text-dark-900 font-bold text-sm">OP</span>
            </div>
            <span className="text-lg font-bold hidden sm:block">
              <span className="gradient-text">OszczedzajProsto</span>
              <span className="text-gray-400 text-sm">.pl</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden xl:flex items-center space-x-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm text-gray-300 hover:text-brand-green transition-colors rounded-lg hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Language switcher + mobile toggle */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center bg-dark-700 rounded-full p-1">
              <button
                onClick={() => setLang('pl')}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                  lang === 'pl'
                    ? 'bg-gradient-brand text-dark-900'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                PL
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                  lang === 'en'
                    ? 'bg-gradient-brand text-dark-900'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="xl:hidden glass-strong border-t border-white/5">
          <div className="px-4 py-4 space-y-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-sm text-gray-300 hover:text-brand-green hover:bg-white/5 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
