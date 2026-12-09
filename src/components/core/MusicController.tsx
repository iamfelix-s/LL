import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Loader2,
  Music,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MUSIC_CONFIG } from '../../data/musicConfig';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

interface MusicControllerProps {
  onPlaybackChange?: (playing: boolean) => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Persistent floating soundtrack controller mounted once at the application root.
 * Features:
 * - Never autoplays on load (requires explicit user interaction).
 * - Single audio instance persists across all 7 chapters without restarting.
 * - Supports play/pause, seek, current time/duration, volume slider, mute/unmute,
 *   cover image, loading/error states, and a built-in Web Audio ambient fallback
 *   when `MUSIC_CONFIG.audioSrc` is not yet provided or unavailable.
 */
export const MusicController: React.FC<MusicControllerProps> = ({
  onPlaybackChange,
}) => {
  const reducedMotion = useReducedMotionSafe();

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState<number>(
    Math.min(1, Math.max(0, MUSIC_CONFIG.initialVolume))
  );
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState<number>(
    MUSIC_CONFIG.audioSrc ? 0 : MUSIC_CONFIG.ambientCycleDurationSeconds
  );
  const [expanded, setExpanded] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [usingAmbientFallback, setUsingAmbientFallback] = useState<boolean>(
    !MUSIC_CONFIG.audioSrc
  );

  // Single persistent HTMLAudioElement + Web Audio fallback refs
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const chordTimerRef = useRef<number | null>(null);
  const clockTimerRef = useRef<number | null>(null);
  const ambientTimeRef = useRef<number>(0);

  useEffect(() => {
    onPlaybackChange?.(isPlaying);
  }, [isPlaying, onPlaybackChange]);

  const stopAmbientSynth = useCallback(() => {
    if (chordTimerRef.current !== null) {
      window.clearInterval(chordTimerRef.current);
      chordTimerRef.current = null;
    }
    if (clockTimerRef.current !== null) {
      window.clearInterval(clockTimerRef.current);
      clockTimerRef.current = null;
    }
    if (masterGainRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    }
  }, []);

  const startAmbientSynth = useCallback(async () => {
    // Prevent overlapping timers or oscillators on rapid clicks
    stopAmbientSynth();

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) {
      setAudioError('Web Audio is not supported in this browser.');
      return false;
    }

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    if (!masterGainRef.current) {
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);
      masterGainRef.current = master;
    }

    const effectiveGain = isMuted ? 0.0001 : Math.max(0.0001, volume * 0.14);
    const master = masterGainRef.current;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.linearRampToValueAtTime(effectiveGain, ctx.currentTime + 0.9);

    // Warm Dmaj9 -> Bm7 -> Gmaj7 -> A6 progression
    const chords = [
      [293.66, 369.99, 440.0, 554.37],
      [246.94, 293.66, 369.99, 440.0],
      [196.0, 293.66, 369.99, 493.88],
      [220.0, 277.18, 329.63, 440.0],
    ];

    const cycleLen = MUSIC_CONFIG.ambientCycleDurationSeconds;
    const triggerChord = () => {
      if (!audioCtxRef.current || !masterGainRef.current) return;
      const now = ctx.currentTime;
      const chordIndex =
        Math.floor(ambientTimeRef.current / 5.25) % chords.length;
      const notes = chords[chordIndex];

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const env = ctx.createGain();

        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(860, now);

        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.24 / notes.length, now + 1.3);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 5.2);

        osc.connect(filter);
        filter.connect(env);
        env.connect(master);

        osc.start(now + idx * 0.05);
        osc.stop(now + 5.4);
      });
    };

    triggerChord();
    chordTimerRef.current = window.setInterval(triggerChord, 5250);
    clockTimerRef.current = window.setInterval(() => {
      ambientTimeRef.current = (ambientTimeRef.current + 0.5) % cycleLen;
      setCurrentTime(ambientTimeRef.current);
    }, 500);

    return true;
  }, [isMuted, volume, stopAmbientSynth]);

  // Sync volume & mute to whichever audio engine is active
  useEffect(() => {
    if (audioElRef.current) {
      audioElRef.current.volume = volume;
      audioElRef.current.muted = isMuted;
    }
    if (masterGainRef.current && audioCtxRef.current && isPlaying) {
      const now = audioCtxRef.current.currentTime;
      const target = isMuted ? 0.0001 : Math.max(0.0001, volume * 0.14);
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.linearRampToValueAtTime(target, now + 0.2);
    }
  }, [volume, isMuted, isPlaying]);

  // Cleanup on full app unmount only
  useEffect(() => {
    const audioEl = audioElRef.current;
    return () => {
      audioEl?.pause();
      stopAmbientSynth();
      audioCtxRef.current?.close().catch(() => {});
    };
  }, [stopAmbientSynth]);

  const togglePlay = async () => {
    if (!usingAmbientFallback && MUSIC_CONFIG.audioSrc && audioElRef.current) {
      const el = audioElRef.current;
      if (isPlaying) {
        el.pause();
        setIsPlaying(false);
        return;
      }

      setAudioError(null);
      setIsLoading(true);
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setAudioError('Audio file unavailable — playing ambient score.');
        setUsingAmbientFallback(true);
        setDuration(MUSIC_CONFIG.ambientCycleDurationSeconds);
        const ok = await startAmbientSynth();
        setIsPlaying(ok);
      } finally {
        setIsLoading(false);
      }
      return;
    }

    if (isPlaying) {
      stopAmbientSynth();
      setIsPlaying(false);
    } else {
      setIsLoading(true);
      const ok = await startAmbientSynth();
      setIsPlaying(ok);
      setIsLoading(false);
    }
  };

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(event.target.value);
    setCurrentTime(nextTime);

    if (!usingAmbientFallback && audioElRef.current) {
      audioElRef.current.currentTime = nextTime;
    } else {
      ambientTimeRef.current = nextTime;
    }
  };

  const handleVolumeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextVol = Number(event.target.value);
    setVolume(nextVol);
    if (nextVol > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const progressPct =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  return (
    <aside
      aria-label="Story soundtrack player"
      className="fixed bottom-4 right-4 z-40 max-w-[calc(100vw-2rem)] sm:bottom-5 sm:right-5"
    >
      {!usingAmbientFallback && MUSIC_CONFIG.audioSrc && (
        <audio
          ref={audioElRef}
          src={MUSIC_CONFIG.audioSrc}
          loop
          preload="none"
          onLoadStart={() => setIsLoading(true)}
          onCanPlay={() => setIsLoading(false)}
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDuration(d);
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onError={() => {
            setIsLoading(false);
            setIsPlaying(false);
            setUsingAmbientFallback(true);
            setDuration(MUSIC_CONFIG.ambientCycleDurationSeconds);
            setAudioError('Track file missing — ambient fallback ready.');
          }}
        />
      )}

      <div
        className={`rounded-2xl border backdrop-blur-xl transition-all duration-500 ${
          isPlaying
            ? 'border-[#D5B47A]/50 bg-[#171117]/90 shadow-[0_0_32px_rgba(213,180,122,0.24)]'
            : 'border-[#D5B47A]/20 bg-[#101014]/82 shadow-xl shadow-black/50'
        }`}
      >
        {/* Expandable detailed audio panel */}
        {expanded && (
          <div className="w-[290px] border-b border-white/10 p-4 text-[#F5EEE6] sm:w-[320px]">
            <div className="flex items-center gap-3">
              {MUSIC_CONFIG.coverImage ? (
                <img
                  src={MUSIC_CONFIG.coverImage}
                  alt="Our Little Soundtrack cover"
                  className="h-11 w-11 shrink-0 rounded-md object-cover ring-1 ring-[#D5B47A]/30"
                />
              ) : (
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#491F35]/60 ring-1 ring-[#D5B47A]/25">
                  <Music className="h-4 w-4 text-[#D5B47A]" aria-hidden="true" />
                </div>
              )}

              <div className="min-w-0 flex-1">
                <p className="truncate font-serif text-base font-medium text-[#F5EEE6]">
                  {MUSIC_CONFIG.trackTitle}
                </p>
                {MUSIC_CONFIG.artistName && (
                  <p className="truncate text-[11px] text-[#D9A0AC]/80">
                    {MUSIC_CONFIG.artistName}
                  </p>
                )}
              </div>
            </div>

            {audioError && (
              <p
                role="status"
                className="mt-3 flex items-center gap-1.5 rounded-md bg-[#491F35]/40 px-2.5 py-1.5 text-[11px] text-[#D9A0AC]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{audioError}</span>
              </p>
            )}

            {/* Seek slider & timestamps */}
            <div className="mt-4">
              <label htmlFor="soundtrack-seek" className="sr-only">
                Seek soundtrack position
              </label>
              <input
                id="soundtrack-seek"
                type="range"
                min={0}
                max={duration || 100}
                step={0.5}
                value={Math.min(currentTime, duration || 100)}
                onChange={handleSeek}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#D5B47A]"
              />
              <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-[#F5EEE6]/60">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Volume & mute row */}
            <div className="mt-3 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted ? 'Unmute soundtrack' : 'Mute soundtrack'}
                className="rounded-full p-1.5 text-[#F5EEE6]/80 transition-colors hover:bg-white/10 hover:text-[#D5B47A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B47A]"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>

              <label htmlFor="soundtrack-volume" className="sr-only">
                Soundtrack volume
              </label>
              <input
                id="soundtrack-volume"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-white/15 accent-[#D9A0AC]"
              />
              <span className="w-8 text-right font-mono text-[10px] text-[#F5EEE6]/55">
                {Math.round((isMuted ? 0 : volume) * 100)}%
              </span>
            </div>
          </div>
        )}

        {/* Compact always-available controller bar */}
        <div className="relative flex items-center gap-2 p-1.5 pr-2.5">
          {/* Thin ambient progress indicator along bottom edge when collapsed */}
          {!expanded && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-3 right-3 h-[2px] overflow-hidden rounded-full bg-white/10"
            >
              <div
                style={{ width: `${progressPct}%` }}
                className="h-full bg-gradient-to-r from-[#D9A0AC] to-[#D5B47A] transition-[width] duration-300"
              />
            </div>
          )}

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause soundtrack' : 'Play soundtrack'}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B47A] ${
              isPlaying
                ? 'bg-[#D5B47A] text-[#101014] shadow-md shadow-[#D5B47A]/30'
                : 'bg-[#491F35] text-[#F5EEE6] hover:bg-[#5D2944]'
            }`}
          >
            {isLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : isPlaying ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5 translate-x-[1px]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-label={
              expanded ? 'Collapse music controls' : 'Expand music controls'
            }
            className="flex min-w-0 items-center gap-2 px-1 py-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B47A] rounded-lg"
          >
            {/* Subtle animated equalizer bars when playing */}
            <span
              aria-hidden="true"
              className="flex h-3 items-end gap-[2px]"
            >
              {[1, 2, 3].map((bar) => (
                <span
                  key={bar}
                  className={`w-[2px] rounded-full transition-all duration-300 ${
                    isPlaying
                      ? `bg-[#D5B47A] ${
                          reducedMotion
                            ? 'h-2.5'
                            : bar === 2
                              ? 'h-3 animate-pulse'
                              : 'h-2 animate-pulse'
                        }`
                      : 'h-1.5 bg-[#D9A0AC]/60'
                  }`}
                />
              ))}
            </span>

            <span className="max-w-[130px] truncate text-[11px] font-medium tracking-[0.12em] text-[#F5EEE6]/90 uppercase sm:max-w-[165px]">
              {MUSIC_CONFIG.trackTitle}
            </span>

            {expanded ? (
              <ChevronDown className="h-3.5 w-3.5 text-[#D5B47A]/80" />
            ) : (
              <ChevronUp className="h-3.5 w-3.5 text-[#D5B47A]/80" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};
