import React from 'react';
import { motion } from 'motion/react';
import { MediaAsset } from '../../data/storyContent';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { CinematicMedia } from './CinematicMedia';

interface PolaroidMemoryProps {
  media: MediaAsset;
  title: string;
  caption?: string;
  personalNote?: string;
  dateLabel?: string;
  locationLabel?: string;
  rotation?: number;
  variant?: 'paper' | 'darkroom' | 'burgundy';
  className?: string;
}

/**
 * Tactile keepsake print / floating Polaroid frame with subtle organic rotation,
 * archival tape detail, optional personal note, and delicate hover elevation.
 */
export const PolaroidMemory: React.FC<PolaroidMemoryProps> = ({
  media,
  title,
  caption,
  personalNote,
  dateLabel,
  locationLabel,
  rotation = 0,
  variant = 'paper',
  className = '',
}) => {
  const reducedMotion = useReducedMotionSafe();
  const isDark = variant === 'darkroom' || variant === 'burgundy';

  const cardTheme =
    variant === 'burgundy'
      ? 'bg-[#2B1522] text-[#F5EEE6] ring-1 ring-[#D5B47A]/25 shadow-black/55'
      : variant === 'darkroom'
        ? 'bg-[#191419] text-[#F5EEE6] ring-1 ring-[#D5B47A]/20 shadow-black/60'
        : 'bg-[#FBF7F2] text-[#101014] ring-1 ring-[#491F35]/10 shadow-[#491F35]/15';

  return (
    <motion.figure
      initial={reducedMotion ? false : { opacity: 0, y: 24, rotate: rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      whileHover={
        reducedMotion
          ? undefined
          : { y: -6, rotate: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
      }
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative rounded-[3px] p-3 pb-5 shadow-2xl transition-shadow duration-500 ${cardTheme} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-2.5 left-1/2 h-5 w-14 -translate-x-1/2 rotate-[-1.5deg] backdrop-blur-xs ${
          isDark
            ? 'border border-[#D5B47A]/20 bg-[#D5B47A]/15'
            : 'border border-[#491F35]/10 bg-[#D5B47A]/25'
        }`}
      />

      <CinematicMedia asset={media} rounded="rounded-[2px]" />

      <figcaption className="mt-4 px-1">
        {(dateLabel || locationLabel) && (
          <div
            className={`mb-1.5 flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.2em] uppercase ${
              isDark ? 'text-[#D5B47A]/85' : 'text-[#491F35]/70'
            }`}
          >
            <span>{dateLabel}</span>
            {locationLabel && <span className="opacity-75">{locationLabel}</span>}
          </div>
        )}

        <h4 className="font-serif text-xl font-medium leading-snug tracking-tight">
          {title}
        </h4>

        {caption && (
          <p
            className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
              isDark ? 'text-[#F5EEE6]/75' : 'text-[#101014]/70'
            }`}
          >
            {caption}
          </p>
        )}

        {personalNote && (
          <p
            className={`mt-2.5 border-t pt-2 font-serif text-sm italic leading-relaxed ${
              isDark
                ? 'border-white/10 text-[#D9A0AC]/85'
                : 'border-[#491F35]/10 text-[#491F35]/80'
            }`}
          >
            {personalNote}
          </p>
        )}
      </figcaption>
    </motion.figure>
  );
};
