export type CategoryId =
  | "chat"
  | "design"
  | "coding"
  | "image"
  | "marketing"
  | "community";

export type OutputLanguage = "en" | "tr" | "both";

export type EnhanceMode =
  | "enrich"
  | "concise"
  | "translate_en"
  | "system_prompt";

export type AIProvider = "gemini" | "groq" | "openrouter";

export type TemplateLevel = "Standard" | "Advanced" | "Expert";

export interface TemplateVariable {
  key: string;
  label: string;
  placeholder: string;
  defaultValue?: string;
}

export interface BasePromptState {
  category: CategoryId;
  topic: string;
  language: OutputLanguage;
  // Chat & Community fields
  role: string;
  context: string;
  tone: string;
  format: string;
  audience: string;
  constraints: string;
  useChainOfThought: boolean;
  // Design fields
  designSurface: string;
  designSystem: string;
  designPlatform: string;
  // Image fields
  imageModel: "midjourney" | "flux" | "dalle";
  artStyle: string;
  lighting: string;
  camera: string;
  aspectRatio: string;
  mood: string;
  negativePrompt: string;
  // Coding fields
  codingTask: string;
  techStack: string;
  codeContext: string;
  codingStandards: string;
  codingOutput: string;
  // Marketing fields
  marketingChannel: string;
  marketingFramework: string;
  brandVoice: string;
  targetPersona: string;
  cta: string;
  keywords: string;
}

export interface PromptTemplate {
  id: string;
  title: string;
  description: string;
  category: CategoryId;
  level: TemplateLevel;
  technique: string;
  tags: string[];
  variables: TemplateVariable[];
  promptBlueprint: string;
  values: Partial<BasePromptState>;
  author?: string;
  isCustom?: boolean;
}

export interface QualityCheck {
  label: string;
  passed: boolean;
  tip: string;
}

export interface QualityReport {
  score: number;
  level: "Weak" | "Fair" | "Strong" | "Excellent";
  checks: QualityCheck[];
}

export interface SavedPrompt {
  id: string;
  title: string;
  category: CategoryId;
  prompt: string;
  createdAt: string;
  isFavorite?: boolean;
  enhanced?: boolean;
}

export interface BYOKSettings {
  provider: AIProvider;
  apiKey: string;
  model: string;
}
