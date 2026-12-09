import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import {
  BEFORE_YOU_CONTENT,
  CHAPTERS,
  STORY_META,
} from '../../data/storyContent';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { StarfieldAtmosphere } from '../core/AtmosphericBackdrop';
import { CinematicMedia } from '../core/CinematicMedia';
import { CinematicText } from '../core/CinematicText';
import { StoryChapter } from '../core/StoryChapter';

gsap.registerPlugin(ScrollTrigger);

/**
 * Chapter 01 — The Universe Before You.
 * Full-screen midnight prologue with delicate starfield, slow background zoom,
 * graceful title & subtitle entrance, and an intimate opening narrative.
 */
export const ChapterBeforeYou: React.FC = () => {
  const chapter = CHAPTERS[0];
  const nextChapter = CHAPTERS[1];
  const stageRef = useRef<HTMLDivElement>(null);
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const layer3Ref = useRef<HTMLDivElement>(null);
  const layer4Ref = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionSafe();

  const backdropImage = chapter.featuredImages[0];
  const accentImage = chapter.featuredImages[1];

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.85,
        },
      });

      if (layer1Ref.current) {
        tl.to(layer1Ref.current, { y: -70, scale: 1.15, ease: 'none' }, 0);
      }

      if (layer2Ref.current) {
        tl.fromTo(
          layer2Ref.current,
          { scale: 1.04, y: 18, opacity: 0.36 },
          { scale: 1.16, y: -42, opacity: 0.14, ease: 'none' },
          0
        );
      }

      if (layer3Ref.current) {
        tl.fromTo(
          layer3Ref.current,
          { y: 120, opacity: 0.15, rotate: -3 },
          { y: -140, opacity: 0.55, rotate: 2, ease: 'none' },
          0
        );
      }

      if (layer4Ref.current) {
        tl.to(layer4Ref.current, { y: -24, opacity: 0.14, ease: 'none' }, 0.7);
      }

      if (veilRef.current) {
        tl.fromTo(
          veilRef.current,
          { opacity: 0 },
          { opacity: 0.78, ease: 'none' },
          0.74
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <StoryChapter
      chapter={chapter}
      nextCanvasColor={nextChapter.canvasColor}
      hideHeader
    >
      {/* Sticky full-screen opening scene */}
      <div ref={stageRef} className="relative min-h-[185vh] sm:min-h-[200vh]">
        <div className="sticky top-0 flex min-h-screen w-full flex-col justify-between overflow-hidden px-6 pb-8 pt-14 sm:px-10 sm:pb-12 sm:pt-16">
          <div
            ref={layer1Ref}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 will-change-transform"
          >
            <StarfieldAtmosphere />
            <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-[#491F35]/40 blur-[130px]" />
            <div className="absolute right-[12%] top-[22%] h-64 w-64 rounded-full bg-[#D5B47A]/12 blur-[120px]" />
          </div>

          {backdropImage && (
            <div
              ref={layer2Ref}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center p-4 opacity-35 sm:p-14 will-change-transform"
            >
              <div className="w-full max-w-md sm:max-w-lg">
                <CinematicMedia
                  asset={backdropImage}
                  priority
                  className="shadow-2xl shadow-black/80"
                />
              </div>
            </div>
          )}

          {accentImage && (
            <div
              ref={layer3Ref}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 right-[6%] z-[4] hidden w-44 opacity-35 md:block lg:w-52 will-change-transform"
            >
              <div className="rounded-[3px] bg-[#191419]/90 p-2 shadow-2xl ring-1 ring-[#D5B47A]/25">
                <CinematicMedia asset={accentImage} priority />
              </div>
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-b from-[#101014]/82 via-[#101014]/50 to-[#101014]/92"
          />

          <div
            ref={veilRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[6] bg-gradient-to-b from-transparent via-[#491F35]/35 to-[#2B1320]/85 opacity-0"
          />

          <motion.header
            initial={reducedMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-end text-[10px] tracking-[0.22em] text-[#D9A0AC]/90 uppercase sm:text-[11px] sm:tracking-[0.26em]"
          >
            <span>{STORY_META.dedicationLine}</span>
          </motion.header>

          <div
            ref={layer4Ref}
            className="relative z-10 mx-auto my-auto flex max-w-3xl flex-col items-center text-center will-change-transform"
          >
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="max-w-lg text-[11px] font-medium tracking-[0.24em] text-[#D5B47A] uppercase sm:text-xs"
            >
              {BEFORE_YOU_CONTENT.eyebrow}
            </motion.p>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 20, letterSpacing: '0.12em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.01em' }}
              transition={{ duration: 1.35, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-serif text-5xl font-light text-[#F5EEE6] sm:text-7xl md:text-8xl"
            >
              {BEFORE_YOU_CONTENT.headline}
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.85 }}
              className="mt-4 font-serif text-xl italic tracking-wide text-[#D9A0AC] sm:text-3xl"
            >
              {BEFORE_YOU_CONTENT.subtitle}
            </motion.p>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 1.15 }}
              className="mt-8 max-w-xl text-sm leading-relaxed text-[#F5EEE6]/82 sm:text-base"
            >
              {BEFORE_YOU_CONTENT.introParagraphs[0]}
            </motion.p>
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.25 }}
            className="relative z-10 flex flex-col items-center gap-2 text-center"
          >
            <span className="text-[10px] tracking-[0.26em] text-[#F5EEE6]/65 uppercase">
              {BEFORE_YOU_CONTENT.scrollPrompt}
            </span>
            <ArrowDown
              className={`h-4 w-4 text-[#D5B47A]/85 ${
                reducedMotion ? '' : 'animate-bounce'
              }`}
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </div>

      {/* Breathing prologue passage leading smoothly into Chapter 02 */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 pb-28 pt-8 text-center sm:px-10 md:pb-36">
        <div className="space-y-6">
          {BEFORE_YOU_CONTENT.introParagraphs.slice(1).map((paragraph, idx) => (
            <CinematicText
              key={`intro-${idx}`}
              as="p"
              text={paragraph}
              mode="blur-focus"
              delay={idx * 0.08}
              className="mx-auto max-w-xl text-base leading-relaxed text-[#F5EEE6]/80 sm:text-lg"
            />
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-xl space-y-4 border-t border-[#D5B47A]/20 pt-12">
          {BEFORE_YOU_CONTENT.prologueLines.map((line, idx) => (
            <CinematicText
              key={`prologue-${idx}`}
              as="p"
              text={line}
              mode="words"
              className="font-serif text-xl italic leading-relaxed text-[#D9A0AC]/90 sm:text-2xl"
            />
          ))}
        </div>
      </div>
    </StoryChapter>
  );
};
