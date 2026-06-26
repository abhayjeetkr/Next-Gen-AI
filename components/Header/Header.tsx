'use client';

import React, { useState, useEffect, memo } from 'react';

const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#workflow', label: 'Workflow' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#faq', label: 'FAQ' },
];

const Header = memo(function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'nav-glass' : 'bg-transparent'
      }`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-2 focus-visible:outline-none"
            aria-label="NextGen AI Platform — Home"
          >
            <span className="w-8 h-8 rounded-lg bg-yellow flex items-center justify-center" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 1L16 5V13L9 17L2 13V5L9 1Z" fill="#172B36" />
                <path d="M9 5L13 7.5V12.5L9 15L5 12.5V7.5L9 5Z" fill="#FFC801" fillOpacity="0.6" />
              </svg>
            </span>
            <span className="font-mono font-700 text-arctic text-lg tracking-tight" style={{ fontFamily: 'JetBrains Mono' }}>
              NextGen<span className="text-yellow">AI</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-btn text-mint hover:text-arctic hover:bg-teal/30 transition-all duration-150 text-sm font-medium font-sans"
                style={{ fontFamily: 'Inter' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#pricing"
              className="text-sm font-medium text-mint hover:text-arctic transition-colors duration-150"
              style={{ fontFamily: 'Inter' }}
            >
              Sign in
            </a>
            <a
              href="#pricing"
              className="px-5 py-2 rounded-btn bg-yellow hover:bg-orange text-navy font-semibold text-sm transition-all duration-150 cta-pulse"
              style={{ fontFamily: 'Inter' }}
            >
              Start free trial
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-md text-mint hover:text-arctic hover:bg-teal/30 transition-all duration-150"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              {menuOpen ? (
                <>
                  <line x1="3" y1="3" x2="19" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="19" y1="3" x2="3" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="19" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="3" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`lg:hidden nav-glass transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-screen' : 'max-h-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="px-4 py-3 rounded-btn text-mint hover:text-arctic hover:bg-teal/30 transition-all duration-150 text-sm font-medium"
              style={{ fontFamily: 'Inter' }}
            >
              {link.label}
            </a>
          ))}
          <div className="border-t border-mint/10 mt-2 pt-3">
            <a
              href="#pricing"
              onClick={closeMenu}
              className="block w-full text-center px-5 py-3 rounded-btn bg-yellow hover:bg-orange text-navy font-semibold text-sm transition-all duration-150"
              style={{ fontFamily: 'Inter' }}
            >
              Start free trial
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
});

export default Header;
