'use client';

import { useScroll, useTransform, type MotionValue } from 'framer-motion';

export const INTRO_ID = 'intro';

export function introHeight(): number {
  if (typeof document === 'undefined') return 0;
  return document.getElementById(INTRO_ID)?.offsetHeight ?? 0;
}

/** Pixels scrolled below the video intro; 0 while the intro is still on screen. */
export function useScrollPastIntro(): MotionValue<number> {
  const { scrollY } = useScroll();
  return useTransform(scrollY, (y) => Math.max(0, y - introHeight()));
}
