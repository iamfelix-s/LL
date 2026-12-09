import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'motion/react';
import { ChapterAdventures } from './components/chapters/ChapterAdventures';
import { ChapterBeautifulChaos } from './components/chapters/ChapterBeautifulChaos';
import { ChapterBeforeYou } from './components/chapters/ChapterBeforeYou';
import { ChapterBeginning } from './components/chapters/ChapterBeginning';
import { ChapterFindingWayBack } from './components/chapters/ChapterFindingWayBack';
import { ChapterLittleThings } from './components/chapters/ChapterLittleThings';
import { ChapterToBeContinued } from './components/chapters/ChapterToBeContinued';
import { FilmGrain } from './components/core/FilmGrain';
import { MusicController } from './components/core/MusicController';
import { ScrollProgress } from './components/core/ScrollProgress';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [musicPlaying, setMusicPlaying] = useState(false);

  useEffect(() => {
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#101014] text-[#F5EEE6]">
        <FilmGrain />
        <ScrollProgress />
        <MusicController onPlaybackChange={setMusicPlaying} />

        {/* Subtle ambient soundtrack aura when playing */}
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-30 transition-opacity duration-1000 ${
            musicPlaying ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[#D5B47A]/10 blur-[120px]" />
        </div>

        <main>
          <ChapterBeforeYou />
          <ChapterBeginning />
          <ChapterAdventures />
          <ChapterBeautifulChaos />
          <ChapterFindingWayBack />
          <ChapterLittleThings />
          <ChapterToBeContinued />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
