'use client';

import React, { memo } from 'react';

const companies = [
  { name: 'Stripe', abbr: 'Stripe' },
  { name: 'Vercel', abbr: 'Vercel' },
  { name: 'PlanetScale', abbr: 'PlanetScale' },
  { name: 'Hashicorp', abbr: 'HashiCorp' },
  { name: 'Figma', abbr: 'Figma' },
  { name: 'Datadog', abbr: 'Datadog' },
  { name: 'Supabase', abbr: 'Supabase' },
  { name: 'Linear', abbr: 'Linear' },
];

// Duplicate for seamless loop
const allCompanies = [...companies, ...companies];

const TrustedBy = memo(function TrustedBy() {
  return (
    <section
      id="trusted-by"
      aria-label="Trusted by leading engineering teams"
      style={{ background: 'var(--teal)', borderTop: '1px solid rgba(217,232,226,0.08)', borderBottom: '1px solid rgba(217,232,226,0.08)' }}
      className="py-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <p
          className="font-sans text-sm font-medium tracking-widest uppercase"
          style={{ fontFamily: 'Inter', color: 'rgba(217,232,226,0.5)', letterSpacing: '0.15em' }}
        >
          Trusted by engineering teams at
        </p>
      </div>

      <div className="relative" aria-hidden="true">
        {/* Fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, var(--teal), transparent)' }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(270deg, var(--teal), transparent)' }}
        />

        <div className="overflow-hidden">
          <div className="ticker-track" aria-hidden="true">
            {allCompanies.map((company, i) => (
              <div
                key={`${company.name}-${i}`}
                className="flex-shrink-0 mx-10 flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity duration-200"
              >
                {/* Monogram icon */}
                <span
                  className="w-8 h-8 rounded-md flex items-center justify-center font-mono font-700 text-sm"
                  style={{
                    fontFamily: 'JetBrains Mono',
                    background: 'rgba(241,246,244,0.08)',
                    color: 'var(--arctic)',
                  }}
                >
                  {company.abbr[0]}
                </span>
                <span
                  className="font-sans font-semibold text-arctic whitespace-nowrap"
                  style={{ fontFamily: 'Inter', fontSize: '1rem' }}
                >
                  {company.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="max-w-4xl mx-auto px-4 mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {[
          { value: '2,400+', label: 'Engineering teams' },
          { value: '$18M+', label: 'Ops cost saved' },
          { value: '140M+', label: 'Tasks automated' },
          { value: '99.99%', label: 'Platform uptime' },
        ].map((stat) => (
          <div key={stat.label}>
            <div
              className="font-mono font-700 text-yellow"
              style={{ fontFamily: 'JetBrains Mono', fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}
            >
              {stat.value}
            </div>
            <div
              className="font-sans text-sm mt-1"
              style={{ fontFamily: 'Inter', color: 'rgba(217,232,226,0.6)' }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});

export default TrustedBy;
