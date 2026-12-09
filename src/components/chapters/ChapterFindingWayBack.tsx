import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { CHAPTERS, FINDING_BACK_CONTENT } from '../../data/storyContent';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { CinematicText } from '../core/CinematicText';
import { TwoPhotoOverlap } from '../core/PhotoLayouts';
import { StoryChapter } from '../core/StoryChapter';

gsap.registerPlugin(ScrollTrigger);

/**
 * Chapter 05 — Finding Our Way Back.
 * Transitions from deep burgundy into warm champagne & dusty rose,
 * showcasing an overlapping two-photo composition and converging alignment.
 */
export const ChapterFindingWayBack: React.FC = () => {
  const chapter = CHAPTERS[4];
  const nextChapter = CHAPTERS[5];
  const stageRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionSafe();

  const primaryPhoto = chapter.featuredImages[0];
  const secondaryPhoto = chapter.featuredImages[1];

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;

    const ctx = gsap.context(() => {
      const trigger: ScrollTrigger.Vars = {
        trigger: stage,
        start: 'top 80%',
        end: 'center center',
        scrub: 0.75,
      };

      if (leftRef.current) {
        gsap.fromTo(
          leftRef.current,
          { x: -30, opacity: 0.5 },
          { x: 0, opacity: 1, ease: 'none', scrollTrigger: trigger }
        );
      }

      if (rightRef.current) {
        gsap.fromTo(
          rightRef.current,
          { x: 30, scale: 0.94, opacity: 0.5 },
          { x: 0, scale: 1, opacity: 1, ease: 'none', scrollTrigger: trigger }
        );
      }

      if (glowRef.current) {
        gsap.fromTo(
          glowRef.current,
          { opacity: 0.15, scale: 0.85 },
          { opacity: 0.6, scale: 1.15, ease: 'none', scrollTrigger: trigger }
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <StoryChapter
      chapter={chapter}
      nextCanvasColor={nextChapter.canvasColor}
      className="relative overflow-x-clip"
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-[#D5B47A]/28 blur-[150px]"
      />

      <div
        ref={stageRef}
        className="relative z-10 mx-auto max-w-6xl px-6 pb-28 pt-10 sm:px-10 md:pb-36"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-medium tracking-[0.28em] text-[#D5B47A] uppercase">
            {FINDING_BACK_CONTENT.eyebrow}
          </p>
          <CinematicText
            as="h2"
            text={chapter.title}
            mode="tracking"
            className="mt-4 font-serif text-4xl font-light text-[#F5EEE6] sm:text-6xl"
          />
          <CinematicText
            as="blockquote"
            text={FINDING_BACK_CONTENT.centralQuote}
            mode="words"
            className="mt-8 font-serif text-2xl italic leading-relaxed text-[#D9A0AC] sm:text-3xl"
          />
        </div>

        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div
            ref={leftRef}
            className="space-y-6 lg:col-span-6 will-change-transform"
          >
            <div className="rounded-sm border border-[#F5EEE6]/15 bg-[#191017]/65 p-7 backdrop-blur-md sm:p-9">
              {FINDING_BACK_CONTENT.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={`text-sm leading-relaxed text-[#F5EEE6]/90 sm:text-base ${
                    idx > 0 ? 'mt-5' : ''
                  }`}
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {FINDING_BACK_CONTENT.cues.map((cue, idx) => (
                <motion.div
                  key={cue.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: idx * 0.08 }}
                  className="rounded-sm border border-[#D5B47A]/25 bg-[#101014]/65 p-4 text-[#F5EEE6]"
                >
                  <p className="font-serif text-lg leading-snug text-[#D5B47A]">
                    {cue.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5EEE6]/75">
                    {cue.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            <p className="border-l border-[#D5B47A]/40 pl-4 font-serif text-lg italic leading-relaxed text-[#F5EEE6]/90">
              “{FINDING_BACK_CONTENT.handwrittenNote}”
            </p>
          </div>

          <div
            ref={rightRef}
            className="lg:col-span-6 will-change-transform"
          >
            {primaryPhoto && secondaryPhoto && (
              <TwoPhotoOverlap
                primary={primaryPhoto}
                secondary={secondaryPhoto}
                primaryCaption="Right where we belong."
                secondaryCaption="Closer, warmer, and moving forward."
              />
            )}
          </div>
        </div>
      </div>
    </StoryChapter>
  );
};
