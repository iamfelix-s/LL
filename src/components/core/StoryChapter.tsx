import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChapterConfig, ChapterTheme } from '../../data/storyContent';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

gsap.registerPlugin(ScrollTrigger);

interface StoryChapterProps {
  chapter: ChapterConfig;
  children: React.ReactNode;
  className?: string;
  hideHeader?: boolean;
  /** Optional smooth background color transition into the next scene */
  nextCanvasColor?: string;
}

const THEME_TEXT_CLASSES: Record<ChapterTheme, string> = {
  midnight: 'text-[#F5EEE6]',
  ivory: 'text-[#101014]',
  burgundy: 'text-[#F5EEE6]',
  'rose-dawn': 'text-[#F5EEE6]',
};

/**
 * Reusable vertical storytelling chapter container powered by GSAP ScrollTrigger.
 * Smoothly transitions background canvas color across scenes and softly dims/reveals
 * chapter content at scroll boundaries without abrupt edges.
 */
export const StoryChapter: React.FC<StoryChapterProps> = ({
  chapter,
  children,
  className = '',
  hideHeader = false,
  nextCanvasColor,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionSafe();
  const isLight = chapter.theme === 'ivory';

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (nextCanvasColor) {
        gsap.fromTo(
          section,
          { backgroundColor: chapter.canvasColor },
          {
            backgroundColor: nextCanvasColor,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: '72% top',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }

      if (veilRef.current) {
        gsap.fromTo(
          veilRef.current,
          { opacity: 0.35 },
          {
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'top 35%',
              scrub: true,
            },
          }
        );
      }

      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 20, letterSpacing: '0.32em' },
          {
            opacity: 1,
            y: 0,
            letterSpacing: '0.28em',
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [chapter.canvasColor, nextCanvasColor, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id={chapter.id}
      data-chapter-id={chapter.id}
      aria-label={`Chapter ${chapter.number}: ${chapter.title}`}
      style={{ backgroundColor: chapter.canvasColor }}
      className={`relative w-full ${THEME_TEXT_CLASSES[chapter.theme]} ${className}`}
    >
      {/* Subtle entry darkening veil that lifts as the chapter enters viewport */}
      <div
        ref={veilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-44 bg-gradient-to-b from-[#101014]/65 to-transparent opacity-0"
      />

      {!hideHeader && (
        <div
          ref={headerRef}
          className="relative z-10 mx-auto max-w-6xl px-6 pt-24 pb-6 sm:px-10 md:pt-32"
        >
          <div className="flex items-center gap-4">
            <span
              className={`font-sans text-[11px] font-medium tracking-[0.28em] uppercase ${
                isLight ? 'text-[#491F35]/80' : 'text-[#D5B47A]/85'
              }`}
            >
              Chapter {chapter.roman}
            </span>
            <span
              aria-hidden="true"
              className={`h-px flex-1 max-w-[80px] ${
                isLight ? 'bg-[#491F35]/20' : 'bg-[#D5B47A]/30'
              }`}
            />
            <span
              className={`font-sans text-[11px] tracking-[0.18em] uppercase ${
                isLight ? 'text-[#101014]/55' : 'text-[#F5EEE6]/55'
              }`}
            >
              {chapter.subtitle}
            </span>
          </div>
        </div>
      )}
      {children}
    </section>
  );
};
