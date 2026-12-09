import React from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Sparkles } from 'lucide-react';
import {
  CHAPTERS,
  CLOSING_LETTER_CONTENT,
  STORY_META,
} from '../../data/storyContent';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { StarfieldAtmosphere } from '../core/AtmosphericBackdrop';
import { CinematicText } from '../core/CinematicText';
import { LetterReveal } from '../core/LetterReveal';
import { ParallaxScene } from '../core/ParallaxScene';
import { PhotoCollage } from '../core/PhotoLayouts';
import { StoryChapter } from '../core/StoryChapter';

/**
 * Chapter 07 — Our Story Continues...
 * Deep midnight finale with champagne-gold starlight, final reflections,
 * photograph collage, personal closing letter, and a glowing star ending.
 */
export const ChapterToBeContinued: React.FC = () => {
  const chapter = CHAPTERS[6];
  const reducedMotion = useReducedMotionSafe();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <StoryChapter chapter={chapter} className="relative overflow-hidden">
      <ParallaxScene
        atmosphereOffset={35}
        typographyOffset={0}
        atmosphereLayer={
          <div className="h-full w-full">
            <StarfieldAtmosphere />
            <div className="absolute left-1/2 top-1/4 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-[#D5B47A]/12 blur-[150px]" />
          </div>
        }
      >
        <div className="mx-auto max-w-4xl px-6 pb-8 pt-10 text-center sm:px-10">
          <p className="text-[11px] font-medium tracking-[0.28em] text-[#D5B47A] uppercase">
            {CLOSING_LETTER_CONTENT.eyebrow}
          </p>

          <CinematicText
            as="h2"
            text={CLOSING_LETTER_CONTENT.heading}
            mode="tracking"
            className="mt-4 font-serif text-4xl font-light text-[#F5EEE6] sm:text-6xl md:text-7xl"
          />

          <div className="mx-auto mt-10 max-w-2xl space-y-5 text-left sm:text-center">
            {CLOSING_LETTER_CONTENT.finalReflections.map((paragraph, idx) => (
              <CinematicText
                key={idx}
                as="p"
                text={paragraph}
                mode="blur-focus"
                delay={idx * 0.06}
                className="font-serif text-lg leading-relaxed text-[#F5EEE6]/85 sm:text-xl"
              />
            ))}
          </div>
        </div>

        <div className="px-6 py-10 sm:px-10">
          <PhotoCollage images={chapter.featuredImages} />
        </div>

        <LetterReveal
          eyebrow={CLOSING_LETTER_CONTENT.letterEyebrow}
          heading={CLOSING_LETTER_CONTENT.letterHeading}
          paragraphs={CLOSING_LETTER_CONTENT.paragraphs}
          signOff={CLOSING_LETTER_CONTENT.signOff}
          signature={CLOSING_LETTER_CONTENT.signature}
        />

        <footer className="mx-auto max-w-4xl border-t border-white/10 px-6 pb-28 pt-16 text-center sm:px-10 sm:pb-24">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 flex flex-col items-center"
          >
            <div className="relative flex h-14 w-14 items-center justify-center">
              <span
                aria-hidden="true"
                className={`absolute inset-0 rounded-full bg-[#D5B47A]/25 blur-lg ${
                  reducedMotion ? '' : 'animate-pulse'
                }`}
              />
              <Sparkles
                className="relative h-6 w-6 text-[#D5B47A]"
                aria-hidden="true"
              />
            </div>
          </motion.div>

          <p className="text-[10px] tracking-[0.3em] text-[#D5B47A]/80 uppercase">
            {CLOSING_LETTER_CONTENT.closingTag}
          </p>

          <p className="mt-4 font-serif text-2xl font-light italic text-[#F5EEE6]/85">
            {STORY_META.authorLine}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="mt-10 inline-flex items-center gap-2.5 rounded-full border border-[#D5B47A]/30 bg-[#19151C] px-6 py-3 text-[11px] font-medium tracking-[0.22em] text-[#F5EEE6] uppercase transition-all duration-300 hover:border-[#D9A0AC]/60 hover:bg-[#491F35]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B47A]"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#D5B47A]" aria-hidden="true" />
            <span>Begin From Chapter I</span>
          </button>
        </footer>
      </ParallaxScene>
    </StoryChapter>
  );
};
