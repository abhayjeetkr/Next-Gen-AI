'use client';

import React, { memo, useEffect, useRef } from 'react';

const metrics = [
  { value: '99.99%', label: 'Uptime SLA' },
  { value: '<50ms', label: 'P99 Latency' },
  { value: '12×', label: 'Faster Builds' },
  { value: '80%', label: 'Ops Reduction' },
];

const codeLines = [
  '> workflow.deploy("prod")',
  '✓ Analyzing dependencies...',
  '✓ Fine-tuning model v2.4.1',
  '✓ 47 tasks routed autonomously',
  '→ Deploy complete in 1.2s',
];

const DashboardIllustration = memo(function DashboardIllustration() {
  const codeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = codeRef.current;
    if (!el) return;
    const lines = el.querySelectorAll<HTMLElement>('.code-line');
    lines.forEach((line, i) => {
      line.style.opacity = '0';
      line.style.transform = 'translateX(-8px)';
      const timeout = setTimeout(() => {
        line.style.transition = 'opacity 250ms ease-out, transform 250ms ease-out';
        line.style.opacity = '1';
        line.style.transform = 'translateX(0)';
      }, 600 + i * 180);
      return () => clearTimeout(timeout);
    });
  }, []);

  return (
    <div
      className="relative dashboard-float animate-hero-visual"
      aria-hidden="true"
      role="img"
      aria-label="AI Platform dashboard showing autonomous workflow deployment"
    >
      {/* Main card */}
      <div
        className="rounded-pricing overflow-hidden"
        style={{
          background: 'rgba(17,76,90,0.4)',
          border: '1px solid rgba(217,232,226,0.15)',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
        }}
      >
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: '1px solid rgba(217,232,226,0.1)', background: 'rgba(23,43,54,0.6)' }}>
          <span className="w-3 h-3 rounded-full" style={{ background: '#FF5F57' }} />
          <span className="w-3 h-3 rounded-full" style={{ background: '#FFBD2E' }} />
          <span className="w-3 h-3 rounded-full" style={{ background: '#28C940' }} />
          <span className="ml-3 font-mono text-xs text-mint/60" style={{ fontFamily: 'JetBrains Mono' }}>
            nextgen-ai — workflow engine
          </span>
        </div>

        {/* Code terminal */}
        <div ref={codeRef} className="p-5 space-y-1" style={{ minWidth: '340px' }}>
          {codeLines.map((line, i) => (
            <div
              key={i}
              className="code-line font-mono text-sm"
              style={{
                fontFamily: 'JetBrains Mono',
                color: i === 0 ? '#FFC801' : i === 4 ? '#28C940' : '#D9E8E2',
              }}
            >
              {line}
            </div>
          ))}
        </div>

        {/* Metrics row */}
        <div
          className="grid grid-cols-2 gap-3 p-4"
          style={{ borderTop: '1px solid rgba(217,232,226,0.1)', background: 'rgba(23,43,54,0.4)' }}
        >
          {metrics.map((m, i) => (
            <div key={i} className="metric-card text-center" style={{ animationDelay: `${800 + i * 100}ms` }}>
              <div className="font-mono font-700 text-yellow text-base" style={{ fontFamily: 'JetBrains Mono' }}>
                {m.value}
              </div>
              <div className="font-sans text-mint/70 text-xs mt-0.5" style={{ fontFamily: 'Inter' }}>
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating badge */}
      <div
        className="absolute -top-4 -right-4 bg-yellow text-navy rounded-card px-3 py-2 shadow-card"
        style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', fontWeight: 700 }}
      >
        ⚡ Live
      </div>

      {/* Ambient glow */}
      <div
        className="absolute inset-0 -z-10 rounded-pricing"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(255,200,1,0.08) 0%, transparent 70%)',
          filter: 'blur(30px)',
          transform: 'scale(1.3)',
        }}
      />
    </div>
  );
});

const Hero = memo(function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #172B36 0%, #0d1e26 60%, #172B36 100%)' }}
      aria-labelledby="hero-heading"
    >
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid opacity-5" aria-hidden="true" />

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(17,76,90,0.4) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <div>
            <div className="animate-hero-title">
              <span className="tag-pill mb-6 inline-flex">
                <span>▸</span> v2.4 now available — Multi-agent orchestration
              </span>
            </div>

            <h1
              id="hero-heading"
              className="animate-hero-title font-mono font-700 text-arctic leading-tight"
              style={{
                fontFamily: 'JetBrains Mono',
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              Automate everything.
              <br />
              <span className="gradient-text">Ship 12× faster.</span>
            </h1>

            <p
              className="animate-hero-sub mt-6 text-mint font-sans max-w-xl"
              style={{
                fontFamily: 'Inter',
                fontSize: 'clamp(1rem, 1.8vw, 1.2rem)',
                lineHeight: 1.7,
                color: 'var(--mint)',
              }}
            >
              NextGen AI Platform connects your entire engineering stack to a
              single autonomous intelligence layer — routing tasks, fine-tuning
              models, and eliminating toil at a scale your team can&apos;t reach alone.
            </p>

            <div className="animate-hero-cta mt-10 flex flex-wrap gap-4 items-center">
              <a
                href="#pricing"
                className="px-7 py-3.5 rounded-btn bg-yellow hover:bg-orange text-navy font-semibold transition-all duration-150 shadow-card hover:shadow-card-hover hover:-translate-y-0.5"
                style={{ fontFamily: 'Inter', fontSize: '1rem' }}
              >
                Start free trial
              </a>
              <a
                href="#features"
                className="px-7 py-3.5 rounded-btn border font-medium text-arctic hover:text-yellow transition-all duration-150"
                style={{
                  fontFamily: 'Inter',
                  fontSize: '1rem',
                  borderColor: 'rgba(217,232,226,0.3)',
                }}
              >
                Explore features →
              </a>
            </div>

            <p
              className="mt-4 text-sm font-sans"
              style={{ fontFamily: 'Inter', color: 'rgba(217,232,226,0.5)' }}
            >
              No credit card required · 14-day free trial · Cancel anytime
            </p>
          </div>

          {/* Right: dashboard */}
          <div className="flex justify-center lg:justify-end">
            <DashboardIllustration />
          </div>
        </div>
      </div>
    </section>
  );
});

export default Hero;
