import React from 'react';
import { motion } from 'motion/react';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { CinematicText } from './CinematicText';

interface LetterRevealProps {
  eyebrow: string;
  heading: string;
  salutation?: string;
  paragraphs: string[];
  signOff: string;
  signature: string;
  postscript?: string;
}

/**
 * Progressive, line-by-line personal closing letter reveal.
 * Designed with quiet paper-like warmth inside the midnight finale,
 * giving each paragraph deliberate pacing as the reader scrolls.
 */
export const LetterReveal: React.FC<LetterRevealProps> = ({
  eyebrow,
  heading,
  salutation,
  paragraphs,
  signOff,
  signature,
  postscript,
}) => {
  const reducedMotion = useReducedMotionSafe();

  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-12 sm:px-10">
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9 }}
        className="text-center"
      >
        <p className="text-[11px] font-medium tracking-[0.3em] text-[#D5B47A] uppercase">
          {eyebrow}
        </p>
        <CinematicText
          as="h2"
          text={heading}
          mode="tracking"
          className="mt-4 font-serif text-4xl font-light text-[#F5EEE6] sm:text-6xl"
        />
      </motion.div>

      <motion.article
        initial={reducedMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-14 overflow-hidden rounded-sm border border-[#D5B47A]/20 bg-gradient-to-b from-[#17141A] via-[#141218] to-[#101014] p-7 shadow-2xl shadow-black/70 sm:p-12 md:p-16"
      >
        {/* Subtle candlelit glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-[#D5B47A]/10 blur-3xl"
        />

        {salutation && (
          <p className="relative z-10 font-serif text-2xl italic text-[#D9A0AC] sm:text-3xl">
            {salutation}
          </p>
        )}

        <div className={`relative z-10 space-y-7 ${salutation ? 'mt-8' : ''}`}>
          {paragraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.85,
                delay: reducedMotion ? 0 : index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-serif text-xl font-light leading-[1.85] text-[#F5EEE6]/90 sm:text-[22px]"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        {/* Wax seal & signature block */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="relative z-10 mt-14 flex flex-col items-start justify-between gap-6 border-t border-[#D5B47A]/15 pt-8 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-serif text-lg italic text-[#F5EEE6]/70">
              {signOff}
            </p>
            <p className="mt-1 font-serif text-3xl font-normal tracking-wide text-[#D5B47A]">
              {signature}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9A0AC]/35 bg-[#491F35]/60 text-[10px] font-serif italic tracking-widest text-[#D5B47A]"
          >
            ∞
          </div>
        </motion.div>

        {postscript && (
          <p className="relative z-10 mt-8 text-xs italic leading-relaxed text-[#D9A0AC]/75 sm:text-sm">
            {postscript}
          </p>
        )}
      </motion.article>
    </div>
  );
};

