# Our Little Universe

An intimate, scroll-driven romantic memory website crafted as a seven-chapter interactive film, personal diary, and keepsake scrapbook.

---

## Technology Stack
- **Framework**: React 19 + TypeScript + Vite 6
- **Styling**: Tailwind CSS v4 (`Cormorant Garamond` serif & `Plus Jakarta Sans`)
- **Motion & Scroll Choreography**: GSAP (`ScrollTrigger`) + Motion (`motion/react`)
- **Icons**: Lucide React (`lucide-react`)
- **Audio**: Single persistent soundtrack player supporting custom MP3/OGG/WAV files with a built-in Web Audio API ambient score fallback

---

## Local Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start the local development server
npm run dev

# 3. Typecheck without emitting files
npm run lint

# 4. Build the production bundle into dist/
npm run build

# 5. Preview the actual production build locally
npm run preview
```

---

## Project Folder Structure

```text
public/
├── favicon/
│   ├── favicon.svg              # Site icon
│   └── og-preview.svg           # Social share preview placeholder
├── memories/
│   ├── beginning/               # Chapter 02 photographs
│   ├── adventures/              # Chapter 03 photographs
│   ├── difficult-moments/       # Optional Chapter 04 photographs
│   ├── reconciliation/          # Chapter 05 photographs
│   ├── everyday/                # Optional Chapter 06 photographs
│   └── final/                   # Optional Chapter 07 photographs
└── music/
    └── README.txt               # Drop your soundtrack file here (e.g. our-song.mp3)

src/
├── components/
│   ├── chapters/                # The 7 story chapters
│   └── core/                    # Reusable motion, layout, audio & UI components
├── data/
│   ├── musicConfig.ts           # Track title, artist, audio path & initial volume
│   └── storyContent.ts          # All chapters, memories, dates, notes & final letter
├── hooks/
│   └── useReducedMotionSafe.ts  # prefers-reduced-motion accessibility hook
├── styles/
│   └── index.css                # Theme tokens, typography & filmic utilities
├── App.tsx                      # Root assembly + persistent MusicController
└── main.tsx
```

---

## Personalizing Your Story (No Component Edits Needed)

Every personal detail is centralized inside `src/data/storyContent.ts` and `src/data/musicConfig.ts`.

### 1. Add or Replace Photographs
1. Drop your `.jpg`, `.jpeg`, `.png`, or `.webp` photos into the matching folder under `public/memories/` (for example, `public/memories/adventures/roadtrip.jpg`).
2. Open `src/data/storyContent.ts` and update the `src` path on any `MediaAsset` to `'/memories/adventures/roadtrip.jpg'` (always starting with `/`, never a local drive path like `C:\...`).
3. Update `alt` with a clear description and optionally set `objectPosition: 'center 25%'` so portrait faces stay well-framed.
4. Keep filenames lowercase with hyphens (e.g., `first-trip.jpg`)—Linux servers on Vercel are case-sensitive.

### 2. Add Videos
Set `type: 'video'`, `src: '/memories/adventures/clip.mp4'`, and optionally `poster: '/memories/adventures/clip-poster.jpg'` on a `MediaAsset` inside `src/data/storyContent.ts`. Videos automatically mute, loop smoothly, and pause autoplay when the visitor prefers reduced motion.

### 3. Edit Captions, Dates, Personal Notes & Relationship Start Date
- **Relationship Start Date & Dedication**: Edit `STORY_META.relationshipStartDate`, `STORY_META.dedicationLine`, and `STORY_META.authorLine` in `src/data/storyContent.ts`.
- **Memory Captions, Dates & Notes**: Update `date`, `location`, `title`, `description`, `caption`, and `personalNote` inside `MEMORIES` and `LITTLE_THINGS_CONTENT.items` in `src/data/storyContent.ts`.

### 4. Edit or Add Chapters
Edit any entry in `CHAPTERS` inside `src/data/storyContent.ts` (`title`, `subtitle`, `story`, `theme`, `canvasColor`, `featuredImages`). Each chapter dynamically renders from this array.

### 5. Change the Soundtrack
1. Place your audio file (`.mp3`, `.m4a`, or `.ogg`) inside `public/music/` (e.g., `public/music/our-song.mp3`).
2. Open `src/data/musicConfig.ts` and set:
   ```ts
   export const MUSIC_CONFIG: MusicConfig = {
     trackTitle: 'Your Song Title',
     artistName: 'Artist Name',
     audioSrc: '/music/our-song.mp3',
     coverImage: '/memories/reconciliation/cheek-kiss.jpg',
     initialVolume: 0.65,
     ambientCycleDurationSeconds: 84,
   };
   ```
   > **Note**: Until you add an audio file and set `audioSrc`, the player uses the built-in Web Audio ambient piano score so there are zero missing-file errors. If `audioSrc` points to a missing or unsupported file, the player surfaces a subtle status message and lets playback continue with the ambient fallback.

### 6. Edit the Final Personal Letter
Open `CLOSING_LETTER_CONTENT` and `CHAPTERS[6]` in `src/data/storyContent.ts` to edit `"Our Story Continues..."`, the default closing message, `salutation`, `paragraphs`, `signature`, and `postscript`.

---

## Media Size & Vercel Asset Considerations
- Keep images optimized (ideally `< 1–2 MB` each, resized to ~1200–1920px max width) and keep audio compressed (e.g., 128–192 kbps MP3, `< 10 MB`).
- If you plan to include long 4K videos or a large lossless soundtrack that pushes your repository or Vercel static bundle limits, host those large media files on an external object storage / CDN (such as Cloudflare R2, Cloudinary, or Vercel Blob) and paste the HTTPS URL directly into `src` in `storyContent.ts` or `musicConfig.ts`.

---

## Environment Variables
Copy `.env.example` to `.env.local` if you want local build-time overrides. Never place private secrets or API keys in `VITE_*` variables because Vite embeds `VITE_*` values into the public frontend bundle. In Vercel, optional variables can be added under **Project Settings → Environment Variables**.

---

## Privacy, Search Indexing & Access Control
- **Public URL vs. Private Site**: Deploying to Vercel on the default Hobby plan creates a **publicly reachable URL**—anyone who has the link can view it. Obscure URLs are not true password protection.
- **Search Engine Indexing**: By default, `index.html` and `vercel.json` include `noindex, nofollow` (`X-Robots-Tag` + `<meta name="robots">`) so search engines do not index your personal memories. To allow search indexing later, remove the `X-Robots-Tag` header from `vercel.json` and change `<meta name="robots" content="noindex, nofollow" />` in `index.html` to `index, follow`.
- **True Access Protection**: If you want to restrict access so only she can open it, enable **Vercel Deployment Protection / Password Protection** (available on Vercel Pro or via Vercel Authentication) or place an access gate in front of the deployment rather than relying on client-side-only passwords.

---

## GitHub & Vercel Deployment Workflow

### 1. Push to a Dedicated GitHub Repository
Inside the project folder (`love/`):
```bash
git init
git add .
git commit -m "Initial commit: Our Little Universe"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### 2. Connect & Deploy on Vercel
1. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
2. Import your GitHub repository.
3. Verify settings (auto-detected from `vercel.json`):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy** to generate a preview deployment, test all chapters, photographs, and music playback on desktop and phone, then promote/merge to `main` for production.

### 3. Connecting a Custom Domain
1. In your Vercel project, open **Settings → Domains** and enter your domain.
2. Vercel displays the exact **A record** (for root domains like `example.com`) or **CNAME record** (for subdomains like `story.example.com`) to add at your domain registrar.
3. Add those DNS records at your registrar and click **Refresh / Verify** in Vercel.
4. Vercel automatically provisions an **HTTPS/SSL certificate** once DNS propagates.
5. Open your custom domain in an incognito browser window on desktop and mobile to verify images, audio, and page refresh work cleanly.

---

## Troubleshooting
- **Image shows a 404 or placeholder after deploy**: Confirm the path in `storyContent.ts` starts with `/` (e.g. `/memories/...`), lives inside `public/`, and matches exact capitalization.
- **Music doesn't start on page load**: Browsers block unmuted autoplay; press the Play button in the bottom-right soundtrack controller.
- **Scroll animations look uneven after editing text**: Reload the page so `ScrollTrigger` recalculates section heights after fonts settle.
- **Mobile horizontal scrollbar appears**: Ensure any custom additions stay inside `StoryChapter` and avoid `100vw` elements without `overflow-x: clip`.

