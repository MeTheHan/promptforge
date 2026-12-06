export interface XRaySection {
  id: string;
  tag: "Role" | "Task" | "DNA" | "Context" | "Rules" | "Format" | "Prompt";
  heading?: string;
  body: string;
}

export interface WeakWordHit {
  word: string;
  suggestion: string;
  reason: string;
}

export interface XRayAnalysis {
  sections: XRaySection[];
  estimatedTokens: number;
  weakWords: WeakWordHit[];
}

const WEAK_WORD_MAP: Array<{
  pattern: RegExp;
  word: string;
  suggestion: string;
  reason: string;
}> = [
  {
    pattern: /\b(very|really)\b/i,
    word: "very / really",
    suggestion: "specific metric or concrete constraint",
    reason: "Intensifiers add tokens without sharpening model behavior.",
  },
  {
    pattern: /\b(good|nice|great)\b/i,
    word: "good / nice",
    suggestion: "measurable criteria (e.g. concise, scannable, conversion-focused)",
    reason: "Subjective adjectives leave quality undefined.",
  },
  {
    pattern: /\b(make it better|improve it)\b/i,
    word: "make it better",
    suggestion: "tighten clarity, cut filler, and add 2 concrete examples",
    reason: "Models perform far better when told the exact axis of improvement.",
  },
  {
    pattern: /\b(things|stuff)\b/i,
    word: "things / stuff",
    suggestion: "explicit nouns (deliverables, edge cases, metrics)",
    reason: "Vague nouns invite generic, surface-level outputs.",
  },
  {
    pattern: /\b(detailed)\b/i,
    word: "detailed",
    suggestion: "step-by-step with concrete examples and edge cases",
    reason: "Specifying what kind of depth prevents bloated filler.",
  },
  {
    pattern: /\b(iyi|güzel)\b/i,
    word: "iyi / güzel",
    suggestion: "somut kalite ölçütü (ör. ölçülebilir, net, uygulanabilir)",
    reason: "Öznel sıfatlar modelin neyi optimize edeceğini belirsiz bırakır.",
  },
];

function classifyHeading(heading: string): XRaySection["tag"] {
  const h = heading.toLowerCase();
  if (/role|rol|kimlik|persona|identity/.test(h)) return "Role";
  if (/dna|modifier|lens|boost/.test(h)) return "DNA";
  if (/context|bağlam|code|kod|source|kaynak|brief|özet/.test(h)) return "Context";
  if (/constraint|rule|kural|kısıt|guard|standard|standart|avoid/.test(h)) {
    return "Rules";
  }
  if (/output|format|deliverable|teslimat|çıktı|language|dil/.test(h)) {
    return "Format";
  }
  if (/task|objective|görev|analiz|problem|plan|hedef/.test(h)) return "Task";
  return "Prompt";
}

export function analyzePromptXRay(prompt: string): XRayAnalysis {
  const trimmed = prompt.trim();
  if (!trimmed) {
    return { sections: [], estimatedTokens: 0, weakWords: [] };
  }

  // Approximate token count (~1 token per 3.8 chars for English/mixed text)
  const estimatedTokens = Math.max(1, Math.round(trimmed.length / 3.8));

  // Parse markdown ### sections for clean visual anatomy
  const rawBlocks = trimmed.split(/\n(?=###?\s+)/);
  const sections: XRaySection[] = rawBlocks.map((block, idx) => {
    const lines = block.trim().split("\n");
    const first = lines[0] ?? "";
    if (/^###?\s+/.test(first)) {
      const heading = first.replace(/^###?\s+/, "").trim();
      const body = lines.slice(1).join("\n").trim();
      return {
        id: `sec-${idx}`,
        tag: classifyHeading(heading),
        heading,
        body,
      };
    }
    return {
      id: `sec-${idx}`,
      tag: trimmed.startsWith("/imagine") ? "Prompt" : "Task",
      body: block.trim(),
    };
  });

  const weakWords: WeakWordHit[] = [];
  for (const item of WEAK_WORD_MAP) {
    if (item.pattern.test(trimmed)) {
      weakWords.push({
        word: item.word,
        suggestion: item.suggestion,
        reason: item.reason,
      });
    }
  }

  return { sections, estimatedTokens, weakWords };
}

export interface CreativeAngle {
  id: "precision" | "contrarian" | "story";
  name: string;
  tagline: string;
  prompt: string;
}

export function buildThreeCreativeAngles(basePrompt: string): CreativeAngle[] {
  const clean = basePrompt.trim();
  if (!clean) return [];

  return [
    {
      id: "precision",
      name: "Precision Engineer",
      tagline: "Zero-fluff, structured, verifiable",
      prompt: `${clean}\n\n### Precision Lens\n- Strip all filler and introductory remarks.\n- Structure every point with concrete numbers, clear trade-offs, and verifiable steps.\n- End with a crisp 3-item execution checklist.`,
    },
    {
      id: "contrarian",
      name: "Contrarian / Red Team",
      tagline: "Challenge assumptions, find hidden angles",
      prompt: `${clean}\n\n### Contrarian Lens\n- Reject obvious, consensus advice—surface 2 non-obvious insights most people miss.\n- Explicitly stress-test the weakest assumption in this brief.\n- Take a clear, defensible stance instead of hedging.`,
    },
    {
      id: "story",
      name: "Human & Memorable",
      tagline: "Vivid analogies, sharp voice, high recall",
      prompt: `${clean}\n\n### Narrative Craft Lens\n- Open with a sharp hook or vivid analogy that makes the core idea instantly click.\n- Write in a crisp, natural human voice—ban corporate jargon and generic AI phrasing.\n- Close with one memorable takeaway line.`,
    },
  ];
}
