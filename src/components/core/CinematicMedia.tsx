import React, { useState } from 'react';
import { Film, Image as ImageIcon } from 'lucide-react';
import { MediaAsset } from '../../data/storyContent';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

interface CinematicMediaProps {
  asset: MediaAsset;
  className?: string;
  priority?: boolean;
  rounded?: string;
}

const ASPECT_CLASSES: Record<NonNullable<MediaAsset['aspectRatio']>, string> = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[16/10]',
  square: 'aspect-square',
  cinema: 'aspect-[21/9] min-h-[260px]',
};

const TONE_BACKGROUNDS: Record<NonNullable<MediaAsset['tone']>, string> = {
  midnight:
    'from-[#17171F] via-[#101014] to-[#261320] text-[#F5EEE6] border-[#D5B47A]/20',
  burgundy:
    'from-[#491F35] via-[#2B1220] to-[#101014] text-[#F5EEE6] border-[#D9A0AC]/25',
  ivory:
    'from-[#EFE4D8] via-[#F5EEE6] to-[#E5D3C6] text-[#101014] border-[#491F35]/15',
  rose:
    'from-[#5C2940] via-[#3B192B] to-[#1D1219] text-[#F5EEE6] border-[#D9A0AC]/30',
  champagne:
    'from-[#2D221A] via-[#1C1615] to-[#101014] text-[#F5EEE6] border-[#D5B47A]/30',
};

/**
 * Renders lazy-loaded photography/video when `asset.src` is provided,
 * or an art-directed 35mm film-still placeholder frame when `src` is null.
 */
export const CinematicMedia: React.FC<CinematicMediaProps> = ({
  asset,
  className = '',
  priority = false,
  rounded = 'rounded-sm',
}) => {
  const reducedMotion = useReducedMotionSafe();
  const [loaded, setLoaded] = useState(false);

  const aspectClass = ASPECT_CLASSES[asset.aspectRatio ?? 'portrait'];
  const toneClass = TONE_BACKGROUNDS[asset.tone ?? 'midnight'];
  const isLight = asset.tone === 'ivory';

  if (asset.src) {
    return (
      <div
        className={`relative overflow-hidden bg-[#101014]/20 ${aspectClass} ${rounded} ${className}`}
      >
        {asset.type === 'video' ? (
          <video
            src={asset.src}
            poster={asset.poster ?? undefined}
            autoPlay={!reducedMotion}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={asset.alt}
            onLoadedData={() => setLoaded(true)}
            className={`h-full w-full object-cover transition-opacity duration-700 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <img
            src={asset.src}
            alt={asset.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setLoaded(true)}
            style={
              asset.objectPosition
                ? { objectPosition: asset.objectPosition }
                : undefined
            }
            className={`h-full w-full object-cover transition-all duration-700 ${
              loaded ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0'
            }`}
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={asset.alt}
      className={`group relative flex flex-col justify-between overflow-hidden border bg-gradient-to-br p-5 sm:p-6 ${aspectClass} ${toneClass} ${rounded} ${className}`}
    >
      {/* Subtle light leak / bokeh wash */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full blur-3xl transition-transform duration-1000 group-hover:scale-110 ${
          isLight ? 'bg-[#D9A0AC]/35' : 'bg-[#D5B47A]/15'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full blur-3xl ${
          isLight ? 'bg-[#D5B47A]/25' : 'bg-[#D9A0AC]/15'
        }`}
      />

      {/* Film viewfinder corner brackets */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t ${
          isLight ? 'border-[#491F35]/30' : 'border-[#D5B47A]/40'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t ${
          isLight ? 'border-[#491F35]/30' : 'border-[#D5B47A]/40'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l ${
          isLight ? 'border-[#491F35]/30' : 'border-[#D5B47A]/40'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r ${
          isLight ? 'border-[#491F35]/30' : 'border-[#D5B47A]/40'
        }`}
      />

      {/* Top frame metadata */}
      <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] tracking-[0.22em] uppercase opacity-70">
        <span className="inline-flex items-center gap-1.5">
          {asset.type === 'video' ? (
            <Film className="h-3 w-3" aria-hidden="true" />
          ) : (
            <ImageIcon className="h-3 w-3" aria-hidden="true" />
          )}
          {asset.placeholderLabel}
        </span>
        <span className="font-mono text-[9px] opacity-60">35MM</span>
      </div>

      {/* Center atmospheric focal mark */}
      <div className="relative z-10 my-auto flex flex-col items-center py-4 text-center">
        <div
          aria-hidden="true"
          className={`mb-3 h-10 w-10 rounded-full border border-dashed flex items-center justify-center ${
            isLight ? 'border-[#491F35]/25' : 'border-[#D5B47A]/35'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isLight ? 'bg-[#491F35]/50' : 'bg-[#D5B47A]/70'
            }`}
          />
        </div>
        <p className="max-w-[26ch] font-serif text-base italic leading-relaxed sm:text-lg opacity-85">
          {asset.placeholderPrompt}
        </p>
      </div>

      {/* Bottom editorial cue */}
      <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.16em] uppercase opacity-55">
        <span>Media Placeholder</span>
        <span>storyContent.ts</span>
      </div>
    </div>
  );
};

