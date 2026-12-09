import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxSceneProps {
  children: React.ReactNode;
  /** Layer 1: Atmospheric backdrop (glows, subtle gradients, particles) */
  atmosphereLayer?: React.ReactNode;
  /** Layer 2: Large background photograph (drifts & scales softly) */
  photoLayer?: React.ReactNode;
  /** Layer 3: Foreground objects / Polaroids (faster counter-drift) */
  foregroundLayer?: React.ReactNode;
  /** Backwards-compatible alias for atmosphereLayer */
  backgroundLayer?: React.ReactNode;
  /** Backwards-compatible alias for foregroundLayer */
  midgroundLayer?: React.ReactNode;
  className?: string;
  /** Travel distances in pixels across the scroll pass */
  atmosphereOffset?: number;
  photoOffset?: number;
  foregroundOffset?: number;
  typographyOffset?: number;
  /** Subtle scale range for the background photograph layer */
  photoScale?: [number, number];
}

/**
 * 4-Layer GSAP ScrollTrigger Parallax Engine:
 * - Layer 1: Atmospheric background (slowest drift)
 * - Layer 2: Large background photograph (independent drift + gentle scale + opacity curve)
 * - Layer 3: Foreground Polaroids / tactile objects (faster counter-movement)
 * - Layer 4: Main storytelling typography (children, natural/grounded pacing)
 *
 * All transforms are GPU-composited (`y`, `scale`, `opacity`), scoped inside
 * `gsap.context()`, and flattened cleanly when `prefers-reduced-motion` is enabled.
 */
export const ParallaxScene: React.FC<ParallaxSceneProps> = ({
  children,
  atmosphereLayer,
  photoLayer,
  foregroundLayer,
  backgroundLayer,
  midgroundLayer,
  className = '',
  atmosphereOffset = 45,
  photoOffset = 95,
  foregroundOffset = -65,
  typographyOffset = -18,
  photoScale = [1.08, 1],
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const layer3Ref = useRef<HTMLDivElement>(null);
  const layer4Ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionSafe();

  const resolvedLayer1 = atmosphereLayer ?? backgroundLayer;
  const resolvedLayer3 = foregroundLayer ?? midgroundLayer;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const ctx = gsap.context(() => {
      const triggerConfig: ScrollTrigger.Vars = {
        trigger: container,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.75,
      };

      if (layer1Ref.current) {
        gsap.fromTo(
          layer1Ref.current,
          { y: -atmosphereOffset },
          { y: atmosphereOffset, ease: 'none', scrollTrigger: triggerConfig }
        );
      }

      if (layer2Ref.current) {
        gsap.fromTo(
          layer2Ref.current,
          { y: -photoOffset, scale: photoScale[0], opacity: 0.72 },
          {
            y: photoOffset,
            scale: photoScale[1],
            opacity: 1,
            ease: 'none',
            scrollTrigger: triggerConfig,
          }
        );
      }

      if (layer3Ref.current) {
        gsap.fromTo(
          layer3Ref.current,
          { y: -foregroundOffset },
          { y: foregroundOffset, ease: 'none', scrollTrigger: triggerConfig }
        );
      }

      if (layer4Ref.current && typographyOffset !== 0) {
        gsap.fromTo(
          layer4Ref.current,
          { y: -typographyOffset },
          { y: typographyOffset, ease: 'none', scrollTrigger: triggerConfig }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [
    reducedMotion,
    atmosphereOffset,
    photoOffset,
    foregroundOffset,
    typographyOffset,
    photoScale,
  ]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {resolvedLayer1 && (
        <div
          ref={layer1Ref}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        >
          {resolvedLayer1}
        </div>
      )}

      {photoLayer && (
        <div
          ref={layer2Ref}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] will-change-transform"
        >
          {photoLayer}
        </div>
      )}

      {resolvedLayer3 && (
        <div
          ref={layer3Ref}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] will-change-transform"
        >
          {resolvedLayer3}
        </div>
      )}

      <div ref={layer4Ref} className="relative z-10 will-change-transform">
        {children}
      </div>
    </div>
  );
};
