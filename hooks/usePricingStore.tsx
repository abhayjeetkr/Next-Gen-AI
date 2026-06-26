'use client';

import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import type { CurrencyKey, BillingCycle } from '@/data/pricing';

interface PricingState {
  currency: CurrencyKey;
  billing: BillingCycle;
  setCurrency: (c: CurrencyKey) => void;
  setBilling: (b: BillingCycle) => void;
}

const PricingContext = createContext<PricingState | null>(null);

export function PricingProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyKey>('USD');
  const [billing, setBillingState] = useState<BillingCycle>('monthly');

  const setCurrency = useCallback((c: CurrencyKey) => setCurrencyState(c), []);
  const setBilling = useCallback((b: BillingCycle) => setBillingState(b), []);

  const value = useMemo(
    () => ({ currency, billing, setCurrency, setBilling }),
    [currency, billing, setCurrency, setBilling]
  );

  return <PricingContext.Provider value={value}>{children}</PricingContext.Provider>;
}

export function usePricing(): PricingState {
  const ctx = useContext(PricingContext);
  if (!ctx) throw new Error('usePricing must be used within PricingProvider');
  return ctx;
}
