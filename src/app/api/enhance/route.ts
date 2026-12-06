import { connection, NextRequest, NextResponse } from "next/server";
import { AIProvider, CategoryId, EnhanceMode, OutputLanguage } from "@/lib/types";
import { consumeRateLimit } from "@/lib/rate-limit";
import { getClientIp, readSafeJsonBody, verifySameOrigin } from "@/lib/security";

interface EnhanceRequestBody {
  prompt?: unknown;
  category?: unknown;
  mode?: unknown;
  language?: unknown;
  provider?: unknown;
  apiKey?: unknown;
  model?: unknown;
}

const VALID_CATEGORIES = new Set<CategoryId>([
  "chat",
  "design",
  "coding",
  "image",
  "marketing",
  "community",
]);
const VALID_MODES = new Set<EnhanceMode>([
  "enrich",
  "concise",
  "translate_en",
  "system_prompt",
]);
const VALID_LANGUAGES = new Set<OutputLanguage>(["tr", "en", "both"]);
const VALID_PROVIDERS = new Set<AIProvider>(["gemini", "groq", "openrouter"]);
const SAFE_MODEL_REGEX = /^[a-zA-Z0-9._:/-]{2,80}$/;

function buildMetaSystemPrompt(
  category: CategoryId,
  mode: EnhanceMode,
  language: OutputLanguage
): string {
  const modeInstructions: Record<EnhanceMode, string> = {
    enrich:
      "Refine and enrich the prompt with sharper specificity, clearer structure, edge-case guardrails, and concrete output expectations without bloating it.",
    concise:
      "Compress the prompt into a razor-sharp, high-signal version with zero fluff while preserving every critical requirement and constraint.",
    translate_en:
      "Translate and optimize the prompt into idiomatic, high-performing English tailored for top-tier AI models (GPT, Claude, Gemini, Midjourney/Flux).",
    system_prompt:
      "Convert the prompt into a production-ready System Prompt with clear Identity, Core Directives, Reasoning Rules, Output Schema, and Refusal/Fallback boundaries.",
  };

  const langRule =
    mode === "translate_en" || language === "en"
      ? "Write the final enhanced prompt in English."
      : language === "both"
      ? "Write the final enhanced prompt primarily in Turkish with key technical terms preserved."
      : "Write the final enhanced prompt in clear, natural Turkish (keep image-model flags like --ar or technical coding terms in English where appropriate).";

  return [
    "You are PromptForge's Expert Prompt Engineer.",
    `Target Category: ${category}.`,
    `Optimization Mode: ${modeInstructions[mode]}`,
    langRule,
    "CRITICAL: Return ONLY the improved prompt text ready to copy-paste. Do NOT include introductory phrases or markdown code fences wrapping the whole response.",
  ].join("\n");
}

function localFallbackEnhance(
  prompt: string,
  category: CategoryId,
  mode: EnhanceMode
): string {
  const cleaned = prompt.trim();
  if (mode === "concise") {
    const compact = cleaned
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && !line.startsWith("###"))
      .join("\n");
    return `${compact}\n\n[Netlik Kuralı: Kısa, doğrudan ve uygulanabilir yanıt ver; gereksiz giriş yapma.]`;
  }

  if (mode === "system_prompt") {
    const roleLabel =
      category === "coding"
        ? "kıdemli bir yazılım mimarı"
        : category === "marketing"
        ? "kıdemli bir büyüme ve içerik stratejisti"
        : category === "image"
        ? "sanat yönetmeni ve görsel prompt mühendisi"
        : "alanında uzman bir yapay zeka danışmanı";

    return [
      "# SYSTEM PROMPT",
      "## Kimlik ve Uzmanlık",
      `Sen ${roleLabel} olarak çalışırsın.`,
      "",
      "## Ana Yönerge",
      cleaned,
      "",
      "## Çalışma Kuralları",
      "1. Belirsiz noktalarda varsayımlarını açıkça belirt, asla bilgi uydurma.",
      "2. Yanıtını taranabilir başlıklar ve somut örneklerle yapılandır.",
      "3. Her yanıtın sonunda bir sonraki en iyi adımı öner.",
    ].join("\n");
  }

  if (mode === "translate_en") {
    return [
      "### High-Precision AI Prompt",
      cleaned,
      "",
      "### Additional Guardrails",
      "- Respond in crisp, idiomatic English.",
      "- Prioritize actionable depth over generic filler.",
      "- Verify logical consistency before finalizing your output.",
    ].join("\n");
  }

  return [
    cleaned,
    "",
    "### Kalite ve Doğrulama Kontrolü",
    "- Yanıtı vermeden önce en kritik 2–3 kenar durumu gözden geçir.",
    "- Soyut teoriler yerine doğrudan uygulanabilir somut örnekler sun.",
    "- Gerektiğinde öncelik sırası (Yüksek / Orta / Düşük) belirt.",
  ].join("\n");
}

async function callGemini(
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string
): Promise<string> {
  const targetModel = SAFE_MODEL_REGEX.test(model) ? model : "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    targetModel
  )}:generateContent`;

  const res = await fetch(url, {
    method: "POST",
    signal: AbortSignal.timeout(25_000),
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: 0.5,
        maxOutputTokens: 2048,
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`Gemini isteği reddedildi (${res.status}). API anahtarını ve model adını kontrol et.`);
  }

  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = data.candidates?.[0]?.content?.parts
    ?.map((p) => p.text ?? "")
    .join("")
    .trim();

  if (!text) {
    throw new Error("Gemini boş yanıt döndürdü. Tekrar dene.");
  }
  return text;
}

async function callOpenAICompatible(
  endpoint: string,
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string,
  extraHeaders?: Record<string, string>
): Promise<string> {
  const res = await fetch(endpoint, {
    method: "POST",
    signal: AbortSignal.timeout(25_000),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      ...extraHeaders,
    },
    body: JSON.stringify({
      model,
      temperature: 0.5,
      max_tokens: 2048,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`AI sağlayıcı isteği reddetti (${res.status}). API anahtarını ve kotanı kontrol et.`);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) {
    throw new Error("Model boş yanıt döndürdü. Tekrar dene.");
  }
  return text;
}

export async function GET() {
  await connection();
  const defaultProvider: AIProvider | null = process.env.GROQ_API_KEY
    ? "groq"
    : process.env.GEMINI_API_KEY
    ? "gemini"
    : process.env.OPENROUTER_API_KEY
    ? "openrouter"
    : null;

  return NextResponse.json({
    serverConfigured: Boolean(defaultProvider),
    defaultProvider,
  });
}

export async function POST(req: NextRequest) {
  try {
    if (!verifySameOrigin(req)) {
      return NextResponse.json(
        { error: "Cross-origin requests are not allowed." },
        { status: 403 }
      );
    }

    const parsed = await readSafeJsonBody<EnhanceRequestBody>(req, 20_480);
    if (!parsed.ok) {
      return NextResponse.json(
        { error: parsed.error },
        { status: parsed.status }
      );
    }
    const body = parsed.data;
    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";

    if (!prompt) {
      return NextResponse.json(
        { error: "Geliştirilecek prompt boş olamaz." },
        { status: 400 }
      );
    }

    if (prompt.length > 6000) {
      return NextResponse.json(
        { error: "Prompt en fazla 6000 karakter olabilir." },
        { status: 422 }
      );
    }

    const category: CategoryId =
      typeof body.category === "string" &&
      VALID_CATEGORIES.has(body.category as CategoryId)
        ? (body.category as CategoryId)
        : "chat";

    const mode: EnhanceMode =
      typeof body.mode === "string" && VALID_MODES.has(body.mode as EnhanceMode)
        ? (body.mode as EnhanceMode)
        : "enrich";

    const language: OutputLanguage =
      typeof body.language === "string" &&
      VALID_LANGUAGES.has(body.language as OutputLanguage)
        ? (body.language as OutputLanguage)
        : "tr";

    const rawByok = typeof body.apiKey === "string" ? body.apiKey.trim() : "";
    const rawModel = typeof body.model === "string" ? body.model.trim() : "";
    const safeModel = SAFE_MODEL_REGEX.test(rawModel) ? rawModel : "";

    let provider: AIProvider | null = null;
    let apiKey = "";
    let usingServerKey = false;

    if (rawByok && rawByok.length <= 256) {
      provider =
        typeof body.provider === "string" &&
        VALID_PROVIDERS.has(body.provider as AIProvider)
          ? (body.provider as AIProvider)
          : "gemini";
      apiKey = rawByok;
    } else if (process.env.GEMINI_API_KEY) {
      provider = "gemini";
      apiKey = process.env.GEMINI_API_KEY;
      usingServerKey = true;
    } else if (process.env.GROQ_API_KEY) {
      provider = "groq";
      apiKey = process.env.GROQ_API_KEY;
      usingServerKey = true;
    } else if (process.env.OPENROUTER_API_KEY) {
      provider = "openrouter";
      apiKey = process.env.OPENROUTER_API_KEY;
      usingServerKey = true;
    }

    if (!provider || !apiKey) {
      const enhancedPrompt = localFallbackEnhance(prompt, category, mode);
      return NextResponse.json({
        enhancedPrompt,
        providerUsed: "local",
        needsKey: true,
        notice:
          "Yerel motorla güçlendirildi. Gerçek LLM iyileştirmesi için sağ üstten ücretsiz Gemini veya Groq anahtarı bağlayabilirsin.",
      });
    }

    if (usingServerKey) {
      const ip = getClientIp(req);
      const rl = await consumeRateLimit("enhance", ip, 15, 60);
      if (!rl.allowed) {
        return NextResponse.json(
          {
            error:
              "Rate limit reached for the free server tier. Wait 1 minute or add your own free key in Settings.",
          },
          { status: 429 }
        );
      }
    }

    const systemPrompt = buildMetaSystemPrompt(category, mode, language);
    let enhancedPrompt = "";
    let usedProvider: AIProvider = provider;

    if (usingServerKey) {
      const candidates: Array<{ p: AIProvider; key: string }> = [];
      if (process.env.GROQ_API_KEY?.trim()) {
        candidates.push({ p: "groq", key: process.env.GROQ_API_KEY.trim() });
      }
      if (process.env.GEMINI_API_KEY?.trim()) {
        candidates.push({ p: "gemini", key: process.env.GEMINI_API_KEY.trim() });
      }
      if (process.env.OPENROUTER_API_KEY?.trim()) {
        candidates.push({
          p: "openrouter",
          key: process.env.OPENROUTER_API_KEY.trim(),
        });
      }

      let lastErr: unknown = null;
      for (const cand of candidates) {
        try {
          if (cand.p === "groq") {
            enhancedPrompt = await callOpenAICompatible(
              "https://api.groq.com/openai/v1/chat/completions",
              cand.key,
              "openai/gpt-oss-120b",
              systemPrompt,
              prompt
            );
          } else if (cand.p === "gemini") {
            enhancedPrompt = await callGemini(
              cand.key,
              "gemini-2.5-flash",
              systemPrompt,
              prompt
            );
          } else {
            enhancedPrompt = await callOpenAICompatible(
              "https://openrouter.ai/api/v1/chat/completions",
              cand.key,
              "openrouter/free",
              systemPrompt,
              prompt,
              {
                "HTTP-Referer": "https://promptforge.local",
                "X-Title": "PromptForge Open Source",
              }
            );
          }
          usedProvider = cand.p;
          lastErr = null;
          break;
        } catch (err) {
          lastErr = err;
        }
      }

      if (lastErr && !enhancedPrompt) {
        throw lastErr;
      }
    } else if (provider === "gemini") {
      enhancedPrompt = await callGemini(
        apiKey,
        safeModel || "gemini-2.5-flash",
        systemPrompt,
        prompt
      );
    } else if (provider === "groq") {
      enhancedPrompt = await callOpenAICompatible(
        "https://api.groq.com/openai/v1/chat/completions",
        apiKey,
        safeModel || "openai/gpt-oss-120b",
        systemPrompt,
        prompt
      );
    } else {
      enhancedPrompt = await callOpenAICompatible(
        "https://openrouter.ai/api/v1/chat/completions",
        apiKey,
        safeModel || "openrouter/free",
        systemPrompt,
        prompt,
        {
          "HTTP-Referer": "https://promptforge.local",
          "X-Title": "PromptForge Open Source",
        }
      );
    }

    return NextResponse.json({
      enhancedPrompt,
      providerUsed: usedProvider,
      needsKey: false,
    });
  } catch (error) {
    const message =
      error instanceof Error && error.name === "TimeoutError"
        ? "AI sağlayıcı zaman aşımına uğradı. Lütfen tekrar dene."
        : error instanceof Error
        ? error.message
        : "AI iyileştirme sırasında bir hata oluştu. Lütfen tekrar dene.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
