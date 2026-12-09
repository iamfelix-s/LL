import React from 'react';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

interface StarSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  opacity: number;
  delay: string;
  gold?: boolean;
}

const STARS: StarSpec[] = [
  { id: 1, left: '8%', top: '14%', size: 2, opacity: 0.7, delay: '0s', gold: true },
  { id: 2, left: '19%', top: '28%', size: 1.5, opacity: 0.5, delay: '1.2s' },
  { id: 3, left: '29%', top: '12%', size: 2.5, opacity: 0.65, delay: '0.7s' },
  { id: 4, left: '41%', top: '22%', size: 1.5, opacity: 0.45, delay: '2.1s', gold: true },
  { id: 5, left: '54%', top: '9%', size: 2, opacity: 0.6, delay: '0.4s' },
  { id: 6, left: '66%', top: '18%', size: 2.5, opacity: 0.75, delay: '1.8s', gold: true },
  { id: 7, left: '78%', top: '11%', size: 1.5, opacity: 0.5, delay: '2.5s' },
  { id: 8, left: '88%', top: '26%', size: 2, opacity: 0.65, delay: '0.9s' },
  { id: 9, left: '14%', top: '62%', size: 1.5, opacity: 0.45, delay: '1.5s' },
  { id: 10, left: '24%', top: '78%', size: 2, opacity: 0.55, delay: '0.3s', gold: true },
  { id: 11, left: '46%', top: '72%', size: 1.5, opacity: 0.4, delay: '2.2s' },
  { id: 12, left: '73%', top: '68%', size: 2, opacity: 0.6, delay: '1.1s', gold: true },
  { id: 13, left: '86%', top: '76%', size: 1.5, opacity: 0.5, delay: '0.6s' },
  { id: 14, left: '92%', top: '48%', size: 2, opacity: 0.55, delay: '1.9s' },
  { id: 15, left: '6%', top: '44%', size: 2, opacity: 0.5, delay: '2.7s' },
];

/**
 * Delicate starfield & ambient particles for nocturnal chapters (Ch 01 & Ch 07).
 * Uses deterministic positions so zero layout shift or re-render jitter occurs.
 */
export const StarfieldAtmosphere: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const reducedMotion = useReducedMotionSafe();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {STARS.map((star) => (
        <span
          key={star.id}
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDelay: star.delay,
          }}
          className={`absolute rounded-full ${
            star.gold ? 'bg-[#D5B47A]' : 'bg-[#F5EEE6]'
          } ${reducedMotion ? '' : 'animate-pulse'}`}
        />
      ))}
    </div>
  );
};

/**
 * Subtle rainy-window bokeh & vertical glass streaks for Chapter 04 (The Beautiful Chaos).
 */
export const RainWindowAtmosphere: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        className="h-full w-full opacity-[0.14]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1200 800"
      >
        <defs>
          <linearGradient id="rain-streak" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D9A0AC" stopOpacity="0" />
            <stop offset="50%" stopColor="#F5EEE6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#D9A0AC" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="url(#rain-streak)" strokeWidth="1">
          <line x1="120" y1="40" x2="114" y2="290" />
          <line x1="260" y1="160" x2="254" y2="480" />
          <line x1="410" y1="80" x2="404" y2="340" />
          <line x1="590" y1="220" x2="584" y2="560" />
          <line x1="770" y1="50" x2="764" y2="360" />
          <line x1="930" y1="190" x2="924" y2="520" />
          <line x1="1080" y1="90" x2="1074" y2="410" />
        </g>
        <g fill="#D9A0AC" fillOpacity="0.18">
          <circle cx="180" cy="210" r="18" />
          <circle cx="490" cy="540" r="24" />
          <circle cx="840" cy="180" r="14" />
          <circle cx="1010" cy="610" r="22" />
        </g>
      </svg>
    </div>
  );
};

