import { PROMPT_BOOSTERS } from "./dna-blocks";
import {
  BasePromptState,
  OutputLanguage,
  QualityCheck,
  QualityReport,
} from "./types";

const VARIABLE_REGEX = /\{\{\s*([a-zA-Z0-9_çğıöşüÇĞİÖŞÜ-]+)\s*\}\}/g;

export function extractVariableKeys(text: string): string[] {
  const seen = new Set<string>();
  const keys: string[] = [];
  let match: RegExpExecArray | null;
  const regex = new RegExp(VARIABLE_REGEX.source, "g");
  while ((match = regex.exec(text)) !== null) {
    const key = match[1];
    if (!seen.has(key)) {
      seen.add(key);
      keys.push(key);
    }
  }
  return keys;
}

export function interpolateVariables(
  template: string,
  values: Record<string, string>
): string {
  return template.replace(VARIABLE_REGEX, (_, rawKey: string) => {
    const val = values[rawKey]?.trim();
    return val ? val : `[${rawKey.replace(/_/g, " ")}]`;
  });
}

function languageInstruction(lang: OutputLanguage): string {
  if (lang === "tr") {
    return "Respond exclusively in clear, natural Turkish.";
  }
  if (lang === "both") {
    return "Respond in crisp English first, followed by a concise Turkish summary.";
  }
  return "Respond exclusively in clear, natural English.";
}

function injectBoosters(
  basePrompt: string,
  category: BasePromptState["category"],
  boosterIds: string[]
): string {
  if (!basePrompt.trim() || boosterIds.length === 0) return basePrompt;

  const active = boosterIds
    .map((id) => PROMPT_BOOSTERS.find((b) => b.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  if (active.length === 0) return basePrompt;

  if (category === "image") {
    const additions = active.map((b) => b.directive).join(", ");
    const flagIndex = basePrompt.indexOf(" --");
    if (flagIndex !== -1) {
      return `${basePrompt.slice(0, flagIndex)}, ${additions}${basePrompt.slice(flagIndex)}`;
    }
    return `${basePrompt}\nVisual Boosters: ${additions}.`;
  }

  const lines = active.map((b) => `- **${b.labelEn}:** ${b.directive}`);
  return `${basePrompt}\n\n### Quality Boosters\n${lines.join("\n")}`;
}

export function buildFinalPrompt(
  state: BasePromptState,
  blueprint: string | null,
  variableValues: Record<string, string>,
  boosterIds: string[] = []
): string {
  if (blueprint && blueprint.trim()) {
    const interpolated = interpolateVariables(blueprint, variableValues).trim();
    const extras: string[] = [];

    if (state.topic.trim()) {
      extras.push(`### Additional Notes\n${state.topic.trim()}`);
    }

    if (state.category !== "image" && state.language !== "en") {
      extras.push(`### Language\n${languageInstruction(state.language)}`);
    }

    const combined =
      extras.length > 0
        ? `${interpolated}\n\n${extras.join("\n\n")}`
        : interpolated;

    return injectBoosters(combined, state.category, boosterIds);
  }

  const structured = buildStructuredPrompt(state, variableValues);
  return injectBoosters(structured, state.category, boosterIds);
}

export function buildStructuredPrompt(
  state: BasePromptState,
  variableValues: Record<string, string> = {}
): string {
  const rawTopic = state.topic.trim();
  if (!rawTopic) {
    return "";
  }

  const topic = interpolateVariables(rawTopic, variableValues);

  switch (state.category) {
    case "design":
      return buildDesignPrompt(state, topic);
    case "image":
      return buildImagePrompt(state, topic);
    case "coding":
      return buildCodingPrompt(state, topic);
    case "marketing":
      return buildMarketingPrompt(state, topic);
    case "chat":
    case "community":
    default:
      return buildChatPrompt(state, topic);
  }
}

function buildChatPrompt(state: BasePromptState, topic: string): string {
  const sections: string[] = [];

  if (state.role.trim()) {
    sections.push(`### Role\nAct as a ${state.role.trim()}.`);
  }

  sections.push(`### Task\n${topic}`);

  if (state.context.trim()) {
    sections.push(`### Context\n${state.context.trim()}`);
  }

  const specs = [
    state.audience.trim() ? `- **Target Audience:** ${state.audience.trim()}` : "",
    state.tone.trim() ? `- **Tone:** ${state.tone.trim()}` : "",
    state.format.trim() ? `- **Output Format:** ${state.format.trim()}` : "",
    `- **Language:** ${languageInstruction(state.language)}`,
  ].filter(Boolean);

  sections.push(`### Output Specifications\n${specs.join("\n")}`);

  const constraints = [
    state.constraints.trim() ? `- ${state.constraints.trim()}` : "",
    "- Never fabricate facts or metrics. If critical data is missing, state assumptions explicitly.",
  ].filter(Boolean);

  sections.push(`### Hard Rules\n${constraints.join("\n")}`);

  return sections.join("\n\n");
}

function buildDesignPrompt(state: BasePromptState, topic: string): string {
  const sections: string[] = [
    `### Role\nAct as a Principal Product Designer & Design Systems Architect specializing in ${state.designSystem || "high-craft modern interfaces"}.`,
    `### Design Brief\n${topic}`,
    `### Specifications\n- **Surface / Artifact:** ${state.designSurface}\n- **Target Platform:** ${state.designPlatform}\n- **Design Language:** ${state.designSystem}\n- **Language:** ${languageInstruction(state.language)}`,
    `### Mandatory Deliverables\n1. Clear visual hierarchy, spacing scale (4px/8px grid), and typography tokens.\n2. Explicit interactive states (default, hover, focus-visible, active, empty, loading, error).\n3. Accessibility compliance (WCAG AA contrast, keyboard navigation, ≥44px touch targets).\n4. Do not leave layout or copy decisions vague—specify exact labels and hierarchy.`,
  ];

  if (state.context.trim()) {
    sections.splice(2, 0, `### Context & Constraints\n${state.context.trim()}`);
  }

  return sections.join("\n\n");
}

function buildImagePrompt(state: BasePromptState, topic: string): string {
  if (state.imageModel === "midjourney") {
    const core = [
      topic,
      state.artStyle,
      state.lighting,
      state.camera,
      state.mood,
      "high detail, crisp textures, balanced composition",
    ]
      .filter(Boolean)
      .join(", ");

    const flags: string[] = [];
    if (state.aspectRatio) flags.push(`--ar ${state.aspectRatio}`);
    flags.push("--v 6.1", "--stylize 200");
    if (state.negativePrompt.trim()) {
      flags.push(`--no ${state.negativePrompt.trim()}`);
    }
    return `/imagine prompt: ${core} ${flags.join(" ")}`;
  }

  if (state.imageModel === "flux") {
    const parts = [
      topic,
      state.artStyle && `Style: ${state.artStyle}`,
      state.lighting && `Lighting: ${state.lighting}`,
      state.camera && `Camera: ${state.camera}`,
      state.mood && `Mood: ${state.mood}`,
      "sharp focus, refined textures, natural color harmony",
    ].filter(Boolean);

    const lines = [
      parts.join(". ") + ".",
      state.aspectRatio ? `Aspect Ratio: ${state.aspectRatio}` : "",
      state.negativePrompt.trim() ? `Avoid: ${state.negativePrompt.trim()}` : "",
    ].filter(Boolean);
    return lines.join("\n");
  }

  const prose = [
    `Create a ${state.artStyle.toLowerCase()} image of ${topic}.`,
    state.lighting ? `Illuminated with ${state.lighting.toLowerCase()}.` : "",
    state.camera ? `Shot using ${state.camera.toLowerCase()}.` : "",
    state.mood ? `Atmosphere and palette: ${state.mood.toLowerCase()}.` : "",
    state.aspectRatio ? `Compose for a ${state.aspectRatio} aspect ratio.` : "",
    state.negativePrompt.trim()
      ? `Strictly avoid: ${state.negativePrompt.trim()}.`
      : "",
  ].filter(Boolean);

  return prose.join(" ");
}

function buildCodingPrompt(state: BasePromptState, topic: string): string {
  const sections: string[] = [
    `### Role\nAct as a Principal Software Engineer specializing in ${state.techStack || "modern software architecture"}.`,
    `### Objective (${state.codingTask})\n${topic}`,
  ];

  if (state.techStack.trim()) {
    sections.push(`### Tech Stack\n${state.techStack.trim()}`);
  }

  if (state.codeContext.trim()) {
    sections.push(
      `### Existing Context / Code\n\`\`\`\n${state.codeContext.trim()}\n\`\`\``
    );
  }

  sections.push(
    `### Engineering Standards\n- ${state.codingStandards || "Clean, maintainable, strictly typed code"}\n- Handle all edge cases and errors explicitly.\n- Never leave TODO placeholders or omit required imports.`
  );

  sections.push(
    `### Expected Output\n- ${state.codingOutput}\n- ${languageInstruction(state.language)}`
  );

  return sections.join("\n\n");
}

function buildMarketingPrompt(state: BasePromptState, topic: string): string {
  const sections: string[] = [
    `### Role\nAct as a Senior Growth Copywriter specialized in ${state.marketingChannel}.`,
    `### Brief\nWrite a high-converting **${state.marketingChannel}** about:\n${topic}`,
  ];

  const details = [
    `- **Framework:** ${state.marketingFramework}`,
    state.targetPersona.trim()
      ? `- **Target Persona:** ${state.targetPersona.trim()}`
      : "",
    state.brandVoice.trim()
      ? `- **Brand Voice:** ${state.brandVoice.trim()}`
      : "",
    state.cta.trim() ? `- **CTA:** ${state.cta.trim()}` : "",
    state.keywords.trim() ? `- **Keywords:** ${state.keywords.trim()}` : "",
    `- **Language:** ${languageInstruction(state.language)}`,
  ].filter(Boolean);

  sections.push(`### Strategy & Guidelines\n${details.join("\n")}`);
  sections.push(
    "### Deliverables\n1. Provide 3 strong opening hook alternatives.\n2. Write the complete, ready-to-publish main copy.\n3. Ban generic AI buzzwords and empty adjectives."
  );

  return sections.join("\n\n");
}

export function evaluatePromptQuality(
  state: BasePromptState,
  finalPrompt: string,
  blueprint: string | null,
  variableValues: Record<string, string>,
  boosterCount = 0
): QualityReport {
  const checks: QualityCheck[] = [];

  if (blueprint) {
    const keys = extractVariableKeys(blueprint);
    const filledCount = keys.filter((k) => Boolean(variableValues[k]?.trim())).length;

    checks.push({
      label: "All template variables filled",
      passed: keys.length === 0 || filledCount === keys.length,
      tip: `${filledCount}/${keys.length} filled—complete the remaining fields.`,
    });
    checks.push({
      label: "Zero-ambiguity blueprint active",
      passed: finalPrompt.length >= 250,
      tip: "Structured engineering specification loaded.",
    });
    checks.push({
      label: "Quality boosters or custom notes",
      passed: boosterCount > 0 || state.topic.trim().length >= 12,
      tip: "Toggle a booster or add custom notes if needed.",
    });
    checks.push({
      label: "Explicit prohibitions & verification",
      passed: /prohibition|never|avoid|--no|verification|rule|constraint/i.test(
        finalPrompt
      ),
      tip: "Clear boundaries keep the AI from guessing.",
    });
  } else {
    const topicLen = state.topic.trim().length;
    checks.push({
      label: "Clear core objective",
      passed: topicLen >= 24,
      tip: "Write at least 1–2 concrete sentences.",
    });
    checks.push({
      label: "Quality boosters enabled",
      passed: boosterCount > 0,
      tip: "Enable 1–2 boosters below the input box.",
    });
    checks.push({
      label: "Context & specificity",
      passed:
        topicLen >= 60 ||
        state.context.trim().length >= 15 ||
        state.codeContext.trim().length >= 15,
      tip: "Add specific audience, constraints, or background.",
    });
    checks.push({
      label: "Output format & boundaries",
      passed: finalPrompt.length >= 180,
      tip: "Specify exact output structure in More options.",
    });
  }

  if (!finalPrompt.trim()) {
    return { score: 0, level: "Weak", checks };
  }

  const passedCount = checks.filter((c) => c.passed).length;
  const score = Math.round((passedCount / checks.length) * 100);

  let level: QualityReport["level"] = "Weak";
  if (score >= 90) level = "Excellent";
  else if (score >= 70) level = "Strong";
  else if (score >= 45) level = "Fair";

  return { score, level, checks };
}
