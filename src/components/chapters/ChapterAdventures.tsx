import React from 'react';
import {
  ADVENTURES_CONTENT,
  CHAPTERS,
  MEMORIES,
} from '../../data/storyContent';
import { MemoryGallery } from '../core/MemoryGallery';
import { StoryChapter } from '../core/StoryChapter';

/**
 * Chapter 03 — Little Moments, Big Memories.
 * Horizontal scrolling photograph gallery with expanding prints,
 * Pondicherry & Chennai storytelling, and touch gesture support.
 */
export const ChapterAdventures: React.FC = () => {
  const chapter = CHAPTERS[2];
  const nextChapter = CHAPTERS[3];
  const memories = MEMORIES.filter((m) => m.chapterId === chapter.id);

  return (
    <StoryChapter
      chapter={chapter}
      nextCanvasColor={nextChapter.canvasColor}
      className="relative"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/3 h-96 w-96 rounded-full bg-[#D9A0AC]/14 blur-[140px]"
      />
      <MemoryGallery
        eyebrow={`Chapter ${chapter.roman}`}
        heading={chapter.title}
        subheading={chapter.subtitle}
        storyParagraphs={ADVENTURES_CONTENT.paragraphs}
        memories={memories}
      />
    </StoryChapter>
  );
};
