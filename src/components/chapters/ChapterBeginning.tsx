import React from 'react';
import { motion } from 'motion/react';
import {
  BEGINNING_CONTENT,
  CHAPTERS,
  MEMORIES,
  STORY_META,
} from '../../data/storyContent';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { CinematicText } from '../core/CinematicText';
import { ParallaxScene } from '../core/ParallaxScene';
import { PolaroidMemory } from '../core/PolaroidMemory';
import { StoryChapter } from '../core/StoryChapter';

/**
 * Chapter 02 — The Beginning of Us.
 * Warm burgundy aesthetic with golden light, progressive personal storytelling,
 * and floating Polaroids.
 */
export const ChapterBeginning: React.FC = () => {
  const chapter = CHAPTERS[1];
  const nextChapter = CHAPTERS[2];
  const reducedMotion = useReducedMotionSafe();
  const memories = MEMORIES.filter((m) => m.chapterId === chapter.id);

  return (
    <StoryChapter
      chapter={chapter}
      nextCanvasColor={nextChapter.canvasColor}
      className="relative overflow-x-clip"
    >
      <ParallaxScene
        atmosphereOffset={40}
        typographyOffset={-10}
        atmosphereLayer={
          <div className="h-full w-full">
            <div className="absolute right-[8%] top-20 h-96 w-96 rounded-full bg-[#D5B47A]/15 blur-[140px]" />
            <div className="absolute left-[4%] bottom-24 h-80 w-80 rounded-full bg-[#D9A0AC]/12 blur-[140px]" />
          </div>
        }
      >
        <div className="mx-auto max-w-6xl px-6 pb-28 pt-10 sm:px-10 md:pb-36">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Sticky Burgundy Story Anchor */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                {STORY_META.relationshipStartDate && (
                  <p className="mb-3 text-[11px] font-medium tracking-[0.26em] text-[#D5B47A] uppercase">
                    {STORY_META.relationshipStartDate}
                  </p>
                )}

                <CinematicText
                  as="h2"
                  text={chapter.title}
                  mode="tracking"
                  className="font-serif text-4xl font-light leading-[1.08] text-[#F5EEE6] sm:text-5xl lg:text-6xl"
                />

                <p className="mt-3 font-serif text-xl italic text-[#D9A0AC]">
                  {chapter.subtitle}
                </p>

                <div className="mt-6 max-w-md space-y-4 text-sm leading-relaxed text-[#F5EEE6]/82 sm:text-base">
                  {BEGINNING_CONTENT.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <p className="mt-8 border-l border-[#D5B47A]/40 pl-4 font-serif text-lg italic leading-relaxed text-[#D5B47A]/90">
                  “{BEGINNING_CONTENT.handwrittenNote}”
                </p>
              </div>
            </div>

            {/* Floating Polaroid Memories */}
            <div className="relative space-y-20 border-l border-[#D5B47A]/20 pl-6 sm:pl-10 lg:col-span-7 lg:space-y-24">
              {memories.map((memory, idx) => (
                <motion.div
                  key={memory.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative ${idx % 2 === 1 ? 'md:pl-8' : ''}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-4 flex h-3 w-3 items-center justify-center rounded-full bg-[#2B1320] ring-2 ring-[#D5B47A] sm:-left-[45px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D9A0AC]" />
                  </span>

                  <div className="mb-5">
                    <span className="font-mono text-[11px] tracking-[0.22em] text-[#D5B47A]/85 uppercase">
                      0{idx + 1}
                      {memory.date ? ` · ${memory.date}` : ''}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-[#F5EEE6] sm:text-3xl">
                      {memory.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#F5EEE6]/78 sm:text-base">
                      {memory.description}
                    </p>
                  </div>

                  <div className="max-w-md">
                    <PolaroidMemory
                      media={memory.mainImage}
                      title={memory.caption ?? memory.title}
                      personalNote={memory.personalNote}
                      dateLabel={memory.date}
                      locationLabel={memory.location}
                      rotation={memory.rotation ?? 0}
                      variant="burgundy"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </ParallaxScene>
    </StoryChapter>
  );
};
