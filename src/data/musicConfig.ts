export interface MusicConfig {
  /** Display title shown in the floating soundtrack player */
  trackTitle: string;
  /** Optional artist or composer label */
  artistName?: string;
  /**
   * Path inside `public/music/` (for example: '/music/our-song.mp3').
   * Leave as `null` to use the built-in Web Audio ambient piano score until
   * you add your own audio file to `public/music/`.
   */
  audioSrc: string | null;
  /** Optional square cover thumbnail path (e.g. '/memories/beginning/daylight-smile.jpg') */
  coverImage?: string | null;
  /** Initial volume between 0.0 and 1.0 */
  initialVolume: number;
  /** Duration in seconds used by the built-in ambient fallback score */
  ambientCycleDurationSeconds: number;
}

export const MUSIC_CONFIG: MusicConfig = {
  trackTitle: '[Our Song Title Placeholder]',
  artistName: '[Artist Name Placeholder — Drop MP3 in public/music/]',
  audioSrc: null,
  coverImage: '/memories/reconciliation/cheek-kiss.jpg',
  initialVolume: 0.65,
  ambientCycleDurationSeconds: 84,
};

