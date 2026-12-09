import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { CHAPTERS } from '../../data/storyContent';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

/**
 * Minimalist cinema-reel scroll progress & chapter navigation indicator.
 * Shows a subtle hairline bar at the top on mobile/all viewports,
 * and discreet clickable chapter markers along the right edge on larger screens.
 */
export const ScrollProgress: React.FC = () => {
  const reducedMotion = useReducedMotionSafe();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState<string>(CHAPTERS[0].id);

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const activeChapter =
    CHAPTERS.find((c) => c.id === activeId) ?? CHAPTERS[0];
  const isLightBackdrop = activeChapter.theme === 'ivory';

  const jumpToChapter = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <>
      {/* Top hairline cinema progress */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-40 h-[2px] bg-white/5"
      >
        <motion.div
          style={{ scaleX: reducedMotion ? scrollYProgress : scaleX }}
          className="h-full origin-left bg-gradient-to-r from-[#491F35] via-[#D9A0AC] to-[#D5B47A]"
        />
      </div>

      {/* Subtle top-left current scene badge */}
      <div className="pointer-events-none fixed left-4 top-3.5 z-40 flex items-center gap-2 sm:left-5 sm:top-5">
        <span
          className={`max-w-[72vw] truncate rounded-full border px-3 py-1 text-[9px] font-medium tracking-[0.2em] uppercase backdrop-blur-md transition-colors duration-500 sm:text-[10px] sm:tracking-[0.24em] ${
            isLightBackdrop
              ? 'border-[#491F35]/15 bg-[#F5EEE6]/80 text-[#101014]/85'
              : 'border-[#D5B47A]/20 bg-[#101014]/65 text-[#F5EEE6]/85'
          }`}
        >
          {activeChapter.number} · {activeChapter.title}
        </span>
      </div>

      {/* Desktop right-edge chapter reel navigation */}
      <nav
        aria-label="Story chapters"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3.5 md:flex"
      >
        {CHAPTERS.map((chapter) => {
          const isActive = chapter.id === activeId;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => jumpToChapter(chapter.id)}
              aria-label={`Jump to Chapter ${chapter.number}: ${chapter.title}`}
              aria-current={isActive ? 'true' : undefined}
              className="group flex items-center gap-3 py-0.5 focus:outline-none"
            >
              <span
                className={`pointer-events-none rounded-full px-2.5 py-0.5 text-[10px] tracking-[0.2em] uppercase opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 ${
                  isLightBackdrop
                    ? 'bg-[#101014]/85 text-[#F5EEE6]'
                    : 'bg-[#101014]/80 text-[#F5EEE6] ring-1 ring-[#D5B47A]/20'
                }`}
              >
                {chapter.roman} · {chapter.title}
              </span>

              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-3 w-3 bg-[#D5B47A] ring-4 ring-[#D5B47A]/20'
                    : isLightBackdrop
                      ? 'h-1.5 w-1.5 bg-[#491F35]/35 group-hover:scale-125 group-hover:bg-[#491F35]'
                      : 'h-1.5 w-1.5 bg-[#F5EEE6]/35 group-hover:scale-125 group-hover:bg-[#D9A0AC]'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
};

