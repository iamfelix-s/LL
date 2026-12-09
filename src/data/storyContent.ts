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
  date?: string;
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
  date?: string;
  location?: string;
  rotation?: number;
  media?: MediaAsset;
}

export const STORY_META = {
  filmTitle: 'Our Little Universe',
  subtitle: 'A thousand memories. One story.',
  /** Optional: add your relationship start date here if you wish to display it */
  relationshipStartDate: '',
  dedicationLine: 'For you',
  authorLine: 'Forever grateful for you, Yours.',
  releaseNote: 'Our Little Universe',
};

export const CHAPTERS: ChapterConfig[] = [
  {
    id: 'before-you',
    number: '01',
    roman: 'I',
    title: 'The Universe Before You',
    subtitle: 'A thousand memories. One story.',
    story:
      "I never knew that someone could enter my life and slowly become part of so many of my thoughts, my memories and my favourite moments.",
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
        alt: 'Us standing together by the waves',
        placeholderLabel: '01',
        placeholderPrompt: 'Prologue memory',
        aspectRatio: 'portrait',
        tone: 'midnight',
        objectPosition: 'center 25%',
      },
      {
        id: 'ch1-accent',
        type: 'image',
        src: '/memories/reconciliation/cheek-kiss.jpg',
        alt: 'A quiet kiss on your cheek reflected in the mirror',
        placeholderLabel: '01B',
        placeholderPrompt: 'Prologue still',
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
    subtitle: 'One unexpected beginning. A thousand feelings.',
    story:
      "I still think about how everything began. You made the first move, and somehow that little beginning opened the door to a chapter I never expected to become so meaningful.",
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
        alt: 'A warm daylight photograph of us smiling together',
        placeholderLabel: '02',
        placeholderPrompt: 'Early memory',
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
    subtitle: 'Some places become special because of the person standing beside you.',
    story:
      "Remember when we went to Pondicherry? It wasn't just about visiting another place. It became one of those memories that I can look back on and smile about because I got to experience it with you.",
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
    subtitle: 'Because real love grows through the seasons we weather together.',
    story:
      'Every real story has chapters that test how well two people listen. Looking back, even our harder moments became part of what taught us how to love each other better.',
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
        alt: 'Standing beside the ocean under soft overcast skies',
        placeholderLabel: '04',
        placeholderPrompt: 'Quiet reflection',
        aspectRatio: 'portrait',
        tone: 'midnight',
        objectPosition: 'center 20%',
      },
      {
        id: 'ch4-polaroid',
        type: 'image',
        src: '/memories/reconciliation/embrace-mirror.jpg',
        alt: 'Holding each other closely in a quiet mirror reflection',
        placeholderLabel: '04B',
        placeholderPrompt: 'Stronger together',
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
    subtitle: 'A new beginning—wiser, warmer, and right where we belong.',
    story:
      'Finding our way back to each other turned a quiet pause into our happiest new beginning.',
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
        alt: 'Kissing your cheek softly in warm indoor light',
        placeholderLabel: '05A',
        placeholderPrompt: 'A new beginning',
        aspectRatio: 'portrait',
        tone: 'rose',
        objectPosition: 'center 22%',
      },
      {
        id: 'ch5-overlap-secondary',
        type: 'image',
        src: '/memories/reconciliation/embrace-mirror.jpg',
        alt: 'A warm embrace captured in the mirror',
        placeholderLabel: '05B',
        placeholderPrompt: 'Together again',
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
    subtitle: 'The everyday joy of sharing life together.',
    story:
      "There's so much I love about being with you today—our dates, our laughter, your little habits, and all the simple moments that make us us.",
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
    subtitle: 'Here for today, and excited for everything ahead.',
    story:
      "We have a story. We've experienced beautiful moments, faced difficult ones, found our way forward, and now we're creating more memories together. I love what we've shared, I cherish what we have today, and I'm excited about what's still ahead.",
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
        alt: 'Us together by the ocean waves',
        placeholderLabel: '07A',
        placeholderPrompt: 'By the shore',
        aspectRatio: 'portrait',
        tone: 'midnight',
        objectPosition: 'center 22%',
      },
      {
        id: 'ch7-collage-2',
        type: 'image',
        src: '/memories/beginning/daylight-smile.jpg',
        alt: 'Smiling close together in warm daylight',
        placeholderLabel: '07B',
        placeholderPrompt: 'Daylight smile',
        aspectRatio: 'landscape',
        tone: 'champagne',
        objectPosition: 'center 22%',
      },
      {
        id: 'ch7-collage-3',
        type: 'image',
        src: '/memories/reconciliation/cheek-kiss.jpg',
        alt: 'A tender kiss on your cheek',
        placeholderLabel: '07C',
        placeholderPrompt: 'Close together',
        aspectRatio: 'portrait',
        tone: 'burgundy',
        objectPosition: 'center 22%',
      },
    ],
  },
];

export const BEFORE_YOU_CONTENT = {
  eyebrow: 'Before you, there was a world. Then there was us.',
  headline: 'Our Little Universe',
  subtitle: 'A thousand memories. One story.',
  introParagraphs: [
    'I never knew that someone could enter my life and slowly become part of so many of my thoughts, my memories and my favourite moments.',
    'Somewhere between unexpected beginnings, beautiful adventures, laughter, growing through harder days and choosing our way forward, we created something that is truly ours.',
    "This isn't a story about two perfect people. It's the story of us—our moments, our growth, and everything that brought us here together today.",
    "And looking at everything we've shared, I'm so happy it's you beside me.",
  ],
  prologueLines: [
    'There was a time when we were just two people living our own separate lives.',
    "We didn't know how many memories were waiting for us, how many smiles we would share, or how much one person could come to mean to another.",
    'Then our paths crossed. And my world gained a new collection of moments that I never want to forget.',
  ],
  scrollPrompt: 'Scroll slowly. Our story begins here.',
};

export const BEGINNING_CONTENT = {
  paragraphs: [
    'I still think about how everything began. You made the first move, and somehow that little beginning opened the door to a chapter I never expected to become so meaningful.',
    'There was excitement, curiosity and that beautiful feeling of getting to know someone new. We started creating our own little world, one conversation and one moment at a time.',
    "I didn't know exactly where our story would lead. I only knew that I wanted to discover it with you—and I'm so glad we did.",
  ],
  handwrittenNote:
    'Funny how an ordinary beginning can become such an important part of your life.',
};

export const ADVENTURES_CONTENT = {
  paragraphs: [
    "Remember when we went to Pondicherry? It wasn't just about visiting another place. It became one of those memories that I can look back on and smile about because I got to experience it with you.",
    'The little adventures, the time we spent together, the places we visited and the moments that belonged only to us. And then there were our Chennai moments too—our dates, the time we made for each other, and the simple happiness of being together.',
    'Not every beautiful memory needs a grand occasion. Having you beside me has always been enough to make an ordinary day feel special.',
  ],
};

export const MEMORIES: MemoryEntry[] = [
  // Chapter 02 — The Beginning of Us
  {
    id: 'mem-begin-1',
    chapterId: 'the-beginning',
    title: 'Where our story started',
    description:
      'You made the first move, and a new world quietly began opening up around us.',
    caption: "The beginning of something I didn't know I would treasure this much.",
    personalNote:
      'Funny how an ordinary beginning can become such an important part of your life.',
    mainImage: {
      id: 'begin-img-1',
      type: 'image',
      src: '/memories/beginning/daylight-smile.jpg',
      alt: 'Us smiling closely together in warm daylight',
      placeholderLabel: '02A',
      placeholderPrompt: 'Early daylight memory',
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
    title: 'Getting to know you',
    description:
      'One conversation and one shared moment at a time, we started creating something that belonged to us.',
    caption: 'A face that slowly became familiar in all my favourite thoughts.',
    mainImage: {
      id: 'begin-img-2',
      type: 'image',
      src: '/memories/adventures/cafe-close.jpg',
      alt: 'Close candid portrait of us leaning together',
      placeholderLabel: '02B',
      placeholderPrompt: 'Candid close portrait',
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
    title: 'Discovering us',
    description:
      "I didn't know where every page would lead—only that I wanted to discover it beside you.",
    caption: 'The little moments that started becoming our memories.',
    mainImage: {
      id: 'begin-img-3',
      type: 'image',
      src: '/memories/reconciliation/embrace-mirror.jpg',
      alt: 'Us holding each other closely in a mirror reflection',
      placeholderLabel: '02C',
      placeholderPrompt: 'Early mirror embrace',
      aspectRatio: 'landscape',
      tone: 'rose',
      objectPosition: 'center 25%',
    },
    layoutType: 'floating-polaroid',
    animationType: 'scale-reveal',
    rotation: -1.4,
  },

  // Chapter 03 — Little Moments, Big Memories (Horizontal Gallery)
  {
    id: 'mem-adv-1',
    chapterId: 'our-little-adventures',
    title: 'By the water',
    description: 'Somewhere by the shore, another little piece of our story.',
    caption: 'A quiet moment with the waves behind us.',
    mainImage: {
      id: 'adv-img-1',
      type: 'image',
      src: '/memories/adventures/shoreline.jpg',
      alt: 'Us standing side by side at the beach with ocean waves behind',
      placeholderLabel: '03A',
      placeholderPrompt: 'Beach photograph',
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
    title: 'Time just for us',
    description: 'A little time together, away from everything else.',
    caption: 'When an ordinary outing became one I wanted to keep.',
    mainImage: {
      id: 'adv-img-2',
      type: 'image',
      src: '/memories/adventures/cafe-close.jpg',
      alt: 'Us leaning close together indoors for a candid photo',
      placeholderLabel: '03B',
      placeholderPrompt: 'Cafe photograph',
      aspectRatio: 'landscape',
      tone: 'rose',
      objectPosition: 'center 25%',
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
    title: 'Caught in reflection',
    description: 'One frame. Two people. A memory worth keeping.',
    caption: 'Holding onto the warmth inside a single photograph.',
    mainImage: {
      id: 'adv-img-3',
      type: 'image',
      src: '/memories/reconciliation/embrace-mirror.jpg',
      alt: 'Mirror reflection with arms wrapped warmly around each other',
      placeholderLabel: '03C',
      placeholderPrompt: 'Mirror photograph',
      aspectRatio: 'landscape',
      tone: 'midnight',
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
    title: 'My favourite kind of memory',
    description: "My favourite kind of memory is the one where you're smiling.",
    caption: 'Bright afternoon light and the comfort of having you near.',
    mainImage: {
      id: 'adv-img-4',
      type: 'image',
      src: '/memories/beginning/daylight-smile.jpg',
      alt: 'Close portrait of us smiling together outdoors',
      placeholderLabel: '03D',
      placeholderPrompt: 'Close-up smiling photograph',
      aspectRatio: 'landscape',
      tone: 'champagne',
      objectPosition: 'center 22%',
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
    title: 'Between frames',
    description:
      "Maybe years from now we'll look back at these photographs and laugh over details no camera could capture.",
    caption: 'Every glance and quiet smile behind the lens.',
    mainImage: {
      id: 'adv-img-5',
      type: 'image',
      src: '/memories/reconciliation/cheek-kiss.jpg',
      alt: 'Kissing your cheek softly in a mirror photograph',
      placeholderLabel: '03E',
      placeholderPrompt: 'Tender cheek-kiss frame',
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
  eyebrow: 'What we grew through',
  leadStatement:
    "Looking back, not every chapter behind us was easy. There was a time when misunderstandings, difficult conversations, and distance tested how well we understood each other.",
  reflections: [
    {
      id: 'chaos-1',
      label: 'The harder season',
      text: 'There were times when we struggled to find the right words, or stood on opposite sides of a moment while trying to protect what we felt.',
    },
    {
      id: 'chaos-2',
      label: 'What it taught us',
      text: "We don't have to pretend those hard days never happened. They taught both of us how much patience, listening, and honesty matter.",
    },
    {
      id: 'chaos-3',
      label: 'Why it stayed in the past',
      text: "We didn't let that difficult phase define who we are. We learned from it, grew past it, and came out caring more deeply and gently than before.",
    },
  ],
  cues: [
    'Every storm we weathered is behind us.',
    'What mattered most was learning how to understand each other.',
    'Love grows through patience, honesty and consistency.',
    'And every lesson helped bring us here.',
  ],
  handwrittenNote:
    "I don't need a perfect story—I just love the real, happier one we're building together.",
};

export const FINDING_BACK_CONTENT = {
  eyebrow: 'A new beginning',
  centralQuote:
    '“Finding our way back to each other wasn’t the end of a rough chapter—it was the beginning of our happiest one.”',
  paragraphs: [
    "Every real relationship faces moments that challenge it, and we had ours. What makes me smile today is knowing we didn't let the past have the final word—we talked things through, understood each other, and found our way back into each other's arms.",
    "Being back together over these past weeks has reminded me of everything I adore about us: the ease of your laugh, the warmth of holding you close, and the quiet peace of knowing we're walking forward side by side.",
    'This new chapter feels lighter, kinder, and steadier. We chose each other with clearer hearts—with patience, openness, and genuine care every single day.',
  ],
  cues: [
    {
      id: 'c1',
      title: 'A fresh start.',
      detail: 'Moving forward with warmer hearts and clearer understanding.',
    },
    {
      id: 'c2',
      title: 'Right where we belong.',
      detail: 'Turning past lessons into deeper care and gentleness.',
    },
    {
      id: 'c3',
      title: 'Happy to be us.',
      detail: 'Choosing each other every day with joy, warmth and effort.',
    },
  ],
  handwrittenNote:
    'The best part of finding our way back is getting to love you properly right now.',
};

export const LITTLE_THINGS_CONTENT = {
  eyebrow: 'Our life together',
  paragraphs: [
    "There's so much I love about our relationship today—our dates, the places we explore, and how even an ordinary afternoon feels brighter the second you're part of it.",
    'From our church date and spontaneous walks to the random conversations, inside jokes, little habits, and unexpected laughter that make no sense to anyone else, being with you feels effortless and warm.',
    "These are the everyday memories we're collecting together right now—not because every moment has to be grand, but because sharing them with you makes them my favourites.",
  ],
  items: [
    {
      id: 'lt-1',
      chapterId: 'all-the-little-things',
      kind: 'polaroid',
      label: 'Our dates',
      title: 'A little memory, a lot of feelings.',
      body: 'Quiet minutes across the table and the simple happiness of having you right beside me.',
      rotation: -2.4,
      media: {
        id: 'lt-media-1',
        type: 'image',
        src: '/memories/adventures/cafe-close.jpg',
        alt: 'Close candid portrait of us together',
        placeholderLabel: '06A',
        placeholderPrompt: 'Cafe portrait',
        aspectRatio: 'landscape',
        tone: 'ivory',
        objectPosition: 'center 25%',
      },
    },
    {
      id: 'lt-2',
      chapterId: 'all-the-little-things',
      kind: 'conversation',
      label: 'Our church date',
      title: 'Some memories don’t need explanations.',
      body: 'A different kind of day, a peaceful experience, and one of my favourite moments simply being together.',
      rotation: 1.4,
    },
    {
      id: 'lt-3',
      chapterId: 'all-the-little-things',
      kind: 'polaroid',
      label: 'Adventures',
      title: 'The kind of day that deserves its own photograph.',
      body: 'Standing side by side, letting an ordinary hour turn into something we get to keep forever.',
      rotation: 2.1,
      media: {
        id: 'lt-media-3',
        type: 'image',
        src: '/memories/adventures/shoreline.jpg',
        alt: 'Standing together by the ocean shore',
        placeholderLabel: '06B',
        placeholderPrompt: 'Shoreline photo',
        aspectRatio: 'portrait',
        tone: 'champagne',
        objectPosition: 'center 22%',
      },
    },
    {
      id: 'lt-4',
      chapterId: 'all-the-little-things',
      kind: 'note',
      label: 'Everyday joy',
      title: 'One more moment for the collection.',
      body: 'Your little habits, our silly jokes, and the kind of laughter that makes the whole day feel lighter.',
      rotation: -1.4,
    },
    {
      id: 'lt-5',
      chapterId: 'all-the-little-things',
      kind: 'polaroid',
      label: 'Affection',
      title: "Our little world, away from everyone else's.",
      body: 'The comfort of wrapping my arms around you and feeling completely at home.',
      rotation: 1.6,
      media: {
        id: 'lt-media-5',
        type: 'image',
        src: '/memories/reconciliation/embrace-mirror.jpg',
        alt: 'Holding each other in a warm mirror reflection',
        placeholderLabel: '06C',
        placeholderPrompt: 'Mirror embrace',
        aspectRatio: 'landscape',
        tone: 'rose',
        objectPosition: 'center 25%',
      },
    },
    {
      id: 'lt-6',
      chapterId: 'all-the-little-things',
      kind: 'polaroid',
      label: 'Right now',
      title: 'A smile I would recognise anywhere.',
      body: 'The ordinary things become extraordinary simply because we get to share them.',
      rotation: -1.1,
      media: {
        id: 'lt-media-6',
        type: 'image',
        src: '/memories/beginning/daylight-smile.jpg',
        alt: 'Smiling close together in bright afternoon light',
        placeholderLabel: '06D',
        placeholderPrompt: 'Daylight smile',
        aspectRatio: 'landscape',
        tone: 'ivory',
        objectPosition: 'center 22%',
      },
    },
  ] satisfies LittleThingItem[],
  handwrittenNote:
    "I love who we are together, and I can't wait to keep creating memories that make us laugh years from now.",
};

export const CLOSING_LETTER_CONTENT = {
  eyebrow: 'Right here, together, and looking ahead.',
  heading: 'Our Story Continues...',
  finalReflections: [
    "We have a story. We've experienced beautiful moments, faced difficult ones, found our way forward, and now we're creating more memories together.",
    "I love what we've shared—the laughter, our Pondicherry and Chennai memories, our church date, and even the lessons that brought us closer and wiser.",
    "What I cherish most is what we have today: the comfort of knowing we're on the same team, the ease of laughing with you, and the happiness of loving you openly and gently.",
    "I'm so excited for all the dates we haven't gone on yet, the new places we'll discover, the ordinary days we'll turn into favourites, and everything still ahead of us.",
  ],
  letterEyebrow: 'For My Girlfriend',
  letterHeading: 'To My Favourite Person,',
  paragraphs: [
    'I wanted to make something that holds a little piece of how happy I am to have you in my life—right now, in this moment, and in everything ahead of us.',
    "When I look at these photographs of us—standing by the waves, smiling in the afternoon sun, leaning close together—I don't just see good memories from the past. I see my favourite person, and I feel grateful that we get to keep making more of them together.",
    "We've had our share of ups and downs along the way, and coming through them brought us to a place that feels warmer, steadier, and more honest than ever. Loving you today feels lighter, deeper, and full of joy.",
    "I want to keep discovering new places with you, laughing over our silly little jokes, taking way too many photos, and turning ordinary days into memories we'll look back on and smile about.",
    "I love what we've shared, I cherish what we have today, and I'm so excited about what's still ahead. This is our little universe—and our best chapters are being written right now.",
  ],
  signOff: 'Forever grateful for you,',
  signature: 'Yours.',
  closingTag: 'Our Little Universe · Still Being Written Together',
};
