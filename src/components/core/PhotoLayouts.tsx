import React from 'react';
import { motion } from 'motion/react';
import { MediaAsset } from '../../data/storyContent';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { CinematicMedia } from './CinematicMedia';

interface TwoPhotoOverlapProps {
  primary: MediaAsset;
  secondary: MediaAsset;
  primaryCaption?: string;
  secondaryCaption?: string;
  className?: string;
}

/**
 * Reusable two-photo overlapping editorial composition.
 * Pairs a primary portrait frame with a smaller offset overlapping keepsake.
 */
export const TwoPhotoOverlap: React.FC<TwoPhotoOverlapProps> = ({
  primary,
  secondary,
  primaryCaption,
  secondaryCaption,
  className = '',
}) => {
  const reducedMotion = useReducedMotionSafe();

  return (
    <div className={`relative mx-auto max-w-lg pb-12 sm:pb-16 ${className}`}>
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="w-[82%] rounded-sm border border-[#D5B47A]/35 bg-[#1B1117]/65 p-2.5 shadow-2xl shadow-black/50 backdrop-blur-sm sm:p-3"
      >
        <CinematicMedia asset={primary} />
        {primaryCaption && (
          <p className="mt-2.5 px-1 font-serif text-sm italic text-[#F5EEE6]/80">
            {primaryCaption}
          </p>
        )}
      </motion.div>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 32, rotate: 2 }}
        whileInView={{ opacity: 1, y: 0, rotate: 2 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 right-0 z-10 w-[56%] rounded-sm border border-[#D9A0AC]/35 bg-[#23141D]/90 p-2 shadow-2xl shadow-black/70 backdrop-blur-md sm:w-[54%] sm:p-2.5"
      >
        <CinematicMedia asset={secondary} />
        {secondaryCaption && (
          <p className="mt-2 px-1 font-serif text-xs italic text-[#D9A0AC]/85">
            {secondaryCaption}
          </p>
        )}
      </motion.div>
    </div>
  );
};

interface FullWidthStoryPhotoProps {
  asset: MediaAsset;
  eyebrow?: string;
  title?: string;
  caption?: string;
  className?: string;
}

/**
 * Full-width cinematic photograph paired with integrated storytelling overlay text.
 */
export const FullWidthStoryPhoto: React.FC<FullWidthStoryPhotoProps> = ({
  asset,
  eyebrow,
  title,
  caption,
  className = '',
}) => {
  const reducedMotion = useReducedMotionSafe();

  return (
    <motion.figure
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden rounded-sm border border-white/10 shadow-2xl ${className}`}
    >
      <div className="max-h-[460px] w-full overflow-hidden">
        <CinematicMedia asset={asset} className="w-full" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101014]/90 via-[#101014]/35 to-transparent"
      />
      {(eyebrow || title || caption) && (
        <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          {eyebrow && (
            <p className="text-[10px] font-medium tracking-[0.26em] text-[#D5B47A] uppercase">
              {eyebrow}
            </p>
          )}
          {title && (
            <h3 className="mt-2 font-serif text-2xl font-light text-[#F5EEE6] sm:text-4xl">
              {title}
            </h3>
          )}
          {caption && (
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#F5EEE6]/80 sm:text-base">
              {caption}
            </p>
          )}
        </figcaption>
      )}
    </motion.figure>
  );
};

interface PhotoCollageProps {
  images: MediaAsset[];
  className?: string;
}

/**
 * Delicate 3-frame editorial collage for epilogue memories.
 */
export const PhotoCollage: React.FC<PhotoCollageProps> = ({
  images,
  className = '',
}) => {
  const reducedMotion = useReducedMotionSafe();
  if (images.length === 0) return null;

  return (
    <div
      className={`mx-auto grid max-w-4xl grid-cols-1 items-center gap-5 sm:grid-cols-12 sm:gap-6 ${className}`}
    >
      {images[0] && (
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20, rotate: -2 }}
          whileInView={{ opacity: 1, y: 0, rotate: -2 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="sm:col-span-4 rounded-sm border border-[#D5B47A]/25 bg-[#19141C] p-2.5 shadow-xl"
        >
          <CinematicMedia asset={images[0]} />
        </motion.div>
      )}

      {images[1] && (
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="sm:col-span-5 rounded-sm border border-[#D9A0AC]/30 bg-[#1B151E] p-3 shadow-2xl"
        >
          <CinematicMedia asset={images[1]} />
        </motion.div>
      )}

      {images[2] && (
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24, rotate: 2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 2 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.18 }}
          className="sm:col-span-3 rounded-sm border border-[#D5B47A]/25 bg-[#19141C] p-2.5 shadow-xl"
        >
          <CinematicMedia asset={images[2]} />
        </motion.div>
      )}
    </div>
  );
};

