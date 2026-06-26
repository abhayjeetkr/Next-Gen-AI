export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
  tag: string;
  size: 'large' | 'medium' | 'small';
  accent?: string;
  stat?: { value: string; label: string };
}

export const features: Feature[] = [
  {
    id: 0,
    title: 'Autonomous Workflow Engine',
    description:
      'Define once, deploy everywhere. Our graph-based orchestration engine routes tasks intelligently across your stack — with zero human intervention needed for routine operations.',
    icon: '⚡',
    tag: 'Core Engine',
    size: 'large',
    stat: { value: '12×', label: 'faster execution' },
  },
  {
    id: 1,
    title: 'Real-time AI Inference',
    description:
      'Sub-50ms inference at the edge. Serve model predictions directly from your users\' region with automatic fallback and zero cold starts.',
    icon: '🧠',
    tag: 'Inference',
    size: 'medium',
    stat: { value: '<50ms', label: 'p99 latency' },
  },
  {
    id: 2,
    title: 'Observability Suite',
    description:
      'Distributed tracing, token-level cost attribution, and anomaly detection — baked into every workflow. Understand your AI systems as well as your engineers do.',
    icon: '📡',
    tag: 'Observability',
    size: 'medium',
    stat: { value: '99.99%', label: 'trace coverage' },
  },
  {
    id: 3,
    title: 'Model Fine-tuning Studio',
    description:
      'Bring your proprietary data. Fine-tune frontier models on your domain in hours, not weeks. Full version control and A/B evaluation built in.',
    icon: '🔬',
    tag: 'Fine-tuning',
    size: 'medium',
  },
  {
    id: 4,
    title: 'Enterprise Security',
    description:
      'Zero-trust architecture, end-to-end encryption, and customer-managed encryption keys. SOC 2 Type II certified with full audit trails.',
    icon: '🔒',
    tag: 'Security',
    size: 'medium',
    stat: { value: 'SOC 2', label: 'Type II certified' },
  },
  {
    id: 5,
    title: 'Unified API Gateway',
    description:
      'One endpoint, every model. Route between OpenAI, Anthropic, Google, and your own models with automatic fallback, rate limiting, and semantic caching.',
    icon: '🔌',
    tag: 'API Gateway',
    size: 'small',
  },
];
