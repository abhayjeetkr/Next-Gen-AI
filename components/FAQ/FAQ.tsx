'use client';

import React, { memo, useState, useCallback } from 'react';

const faqs = [
  {
    id: 'faq-1',
    question: 'How does the 14-day trial work?',
    answer:
      'Sign up with your email and you get full Pro-plan access for 14 days — no credit card required. At the end of the trial you choose a plan or your account is automatically downgraded to our free tier. You never get charged without explicitly entering payment details.',
  },
  {
    id: 'faq-2',
    question: 'Can I switch plans mid-cycle?',
    answer:
      'Yes. Upgrades are effective immediately and prorated to the day. Downgrades take effect at the end of your current billing cycle, so you keep all Pro features until you\'ve paid for them.',
  },
  {
    id: 'faq-3',
    question: 'What counts as an AI credit?',
    answer:
      'One AI credit covers one unit of inference (roughly 1,000 input + output tokens for an LLM call, or one image/embedding operation). Fine-tuning training runs consume credits based on data volume and training time, priced separately per plan.',
  },
  {
    id: 'faq-4',
    question: 'Where is my data stored and processed?',
    answer:
      'By default, data is processed and stored in US East (AWS us-east-1). Enterprise customers can select EU or APAC regional deployments, or bring their own VPC for full data residency. All data in transit and at rest is encrypted with AES-256.',
  },
  {
    id: 'faq-5',
    question: 'Do you support on-premise deployment?',
    answer:
      'Yes — on-premise and private cloud deployment is available on the Enterprise plan. We ship a Helm chart and Terraform modules. Your Kubernetes cluster, your VPC, your data. A dedicated solutions engineer handles the rollout.',
  },
  {
    id: 'faq-6',
    question: 'What models can I use through the API Gateway?',
    answer:
      'The gateway supports OpenAI (GPT-4o, o1, o3), Anthropic (Claude 3.5, Claude 3), Google (Gemini 1.5 Pro/Flash), Meta (Llama 3.1), Mistral, and any model you self-host on vLLM or Ollama. Model routing, fallback, and caching work uniformly across all providers.',
  },
  {
    id: 'faq-7',
    question: 'Is NextGen AI SOC 2 certified?',
    answer:
      'Yes. We hold a SOC 2 Type II certification covering Security, Availability, and Confidentiality trust principles. Our report is available under NDA to Enterprise customers. We also publish a security whitepaper in our Trust Center.',
  },
  {
    id: 'faq-8',
    question: 'What support do I get?',
    answer:
      'Starter plans include email support with a 48-hour response SLA. Pro plans get priority support with a 4-hour SLA and access to our Slack community. Enterprise plans include a dedicated Customer Success Manager, 24/7 critical incident response, and optional quarterly business reviews.',
  },
];

const FAQItem = memo(function FAQItem({
  faq,
  open,
  onToggle,
}: {
  faq: (typeof faqs)[0];
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className="rounded-card overflow-hidden"
      style={{
        background: 'rgba(17,76,90,0.4)',
        border: `1px solid ${open ? 'rgba(255,200,1,0.3)' : 'rgba(217,232,226,0.1)'}`,
        transition: 'border-color 200ms ease',
      }}
    >
      <button
        id={faq.id}
        className="w-full flex items-center justify-between px-6 py-5 text-left"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`${faq.id}-body`}
      >
        <span
          className="font-sans font-semibold text-arctic pr-4"
          style={{ fontFamily: 'Inter', fontSize: '0.95rem' }}
        >
          {faq.question}
        </span>
        <span
          className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-250"
          style={{
            background: open ? 'var(--yellow)' : 'rgba(217,232,226,0.1)',
            color: open ? 'var(--navy)' : 'var(--mint)',
            transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
          }}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      <div
        id={`${faq.id}-body`}
        role="region"
        aria-labelledby={faq.id}
        className={`accordion-body ${open ? 'open' : ''}`}
      >
        <p
          className="px-6 pb-5 font-sans text-mint/75 text-sm leading-relaxed"
          style={{ fontFamily: 'Inter' }}
        >
          {faq.answer}
        </p>
      </div>
    </div>
  );
});

const FAQ = memo(function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggle = useCallback((id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  const col1 = faqs.slice(0, 4);
  const col2 = faqs.slice(4);

  return (
    <section
      id="faq"
      className="section-pad"
      style={{ background: 'var(--navy)' }}
      aria-labelledby="faq-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-14 max-w-2xl">
          <span className="tag-pill mb-4 inline-flex">FAQ</span>
          <h2
            id="faq-heading"
            className="font-mono font-700 text-arctic"
            style={{ fontFamily: 'JetBrains Mono', fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', fontWeight: 700, lineHeight: 1.15 }}
          >
            Questions we hear most often
          </h2>
        </header>

        <div className="grid lg:grid-cols-2 gap-4">
          <div className="space-y-4">
            {col1.map((faq) => (
              <FAQItem
                key={faq.id}
                faq={faq}
                open={openId === faq.id}
                onToggle={() => toggle(faq.id)}
              />
            ))}
          </div>
          <div className="space-y-4">
            {col2.map((faq) => (
              <FAQItem
                key={faq.id}
                faq={faq}
                open={openId === faq.id}
                onToggle={() => toggle(faq.id)}
              />
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="font-sans text-mint/60 text-sm" style={{ fontFamily: 'Inter' }}>
            Still have questions?{' '}
            <a href="mailto:hello@nextgen-ai.vercel.app" className="text-yellow hover:text-orange transition-colors duration-150">
              Email our team
            </a>{' '}
            and we&apos;ll reply within one business day.
          </p>
        </div>
      </div>
    </section>
  );
});

export default FAQ;
