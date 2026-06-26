'use client';

import React, { memo, useRef, useEffect, useCallback } from 'react';
import { plans, currencySymbols, calculatePrice } from '@/data/pricing';
import type { CurrencyKey, BillingCycle } from '@/data/pricing';
import { usePricing } from '@/hooks/usePricingStore';

/* ── Isolated price display — only this re-renders on state change ── */
const PriceDisplay = memo(function PriceDisplay({
  planKey,
}: {
  planKey: 'starter' | 'pro' | 'enterprise';
}) {
  const { currency, billing } = usePricing();
  const price = calculatePrice(planKey, currency, billing);
  const symbol = currencySymbols[currency];
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;
    el.classList.remove('price-shimmer');
    void el.offsetWidth; // reflow
    el.classList.add('price-shimmer');
    const t = setTimeout(() => el.classList.remove('price-shimmer'), 700);
    return () => clearTimeout(t);
  }, [price, currency, billing]);

  return (
    <div className="flex items-end gap-1 mt-4 mb-1">
      <span
        className="font-mono font-700 text-arctic"
        style={{ fontFamily: 'JetBrains Mono', fontSize: '0.9rem', marginBottom: '6px' }}
      >
        {symbol}
      </span>
      <span
        ref={spanRef}
        className="font-mono font-700 text-arctic"
        style={{ fontFamily: 'JetBrains Mono', fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', lineHeight: 1 }}
        aria-live="polite"
        aria-label={`${symbol}${price} per month`}
      >
        {price.toLocaleString()}
      </span>
      <span
        className="font-sans text-mint/60 text-sm mb-1.5"
        style={{ fontFamily: 'Inter' }}
      >
        / mo
      </span>
    </div>
  );
});

/* ── Controls — also isolated ── */
const PricingControls = memo(function PricingControls() {
  const { currency, billing, setCurrency, setBilling } = usePricing();

  const currencies: CurrencyKey[] = ['USD', 'INR', 'EUR'];
  const billings: { key: BillingCycle; label: string }[] = [
    { key: 'monthly', label: 'Monthly' },
    { key: 'annual', label: 'Annual' },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 mb-12" role="group" aria-label="Pricing controls">
      {/* Billing toggle */}
      <div
        className="flex rounded-btn overflow-hidden"
        style={{ background: 'rgba(17,76,90,0.6)', border: '1px solid rgba(217,232,226,0.15)' }}
        role="radiogroup"
        aria-label="Billing cycle"
      >
        {billings.map((b) => (
          <button
            key={b.key}
            onClick={() => setBilling(b.key)}
            className="relative px-5 py-2.5 text-sm font-medium font-sans transition-all duration-200"
            style={{
              fontFamily: 'Inter',
              background: billing === b.key ? 'var(--yellow)' : 'transparent',
              color: billing === b.key ? 'var(--navy)' : 'var(--mint)',
            }}
            role="radio"
            aria-checked={billing === b.key}
          >
            {b.label}
            {b.key === 'annual' && (
              <span
                className="ml-1.5 text-xs"
                style={{ color: billing === 'annual' ? 'var(--teal)' : 'var(--yellow)' }}
              >
                −20%
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Currency selector */}
      <div className="relative">
        <label htmlFor="currency-select" className="sr-only">Select currency</label>
        <select
          id="currency-select"
          value={currency}
          onChange={(e) => setCurrency(e.target.value as CurrencyKey)}
          className="appearance-none font-mono font-600 text-sm pl-4 pr-8 py-2.5 rounded-btn cursor-pointer focus-visible:outline-none"
          style={{
            fontFamily: 'JetBrains Mono',
            background: 'rgba(17,76,90,0.6)',
            border: '1px solid rgba(217,232,226,0.15)',
            color: 'var(--arctic)',
          }}
        >
          {currencies.map((c) => (
            <option key={c} value={c} style={{ background: 'var(--navy)' }}>
              {currencySymbols[c]} {c}
            </option>
          ))}
        </select>
        <span
          className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-mint/60"
          aria-hidden="true"
        >
          ▾
        </span>
      </div>
    </div>
  );
});

/* ── Plan card — memoized ── */
const PlanCard = memo(function PlanCard({ plan }: { plan: (typeof plans)[0] }) {
  return (
    <article
      className={`card-base flex flex-col p-7 relative ${plan.featured ? 'ring-2' : ''}`}
      style={{
        background: plan.featured ? 'rgba(255,200,1,0.06)' : 'rgba(217,232,226,0.04)',
        borderRadius: '24px',
        border: plan.featured ? '1px solid rgba(255,200,1,0.4)' : '1px solid rgba(217,232,226,0.12)',
        ...(plan.featured ? { ringColor: 'rgba(255,200,1,0.4)' } : {}),
      }}
      aria-label={`${plan.name} plan`}
    >
      {plan.featured && (
        <div
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 tag-pill shadow-card"
          style={{ background: 'var(--yellow)', color: 'var(--navy)', borderColor: 'var(--yellow)' }}
        >
          ★ Most popular
        </div>
      )}

      <header>
        <h3
          className="font-mono font-700 text-arctic"
          style={{ fontFamily: 'JetBrains Mono', fontSize: '1.25rem', fontWeight: 700 }}
        >
          {plan.name}
        </h3>
        <p className="font-sans text-mint/70 text-sm mt-1 leading-relaxed" style={{ fontFamily: 'Inter' }}>
          {plan.description}
        </p>
        <PriceDisplay planKey={plan.key} />
        <p className="font-sans text-mint/50 text-xs" style={{ fontFamily: 'Inter' }}>
          billed per seat per month
        </p>
      </header>

      <a
        href="#"
        className="mt-6 block w-full text-center px-5 py-3 rounded-btn font-semibold text-sm transition-all duration-150"
        style={{
          fontFamily: 'Inter',
          background: plan.featured ? 'var(--yellow)' : 'transparent',
          color: plan.featured ? 'var(--navy)' : 'var(--arctic)',
          border: plan.featured ? 'none' : '1px solid rgba(217,232,226,0.25)',
        }}
        onMouseEnter={(e) => {
          if (plan.featured) (e.currentTarget as HTMLElement).style.background = 'var(--orange)';
        }}
        onMouseLeave={(e) => {
          if (plan.featured) (e.currentTarget as HTMLElement).style.background = 'var(--yellow)';
        }}
      >
        {plan.cta}
      </a>

      <ul className="mt-6 space-y-3 flex-1" aria-label={`${plan.name} plan features`}>
        {plan.features.map((feat) => (
          <li
            key={feat}
            className="flex items-start gap-2.5 font-sans text-sm text-arctic/80"
            style={{ fontFamily: 'Inter' }}
          >
            <span className="text-yellow mt-0.5 flex-shrink-0" aria-hidden="true">✓</span>
            {feat}
          </li>
        ))}
      </ul>
    </article>
  );
});

/* ── Main Pricing section ── */
const Pricing = memo(function Pricing() {
  return (
    <section
      id="pricing"
      className="section-pad"
      style={{ background: 'var(--navy)' }}
      aria-labelledby="pricing-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-4 text-center max-w-2xl mx-auto">
          <span className="tag-pill mb-4 inline-flex">Pricing</span>
          <h2
            id="pricing-heading"
            className="font-mono font-700 text-arctic"
            style={{ fontFamily: 'JetBrains Mono', fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', fontWeight: 700, lineHeight: 1.15 }}
          >
            Simple pricing, serious power
          </h2>
          <p className="mt-4 font-sans text-mint/70 text-lg leading-relaxed" style={{ fontFamily: 'Inter' }}>
            Start free, scale when you&apos;re ready. Every plan includes a 14-day
            trial with no credit card required.
          </p>
        </header>

        <PricingControls />

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <PlanCard key={plan.key} plan={plan} />
          ))}
        </div>

        <p
          className="text-center mt-8 font-sans text-sm"
          style={{ fontFamily: 'Inter', color: 'rgba(217,232,226,0.4)' }}
        >
          All prices exclude applicable taxes. Annual billing saves 20% versus monthly.
          Enterprise pricing available in custom currencies.
        </p>
      </div>
    </section>
  );
});

export default Pricing;
