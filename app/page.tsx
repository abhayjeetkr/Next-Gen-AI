import Header from '@/components/Header/Header';
import Hero from '@/components/Hero/Hero';
import TrustedBy from '@/components/TrustedBy/TrustedBy';
import Features from '@/components/Features/Features';
import Workflow from '@/components/Workflow/Workflow';
import Pricing from '@/components/Pricing/Pricing';
import Testimonials from '@/components/Testimonials/Testimonials';
import FAQ from '@/components/FAQ/FAQ';
import Footer from '@/components/Footer/Footer';
import { PricingProvider } from '@/hooks/usePricingStore';

export default function Page() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <TrustedBy />
        <Features />
        <Workflow />
        {/*
          PricingProvider wraps ONLY Pricing — it is intentionally scoped here.
          Any state change (currency / billing) is isolated to this subtree.
          Hero, Features, Testimonials, and Footer are OUTSIDE this provider
          and will never re-render on pricing state changes.
        */}
        <PricingProvider>
          <Pricing />
        </PricingProvider>
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
