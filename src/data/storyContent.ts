import { CinematicTextMode } from '../components/core/CinematicText';

export type ChapterTheme = 'midnight' | 'ivory' | 'burgundy' | 'rose-dawn';

export type MemoryLayoutType =
  | 'fullscreen-cinematic'
  | 'floating-polaroid'
  | 'two-photo-overlap'
  | 'horizontal-gallery'
  | 'vertical-timeline'
  | 'full-width-story'
  | 'scrapbook';

export type MemoryAnimationType =
  | 'parallax-drift'
  | 'polaroid-float'
  | 'scale-reveal'
  | 'converge'
  | 'fade-up';

export interface MediaAsset {
  id: string;
  type: 'image' | 'video';
  /** Deployment-safe path under `public/` (e.g. '/memories/beginning/photo.jpg') or `null` for placeholder */
  src: string | null;
  poster?: string | null;
  alt: string;
  placeholderLabel: string;
  placeholderPrompt: string;
  aspectRatio?: 'portrait' | 'landscape' | 'square' | 'cinema';
  tone?: 'midnight' | 'burgundy' | 'ivory' | 'rose' | 'champagne';
  objectPosition?: string;
}

export interface ChapterAnimationSettings {
  textMode: CinematicTextMode;
  parallaxIntensity: 'subtle' | 'medium' | 'deep';
  transitionStyle: 'crossfade' | 'dawn-lift' | 'vignette-darken';
}

export interface ChapterConfig {
  id: string;
  number: string;
  roman: string;
  title: string;
  subtitle: string;
  story: string;
  theme: ChapterTheme;
  canvasColor: string;
  layout: MemoryLayoutType;
  animation: ChapterAnimationSettings;
  featuredImages: MediaAsset[];
  featuredVideo?: MediaAsset | null;
}

export interface MemoryEntry {
  id: string;
  chapterId: string;
  title: string;
  date: string;
  description: string;
  mainImage: MediaAsset;
  additionalImages?: MediaAsset[];
  caption?: string;
  personalNote?: string;
  location?: string;
  video?: MediaAsset | null;
  layoutType: MemoryLayoutType;
  animationType: MemoryAnimationType;
  rotation?: number;
  size?: 'sm' | 'md' | 'lg';
  verticalOffset?: 'up' | 'center' | 'down';
}

export interface LittleThingItem {
  id: string;
  chapterId: string;
  kind: 'polaroid' | 'note' | 'conversation';
  label: string;
  title: string;
  body: string;
  date: string;
  location?: string;
  rotation?: number;
  media?: MediaAsset;
}

export const STORY_META = {
  filmTitle: 'Our Little Universe',
  subtitle: 'A thousand memories. One story.',
  relationshipStartDate: '[Optional Start Date Placeholder — e.g., October 14, 2023]',
  dedicationLine: 'For [Partner Name Placeholder]',
  authorLine: 'With love, [Your Name Placeholder]',
  releaseNote: '[Anniversary / Year Placeholder]',
};

export const CHAPTERS: ChapterConfig[] = [
  {
    id: 'before-you',
    number: '01',
    roman: 'I',
    title: 'The Universe Before You',
    subtitle: 'Prologue in quiet starlight',
    story:
      '[Prologue Intro Placeholder — A brief quiet reflection on the days before your story began.]',
    theme: 'midnight',
    canvasColor: '#101014',
    layout: 'fullscreen-cinematic',
    animation: {
      textMode: 'tracking',
      parallaxIntensity: 'deep',
      transitionStyle: 'dawn-lift',
    },
    featuredImages: [
      {
        id: 'ch1-backdrop',
        type: 'image',
        src: '/memories/adventures/shoreline.jpg',
        alt: 'Couple standing side by side along the ocean shoreline',
        placeholderLabel: 'CH.01 · PROLOGUE FRAME',
        placeholderPrompt: '[Atmospheric opening photograph]',
        aspectRatio: 'portrait',
        tone: 'midnight',
        objectPosition: 'center 25%',
      },
      {
        id: 'ch1-accent',
        type: 'image',
        src: '/memories/reconciliation/cheek-kiss.jpg',
        alt: 'Tender mirror photograph kissing her cheek',
        placeholderLabel: 'CH.01 · STILL FRAME',
        placeholderPrompt: '[Intimate still frame]',
        aspectRatio: 'portrait',
        tone: 'burgundy',
        objectPosition: 'center 22%',
      },
    ],
  },
  {
    id: 'the-beginning',
    number: '02',
    roman: 'II',
    title: 'The Beginning of Us',
    subtitle: 'Warm gold & first Polaroids',
    story:
      '[Opening Narrative Placeholder — Tell the story of how you first met, what stood out immediately, and the small moment that changed everything.]',
    theme: 'burgundy',
    canvasColor: '#2B1320',
    layout: 'vertical-timeline',
    animation: {
      textMode: 'words',
      parallaxIntensity: 'medium',
      transitionStyle: 'crossfade',
    },
    featuredImages: [
      {
        id: 'ch2-daylight',
        type: 'image',
        src: '/memories/beginning/daylight-smile.jpg',
        alt: 'Smiling closely together outdoors in warm afternoon light',
        placeholderLabel: 'CH.02 · POLAROID 01',
        placeholderPrompt: '[Early snapshot together]',
        aspectRatio: 'landscape',
        tone: 'burgundy',
        objectPosition: 'center 22%',
      },
    ],
  },
  {
    id: 'our-little-adventures',
    number: '03',
    roman: 'III',
    title: 'Little Moments, Big Memories',
    subtitle: 'Frames collected in motion',
    story:
      '[Subtitle Placeholder — Dates, spontaneous detours, and photographs we never want to forget.]',
    theme: 'burgundy',
    canvasColor: '#3A192B',
    layout: 'horizontal-gallery',
    animation: {
      textMode: 'lines',
      parallaxIntensity: 'deep',
      transitionStyle: 'vignette-darken',
    },
    featuredImages: [],
  },
  {
    id: 'the-beautiful-chaos',
    number: '04',
    roman: 'IV',
    title: 'The Beautiful Chaos',
    subtitle: 'Two imperfect people learning together',
    story:
      '[Honest Reflection Placeholder — Love is not effortless perfection. It is learning how to stay gentle and honest when storms arrive.]',
    theme: 'midnight',
    canvasColor: '#121016',
    layout: 'full-width-story',
    animation: {
      textMode: 'blur-focus',
      parallaxIntensity: 'deep',
      transitionStyle: 'vignette-darken',
    },
    featuredImages: [
      {
        id: 'ch4-rain-still',
        type: 'image',
        src: '/memories/adventures/shoreline.jpg',
        alt: 'Standing together beside ocean waves in muted twilight mood',
        placeholderLabel: 'CH.04 · REFLECTION STILL',
        placeholderPrompt: '[Quiet reflective photograph]',
        aspectRatio: 'portrait',
        tone: 'midnight',
        objectPosition: 'center 20%',
      },
      {
        id: 'ch4-polaroid',
        type: 'image',
        src: '/memories/reconciliation/embrace-mirror.jpg',
        alt: 'Holding on closely in a warm mirror reflection',
        placeholderLabel: 'CH.04 · HOLDING ON',
        placeholderPrompt: '[Quiet moment together]',
        aspectRatio: 'landscape',
        tone: 'midnight',
        objectPosition: 'center 25%',
      },
    ],
  },
  {
    id: 'finding-our-way-back',
    number: '05',
    roman: 'V',
    title: 'Finding Our Way Back',
    subtitle: 'Warmth after the rain',
    story:
      '[Reconciliation Placeholder — How understanding, patience, and forgiveness brought you closer than before.]',
    theme: 'rose-dawn',
    canvasColor: '#491F35',
    layout: 'two-photo-overlap',
    animation: {
      textMode: 'tracking',
      parallaxIntensity: 'medium',
      transitionStyle: 'dawn-lift',
    },
    featuredImages: [
      {
        id: 'ch5-overlap-primary',
        type: 'image',
        src: '/memories/reconciliation/cheek-kiss.jpg',
        alt: 'Gentle kiss on her cheek in soft warm light',
        placeholderLabel: 'CH.05 · RECONCILIATION 01',
        placeholderPrompt: '[Warm reconciliation photograph]',
        aspectRatio: 'portrait',
        tone: 'rose',
        objectPosition: 'center 22%',
      },
      {
        id: 'ch5-overlap-secondary',
        type: 'image',
        src: '/memories/reconciliation/embrace-mirror.jpg',
        alt: 'Warm embrace reflected in mirror',
        placeholderLabel: 'CH.05 · RECONCILIATION 02',
        placeholderPrompt: '[Overlapping warm memory]',
        aspectRatio: 'landscape',
        tone: 'champagne',
        objectPosition: 'center 24%',
      },
    ],
  },
  {
    id: 'all-the-little-things',
    number: '06',
    roman: 'VI',
    title: 'Everything That Makes Us Us',
    subtitle: 'Scrapbook of everyday magic',
    story:
      '[Scrapbook Intro Placeholder — The inside jokes, ordinary Tuesdays, and tiny details that quietly built our favorite world.]',
    theme: 'ivory',
    canvasColor: '#F5EEE6',
    layout: 'scrapbook',
    animation: {
      textMode: 'lines',
      parallaxIntensity: 'subtle',
      transitionStyle: 'crossfade',
    },
    featuredImages: [],
  },
  {
    id: 'to-be-continued',
    number: '07',
    roman: 'VII',
    title: 'Our Story Continues...',
    subtitle: 'Pages still waiting to be written',
    story:
      "I wouldn't trade the memories, the laughter, the lessons or the moments that brought us here. This is our little universe, and there are still pages waiting to be written.",
    theme: 'midnight',
    canvasColor: '#101014',
    layout: 'fullscreen-cinematic',
    animation: {
      textMode: 'tracking',
      parallaxIntensity: 'subtle',
      transitionStyle: 'dawn-lift',
    },
    featuredImages: [
      {
        id: 'ch7-collage-1',
        type: 'image',
        src: '/memories/adventures/shoreline.jpg',
        alt: 'Standing together at the ocean shore',
        placeholderLabel: 'COLLAGE 01',
        placeholderPrompt: '[Collage photo 1]',
        aspectRatio: 'portrait',
        tone: 'midnight',
        objectPosition: 'center 22%',
      },
      {
        id: 'ch7-collage-2',
        type: 'image',
        src: '/memories/beginning/daylight-smile.jpg',
        alt: 'Smiling close together in daylight',
        placeholderLabel: 'COLLAGE 02',
        placeholderPrompt: '[Collage photo 2]',
        aspectRatio: 'landscape',
        tone: 'champagne',
        objectPosition: 'center 22%',
      },
      {
        id: 'ch7-collage-3',
        type: 'image',
        src: '/memories/reconciliation/cheek-kiss.jpg',
        alt: 'Kissing her cheek in a warm mirror selfie',
        placeholderLabel: 'COLLAGE 03',
        placeholderPrompt: '[Collage photo 3]',
        aspectRatio: 'portrait',
        tone: 'burgundy',
        objectPosition: 'center 22%',
      },
    ],
  },
];

export const BEFORE_YOU_CONTENT = {
  openingCue: 'SCENE I — PROLOGUE',
  headline: 'Our Little Universe',
  subtitle: STORY_META.subtitle,
  introMessage:
    '[Introductory Message Placeholder — Before our paths crossed, I did not know how quietly one person could become home.]',
  whisperLines: [
    '[Prologue Line 1 Placeholder — A quiet truth about the days before we met.]',
    '[Prologue Line 2 Placeholder — How the light shifted the moment our story began.]',
  ],
  scrollPrompt: 'Scroll slowly to begin',
};

/**
 * Centralized Memory Entries across chapters.
 * Edit, reorder, or append entries here without touching presentation components.
 */
export const MEMORIES: MemoryEntry[] = [
  // Chapter 02 — The Beginning of Us
  {
    id: 'mem-begin-1',
    chapterId: 'the-beginning',
    title: '[Memory Title: First Hello]',
    date: '[Date / Season Placeholder #1]',
    location: '[Location Placeholder #1]',
    description:
      '[Placeholder Memory — Where were you both, what was happening around you, and what did you notice first about her?]',
    caption: '[Polaroid Caption Placeholder #1]',
    personalNote: '[Handwritten note placeholder — something you still smile thinking about]',
    mainImage: {
      id: 'begin-img-1',
      type: 'image',
      src: '/memories/beginning/daylight-smile.jpg',
      alt: 'Smiling together outdoors in warm daylight',
      placeholderLabel: 'POLAROID 02A',
      placeholderPrompt: '[Replace with early photograph #1]',
      aspectRatio: 'landscape',
      tone: 'burgundy',
      objectPosition: 'center 22%',
    },
    layoutType: 'floating-polaroid',
    animationType: 'polaroid-float',
    rotation: -2.4,
  },
  {
    id: 'mem-begin-2',
    chapterId: 'the-beginning',
    title: '[Memory Title: The Conversation That Stayed]',
    date: '[Date / Season Placeholder #2]',
    location: '[Location Placeholder #2]',
    description:
      '[Placeholder Memory — Describe the first long talk or moment you realized she felt different from everyone else.]',
    caption: '[Polaroid Caption Placeholder #2]',
    personalNote: '[Handwritten note placeholder — a detail from that day]',
    mainImage: {
      id: 'begin-img-2',
      type: 'image',
      src: '/memories/adventures/cafe-close.jpg',
      alt: 'Leaning close together indoors with soft smiles',
      placeholderLabel: 'POLAROID 02B',
      placeholderPrompt: '[Replace with early photograph #2]',
      aspectRatio: 'landscape',
      tone: 'champagne',
      objectPosition: 'center 25%',
    },
    layoutType: 'floating-polaroid',
    animationType: 'polaroid-float',
    rotation: 2.1,
  },
  {
    id: 'mem-begin-3',
    chapterId: 'the-beginning',
    title: '[Memory Title: Choosing "Us"]',
    date: '[Date / Season Placeholder #3]',
    location: '[Optional Location Placeholder]',
    description:
      '[Placeholder Memory — The moment it stopped being accidental and became the start of our story.]',
    caption: '[Optional Additional Photo Placeholder]',
    mainImage: {
      id: 'begin-img-3',
      type: 'image',
      src: null,
      alt: '[Optional additional early memory photograph placeholder]',
      placeholderLabel: 'POLAROID 02C',
      placeholderPrompt: '[Optional: Drop another photo into public/memories/beginning/]',
      aspectRatio: 'portrait',
      tone: 'rose',
    },
    layoutType: 'floating-polaroid',
    animationType: 'scale-reveal',
    rotation: -1.2,
  },

  // Chapter 03 — Little Moments, Big Memories (Horizontal Gallery)
  {
    id: 'mem-adv-1',
    chapterId: 'our-little-adventures',
    title: '[Adventure Title #1 — By The Waves]',
    date: '[Date Placeholder #1]',
    location: '[Beach / Trip Location Placeholder]',
    description: '[Short story about this day by the water.]',
    caption: '[Handwritten Note — What made this moment feel timeless]',
    mainImage: {
      id: 'adv-img-1',
      type: 'image',
      src: '/memories/adventures/shoreline.jpg',
      alt: 'Together on the beach with ocean waves behind',
      placeholderLabel: 'REEL 03 · FRAME 01',
      placeholderPrompt: '[Adventure Photo #1]',
      aspectRatio: 'portrait',
      tone: 'burgundy',
      objectPosition: 'center 20%',
    },
    layoutType: 'horizontal-gallery',
    animationType: 'scale-reveal',
    rotation: -2.2,
    size: 'lg',
    verticalOffset: 'up',
  },
  {
    id: 'mem-adv-2',
    chapterId: 'our-little-adventures',
    title: '[Adventure Title #2 — Afternoon Light]',
    date: '[Date Placeholder #2]',
    location: '[Outdoor / Park Placeholder]',
    description: '[What you were laughing about right before this photo.]',
    caption: '[Handwritten Note — Sunshine, breeze, and your smile]',
    mainImage: {
      id: 'adv-img-2',
      type: 'image',
      src: '/memories/beginning/daylight-smile.jpg',
      alt: 'Close portrait together in bright afternoon shade',
      placeholderLabel: 'REEL 03 · FRAME 02',
      placeholderPrompt: '[Adventure Photo #2]',
      aspectRatio: 'landscape',
      tone: 'champagne',
      objectPosition: 'center 22%',
    },
    layoutType: 'horizontal-gallery',
    animationType: 'scale-reveal',
    rotation: 1.8,
    size: 'md',
    verticalOffset: 'down',
  },
  {
    id: 'mem-adv-3',
    chapterId: 'our-little-adventures',
    title: '[Adventure Title #3 — Across The Table]',
    date: '[Date Placeholder #3]',
    location: '[Cafe / Evening Placeholder]',
    description: '[An ordinary outing that turned into one of your favorite memories.]',
    caption: '[Handwritten Note — A quiet detail only the two of you recall]',
    mainImage: {
      id: 'adv-img-3',
      type: 'image',
      src: '/memories/adventures/cafe-close.jpg',
      alt: 'Leaning close together for a candid selfie indoors',
      placeholderLabel: 'REEL 03 · FRAME 03',
      placeholderPrompt: '[Adventure Photo #3]',
      aspectRatio: 'landscape',
      tone: 'rose',
      objectPosition: 'center 25%',
    },
    layoutType: 'horizontal-gallery',
    animationType: 'scale-reveal',
    rotation: -1.4,
    size: 'lg',
    verticalOffset: 'center',
  },
  {
    id: 'mem-adv-4',
    chapterId: 'our-little-adventures',
    title: '[Adventure Title #4 — Arms Around You]',
    date: '[Date Placeholder #4]',
    location: '[Quiet Evening Placeholder]',
    description: '[Write what this quiet embrace meant to you.]',
    caption: '[Handwritten Note — Home in one frame]',
    mainImage: {
      id: 'adv-img-4',
      type: 'image',
      src: '/memories/reconciliation/embrace-mirror.jpg',
      alt: 'Warm mirror reflection with arms wrapped around each other',
      placeholderLabel: 'REEL 03 · FRAME 04',
      placeholderPrompt: '[Adventure Photo #4]',
      aspectRatio: 'landscape',
      tone: 'midnight',
      objectPosition: 'center 25%',
    },
    layoutType: 'horizontal-gallery',
    animationType: 'scale-reveal',
    rotation: 2.1,
    size: 'md',
    verticalOffset: 'up',
  },
  {
    id: 'mem-adv-5',
    chapterId: 'our-little-adventures',
    title: '[Adventure Title #5 — Unscripted]',
    date: '[Date Placeholder #5]',
    location: '[Special Place Placeholder]',
    description: '[Replace with your own words or add another favorite trip photo/video.]',
    caption: '[Handwritten Note — Add more frames anytime]',
    mainImage: {
      id: 'adv-img-5',
      type: 'image',
      src: '/memories/reconciliation/cheek-kiss.jpg',
      alt: 'Kissing her cheek in a quiet mirror reflection',
      placeholderLabel: 'REEL 03 · FRAME 05',
      placeholderPrompt: '[Adventure Photo #5]',
      aspectRatio: 'portrait',
      tone: 'burgundy',
      objectPosition: 'center 20%',
    },
    layoutType: 'horizontal-gallery',
    animationType: 'scale-reveal',
    rotation: -1.8,
    size: 'sm',
    verticalOffset: 'down',
  },
];

export const CHAOS_CONTENT = {
  eyebrow: 'SCENE IV — THROUGH THE RAIN',
  heading: 'The Beautiful Chaos',
  leadStatement:
    '[Honest Opening Placeholder — Two imperfect people learning how to love each other meant stumbling sometimes, never out of malice, always while still figuring out how to be understood.]',
  reflections: [
    {
      id: 'chaos-1',
      label: '[Reflection 01 — Misunderstandings]',
      text: '[Placeholder Reflection — Describe a difficult conversation or misunderstanding gently, focusing on what you both felt rather than blame.]',
    },
    {
      id: 'chaos-2',
      label: '[Reflection 02 — Learning To Listen]',
      text: '[Placeholder Reflection — What did hard days teach both of you about patience, fear, and needing reassurance?]',
    },
    {
      id: 'chaos-3',
      label: '[Reflection 03 — Imperfect & Real]',
      text: '[Placeholder Reflection — Why loving someone real is deeper than pretending two people never disagree.]',
    },
  ],
};

export const FINDING_BACK_CONTENT = {
  eyebrow: 'SCENE V — AFTER THE STORM',
  heading: 'Finding Our Way Back',
  centralQuote:
    '“[Placeholder Quote or Vow — What softened the silence and reminded you both that you were on the same team.]”',
  paragraphs: [
    '[Reconciliation Paragraph 1 Placeholder — Describe the honest talk, the apology, or the quiet moment understanding won over pride.]',
    '[Reconciliation Paragraph 2 Placeholder — How choosing grace changed the way you hold onto each other now.]',
  ],
  promises: [
    {
      id: 'p1',
      title: '[Lesson #1 Placeholder]',
      detail: '[Listening to understand, not to defend]',
    },
    {
      id: 'p2',
      title: '[Lesson #2 Placeholder]',
      detail: '[Choosing kindness even when tired]',
    },
    {
      id: 'p3',
      title: '[Lesson #3 Placeholder]',
      detail: '[Remembering we are on the same side]',
    },
  ],
};

export const LITTLE_THINGS_CONTENT = {
  eyebrow: 'SCENE VI — EVERYDAY ARTIFACTS',
  heading: 'Everything That Makes Us Us',
  intro:
    '[Intro Placeholder — The inside jokes, random snapshots, and small everyday habits that quietly became our favorite world.]',
  items: [
    {
      id: 'lt-1',
      chapterId: 'all-the-little-things',
      kind: 'polaroid',
      label: '[Inside Joke #1]',
      title: '[Inside Joke Title Placeholder]',
      body: '[Write the story behind an inside joke that makes no sense to anyone else.]',
      date: '[Ongoing / Date]',
      location: '[Favorite Spot Placeholder]',
      rotation: -2.5,
      media: {
        id: 'lt-media-1',
        type: 'image',
        src: '/memories/adventures/cafe-close.jpg',
        alt: 'Candid close smile together',
        placeholderLabel: 'SCRAPBOOK 01',
        placeholderPrompt: '[Candid everyday photo]',
        aspectRatio: 'landscape',
        tone: 'ivory',
        objectPosition: 'center 25%',
      },
    },
    {
      id: 'lt-2',
      chapterId: 'all-the-little-things',
      kind: 'conversation',
      label: '[Funny Memory / Quote Placeholder]',
      title: '[Something You Still Laugh About]',
      body: '“[Insert a real funny quote, voice note memory, or playful moment here.]”',
      date: '[Timestamp Placeholder]',
      location: '[Optional Location]',
      rotation: 1.4,
    },
    {
      id: 'lt-3',
      chapterId: 'all-the-little-things',
      kind: 'polaroid',
      label: '[Everyday Habit]',
      title: '[Small Habit You Adore]',
      body: '[Placeholder — Something tiny she always does (her laugh, her coffee order, or how she greets you).]',
      date: '[Every Week]',
      location: '[Everyday Place]',
      rotation: 2.1,
      media: {
        id: 'lt-media-3',
        type: 'image',
        src: '/memories/reconciliation/embrace-mirror.jpg',
        alt: 'Warm mirror hug moment',
        placeholderLabel: 'SCRAPBOOK 02',
        placeholderPrompt: '[Ordinary everyday photo]',
        aspectRatio: 'landscape',
        tone: 'champagne',
        objectPosition: 'center 25%',
      },
    },
    {
      id: 'lt-4',
      chapterId: 'all-the-little-things',
      kind: 'note',
      label: '[Shared Ritual]',
      title: '[Our Little Ritual Placeholder]',
      body: '[Placeholder — A favorite snack, late-night walk, or song you always sing together.]',
      date: '[Always]',
      rotation: -1.4,
    },
    {
      id: 'lt-5',
      chapterId: 'all-the-little-things',
      kind: 'polaroid',
      label: '[Unscripted Smile]',
      title: '[My Favorite Candid Moment]',
      body: '[Placeholder — Where this happened and why it stays your favorite snapshot.]',
      date: '[Date Placeholder]',
      location: '[Location Placeholder]',
      rotation: 1.8,
      media: {
        id: 'lt-media-5',
        type: 'image',
        src: '/memories/beginning/daylight-smile.jpg',
        alt: 'Favorite candid daylight smile together',
        placeholderLabel: 'SCRAPBOOK 03',
        placeholderPrompt: '[Favorite candid photo]',
        aspectRatio: 'landscape',
        tone: 'rose',
        objectPosition: 'center 22%',
      },
    },
    {
      id: 'lt-6',
      chapterId: 'all-the-little-things',
      kind: 'conversation',
      label: '[Random 2 AM Thought]',
      title: '[Midnight Debate / Note]',
      body: '[Placeholder — A silly late-night thought or random conversation only you two remember.]',
      date: '[Late Night Placeholder]',
      rotation: -0.9,
    },
  ] satisfies LittleThingItem[],
};

export const CLOSING_LETTER_CONTENT = {
  eyebrow: 'SCENE VII — EPILOGUE',
  heading: 'Our Story Continues...',
  defaultClosingQuote:
    "I wouldn't trade the memories, the laughter, the lessons or the moments that brought us here. This is our little universe, and there are still pages waiting to be written.",
  salutation: 'Dear [Partner Name Placeholder],',
  paragraphs: [
    '[Closing Letter Paragraph 1 — Tell her in your own words why you built this little universe for her.]',
    '[Closing Letter Paragraph 2 — Thank her for the patience, laughter, honesty, and grace you have shared.]',
    '[Closing Letter Paragraph 3 — Write a personal note about the ordinary mornings and adventures still ahead.]',
  ],
  signOff: 'Always yours,',
  signature: '[Your Name Placeholder]',
  postscript: 'P.S. [Personal Postscript Placeholder — A private promise or upcoming date note.]',
  closingTag: 'OUR LITTLE UNIVERSE · STILL BEING WRITTEN',
};
