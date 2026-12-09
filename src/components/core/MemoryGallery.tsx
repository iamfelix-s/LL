import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { MemoryEntry } from '../../data/storyContent';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { CinematicText } from './CinematicText';
import { PolaroidMemory } from './PolaroidMemory';

gsap.registerPlugin(ScrollTrigger);

interface MemoryGalleryProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  storyParagraphs?: string[];
  memories: MemoryEntry[];
}

const SIZE_CLASSES: Record<NonNullable<MemoryEntry['size']>, string> = {
  sm: 'w-[76vw] max-w-[300px] sm:w-[290px] md:w-[300px]',
  md: 'w-[80vw] max-w-[350px] sm:w-[340px] md:w-[360px]',
  lg: 'w-[84vw] max-w-[400px] sm:w-[380px] md:w-[420px]',
};

const OFFSET_CLASSES: Record<
  NonNullable<MemoryEntry['verticalOffset']>,
  string
> = {
  up: 'md:-translate-y-4',
  center: 'md:translate-y-0',
  down: 'md:translate-y-6',
};

/**
 * Horizontal film-strip memory gallery driven by vertical scroll via GSAP ScrollTrigger.
 * Features varied print sizes, aspect ratios, subtle rotations, sequential
 * containerAnimation expansion, and touch horizontal scrolling on mobile.
 */
export const MemoryGallery: React.FC<MemoryGalleryProps> = ({
  eyebrow,
  heading,
  subheading,
  storyParagraphs,
  memories,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const trackEl = trackRef.current;
    if (!sectionEl || !trackEl || reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const getScrollAmount = () =>
        Math.max(0, trackEl.scrollWidth - window.innerWidth + 140);

      const horizontalTween = gsap.to(trackEl, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: () => `+=${Math.max(700, getScrollAmount())}`,
          pin: true,
          scrub: 0.95,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      const frameEls = trackEl.querySelectorAll<HTMLElement>('[data-reel-frame]');
      const frameTweens: gsap.core.Tween[] = [];
      frameEls.forEach((frame, idx) => {
        if (idx === 0) return;
        const tween = gsap.fromTo(
          frame,
          { opacity: 0.35, y: 24, scale: 0.93 },
          {
            opacity: 1,
            y: 0,
            scale: 1.02,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: frame,
              containerAnimation: horizontalTween,
              start: 'left 88%',
              end: 'left 55%',
              scrub: true,
            },
          }
        );
        frameTweens.push(tween);
      });

      return () => {
        frameTweens.forEach((t) => {
          t.scrollTrigger?.kill();
          t.kill();
        });
        horizontalTween.scrollTrigger?.kill();
        horizontalTween.kill();
        gsap.set(frameEls, { clearProps: 'opacity,transform' });
      };
    });

    return () => mm.revert();
  }, [reducedMotion, memories.length]);

  return (
    <div ref={sectionRef} className="relative overflow-hidden py-12 md:py-0">
      <div className="flex flex-col justify-center md:min-h-screen md:py-14">
        <div className="mx-auto w-full max-w-6xl px-6 pb-8 sm:px-10 md:pb-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.28em] text-[#D5B47A] uppercase">
                {eyebrow}
              </p>
              <CinematicText
                as="h2"
                text={heading}
                mode="lines"
                className="mt-3 font-serif text-4xl font-light leading-tight text-[#F5EEE6] sm:text-5xl md:text-6xl"
              />
              <p className="mt-3 max-w-xl font-serif text-lg italic leading-relaxed text-[#D9A0AC] sm:text-xl">
                {subheading}
              </p>
              {storyParagraphs && storyParagraphs.length > 0 && (
                <div className="mt-4 max-w-2xl space-y-2.5 text-sm leading-relaxed text-[#F5EEE6]/80">
                  {storyParagraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col items-start gap-2 md:items-end">
              <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-[#D9A0AC] uppercase">
                <span>
                  {reducedMotion
                    ? 'Scroll across frames'
                    : 'Keep scrolling to glide'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </div>

              <div
                aria-hidden="true"
                className="hidden h-[2px] w-44 overflow-hidden rounded-full bg-white/10 md:block"
              >
                <div
                  ref={progressRef}
                  style={{ transform: 'scaleX(0)' }}
                  className="h-full origin-left bg-gradient-to-r from-[#D9A0AC] to-[#D5B47A]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="w-full overflow-x-auto pb-6 snap-x snap-mandatory md:overflow-visible md:pb-0 md:snap-none">
          <div
            ref={trackRef}
            className="flex w-max items-center gap-7 px-6 sm:gap-10 sm:px-10 md:gap-14 md:px-[8vw] will-change-transform"
          >
            {memories.map((memory, index) => {
              const sizeClass = SIZE_CLASSES[memory.size ?? 'md'];
              const offsetClass =
                OFFSET_CLASSES[memory.verticalOffset ?? 'center'];

              return (
                <div
                  key={memory.id}
                  data-reel-frame
                  className={`shrink-0 snap-center ${sizeClass} ${offsetClass}`}
                >
                  <div className="mb-2.5 flex items-center justify-between text-[10px] tracking-[0.22em] text-[#D5B47A]/75 uppercase">
                    <span>Moment 0{index + 1}</span>
                    {memory.location && <span>{memory.location}</span>}
                  </div>
                  <PolaroidMemory
                    media={memory.mainImage}
                    title={memory.title}
                    caption={memory.description}
                    personalNote={memory.caption}
                    dateLabel={memory.date}
                    rotation={memory.rotation ?? 0}
                    variant="darkroom"
                  />
                </div>
              );
            })}

            <div
              aria-hidden="true"
              className="hidden h-40 w-[12vw] shrink-0 items-center justify-center md:flex"
            >
              <div className="h-px w-full bg-gradient-to-r from-[#D5B47A]/35 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
