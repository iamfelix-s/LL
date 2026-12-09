import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { MemoryEntry } from '../../data/storyContent';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { CinematicMedia } from './CinematicMedia';
import { CinematicText } from './CinematicText';

gsap.registerPlugin(ScrollTrigger);

interface TimelineSceneProps {
  eyebrow: string;
  heading: string;
  intro: string;
  beats: MemoryEntry[];
}

/**
 * Sticky split-screen storytelling scene:
 * Left narrative anchor stays pinned on desktop while right-column photographic beats
 * scale into rest and drift subtly on scroll.
 */
export const TimelineScene: React.FC<TimelineSceneProps> = ({
  eyebrow,
  heading,
  intro,
  beats,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const ctx = gsap.context(() => {
      const frames = container.querySelectorAll<HTMLElement>('[data-timeline-media]');
      frames.forEach((frame) => {
        gsap.fromTo(
          frame,
          { scale: 1.07, y: 24 },
          {
            scale: 1,
            y: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="mx-auto max-w-6xl px-6 pb-28 pt-10 sm:px-10 md:pb-36"
    >
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Sticky Story Anchor */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#491F35]/75 uppercase">
              {eyebrow}
            </p>

            <CinematicText
              as="h2"
              text={heading}
              mode="tracking"
              className="mt-4 font-serif text-4xl font-light leading-[1.08] text-[#101014] sm:text-5xl lg:text-6xl"
            />

            <CinematicText
              as="p"
              text={intro}
              mode="words"
              className="mt-6 max-w-md text-base leading-relaxed text-[#101014]/75 sm:text-lg"
            />

            <div
              aria-hidden="true"
              className="mt-10 hidden items-center gap-3 lg:flex"
            >
              <span className="h-2 w-2 rounded-full bg-[#D9A0AC]" />
              <span className="h-px w-24 bg-gradient-to-r from-[#491F35]/30 to-transparent" />
            </div>
          </div>
        </div>

        {/* Progressive Memory Beats */}
        <div className="relative space-y-20 border-l border-[#491F35]/15 pl-6 sm:pl-10 lg:col-span-7 lg:space-y-28">
          {beats.map((beat, idx) => (
            <motion.article
              key={beat.id}
              initial={reducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-2 flex h-3 w-3 items-center justify-center rounded-full bg-[#F5EEE6] ring-2 ring-[#D9A0AC] sm:-left-[45px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#491F35]" />
              </span>

              <div className="mb-4 flex items-center gap-3 text-[11px] tracking-[0.22em] text-[#491F35]/75 uppercase">
                <span className="font-mono text-[#D5B47A] brightness-75">
                  0{idx + 1}
                </span>
                <span>{beat.date}</span>
              </div>

              <h3 className="font-serif text-2xl font-medium leading-snug text-[#101014] sm:text-3xl">
                {beat.title}
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#101014]/75 sm:text-base">
                {beat.description}
              </p>

              <div className="mt-7 overflow-hidden rounded-sm shadow-lg shadow-[#491F35]/10">
                <div data-timeline-media className="will-change-transform">
                  <CinematicMedia asset={beat.mainImage} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

