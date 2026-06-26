'use client';

import React, { memo } from 'react';

const footerLinks = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'API Docs'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Security', 'Trust Center', 'Cookie Policy'],
  Support: ['Documentation', 'Community', 'Status Page', 'Service SLA', 'Contact Sales'],
};

const Footer = memo(function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      style={{ background: 'var(--teal)', borderTop: '1px solid rgba(217,232,226,0.1)' }}
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-10 py-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a
              href="/"
              className="flex items-center gap-2 mb-4"
              aria-label="NextGen AI Platform — Home"
            >
              <span className="w-8 h-8 rounded-lg bg-yellow flex items-center justify-center" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M9 1L16 5V13L9 17L2 13V5L9 1Z" fill="#172B36" />
                  <path d="M9 5L13 7.5V12.5L9 15L5 12.5V7.5L9 5Z" fill="#FFC801" fillOpacity="0.6" />
                </svg>
              </span>
              <span className="font-mono font-700 text-arctic text-lg" style={{ fontFamily: 'JetBrains Mono' }}>
                NextGen<span className="text-yellow">AI</span>
              </span>
            </a>
            <p className="font-sans text-mint/60 text-sm leading-relaxed max-w-xs" style={{ fontFamily: 'Inter' }}>
              Autonomous AI infrastructure for engineering teams that move fast and
              can&apos;t afford to break things.
            </p>

            {/* Socials */}
            <div className="flex gap-3 mt-6" aria-label="Social media links">
              {[
                { label: 'GitHub', href: '#', icon: 'GH' },
                { label: 'Twitter / X', href: '#', icon: 'TW' },
                { label: 'LinkedIn', href: '#', icon: 'LI' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-md flex items-center justify-center font-mono text-xs font-600 transition-all duration-150"
                  style={{
                    fontFamily: 'JetBrains Mono',
                    background: 'rgba(23,43,54,0.5)',
                    color: 'var(--mint)',
                    border: '1px solid rgba(217,232,226,0.1)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'var(--yellow)';
                    (e.currentTarget as HTMLElement).style.color = 'var(--navy)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(23,43,54,0.5)';
                    (e.currentTarget as HTMLElement).style.color = 'var(--mint)';
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <nav key={category} aria-label={`${category} links`}>
              <h3
                className="font-mono font-600 text-arctic text-sm mb-4"
                style={{ fontFamily: 'JetBrains Mono', fontWeight: 600 }}
              >
                {category}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-sans text-sm transition-colors duration-150"
                      style={{ fontFamily: 'Inter', color: 'rgba(217,232,226,0.55)' }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--arctic)')}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(217,232,226,0.55)')}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6"
          style={{ borderTop: '1px solid rgba(217,232,226,0.08)' }}
        >
          <p className="font-sans text-sm" style={{ fontFamily: 'Inter', color: 'rgba(217,232,226,0.4)' }}>
            &copy; {year} NextGen AI, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full bg-green-400 inline-block"
              aria-hidden="true"
              style={{ background: '#28C940' }}
            />
            <span className="font-mono text-xs" style={{ fontFamily: 'JetBrains Mono', color: 'rgba(217,232,226,0.45)' }}>
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
