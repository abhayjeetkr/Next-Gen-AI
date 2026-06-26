export type PlanKey = 'starter' | 'pro' | 'enterprise';
export type CurrencyKey = 'USD' | 'INR' | 'EUR';
export type BillingCycle = 'monthly' | 'annual';

export interface Plan {
  key: PlanKey;
  name: string;
  base: number; // USD monthly base price
  description: string;
  features: string[];
  featured?: boolean;
  cta: string;
}

export const ANNUAL_DISCOUNT = 0.2; // 20%

export const plans: Plan[] = [
  {
    key: 'starter',
    name: 'Starter',
    base: 20,
    description: 'Perfect for small teams exploring AI-powered automation.',
    cta: 'Get started free',
    features: [
      'Up to 5 team members',
      '10,000 AI credits / month',
      'Core automation workflows',
      'REST API access',
      'Email support',
      '99.5% uptime SLA',
    ],
  },
  {
    key: 'pro',
    name: 'Pro',
    base: 50,
    description: 'Built for growing engineering teams shipping at scale.',
    cta: 'Start Pro trial',
    featured: true,
    features: [
      'Unlimited team members',
      '100,000 AI credits / month',
      'Advanced workflow builder',
      'GraphQL + REST API',
      'Priority support (4 h SLA)',
      '99.9% uptime SLA',
      'Custom model fine-tuning',
      'SSO / SAML',
    ],
  },
  {
    key: 'enterprise',
    name: 'Enterprise',
    base: 100,
    description: 'Enterprise-grade control, compliance, and dedicated support.',
    cta: 'Contact sales',
    features: [
      'Unlimited everything',
      'Unlimited AI credits',
      'Custom workflow orchestration',
      'Dedicated infra',
      'Dedicated customer success',
      '99.99% uptime SLA',
      'On-premise deployment',
      'SOC 2 Type II / ISO 27001',
      'Custom contracts & SLAs',
    ],
  },
];

export const rates: Record<CurrencyKey, number> = {
  USD: 1,
  INR: 83,
  EUR: 0.92,
};

export const currencySymbols: Record<CurrencyKey, string> = {
  USD: '$',
  INR: '₹',
  EUR: '€',
};

export function calculatePrice(
  plan: PlanKey,
  currency: CurrencyKey,
  billing: BillingCycle
): number {
  const base = plans.find((p) => p.key === plan)!.base;
  const rate = rates[currency];
  const discount = billing === 'annual' ? 1 - ANNUAL_DISCOUNT : 1;
  return Math.round(base * rate * discount);
}
