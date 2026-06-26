'use client';

import React, { memo, useEffect, useRef } from 'react';
import { useIsDesktop } from '@/hooks/useMediaQuery';
import { useActiveFeature } from '@/hooks/useActiveFeature';
import { features } from '@/data/features';

/* ── Bento grid layout on desktop ── */
const BentoGrid = memo(function BentoGrid({
  activeIndex,
  setActive,
}: {
  activeIndex: number;
  setActive: (i: number) => void;
}) {
  return (
    <div
      className="grid gap-4"
      style={{
        gridTemplateColumns: 'repeat(12, 1fr)',
        gridAutoRows: 'minmax(120px, auto)',
      }}
      role="list"
      aria-label="Platform features"
    >
      {/* Card 0 — large, spans 7 cols × 3 rows */}
      <FeatureCard
        feature={features[0]}
        active={activeIndex === 0}
        onClick={() => setActive(0)}
        style={{ gridColumn: 'span 7', gridRow: 'span 3' }}
        role="listitem"
      />

      {/* Card 1 — medium, spans 5 cols × 1.5 rows */}
      <FeatureCard
        feature={features[1]}
        active={activeIndex === 1}
        onClick={() => setActive(1)}
        style={{ gridColumn: 'span 5', gridRow: 'span 2' }}
        role="listitem"
      />

      {/* Card 2 — spans 5 cols × 1.5 rows */}
      <FeatureCard
        feature={features[2]}
        active={activeIndex === 2}
        onClick={() => setActive(2)}
        style={{ gridColumn: 'span 5', gridRow: 'span 2' }}
        role="listitem"
      />

      {/* Card 3 — spans 4 cols × 2 rows */}
      <FeatureCard
        feature={features[3]}
        active={activeIndex === 3}
        onClick={() => setActive(3)}
        style={{ gridColumn: 'span 4', gridRow: 'span 2' }}
        role="listitem"
      />

      {/* Card 4 — spans 4 cols × 2 rows */}
      <FeatureCard
        feature={features[4]}
        active={activeIndex === 4}
        onClick={() => setActive(4)}
        style={{ gridColumn: 'span 4', gridRow: 'span 2' }}
        role="listitem"
      />

      {/* Card 5 — spans 4 cols × 2 rows */}
      <FeatureCard
        feature={features[5]}
        active={activeIndex === 5}
        onClick={() => setActive(5)}
        style={{ gridColumn: 'span 4', gridRow: 'span 2' }}
        role="listitem"
      />
    </div>
  );
});

/* ── Accordion on mobile ── */
const Accordion = memo(function Accordion({
  activeIndex,
  toggle,
}: {
  activeIndex: number;
  toggle: (i: number) => void;
}) {
  return (
    <div className="space-y-3" role="list" aria-label="Platform features">
      {features.map((feature, i) => {
        const open = activeIndex === i;
        return (
          <article
            key={feature.id}
            className="rounded-card overflow-hidden"
            style={{ background: 'rgba(17,76,90,0.5)', border: `1px solid ${open ? 'rgba(255,200,1,0.4)' : 'rgba(217,232,226,0.1)'}`, transition: 'border-color 250ms ease' }}
            role="listitem"
          >
            <button
              className="w-full flex items-center justify-between px-5 py-4 text-left"
              onClick={() => toggle(i)}
              aria-expanded={open}
              aria-controls={`accordion-body-${i}`}
              id={`accordion-header-${i}`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl" aria-hidden="true">{feature.icon}</span>
                <div>
                  <div
                    className="font-mono font-600 text-arctic text-sm"
                    style={{ fontFamily: 'JetBrains Mono', fontWeight: 600 }}
                  >
                    {feature.title}
                  </div>
                  <span className="tag-pill mt-1 inline-flex text-xs" style={{ fontSize: '0.65rem' }}>
                    {feature.tag}
                  </span>
                </div>
              </div>
              <span
                className="text-yellow flex-shrink-0 ml-2 transition-transform duration-300"
                style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)', fontSize: '1.25rem' }}
                aria-hidden="true"
              >
                +
              </span>
            </button>

            <div
              id={`accordion-body-${i}`}
              role="region"
              aria-labelledby={`accordion-header-${i}`}
              className={`accordion-body ${open ? 'open' : ''}`}
            >
              <div className="px-5 pb-5">
                <p className="font-sans text-mint text-sm leading-relaxed" style={{ fontFamily: 'Inter' }}>
                  {feature.description}
                </p>
                {feature.stat && (
                  <div className="mt-3 flex items-center gap-2">
                    <span className="font-mono font-700 text-yellow" style={{ fontFamily: 'JetBrains Mono' }}>
                      {feature.stat.value}
                    </span>
                    <span className="text-mint/60 text-xs" style={{ fontFamily: 'Inter' }}>
                      {feature.stat.label}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
});

/* ── Individual feature card (desktop) ── */
const FeatureCard = memo(function FeatureCard({
  feature,
  active,
  onClick,
  style,
  role,
}: {
  feature: (typeof features)[0];
  active: boolean;
  onClick: () => void;
  style?: React.CSSProperties;
  role?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className="feature-card-enter card-base cursor-pointer p-5 flex flex-col justify-between"
      style={{
        ...style,
        background: active ? 'rgba(255,200,1,0.08)' : 'rgba(17,76,90,0.5)',
        border: `1px solid ${active ? 'rgba(255,200,1,0.4)' : 'rgba(217,232,226,0.1)'}`,
        transitionDelay: `${feature.id * 80}ms`,
      }}
      onClick={onClick}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick()}
      tabIndex={0}
      role={role || 'button'}
      aria-pressed={active}
      aria-label={`${feature.title} — ${feature.tag}`}
    >
      <div>
        <div className="flex items-start justify-between mb-3">
          <span className="text-2xl" aria-hidden="true">{feature.icon}</span>
          <span className="tag-pill" style={{ fontSize: '0.65rem' }}>{feature.tag}</span>
        </div>
        <h3
          className="font-mono font-600 text-arctic mb-2"
          style={{ fontFamily: 'JetBrains Mono', fontWeight: 600, fontSize: 'clamp(0.85rem, 1.2vw, 1.1rem)' }}
        >
          {feature.title}
        </h3>
        <p className="font-sans text-mint/70 text-sm leading-relaxed" style={{ fontFamily: 'Inter' }}>
          {feature.description}
        </p>
      </div>
      {feature.stat && (
        <div className="mt-4 pt-4" style={{ borderTop: '1px solid rgba(217,232,226,0.1)' }}>
          <span className="font-mono font-700 text-yellow text-xl" style={{ fontFamily: 'JetBrains Mono' }}>
            {feature.stat.value}
          </span>
          <span className="font-sans text-mint/50 text-xs ml-2" style={{ fontFamily: 'Inter' }}>
            {feature.stat.label}
          </span>
        </div>
      )}
    </article>
  );
});

/* ── Main Features section ── */
const Features = memo(function Features() {
  const isDesktop = useIsDesktop();
  const { activeIndex, setActive, toggle } = useActiveFeature(0);

  return (
    <section
      id="features"
      className="section-pad"
      style={{ background: 'var(--navy)' }}
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <header className="mb-14 max-w-2xl">
          <span className="tag-pill mb-4 inline-flex">Platform capabilities</span>
          <h2
            id="features-heading"
            className="font-mono font-700 text-arctic"
            style={{ fontFamily: 'JetBrains Mono', fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', fontWeight: 700, lineHeight: 1.15 }}
          >
            Everything your team needs to ship AI at scale
          </h2>
          <p className="mt-4 font-sans text-mint/70 text-lg leading-relaxed" style={{ fontFamily: 'Inter' }}>
            From inference to orchestration, NextGen AI Platform handles the entire
            AI operations layer so your engineers can focus on building.
          </p>
        </header>

        {/* Adaptive layout */}
        {isDesktop ? (
          <BentoGrid activeIndex={activeIndex} setActive={setActive} />
        ) : (
          <Accordion activeIndex={activeIndex} toggle={toggle} />
        )}
      </div>
    </section>
  );
});

export default Features;
