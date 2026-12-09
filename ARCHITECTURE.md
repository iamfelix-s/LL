# Our Little Universe — Architecture & Design System

## 1. Visual & Narrative Direction
**Our Little Universe** is an interactive, vertical scroll-driven romantic film and memory keepsake. Each of the seven chapters transitions tonal lighting, temperature, and scroll cadence—moving from midnight silence through warm morning ivory, twilight burgundy, stormy monochrome-burgundy tension, dawn reconciliation, tactile scrapbook daylight, and a candlelit closing letter.

### Color System
| Token | Hex | Narrative Role |
|---|---|---|
| Midnight Black | `#101014` | Deep cinema void, night scenes, high-contrast ink on ivory |
| Deep Burgundy | `#491F35` | Emotional depth, passion, tension, twilight transitions |
| Dusty Rose | `#D9A0AC` | Tenderness, warmth, highlights, delicate accents |
| Warm Ivory | `#F5EEE6` | Daylight chapters, archival paper, primary light text on dark |
| Champagne Gold | `#D5B47A` | Film timecodes, candlelight glow, milestones, subtle borders |

### Typography
- **Storytelling Serif**: `Cormorant Garamond` (300–600, regular & italic) for chapter titles, poetic headings, and letter prose.
- **Supporting Sans**: `Plus Jakarta Sans` (300–600) for annotations, captions, navigation, and metadata.

### Atmospheric Layering
1. **Base Theme Canvas**: Smooth chapter background transitions via CSS custom properties and gradient washes.
2. **Ambient Glows**: Slow-breathing radial gradients positioned per scene.
3. **Film Grain Overlay**: Lightweight SVG fractal-noise texture at ~3.5% opacity (`pointer-events: none`).
4. **Foreground Storytelling**: Sticky focal scenes, multi-depth `ParallaxScene` layers, and GSAP-driven horizontal `MemoryGallery`.

---

## 2. Project Structure
```text
src/
├── components/
│   ├── core/
│   │   ├── CinematicMedia.tsx    # Lazy-loaded img/video + art-directed 35mm placeholder frame
│   │   ├── FilmGrain.tsx         # Subtle atmospheric film-grain & vignette overlay
│   │   ├── LetterReveal.tsx      # Progressive scroll-driven closing letter & signature reveal
│   │   ├── MemoryGallery.tsx     # Vertical-scroll-pinned horizontal gallery (GSAP ScrollTrigger)
│   │   ├── MusicController.tsx   # Floating audio controller (custom MP3 + Web Audio ambient fallback)
│   │   ├── ParallaxScene.tsx     # Multi-depth foreground/background parallax container
│   │   ├── PolaroidMemory.tsx    # Tactile archival print / Polaroid frame with hover tilt & caption
│   │   ├── ScrollProgress.tsx    # Minimalist vertical cinema-reel chapter & progress indicator
│   │   ├── StoryChapter.tsx      # Reusable chapter shell with theme, transitions & reveal cues
│   │   └── TimelineScene.tsx     # Sticky narrative + progressive moment timeline
│   └── chapters/
│       ├── ChapterBeforeYou.tsx
│       ├── ChapterBeginning.tsx
│       ├── ChapterAdventures.tsx
│       ├── ChapterBeautifulChaos.tsx
│       ├── ChapterFindingWayBack.tsx
│       ├── ChapterLittleThings.tsx
│       └── ChapterToBeContinued.tsx
├── data/
│   └── storyContent.ts           # Single source of truth for all clearly marked placeholders & media
├── hooks/
│   └── useReducedMotionSafe.ts   # Accessibility-first motion & GSAP matchMedia helper
├── styles/
│   └── index.css                 # Tailwind v4 theme tokens, typography & filmic utilities
├── App.tsx                       # Continuous vertical storytelling assembly
└── main.tsx
```

---

## 3. Customizing Your Story
Open `src/data/storyContent.ts` to replace all `[Placeholder ...]` strings with your real names, dates, inside jokes, letter paragraphs, and photo/video paths (`public/media/...` and `public/audio/...`).

