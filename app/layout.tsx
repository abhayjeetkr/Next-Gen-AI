import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#172B36',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://nextgen-ai.vercel.app'),
  title: {
    default: 'NextGen AI Platform — Intelligent Automation for Engineering Teams',
    template: '%s | NextGen AI Platform',
  },
  description:
    'NextGen AI Platform is an enterprise-grade AI automation platform that streamlines workflows, accelerates development cycles, and reduces operational overhead by up to 80%.',
  keywords: [
    'AI automation platform',
    'enterprise AI',
    'workflow automation',
    'developer tools',
    'machine learning platform',
    'SaaS AI',
    'intelligent automation',
    'NextGen AI',
  ],
  authors: [{ name: 'NextGen AI', url: 'https://nextgen-ai.vercel.app' }],
  creator: 'NextGen AI',
  publisher: 'NextGen AI',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: { canonical: 'https://nextgen-ai.vercel.app' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nextgen-ai.vercel.app',
    title: 'NextGen AI Platform — Intelligent Automation for Engineering Teams',
    description:
      'Enterprise-grade AI automation platform. Streamline workflows, accelerate development cycles, and reduce operational overhead by up to 80%.',
    siteName: 'NextGen AI Platform',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NextGen AI Platform — Intelligent Automation Dashboard',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NextGen AI Platform — Intelligent Automation for Engineering Teams',
    description:
      'Enterprise-grade AI automation platform. Streamline workflows and reduce operational overhead by up to 80%.',
    images: ['/og-image.png'],
    creator: '@nextgenai',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
