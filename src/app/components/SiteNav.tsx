'use client';

import React, { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from './ThemeProvider';

const NAV_LINKS = [
  { name: 'Work', href: '#projects' },
  { name: 'Tech', href: '#tech-stack' },
  { name: 'Profiles', href: '#profiles' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Education', href: '#education' },
];

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, mounted, cycleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`site-nav fixed top-0 inset-x-0 z-50 h-[var(--nav-h)] flex items-center border-b border-[var(--paper-line)] transition-all duration-300 ${
        scrolled ? 'site-nav--scrolled' : ''
      }`}
    >
      <div className="content-shell flex items-center justify-between">
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--ink)] hover:text-[var(--wine)] transition-all duration-300 ease-out"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <a
            href="/Aryan_Surya_S_Resume.pdf"
            download="Aryan_Surya_S_Resume.pdf"
            className="button resume-download-button min-h-[44px] px-4 sm:px-5 py-2 text-xs sm:text-sm"
          >
            <Download size={15} aria-hidden="true" />
            <span>Resume</span>
          </a>
          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--paper-line)] text-[var(--ink)] hover:border-[var(--wine)] hover:text-[var(--wine)] transition-all duration-300 ease-out"
            onClick={cycleTheme}
            aria-label="Toggle theme"
          >
            {mounted && theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            type="button"
            className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--paper-line)] text-[var(--ink)] hover:border-[var(--wine)] hover:text-[var(--wine)] transition-all duration-300 ease-out"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`fixed inset-0 z-100 flex min-h-screen flex-col bg-[var(--background)] px-[var(--edge)] py-6 transition-all duration-300 ease-out md:hidden ${
          menuOpen ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--wine)]">
            Navigation
          </span>
          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--paper-line)] text-[var(--ink)] transition-all duration-300 ease-out hover:border-[var(--wine)] hover:text-[var(--wine)]"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-5" aria-label="Mobile navigation">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="section-subhead flex min-h-[44px] items-baseline border-b border-[var(--paper-line)] pb-4 text-[clamp(2.25rem,11vw,4.5rem)] font-bold leading-none tracking-[-0.025em] text-[var(--ink)] transition-all duration-300 ease-out hover:text-[var(--wine)] focus-visible:text-[var(--wine)]"
            >
              <span className="mr-4 font-mono text-xs uppercase tracking-widest text-[var(--wine)]">
                0{index + 1}
              </span>
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
