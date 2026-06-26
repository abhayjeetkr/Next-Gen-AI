'use client';

import React, { memo } from 'react';

const steps = [
  {
    number: '01',
    title: 'Connect your stack',
    description:
      'Point NextGen AI at your existing services via our universal connector library. GitHub, Jira, Datadog, Slack, PagerDuty — 120+ integrations in one click.',
    icon: '🔌',
  },
  {
    number: '02',
    title: 'Define your workflows',
    description:
      'Use the visual builder or write YAML. Chain AI models, conditionals, and service calls into durable graphs that survive failures and scale automatically.',
    icon: '🗺️',
  },
  {
    number: '03',
    title: 'Train on your data',
    description:
      'Upload proprietary docs and logs. NextGen fine-tunes a domain model that understands your codebase, your runbooks, and your team\'s conventions.',
    icon: '🧬',
  },
  {
    number: '04',
    title: 'Deploy and observe',
    description:
      'One command ships your workflow to production. Live traces, cost dashboards, and anomaly alerts let you see exactly what the AI is doing in real time.',
    icon: '🚀',
  },
];

const Workflow = memo(function Workflow() {
  return (
    <section
      id="workflow"
      className="section-pad"
      style={{ background: 'var(--teal)' }}
      aria-labelledby="workflow-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-14 max-w-2xl">
          <span className="tag-pill mb-4 inline-flex">How it works</span>
          <h2
            id="workflow-heading"
            className="font-mono font-700 text-arctic"
            style={{ fontFamily: 'JetBrains Mono', fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', fontWeight: 700, lineHeight: 1.15 }}
          >
            From zero to autonomous in four steps
          </h2>
          <p className="mt-4 font-sans text-mint/80 text-lg leading-relaxed" style={{ fontFamily: 'Inter' }}>
            Most teams are running their first workflow inside 30 minutes, and
            fully autonomous operations within the first week.
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <article
              key={step.number}
              className="card-base p-6 relative"
              style={{
                background: 'rgba(23,43,54,0.5)',
                border: '1px solid rgba(217,232,226,0.12)',
                animationDelay: `${i * 80}ms`,
              }}
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div
                  className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block"
                  aria-hidden="true"
                  style={{
                    width: '24px',
                    height: '1px',
                    background: 'linear-gradient(90deg, rgba(255,200,1,0.4), transparent)',
                    right: '-24px',
                    zIndex: 1,
                  }}
                />
              )}

              <div className="flex items-center gap-3 mb-4">
                <span
                  className="font-mono font-700 text-yellow/40 text-2xl"
                  style={{ fontFamily: 'JetBrains Mono', lineHeight: 1 }}
                  aria-hidden="true"
                >
                  {step.number}
                </span>
                <span className="text-2xl" aria-hidden="true">{step.icon}</span>
              </div>

              <h3
                className="font-mono font-600 text-arctic mb-3"
                style={{ fontFamily: 'JetBrains Mono', fontWeight: 600, fontSize: '1.05rem' }}
              >
                {step.title}
              </h3>
              <p className="font-sans text-mint/70 text-sm leading-relaxed" style={{ fontFamily: 'Inter' }}>
                {step.description}
              </p>
            </article>
          ))}
        </div>

        {/* CTA row */}
        <div className="mt-14 text-center">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-btn bg-yellow hover:bg-orange text-navy font-semibold transition-all duration-150 shadow-card hover:shadow-card-hover hover:-translate-y-0.5"
            style={{ fontFamily: 'Inter', fontSize: '1rem' }}
          >
            Get started today
            <span aria-hidden="true">→</span>
          </a>
          <p
            className="mt-3 font-sans text-sm"
            style={{ fontFamily: 'Inter', color: 'rgba(217,232,226,0.45)' }}
          >
            14-day free trial. No credit card required.
          </p>
        </div>
      </div>
    </section>
  );
});

export default Workflow;
