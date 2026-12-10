import { ALL_PROJECTS, PROJECTS } from './projects'

// Fact-checked stack summaries tying every technology to real builds & internship work
export const TECH_USAGE = {
  react: 'Core UI foundation powering FINSHEILD, PowerAudit-AI, LogicLens, Sahayak, YatraSarthi, MuleNet, LifeOS, ResoluteAI, Varna, Peakform, FitMe, and Technitude26.',
  nextjs: 'Full-stack App Router, SSR, and edge/API workflows behind FINSHEILD, LogicLens, YatraSarthi, Varna, and FitMe.',
  typescript: 'Strict end-to-end typing across FINSHEILD, PowerAudit-AI, LogicLens, YatraSarthi, Varna, and Peakform.',
  javascript: 'Interactive web APIs, DOM tooling, and real-time browser logic across full-stack builds.',
  tailwind: 'Design systems and rapid responsive interfaces for FINSHEILD, LogicLens, Sahayak, YatraSarthi, Varna, Peakform, and Technitude26.',
  framermotion: 'Fluid state transitions, layout morphs, and 3D interactions across LogicLens, Sahayak, YatraSarthi, ResoluteAI, and FitMe.',
  reactnative: 'Cross-platform patient & caregiver mobile workflows with 6-digit pairing in MediCare.',
  flutter: 'Cross-platform developer showcase client application powering CodeSpotlight.',
  streamlit: 'Interactive frontend workflow and preview controls built for AttentionX.',
  zustand: 'Lightweight multi-file application state store used inside LogicLens.',
  zod: 'Runtime schema validation for AI pipelines and structured payloads in LogicLens and Technitude26.',
  nodejs: 'Backend services and orchestration APIs powering CodeSpotlight, PowerAudit-AI, YatraSarthi, LifeOS, ResoluteAI, Varna, and Technitude26.',
  express: 'REST routing, middleware, and API endpoints behind CodeSpotlight, LifeOS, ResoluteAI, and Technitude26.',
  python: 'ML ensembles, computer vision, and backend pipelines in FINSHEILD, PowerAudit-AI, AttentionX, MuleNet, ResoluteAI, VisionDrift, and Technitude26.',
  fastapi: 'High-throughput async inference and API backends in FINSHEILD, AttentionX, MuleNet, and ResoluteAI.',
  mongodb: 'Flexible document storage for CodeSpotlight, YatraSarthi, ResoluteAI, Varna, and Technitude26.',
  firebase: 'Real-time cloud persistence, hosting, and auth across CodeSpotlight and MediCare.',
  jwt: 'Stateless session and role verification protecting CodeSpotlight, YatraSarthi, ResoluteAI, FitMe, and Technitude26.',
  gemini: 'Multimodal reasoning, narrative extraction, and document analysis across 8 AI builds including CodeSpotlight, FINSHEILD, PowerAudit-AI, LogicLens, and LifeOS.',
  ollama: '100% local private LLM inference powering LifeOS without sending user data to external clouds.',
  opencv: 'Real-time frame processing and visual forensics in AttentionX, ResoluteAI, and VisionDrift.',
  mediapipe: '21-landmark hand steering in VisionDrift and active speaker face tracking in AttentionX.',
  pydirectinput: 'Low-latency hardware scan-code input simulation turning hand gestures into steering controls in VisionDrift.',
  vercel: 'Edge frontend and full-stack deployments powering FINSHEILD and MuleNet.',
  render: 'Production API and backend cloud hosting for CodeSpotlight, FINSHEILD, AttentionX, MuleNet, and Technitude26.',
  railway: 'Scalable container runtime hosting processing services for AttentionX and Technitude26.',
  cloudflare: 'Global edge Pages deployment powering FitMe.',
  excalidraw: 'Embedded freehand diagramming canvas driving wireframe-to-code synthesis in LogicLens.',
  sandpack: 'Live in-browser multi-file React bundler and preview sandbox inside LogicLens.',
  figma: 'Interface architecture, design tokens, and product prototyping from Mindopiia and freelance work.',
}

export function getProjectsForTech(techKey) {
  return ALL_PROJECTS.filter((p) => p.techKeys.includes(techKey))
}

export function getFeaturedProjectsForTech(techKey) {
  return PROJECTS.filter((p) => p.techKeys.includes(techKey))
}
