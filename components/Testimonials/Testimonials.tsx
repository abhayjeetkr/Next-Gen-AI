'use client';

import React, { memo } from 'react';

const testimonials = [
  {
    id: 1,
    quote:
      'We replaced three separate automation tools with NextGen AI and cut our ops overhead by 78% in the first month. The workflow engine is genuinely the most powerful thing I\'ve shipped with.',
    author: 'Priya Mehta',
    title: 'VP of Engineering',
    company: 'Pulse Analytics',
    avatar: 'PM',
  },
  {
    id: 2,
    quote:
      'The fine-tuning studio was the difference-maker. We trained a model on five years of our incident runbooks and it now handles 90% of our Tier 1 alerts autonomously. Our on-call load dropped overnight.',
    author: 'James Okoro',
    title: 'Staff SRE',
    company: 'Meridian Cloud',
    avatar: 'JO',
  },
  {
    id: 3,
    quote:
      'Sub-50ms inference at the edge was table stakes for our product. NextGen is the only platform that delivered that without us having to manage our own GPU fleet.',
    author: 'Sofia Lindqvist',
    title: 'CTO',
    company: 'Nodra',
    avatar: 'SL',
  },
  {
    id: 4,
    quote:
      'Integration took one afternoon. Their API gateway gives us a single endpoint for every model we use — OpenAI, Anthropic, our own fine-tuned model — with automatic fallback. It just works.',
    author: 'Dan Kowalski',
    title: 'Principal Engineer',
    company: 'Flare Systems',
    avatar: 'DK',
  },
  {
    id: 5,
    quote:
      'Security was a non-starter concern. SOC 2 Type II, customer-managed encryption keys, full audit trails — NextGen checked every compliance box our CISO had before we even asked.',
    author: 'Amara Osei',
    title: 'Head of Platform Security',
    company: 'Kite Financial',
    avatar: 'AO',
  },
  {
    id: 6,
    quote:
      'We went from 3-week deployment cycles to daily releases. The observability suite pays for itself — we caught a runaway cost anomaly in 8 minutes that would have cost us $40k.',
    author: 'Lucas Ferreira',
    title: 'Engineering Manager',
    company: 'Cubo',
    avatar: 'LF',
  },
];

const TestimonialCard = memo(function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[0];
}) {
  return (
    <article
      className="card-base p-6 flex flex-col gap-4"
      style={{
        background: 'rgba(17,76,90,0.45)',
        border: '1px solid rgba(217,232,226,0.1)',
      }}
      aria-label={`Testimonial from ${testimonial.author}, ${testimonial.title} at ${testimonial.company}`}
    >
      {/* Stars */}
      <div className="flex gap-0.5" aria-label="5 out of 5 stars">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-yellow text-sm" aria-hidden="true">★</span>
        ))}
      </div>

      <blockquote
        className="font-sans text-arctic/85 text-sm leading-relaxed flex-1"
        style={{ fontFamily: 'Inter' }}
      >
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      <footer className="flex items-center gap-3 pt-4" style={{ borderTop: '1px solid rgba(217,232,226,0.08)' }}>
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center font-mono font-700 text-xs flex-shrink-0"
          style={{
            fontFamily: 'JetBrains Mono',
            background: 'var(--yellow)',
            color: 'var(--navy)',
          }}
          aria-hidden="true"
        >
          {testimonial.avatar}
        </div>
        <div>
          <div
            className="font-sans font-semibold text-arctic text-sm"
            style={{ fontFamily: 'Inter' }}
          >
            {testimonial.author}
          </div>
          <div
            className="font-sans text-mint/60 text-xs"
            style={{ fontFamily: 'Inter' }}
          >
            {testimonial.title}, {testimonial.company}
          </div>
        </div>
      </footer>
    </article>
  );
});

const Testimonials = memo(function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-pad"
      style={{ background: 'var(--teal)' }}
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-14 max-w-2xl">
          <span className="tag-pill mb-4 inline-flex">Customer stories</span>
          <h2
            id="testimonials-heading"
            className="font-mono font-700 text-arctic"
            style={{ fontFamily: 'JetBrains Mono', fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', fontWeight: 700, lineHeight: 1.15 }}
          >
            Engineering teams ship faster with NextGen AI
          </h2>
        </header>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((t) => (
            <div key={t.id} className="break-inside-avoid">
              <TestimonialCard testimonial={t} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Testimonials;
