'use client';

import { useState, useCallback } from 'react';

export function useActiveFeature(initial = 0) {
  const [activeIndex, setActiveIndex] = useState<number>(initial);

  const setActive = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const toggle = useCallback((index: number) => {
    setActiveIndex((prev) => (prev === index ? -1 : index));
  }, []);

  return { activeIndex, setActive, toggle };
}
