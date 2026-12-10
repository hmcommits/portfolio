import { IMAGES } from './images'

// ─── Project Category Colors & Metadata ────────────────────────────────────────
// Distinct colors for Hackathon Winning, Hackathon Finalist, Freelance & Other Projects
export const CATEGORY_META = {
  winning: {
    key: 'winning',
    label: 'Hackathon Winning',
    shortLabel: 'Hackathon Win',
    color: '#ffd166',
    bg: 'rgba(255, 209, 102, 0.14)',
    border: 'rgba(255, 209, 102, 0.45)',
    glow: 'rgba(255, 209, 102, 0.24)',
    accentGradient: 'linear-gradient(135deg, #ffd166 0%, #f59e0b 100%)',
  },
  finalist: {
    key: 'finalist',
    label: 'Hackathon Finalist',
    shortLabel: 'Finalist',
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.42)',
    glow: 'rgba(56, 189, 248, 0.22)',
    accentGradient: 'linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)',
  },
  freelance: {
    key: 'freelance',
    label: 'Freelance',
    shortLabel: 'Freelance',
    color: '#34d399',
    bg: 'rgba(52, 211, 153, 0.14)',
    border: 'rgba(52, 211, 153, 0.42)',
    glow: 'rgba(52, 211, 153, 0.22)',
    accentGradient: 'linear-gradient(135deg, #34d399 0%, #059669 100%)',
  },
  other: {
    key: 'other',
    label: 'Other Project',
    shortLabel: 'Other Build',
    color: '#c084fc',
    bg: 'rgba(192, 132, 252, 0.14)',
    border: 'rgba(192, 132, 252, 0.38)',
    glow: 'rgba(192, 132, 252, 0.2)',
    accentGradient: 'linear-gradient(135deg, #c084fc 0%, #f472b6 100%)',
  },
}

// ─── Full 16-Project Catalog ───────────────────────────────────────────────────
export const ALL_PROJECTS = [
  // Hackathon Winning
  {
    id: 'codespotlight',
    title: 'CodeSpotlight',
    categoryKey: 'winning',
    category: 'Hackathon Winning',
    description:
      'Turns scattered GitHub repos into polished, recruiter-ready portfolios. Drop in any repo URL and it auto-generates technical case studies, architecture diagrams, 52-week commit heatmaps, and exportable READMEs—complete with live demos and stack filters.',
    image: IMAGES.codespotlight,
    imageWidth: 1280,
    imageHeight: 960,
    live: 'https://codespotlight-hm.web.app',
    demo: 'https://youtu.be/BZO2LhEN5AU',
    demoLabel: 'YouTube Demo',
    github: 'https://github.com/hmcommits/CodeSpotlight',
    techKeys: ['flutter', 'nodejs', 'express', 'mongodb', 'firebase', 'jwt', 'gemini', 'render'],
    featured: true,
  },
  {
    id: 'finsheild',
    title: 'FINSHEILD',
    categoryKey: 'winning',
    category: 'Hackathon Winning',
    description:
      'An end-to-end fraud intelligence platform driven by a three-model ML ensemble (XGBoost, CatBoost, and ExtraTrees) across 10,000+ transactions. Beyond flagging suspicious activity, it explains every decision with TreeSHAP, lets analysts run real-time "what-if" counterfactuals, and pairs batch CSV verification with a grounded AI fraud copilot.',
    live: 'https://finsheild.vercel.app',
    demo: null,
    github: 'https://github.com/hmcommits/finsheild',
    techKeys: ['react', 'nextjs', 'typescript', 'tailwind', 'python', 'fastapi', 'gemini', 'vercel', 'render'],
    featured: false,
  },
  {
    id: 'poweraudit-ai',
    title: 'PowerAudit-AI',
    categoryKey: 'winning',
    category: 'Hackathon Winning',
    description:
      'Audits electricity bills for multi-site Indian commercial and industrial facilities. It checks Maximum Demand and Power Factor penalties against DISCOM tariff rules, pinpoints overcharges down to the rupee, warns before meters breach limits, and drafts clause-cited disputes—always waiting on human approval before anything gets filed.',
    live: null,
    demo: 'https://youtu.be/m8BJYyNxMis',
    demoLabel: 'YouTube Demo',
    github: 'https://github.com/hmcommits/poweraudit-ai',
    techKeys: ['react', 'typescript', 'nodejs', 'python', 'gemini'],
    featured: false,
  },
  {
    id: 'attentionx',
    title: 'AttentionX',
    categoryKey: 'winning',
    category: 'Hackathon Winning',
    description:
      'An automated video repurposing engine that turns hours of podcasts, interviews, and keynotes into sharp 60-second vertical Shorts. It identifies the strongest narrative moments and reframes footage automatically, cutting out hours of manual editing.',
    image: IMAGES.attentionx,
    imageWidth: 1280,
    imageHeight: 960,
    live: null,
    demo: 'https://drive.google.com/file/d/1VxejpV63GaUFptoqXc3Qo6bhsDrd2unX/view?usp=sharing',
    demoLabel: 'Demo Video',
    github: 'https://github.com/hmcommits/AttentionX',
    techKeys: ['streamlit', 'python', 'fastapi', 'gemini', 'opencv', 'mediapipe', 'render', 'railway'],
    featured: true,
  },

  // Hackathon Finalist
  {
    id: 'logiclens',
    title: 'LogicLens',
    categoryKey: 'finalist',
    category: 'Hackathon Finalist',
    description:
      'Turns rough Excalidraw sketches and flowcharts into live, multi-file React apps. A multi-stage Gemini pipeline streams code straight into an interactive preview, supports targeted chat edits, stays resilient with dual-key failover against rate limits, and exports the finished project as a ZIP.',
    image: IMAGES.logiclens,
    imageWidth: 2048,
    imageHeight: 1490,
    live: 'https://logic-lens-mauve.vercel.app/',
    demo: 'https://youtu.be/AGeLCxv_Vjs',
    demoLabel: 'YouTube Demo',
    github: 'https://github.com/hmcommits/LogicLens',
    techKeys: ['react', 'nextjs', 'typescript', 'tailwind', 'framermotion', 'zustand', 'zod', 'gemini', 'excalidraw', 'sandpack'],
    featured: true,
  },
  {
    id: 'sahayak',
    title: 'Sahayak',
    categoryKey: 'finalist',
    category: 'Hackathon Finalist',
    description:
      "Brings India's informal chowk labor market online—connecting households with local plumbers, painters, masons, and carpenters without forcing workers to change how they operate. It replaces price haggling with blind midpoint matching, diagnoses faults from photos or voice notes, dispatches workers fairly within 30 minutes, and backs them with instant UPI payouts, a voice-friendly ledger (Kaam Khata), and a portable digital Work Passport.",
    live: 'https://sahayak-sepia.vercel.app/',
    demo: 'https://youtu.be/87FPjNXpZ_g',
    demoLabel: 'YouTube Demo',
    github: 'https://github.com/hmcommits/3Hacks_HarshMayekar',
    techKeys: ['react', 'tailwind', 'framermotion', 'gemini'],
    featured: false,
  },
  {
    id: 'yatrasarthi',
    title: 'YatraSarthi',
    categoryKey: 'finalist',
    category: 'Hackathon Finalist',
    description:
      'A disruption-recovery companion built for multi-leg Indian group travel across flights, trains, and road routes. When a delay breaks the plan, it ranks realistic recovery options, handles split group payments, drafts policy-backed vendor messages, and separates quick self-updates from verified vendor proof—complete with a one-tap Suraksha emergency mode.',
    live: 'https://yatrasarthilive.vercel.app/',
    demo: 'https://youtu.be/a80--rQfmvc',
    demoLabel: 'YouTube Demo',
    github: 'https://github.com/hmcommits/Initial-yatrasarthi/',
    techKeys: ['react', 'nextjs', 'typescript', 'tailwind', 'framermotion', 'nodejs', 'mongodb', 'jwt', 'gemini'],
    featured: false,
  },
  {
    id: 'mulenet',
    title: 'MuleNet',
    categoryKey: 'finalist',
    category: 'Hackathon Finalist',
    description:
      "Catches organized money-mule rings in real time within the Supreme Court's 180-second freeze window. Instead of inspecting isolated rows, it models accounts, devices, and rapid split transfers as a graph scored by a GraphSAGE neural network, then isolates the causal subgraph to auto-generate a court-admissible evidence dossier.",
    live: 'https://mochatrade-yc-p26-mumbai-hack-roan.vercel.app/',
    demo: null,
    github: 'https://github.com/hmcommits/Mochatrade-YC-P26-Mumbai-Hack',
    techKeys: ['react', 'python', 'fastapi', 'vercel', 'render'],
    featured: false,
  },
  {
    id: 'lifeos',
    title: 'LifeOS',
    categoryKey: 'finalist',
    category: 'Hackathon Finalist',
    description:
      'A privacy-first personal assistant that runs entirely on your local machine, pulling your calendar, inbox, and messages into one actionable dashboard. Built around four focused modules—Social Capital Keeper, Wealth Tetris, Action-Bias Tracker, and Time-Tetris—it helps you stay on top of life without shipping personal data to the cloud.',
    live: null,
    demo: 'https://youtu.be/Cfx1H0I9oGk',
    demoLabel: 'YouTube Demo',
    github: 'https://github.com/hmcommits/lifeos',
    techKeys: ['react', 'nodejs', 'express', 'gemini', 'ollama'],
    featured: false,
  },
  {
    id: 'resoluteai',
    title: 'ResoluteAI',
    categoryKey: 'finalist',
    category: 'Hackathon Finalist',
    description:
      'A modular cybersecurity command center unifying deepfake detection, synthetic media forensics, and policy-driven threat intelligence in one dashboard. Specialized ML models run in parallel to flag threats fast without bottlenecking the system.',
    live: null,
    demo: null,
    github: 'https://github.com/hmcommits/Resolute-AI',
    techKeys: ['react', 'framermotion', 'nodejs', 'express', 'python', 'fastapi', 'mongodb', 'jwt', 'opencv'],
    featured: false,
  },

  // Freelance
  {
    id: 'varna',
    title: 'Varna',
    categoryKey: 'freelance',
    category: 'Freelance',
    description:
      'A full-stack, production e-commerce clothing store built end-to-end for a real brand, complete with SSL security and a custom domain.',
    live: 'https://varnaclothingin.in',
    demo: null,
    github: null,
    techKeys: ['react', 'nextjs', 'typescript', 'tailwind', 'nodejs', 'mongodb'],
    featured: false,
  },
  {
    id: 'peakform',
    title: 'Peakform',
    categoryKey: 'freelance',
    category: 'Freelance',
    description:
      'A clean, fast web presence designed and built for a gym, deployed on Cloudflare Workers.',
    live: 'https://peakform.harshmayekar.workers.dev/',
    demo: null,
    github: null,
    techKeys: ['react', 'typescript', 'tailwind'],
    featured: false,
  },

  // Other Projects
  {
    id: 'fitme',
    title: 'FitMe',
    categoryKey: 'other',
    category: 'Other Project',
    description:
      'A dark-mode, mobile-first PWA for logging strength, cardio, and home workouts without wrestling with messy spreadsheets. Features frictionless logging, a consistency heatmap, plain-English analytics, and cloud-synced accounts.',
    live: 'https://fitme-6rb.pages.dev',
    demo: null,
    github: 'https://github.com/hmcommits/FitMe',
    techKeys: ['react', 'nextjs', 'framermotion', 'jwt', 'cloudflare'],
    featured: false,
  },
  {
    id: 'visiondrift',
    title: 'VisionDrift',
    categoryKey: 'other',
    category: 'Other Project',
    description:
      'Turns any standard webcam into a real-time steering wheel for driving games. Hold both hands up and tilt to steer, then open or close your fingers to accelerate or brake—no extra hardware required.',
    image: IMAGES.visiondrift,
    imageWidth: 1280,
    imageHeight: 853,
    live: null,
    demo: 'https://youtu.be/6amhwCqCkPU',
    demoLabel: 'YouTube Demo',
    github: 'https://github.com/hmcommits/VisionDrift',
    techKeys: ['python', 'opencv', 'mediapipe', 'pydirectinput'],
    featured: true,
  },
  {
    id: 'technitude26',
    title: 'Technitude26 Website',
    categoryKey: 'other',
    category: 'Other Project',
    description:
      'Official college event website—led a 3-developer team to build and ship it under tight deadlines while iterating directly on faculty feedback.',
    live: 'https://technitude26.vercel.app/',
    demo: null,
    github: null,
    techKeys: ['react', 'tailwind', 'zod', 'nodejs', 'express', 'python', 'mongodb', 'jwt', 'render', 'railway'],
    featured: false,
  },
  {
    id: 'medicare',
    title: 'MediCare',
    categoryKey: 'other',
    category: 'Other Project',
    description:
      'A React Native mobile app linking patients and caregivers through secure 6-digit pairing codes. Delivers timezone-safe medication reminders while giving guardians live adherence tracking, 7-day analytics, and detailed dose logs so missed doses never go unnoticed.',
    live: null,
    demo: null,
    github: 'https://github.com/hmcommits/medicare',
    techKeys: ['reactnative', 'firebase'],
    featured: false,
  },
]

// Homepage Editorial Case Studies (preserved order & Cloudinary screenshots)
const FEATURED_ORDER = ['logiclens', 'visiondrift', 'codespotlight', 'attentionx']
export const PROJECTS = FEATURED_ORDER.map((id) => ALL_PROJECTS.find((p) => p.id === id)).filter(Boolean)
