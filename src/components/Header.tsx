import { useEffect, useRef, useState } from 'react';
import { Eye, Menu, WifiOff, X } from 'lucide-react';
import type { Language } from '../types';
import type { Translations } from '../data/translations';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
  highContrast: boolean;
  setHighContrast: (v: boolean) => void;
  dataSaver: boolean;
  setDataSaver: (v: boolean) => void;
}

const LANGUAGES: Array<{ code: Language; label: string }> = [
  { code: 'tj', label: 'TJ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export function Header({
  lang,
  setLang,
  t,
  highContrast,
  setHighContrast,
  dataSaver,
  setDataSaver,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  const navItems = [
    { href: '#about', label: t.nav.about },
    { href: '#projects', label: t.nav.projects },
    { href: '#news', label: t.nav.news },
    { href: '#documents', label: t.nav.documents },
    { href: '#contacts', label: t.nav.contacts },
  ];

  useEffect(() => {
    if (!a11yOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setA11yOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [a11yOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-stone-200/80">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#0D5C54] via-[#C48422] to-[#9E2A2B]" aria-hidden="true" />
      <div className="max-w-6xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D5C54] rounded"
        >
          <svg
            viewBox="0 0 28 28"
            className="w-7 h-7 text-[#0D5C54] shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="14" cy="14" r="13" stroke="currentColor" strokeWidth="1.75" />
            <path
              d="M14 6.5C14 6.5 9.5 12 9.5 15.2C9.5 17.7 11.5 19.7 14 19.7C16.5 19.7 18.5 17.7 18.5 15.2C18.5 12 14 6.5 14 6.5Z"
              fill="#C48422"
              fillOpacity="0.22"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M8.5 21.5C10.5 20.5 17.5 20.5 19.5 21.5"
              stroke="#C48422"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-editorial">{t.brandName}</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-700"
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 hover:text-[#0D5C54] border-b-2 border-transparent hover:border-[#0D5C54] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D5C54]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Accessibility menu + Language switcher + Primary CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Accessibility & Low-Bandwidth Popover Trigger */}
          <div className="relative" ref={popoverRef}>
            <button
              type="button"
              onClick={() => setA11yOpen((prev) => !prev)}
              aria-expanded={a11yOpen}
              aria-label={t.a11y.menuButton}
              title={t.a11y.menuButton}
              className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer ${
                highContrast || dataSaver
                  ? 'bg-[#0D5C54] text-white border-[#0D5C54]'
                  : 'bg-[#F3EDE2] text-stone-700 border-stone-200 hover:bg-stone-200/70'
              }`}
            >
              <Eye className="w-4 h-4" />
            </button>

            {a11yOpen && (
              <div
                className="absolute right-0 mt-2 w-72 bg-white border border-stone-200 rounded-xl shadow-xl p-4 space-y-3 z-50"
                role="region"
                aria-label={t.a11y.menuButton}
              >
                <div className="text-xs font-bold text-stone-900 pb-2 border-b border-stone-100">
                  {t.a11y.menuButton} · WCAG 2.1 AA
                </div>

                <label className="flex items-start justify-between gap-3 cursor-pointer">
                  <div>
                    <div className="text-xs font-semibold text-stone-900">
                      {t.a11y.highContrastLabel}
                    </div>
                    <div className="text-[11px] text-stone-500 leading-snug">
                      {t.a11y.highContrastDesc}
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={highContrast}
                    onChange={(e) => setHighContrast(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#0D5C54] shrink-0 cursor-pointer"
                  />
                </label>

                <label className="flex items-start justify-between gap-3 pt-2 border-t border-stone-100 cursor-pointer">
                  <div>
                    <div className="text-xs font-semibold text-stone-900 inline-flex items-center gap-1.5">
                      <WifiOff className="w-3.5 h-3.5 text-[#0D5C54]" />
                      <span>{t.a11y.dataSaverLabel}</span>
                    </div>
                    <div className="text-[11px] text-stone-500 leading-snug">
                      {t.a11y.dataSaverDesc}
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={dataSaver}
                    onChange={(e) => setDataSaver(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#0D5C54] shrink-0 cursor-pointer"
                  />
                </label>
              </div>
            )}
          </div>

          <div
            className="hidden sm:flex items-center p-0.5 bg-[#F3EDE2] rounded-lg border border-stone-200/80"
            role="group"
            aria-label="Language switcher"
          >
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === item.code
                    ? 'bg-white text-[#0D5C54] shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <a
            href="#contacts"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#C48422] hover:bg-[#A86F1A] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C48422]"
          >
            {t.nav.contactBtn}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-stone-700 hover:bg-[#F3EDE2] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF7F2] border-b border-stone-200 shadow-lg px-4 py-4 space-y-4">
          <nav className="flex flex-col space-y-2" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="px-3 py-2.5 text-sm font-medium text-stone-700 hover:bg-[#F3EDE2] hover:text-[#0D5C54] rounded-lg"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-stone-200 flex items-center justify-between gap-3">
            <div className="flex items-center p-0.5 bg-[#F3EDE2] rounded-lg">
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                    lang === item.code ? 'bg-white text-[#0D5C54] shadow-xs' : 'text-stone-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <a
              href="#contacts"
              onClick={handleNavClick}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#C48422] rounded-lg whitespace-nowrap"
            >
              {t.nav.contactBtn}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

