import { BasePromptState, CategoryId, PromptTemplate } from "../types";
import { CHAT_TEMPLATES } from "./chat";
import { DESIGN_TEMPLATES } from "./design";
import { CODING_TEMPLATES } from "./coding";
import { IMAGE_TEMPLATES } from "./image";
import { MARKETING_TEMPLATES } from "./marketing";
import { COMMUNITY_STARTER_TEMPLATES } from "./community";

export const DEFAULT_PROMPT_STATE: BasePromptState = {
  category: "chat",
  topic: "",
  language: "en",
  // Chat & Community
  role: "Principal Strategist & Domain Specialist",
  context: "",
  tone: "Direct & sharp",
  format: "Step-by-step structured",
  audience: "Practitioners and builders",
  constraints: "Skip filler intros; back every claim with concrete specifics.",
  useChainOfThought: true,
  // Design
  designSurface: "Web Application Interface",
  designSystem: "Minimalist Obsidian (Linear / Threads)",
  designPlatform: "Responsive Web (Desktop + 390px Mobile)",
  // Image
  imageModel: "midjourney",
  artStyle: "Cinematic Photorealistic",
  lighting: "Golden hour natural light",
  camera: "85mm lens, shallow depth of field",
  aspectRatio: "16:9",
  mood: "Atmospheric, tactile and calm",
  negativePrompt: "blurry, lowres, deformed anatomy, watermark, text",
  // Coding
  codingTask: "Architecture & Implementation",
  techStack: "Next.js 16, TypeScript, Tailwind CSS",
  codeContext: "",
  codingStandards:
    "Clean Code, strict TypeScript, WCAG accessibility, and 60fps performance",
  codingOutput: "Brief architecture summary followed by production-ready code",
  // Marketing
  marketingChannel: "LinkedIn Post",
  marketingFramework: "PAS (Problem - Agitate - Solve)",
  brandVoice: "Candid, sharp, evidence-driven",
  targetPersona: "Developers, designers, and founders",
  cta: "Try the free open-source studio",
  keywords: "",
};

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  shortNameTr: string;
  description: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "chat",
    name: "General AI",
    shortName: "General",
    shortNameTr: "Genel",
    description: "Strategy, analysis, research, and reasoning for ChatGPT, Claude & Gemini.",
  },
  {
    id: "design",
    name: "Design & UX",
    shortName: "Design",
    shortNameTr: "Tasarım",
    description: "Design systems, UI decluttering, WCAG accessibility, motion, and brand craft.",
  },
  {
    id: "coding",
    name: "Coding",
    shortName: "Coding",
    shortNameTr: "Kodlama",
    description: "Security audits, root-cause debugging, ADRs, testing, and system rules.",
  },
  {
    id: "image",
    name: "Image Gen",
    shortName: "Image",
    shortNameTr: "Görsel",
    description: "Cinema optics, 3D product renders, architecture, and editorial art direction.",
  },
  {
    id: "marketing",
    name: "Marketing",
    shortName: "Marketing",
    shortNameTr: "Pazarlama",
    description: "Launches, landing pages, SEO pillars, threads, cold emails, and video scripts.",
  },
  {
    id: "community",
    name: "Community",
    shortName: "Community",
    shortNameTr: "Topluluk",
    description: "User-created blueprints—publish your own {{variable}} templates anytime.",
  },
];

export const OPTIONS = {
  tones: [
    "Direct & sharp",
    "Analytical & skeptical",
    "Warm & teaching",
    "Bold & contrarian",
    "Executive & concise",
    "Creative & vivid",
  ],
  formats: [
    "Step-by-step structured",
    "Bullet executive brief",
    "Comparison matrix",
    "Strict JSON output",
    "Action plan + checklist",
    "Q&A deep dive",
  ],
  designSurfaces: [
    "Web Application Interface",
    "Design System & Tokens",
    "Landing Page Wireframe",
    "Mobile App Flow (390px)",
    "Component Handoff Spec",
    "UX / Accessibility Audit",
  ],
  designPlatforms: [
    "Responsive Web (Desktop + 390px Mobile)",
    "Desktop SaaS App",
    "iOS / Android Mobile App",
    "Figma Component Library",
  ],
  artStyles: [
    "Cinematic Photorealistic",
    "Minimalist 3D Isometric",
    "Editorial Studio Photography",
    "Architectural Render (Corona/Octane)",
    "Studio Ghibli Anime",
    "Swiss Vector Illustration",
  ],
  lightings: [
    "Golden hour natural light",
    "Soft studio softbox",
    "Dramatic chiaroscuro",
    "Directional window daylight",
    "Volumetric mist & rim light",
  ],
  cameras: [
    "85mm lens, shallow depth of field",
    "24mm wide-angle cinematic",
    "90mm macro, tack-sharp detail",
    "Orthographic isometric view",
  ],
  aspectRatios: ["16:9", "9:16", "1:1", "4:5", "3:2", "21:9"],
  codingTasks: [
    "Architecture & Implementation",
    "Root-Cause Debugging",
    "Security & Code Review",
    "Refactoring & Performance",
    "Edge-Case Test Design",
    "AI Coding System Prompt",
  ],
  codingOutputs: [
    "Brief architecture summary followed by production-ready code",
    "Minimal diff only + root-cause explanation",
    "Step-by-step plan + file tree + code",
    "Severity-ranked vulnerabilities (Critical/Medium/Low) + patches",
  ],
  marketingChannels: [
    "LinkedIn Post",
    "X (Twitter) Thread",
    "Short Video Script (Reels / Shorts)",
    "SEO Pillar Article",
    "Launch Email / B2B Sequence",
    "Landing Page Hero & Copy",
  ],
  marketingFrameworks: [
    "PAS (Problem - Agitate - Solve)",
    "AIDA (Attention - Interest - Desire - Action)",
    "Hook - Story - Offer",
    "BAB (Before - After - Bridge)",
    "SEO Pillar & FAQ Schema",
  ],
};

// 20 General + 20 Design + 20 Coding + 20 Image + 20 Marketing + 5 Community = 105 blueprints
export const BUILTIN_TEMPLATES: PromptTemplate[] = [
  ...CHAT_TEMPLATES,
  ...DESIGN_TEMPLATES,
  ...CODING_TEMPLATES,
  ...IMAGE_TEMPLATES,
  ...MARKETING_TEMPLATES,
  ...COMMUNITY_STARTER_TEMPLATES,
];
