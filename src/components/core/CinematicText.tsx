import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

gsap.registerPlugin(ScrollTrigger);

export type CinematicTextMode = 'words' | 'lines' | 'blur-focus' | 'tracking';

interface CinematicTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'blockquote' | 'span';
  mode?: CinematicTextMode;
  className?: string;
  scrub?: boolean;
  delay?: number;
}

/**
 * Selective GSAP ScrollTrigger text animation component.
 * Supports:
 * - `words`: word-by-word soft emergence
 * - `lines`: masked line-by-line heading rise
 * - `blur-focus`: subtle optical blur-to-focus clarity
 * - `tracking`: cinematic letter-spacing condensation
 */
export const CinematicText: React.FC<CinematicTextProps> = ({
  text,
  as = 'p',
  mode = 'words',
  className = '',
  scrub = false,
  delay = 0,
}) => {
  const rootRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    const el = rootRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (mode === 'words') {
        const targets = el.querySelectorAll('[data-cinematic-word]');
        gsap.fromTo(
          targets,
          { opacity: 0.12, y: 12, filter: 'blur(3px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            stagger: 0.045,
            duration: 0.75,
            delay,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              end: scrub ? 'top 42%' : undefined,
              scrub: scrub ? 0.6 : false,
              once: !scrub,
            },
          }
        );
      } else if (mode === 'lines') {
        const targets = el.querySelectorAll('[data-cinematic-line]');
        gsap.fromTo(
          targets,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.95,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );
      } else if (mode === 'blur-focus') {
        gsap.fromTo(
          el,
          { opacity: 0, filter: 'blur(9px)', y: 14 },
          {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            duration: 1.15,
            delay,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              end: scrub ? 'top 46%' : undefined,
              scrub: scrub ? 0.7 : false,
              once: !scrub,
            },
          }
        );
      } else if (mode === 'tracking') {
        gsap.fromTo(
          el,
          { opacity: 0, letterSpacing: '0.26em', y: 10 },
          {
            opacity: 1,
            letterSpacing: '0.01em',
            y: 0,
            duration: 1.2,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [mode, scrub, delay, reducedMotion, text]);

  const Tag = as;

  if (mode === 'words' && !reducedMotion) {
    const words = text.split(' ');
    return (
      <Tag ref={rootRef as React.RefObject<never>} className={className}>
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            data-cinematic-word
            className="inline-block will-change-transform"
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </Tag>
    );
  }

  if (mode === 'lines' && !reducedMotion) {
    const segments = text.split('\n');
    return (
      <Tag ref={rootRef as React.RefObject<never>} className={className}>
        {segments.map((segment, i) => (
          <span key={i} className="block overflow-hidden">
            <span
              data-cinematic-line
              className="block will-change-transform"
            >
              {segment}
            </span>
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={rootRef as React.RefObject<never>} className={className}>
      {text}
    </Tag>
  );
};

