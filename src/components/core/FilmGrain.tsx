import React from 'react';

/**
 * Subtle 35mm film grain texture overlay.
 * Uses a lightweight inline SVG turbulence filter at very low opacity
 * so atmospheric texture never interferes with legibility or scroll FPS.
 */
export const FilmGrain: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <svg
        className="film-grain-animate h-[120%] w-[120%] -translate-x-[10%] -translate-y-[10%] opacity-[0.035] mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="cinema-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#cinema-grain)" />
      </svg>
    </div>
  );
};

