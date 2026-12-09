import React from 'react';
import { motion } from 'motion/react';
import { CHAOS_CONTENT, CHAPTERS } from '../../data/storyContent';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { RainWindowAtmosphere } from '../core/AtmosphericBackdrop';
import { CinematicMedia } from '../core/CinematicMedia';
import { CinematicText } from '../core/CinematicText';
import { ParallaxScene } from '../core/ParallaxScene';
import { PolaroidMemory } from '../core/PolaroidMemory';
import { StoryChapter } from '../core/StoryChapter';

/**
 * Chapter 04 — The Beautiful Chaos.
 * Deep burgundy & rainy-window textures communicating imperfection,
 * tenderness, and two people learning to understand each other without blame.
 */
export const ChapterBeautifulChaos: React.FC = () => {
  const chapter = CHAPTERS[3];
  const nextChapter = CHAPTERS[4];
  const reducedMotion = useReducedMotionSafe();

  const backgroundStill = chapter.featuredImages[0];
  const polaroidStill = chapter.featuredImages[1];

  return (
    <StoryChapter
      chapter={chapter}
      nextCanvasColor={nextChapter.canvasColor}
      className="relative"
    >
      <ParallaxScene
        atmosphereOffset={40}
        photoOffset={90}
        foregroundOffset={-75}
        typographyOffset={-16}
        photoScale={[1.1, 1]}
        className="py-12 pb-32 sm:py-16 sm:pb-40"
        atmosphereLayer={
          <div className="h-full w-full">
            <RainWindowAtmosphere />
            <div className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#491F35]/45 blur-[150px]" />
          </div>
        }
        photoLayer={
          backgroundStill ? (
            <div className="mx-auto flex h-full max-w-4xl items-center justify-center px-6 opacity-25">
              <div className="w-full max-w-md grayscale contrast-125">
                <CinematicMedia asset={backgroundStill} />
              </div>
            </div>
          ) : undefined
        }
        foregroundLayer={
          polaroidStill ? (
            <div className="mx-auto hidden h-full max-w-6xl items-end justify-end px-10 pb-14 lg:flex">
              <div className="w-64 opacity-75">
                <PolaroidMemory
                  media={polaroidStill}
                  title="Stronger for every lesson"
                  caption={CHAOS_CONTENT.handwrittenNote}
                  rotation={3}
                  variant="darkroom"
                />
              </div>
            </div>
          ) : undefined
        }
      >
        <div className="mx-auto max-w-5xl px-6 sm:px-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.28em] text-[#D9A0AC]/85 uppercase">
              {CHAOS_CONTENT.eyebrow}
            </p>
            <CinematicText
              as="h2"
              text={chapter.title}
              mode="lines"
              className="mt-4 font-serif text-4xl font-light leading-tight text-[#F5EEE6] sm:text-6xl"
            />
            <p className="mt-3 font-serif text-xl italic text-[#D9A0AC]">
              {chapter.subtitle}
            </p>
            <CinematicText
              as="p"
              text={CHAOS_CONTENT.leadStatement}
              mode="blur-focus"
              className="mt-5 font-serif text-xl italic leading-relaxed text-[#F5EEE6]/88 sm:text-2xl"
            />
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:mt-18 md:grid-cols-3 md:gap-7">
            {CHAOS_CONTENT.reflections.map((frag, index) => (
              <motion.div
                key={frag.id}
                initial={reducedMotion ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.85,
                  delay: reducedMotion ? 0 : index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`rounded-sm border border-white/10 bg-[#141118]/85 p-6 backdrop-blur-md sm:p-7 ${
                  index === 1 ? 'md:translate-y-8' : ''
                } ${index === 2 ? 'md:translate-y-3' : ''}`}
              >
                <span className="text-[10px] font-medium tracking-[0.22em] text-[#D5B47A]/80 uppercase">
                  {frag.label}
                </span>
                <p className="mt-4 text-sm leading-relaxed text-[#F5EEE6]/82 sm:text-base">
                  {frag.text}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Short cinematic text reveals */}
          <div className="mt-16 grid grid-cols-1 gap-4 border-t border-white/10 pt-10 sm:grid-cols-2 lg:mt-20">
            {CHAOS_CONTENT.cues.map((cue, idx) => (
              <CinematicText
                key={idx}
                as="p"
                text={cue}
                mode="words"
                delay={idx * 0.06}
                className="font-serif text-xl italic text-[#D9A0AC]/90 sm:text-2xl"
              />
            ))}
          </div>

          <p className="mt-10 font-serif text-lg italic text-[#D5B47A]/90 lg:max-w-lg">
            “{CHAOS_CONTENT.handwrittenNote}”
          </p>
        </div>
      </ParallaxScene>
    </StoryChapter>
  );
};
