export type PreviewMode =
  | 'timeline'
  | 'clipping'
  | 'debrief'
  | 'edu'
  | 'kickwatch'
  | 'scoremate'
  | 'propify'
  | 'listify'
  | 'prepmatrix';

export type ProjectCategory = 'software' | 'webapp';

export interface SoftwareProject {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: string;
  statusTone: 'gold' | 'silver' | 'amber';
  description: string;
  highlights: string[];
  skills: string[];
  previewMode: PreviewMode;
  liveUrl?: string;
  isBuggyPreviewOnly?: boolean;
  launchCommand?: string;
  accent: 'gold' | 'silver';
}

export interface ChannelItem {
  id: string;
  name: string;
  role: string;
  badge: string;
  metric: string;
  description: string;
  accent: 'gold' | 'silver';
  links: Array<{
    label: string;
    url: string;
    platform: 'youtube' | 'tiktok' | 'instagram' | 'x' | 'email';
  }>;
}

export interface SkillPillar {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  skills: string[];
  accent: 'gold' | 'silver';
}

export interface Achievement {
  value: number;
  suffix: string;
  label: string;
  detail: string;
  accent: 'gold' | 'silver';
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    value: 1929014,
    suffix: '+',
    label: 'Total YouTube Views',
    detail: 'Cumulative views generated across all published videos',
    accent: 'gold',
  },
  {
    value: 9000,
    suffix: '+',
    label: 'El_Jadato Followers',
    detail: 'Cross-platform community across YouTube & TikTok',
    accent: 'silver',
  },
  {
    value: 2500,
    suffix: '+',
    label: 'Debate Channel Subs',
    detail: 'French football channel scaled via CTR & hook packaging',
    accent: 'gold',
  },
  {
    value: 9,
    suffix: '+',
    label: 'AI & Web Builds',
    detail: 'Desktop editors, video pipelines, SaaS & prototypes',
    accent: 'silver',
  },
];

export const SOFTWARE_PROJECTS: SoftwareProject[] = [
  {
    id: 'montage-ai-studio',
    title: 'Montage AI Studio',
    subtitle: 'Desktop AI Video Editor',
    category: 'software',
    status: 'Desktop App',
    statusTone: 'gold',
    description:
      'Electron-powered AI video editing studio featuring automated B-roll pacing, FFmpeg speech-cadence detection, dynamic viral captions, and multi-track audio ducking.',
    highlights: [
      'Automated B-roll timeline assembly synced to voiceover cadence',
      'Built-in FFmpeg audio analysis, SFX injection & auto-ducking',
      'Real-time timeline, media bin, inspector & 4K export pipeline',
    ],
    skills: ['Electron', 'React', 'Vite', 'FFmpeg', 'Tailwind CSS', 'AI Pacing'],
    previewMode: 'timeline',
    launchCommand: 'cd C:\\Users\\jaska\\.gemini\\antigravity\\scratch\\montage-ai-studio && npm start',
    accent: 'gold',
  },
  {
    id: 'jadato-clipping',
    title: 'Jadato Clipping Pro',
    subtitle: 'AI Short-Form Extraction Studio',
    category: 'software',
    status: 'Local Studio',
    statusTone: 'silver',
    description:
      'Automated vertical clip studio built for Shorts, Reels & TikTok. Combines acoustic buzz detection, local Whisper transcription, and broadcast -14 LUFS vocal mastering.',
    highlights: [
      'Acoustic & semantic buzz detector with yt-dlp stream ingestion',
      '2-pass VidStab stabilization + synced ASS subtitle rendering',
      'Neural TTS hooks & automated Phonk / Cinematic BGM mixing',
    ],
    skills: ['Python', 'FastAPI', 'faster-whisper', 'FFmpeg', 'yt-dlp', 'Audio Mastering'],
    previewMode: 'clipping',
    accent: 'silver',
  },
  {
    id: 'jadato-debrief',
    title: 'Jadato Debrief',
    subtitle: 'Match & Article 9:16 Video Pipeline',
    category: 'software',
    status: 'AI Pipeline',
    statusTone: 'gold',
    description:
      'End-to-end automated pipeline turning football debriefs and articles into 1080×1920 vertical videos with LLM scriptwriting, neural voiceover, and visual replacement.',
    highlights: [
      'Multi-LLM script generation (Gemini / OpenAI) with scene pacing',
      'Automated 1080×1920 sports frame formatting & visual swapper',
      'Remotion & FFmpeg rendering queue with synced subtitles & music',
    ],
    skills: ['Python', 'Streamlit', 'Gemini / LLMs', 'Remotion', 'FFmpeg', 'TTS Voiceover'],
    previewMode: 'debrief',
    accent: 'gold',
  },
  {
    id: 'jadato-edu',
    title: 'Jadato Edu',
    subtitle: 'Academic & Deep-Focus OS',
    category: 'software',
    status: 'Web Suite',
    statusTone: 'silver',
    description:
      'All-in-one student operating system uniting course management, spaced-repetition flashcards, an Eisenhower priority matrix, Pomodoro focus timer, and grade analytics.',
    highlights: [
      'Interactive Eisenhower urgency matrix & academic calendar',
      'Active-recall flashcard studio with focus Pomodoro engine',
      'Performance analytics charts built with Recharts & TypeScript',
    ],
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'UI Architecture'],
    previewMode: 'edu',
    accent: 'silver',
  },
  {
    id: 'kickwatch',
    title: 'Kickwatch',
    subtitle: 'Social Football Match Tracker',
    category: 'webapp',
    status: 'Live & Complete',
    statusTone: 'gold',
    description:
      'Deployed full-stack football companion app with personal match watchlists, community ratings, a friends system, and scheduled email kick-off reminders.',
    highlights: [
      'Full auth, database & Row-Level Security powered by Supabase',
      'Automated cron jobs for match reminders & live watchlist sync',
      'Production-deployed on Vercel with instant CI/CD updates',
    ],
    skills: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase (RLS)', 'Vercel Cron'],
    previewMode: 'kickwatch',
    liveUrl: 'https://kickwatch-rouge.vercel.app/',
    accent: 'gold',
  },
  {
    id: 'scoremate',
    title: 'ScoreMate',
    subtitle: 'Football Web Prototype (Preview)',
    category: 'webapp',
    status: 'Preview Only • WIP',
    statusTone: 'amber',
    description:
      'Early football web app experiment hosted on Firebase. Included strictly as a visual archive & concept preview while core interactive flows remain buggy / WIP.',
    highlights: [
      'Early sports match interface & score-card layout exploration',
      'Firebase Hosting deployment testbed',
      'Preserved as a preview snapshot of early frontend iterations',
    ],
    skills: ['HTML / CSS', 'JavaScript', 'Firebase Hosting', 'UI Prototyping'],
    previewMode: 'scoremate',
    liveUrl: 'https://scoremate-63f40.web.app/index.html',
    isBuggyPreviewOnly: true,
    accent: 'silver',
  },
  {
    id: 'propify',
    title: 'Propify',
    subtitle: 'AI Marketing Strategy Generator',
    category: 'webapp',
    status: 'Preview • Prototype',
    statusTone: 'amber',
    description:
      'Exploratory SaaS tool that generates structured AI marketing strategies alongside instant PDF exports and 6-theme HTML landing page templates.',
    highlights: [
      'Structured AI positioning & go-to-market strategy generator',
      'Multi-theme HTML site export with 6 switchable visual presets',
      'One-click PDF briefing export for rapid client concepts',
    ],
    skills: ['Next.js', 'LLM APIs', 'PDF Export', 'Multi-Theme HTML'],
    previewMode: 'propify',
    isBuggyPreviewOnly: true,
    accent: 'gold',
  },
  {
    id: 'listify-ai',
    title: 'Listify AI',
    subtitle: 'Vision-to-Listing SaaS Preview',
    category: 'webapp',
    status: 'Preview • Prototype',
    statusTone: 'amber',
    description:
      'AI commerce prototype converting a single product photo into optimized marketplace listings using Claude Vision and SerpAPI pricing/context lookup.',
    highlights: [
      'Visual product recognition & attribute extraction via Claude Vision',
      'Automated market context & keyword enrichment via SerpAPI',
      'Rapid listing copy generation tailored for e-commerce sellers',
    ],
    skills: ['Next.js', 'Claude Vision', 'SerpAPI', 'SaaS Prototyping'],
    previewMode: 'listify',
    isBuggyPreviewOnly: true,
    accent: 'silver',
  },
  {
    id: 'prepmatrix-ai',
    title: 'PrepMatrix AI',
    subtitle: 'AI Exam Simulator & Study Suite',
    category: 'webapp',
    status: 'Preview • Prototype',
    statusTone: 'amber',
    description:
      'Exam preparation prototype transforming PDFs and course documents into adaptive quizzes, flashcards, and timed exam simulators.',
    highlights: [
      'PDF & DOCX ingestion pipeline via Express + Gemini AI',
      'Dynamic quiz & flashcard generator with timed test mode',
      'Built as an early exploration into AI-assisted revision',
    ],
    skills: ['React', 'TypeScript', 'Express', 'Gemini AI', 'PDF Parsing'],
    previewMode: 'prepmatrix',
    isBuggyPreviewOnly: true,
    accent: 'gold',
  },
];

export const CHANNELS: ChannelItem[] = [
  {
    id: 'el-jadato',
    name: 'El_Jadato',
    role: 'Owner & Creator',
    badge: '9,000+ Followers',
    metric: '1,929,014+ YouTube Views',
    description:
      'Flagship creator brand spanning viral short-form & a ~2,500-subscriber French football debate YouTube channel engineered around high-CTR thumbnails, sharp hooks, and retention.',
    accent: 'gold',
    links: [
      { label: 'TikTok @el_jadato', url: 'https://www.tiktok.com/@el_jadato', platform: 'tiktok' },
      { label: 'YouTube @el_jadato', url: 'https://www.youtube.com/@el_jadato', platform: 'youtube' },
      { label: 'X @El_Jadato', url: 'https://x.com/El_Jadato', platform: 'x' },
    ],
  },
  {
    id: 'jadato-industries',
    name: 'Jadato Industries',
    role: 'Owner & Systems Lab',
    badge: 'New Content Soon',
    metric: '@jadato_korp • @jadatokorp',
    description:
      'Upcoming creator & engineering lab showcasing AI business/code generators, YouTube Studio bulk-scheduling concepts, and monetizable skill systems.',
    accent: 'silver',
    links: [
      { label: 'Instagram @jadato_korp', url: 'https://www.instagram.com/jadato_korp/', platform: 'instagram' },
      { label: 'YouTube @jadatokorp', url: 'https://www.youtube.com/@jadatokorp', platform: 'youtube' },
    ],
  },
  {
    id: 'jadato-clipping-channel',
    name: 'Jadato Clipping',
    role: 'Owner & Automation Studio',
    badge: 'Direct Inquiries',
    metric: 'eljadato@gmail.com',
    description:
      'Dedicated short-form clipping & automated video pipeline division turning long-form debates and streams into high-retention 9:16 assets.',
    accent: 'gold',
    links: [
      { label: 'Email eljadato@gmail.com', url: 'mailto:eljadato@gmail.com', platform: 'email' },
    ],
  },
];

export const SKILL_PILLARS: SkillPillar[] = [
  {
    id: 'web-saas',
    title: 'Web & SaaS Engineering',
    subtitle: 'Full-Stack Foundations & Deployment',
    summary:
      'Building and shipping modern web apps with clean auth, database security, payments, and automated Vercel deployment workflows.',
    skills: [
      'Next.js & React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase (DB, Auth, RLS)',
      'Stripe & API Routes',
      'Git / GitHub',
      'Vercel Auto-Deploy',
      'Cron Jobs & Env Config',
    ],
    accent: 'gold',
  },
  {
    id: 'ai-video',
    title: 'AI & Video Automation',
    subtitle: 'LLM APIs, Local Models & 9:16 Pipelines',
    summary:
      'Connecting cloud vision/LLM APIs and local inference with FFmpeg & Remotion to automate vertical video production and audio mastering.',
    skills: [
      'Groq & Claude Vision',
      'Local LLMs (Ollama)',
      'Kokoro TTS & Whisper',
      'Remotion & FFmpeg',
      'yt-dlp & Task Queues',
      'YouTube Cutter & Visual Swap',
      'Windows Encoding Debug',
      'Python / FFmpeg Formats',
    ],
    accent: 'silver',
  },
  {
    id: 'content-growth',
    title: 'Content & Entrepreneurship',
    subtitle: 'Packaging, Retention & Tooling Ideas',
    summary:
      'Applying data-driven thumbnail/hook packaging on a ~2,500-sub football debate channel while building creator productivity concepts.',
    skills: [
      'YouTube Packaging & CTR',
      'Thumbnails & Hook Scripting',
      'Short-Form Retention',
      'Business & Code Idea Gen',
      'YT Studio Bulk Upload Concept',
      'Skill Monetization Tracking',
    ],
    accent: 'gold',
  },
  {
    id: 'design-3d',
    title: '3D & Design Engineering',
    subtitle: 'Spatial Geometry & Layered Visuals',
    summary:
      'Exploring CAD, 3D modeling, and high-contrast metallic UI layering across Blender, FreeCAD, Three.js, and precision HTML/CSS.',
    skills: [
      'Blender 3D Modeling',
      'FreeCAD Engineering',
      'Three.js / WebGL',
      'Layered HTML/CSS Design',
      'Technical Drawing',
    ],
    accent: 'silver',
  },
];
