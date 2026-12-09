import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

/**
 * Returns true if the user prefers reduced motion via OS/browser settings.
 * Combines Motion's hook with a standard media-query listener for GSAP sync.
 */
export function useReducedMotionSafe(): boolean {
  const motionPref = useReducedMotion();
  const [mqPref, setMqPref] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setMqPref(event.matches);
    setMqPref(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return Boolean(motionPref || mqPref);
}

