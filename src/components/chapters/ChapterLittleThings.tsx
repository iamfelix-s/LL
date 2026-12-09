import React from 'react';
import { motion } from 'motion/react';
import { MapPin, MessageCircleHeart, Sparkles } from 'lucide-react';
import {
  CHAPTERS,
  LITTLE_THINGS_CONTENT,
  LittleThingItem,
} from '../../data/storyContent';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { CinematicText } from '../core/CinematicText';
import { ParallaxScene } from '../core/ParallaxScene';
import { PolaroidMemory } from '../core/PolaroidMemory';
import { StoryChapter } from '../core/StoryChapter';

const ScrapbookEntry: React.FC<{ item: LittleThingItem }> = ({ item }) => {
  const reducedMotion = useReducedMotionSafe();

  if (item.kind === 'polaroid' && item.media) {
    return (
      <PolaroidMemory
        media={item.media}
        title={item.title}
        caption={item.body}
        dateLabel={item.date ? `${item.label} · ${item.date}` : item.label}
        locationLabel={item.location}
        rotation={item.rotation ?? 0}
        variant="paper"
      />
    );
  }

  const isConversation = item.kind === 'conversation';

  return (
    <motion.article
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 22, rotate: item.rotation ?? 0 }
      }
      whileInView={{ opacity: 1, y: 0, rotate: item.rotation ?? 0 }}
      whileHover={
        reducedMotion
          ? undefined
          : { y: -5, rotate: 0, transition: { duration: 0.35 } }
      }
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-sm border p-6 shadow-xl transition-shadow duration-300 sm:p-7 ${
        isConversation
          ? 'border-[#491F35]/15 bg-[#FBF7F2] text-[#101014] shadow-[#491F35]/10'
          : 'border-[#D5B47A]/35 bg-[#EFE4D6] text-[#101014] shadow-[#491F35]/10'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-medium tracking-[0.22em] text-[#491F35]/75 uppercase">
        <span className="inline-flex items-center gap-1.5">
          {isConversation ? (
            <MessageCircleHeart
              className="h-3.5 w-3.5 text-[#491F35]"
              aria-hidden="true"
            />
          ) : (
            <Sparkles
              className="h-3.5 w-3.5 text-[#D5B47A] brightness-75"
              aria-hidden="true"
            />
          )}
          {item.label}
        </span>
        {item.date && <span className="opacity-65">{item.date}</span>}
      </div>

      <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-[#101014]">
        {item.title}
      </h3>

      <p
        className={`mt-3 text-sm leading-relaxed text-[#101014]/80 sm:text-base ${
          isConversation ? 'font-serif text-lg italic' : ''
        }`}
      >
        {item.body}
      </p>

      {item.location && (
        <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] text-[#491F35]/65 uppercase">
          <MapPin className="h-3 w-3" aria-hidden="true" />
          <span>{item.location}</span>
        </p>
      )}
    </motion.article>
  );
};

/**
 * Chapter 06 — Everything That Makes Us Us.
 * Dynamic warm-ivory scrapbook composition with varied item proportions,
 * shared everyday memories, our church date, and staggered depth.
 */
export const ChapterLittleThings: React.FC = () => {
  const chapter = CHAPTERS[5];
  const nextChapter = CHAPTERS[6];

  const leftColumn = LITTLE_THINGS_CONTENT.items.filter((_, i) => i % 2 === 0);
  const rightColumn = LITTLE_THINGS_CONTENT.items.filter((_, i) => i % 2 === 1);

  return (
    <StoryChapter
      chapter={chapter}
      nextCanvasColor={nextChapter.canvasColor}
      className="relative overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-6 pb-28 pt-10 sm:px-10 md:pb-36">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.28em] text-[#491F35]/75 uppercase">
            {LITTLE_THINGS_CONTENT.eyebrow}
          </p>
          <CinematicText
            as="h2"
            text={chapter.title}
            mode="lines"
            className="mt-4 font-serif text-4xl font-light leading-tight text-[#101014] sm:text-6xl"
          />
          <p className="mt-3 font-serif text-xl italic text-[#491F35]/85">
            {chapter.subtitle}
          </p>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-[#101014]/78 sm:text-lg">
            {LITTLE_THINGS_CONTENT.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12 lg:gap-14">
          <div className="md:col-span-7">
            <ParallaxScene typographyOffset={16}>
              <div className="space-y-12 sm:space-y-16">
                {leftColumn.map((item) => (
                  <ScrapbookEntry key={item.id} item={item} />
                ))}
              </div>
            </ParallaxScene>
          </div>

          <div className="md:col-span-5">
            <ParallaxScene typographyOffset={-20}>
              <div className="space-y-12 sm:space-y-16 md:pt-20">
                {rightColumn.map((item) => (
                  <ScrapbookEntry key={item.id} item={item} />
                ))}
              </div>
            </ParallaxScene>
          </div>
        </div>

        <p className="mt-16 border-l border-[#491F35]/30 pl-4 font-serif text-xl italic leading-relaxed text-[#491F35]">
          “{LITTLE_THINGS_CONTENT.handwrittenNote}”
        </p>
      </div>
    </StoryChapter>
  );
};
