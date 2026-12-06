"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Sparkles,
  Copy,
  Check,
  Bookmark,
  Download,
  RotateCcw,
  Settings2,
  History,
  Wand2,
  CheckCircle2,
  Loader2,
  ChevronDown,
  ArrowRight,
  X,
  LayoutGrid,
  PenLine,
  Link2,
  ExternalLink,
  AlertTriangle,
  Wrench,
  Plus,
  Search,
  LogIn,
} from "lucide-react";
import {
  BasePromptState,
  BYOKSettings,
  CategoryId,
  EnhanceMode,
  OutputLanguage,
  PromptTemplate,
  SavedPrompt,
} from "@/lib/types";
import {
  BUILTIN_TEMPLATES,
  CATEGORIES,
  DEFAULT_PROMPT_STATE,
  OPTIONS,
} from "@/lib/templates";
import {
  buildFinalPrompt,
  evaluatePromptQuality,
  extractVariableKeys,
} from "@/lib/prompt-engine";
import { getBoostersForCategory } from "@/lib/dna-blocks";
import { analyzePromptXRay, buildThreeCreativeAngles } from "@/lib/xray";
import { UILocale } from "@/lib/i18n";
import { SettingsModal } from "./SettingsModal";
import { HistoryDrawer } from "./HistoryDrawer";
import { TemplateLibrary } from "./TemplateLibrary";
import { AuthStatusInfo, CreateTemplateModal } from "./CreateTemplateModal";
import { CommandPalette } from "./CommandPalette";

const STORAGE_HISTORY_KEY = "promptforge_history_v1";
const STORAGE_BYOK_KEY = "promptforge_byok_v1";
const STORAGE_LOCALE_KEY = "promptforge_locale_v1";

const DEFAULT_BYOK: BYOKSettings = {
  provider: "gemini",
  apiKey: "",
  model: "gemini-2.5-flash",
};

const ENHANCE_MODES: Array<{ id: EnhanceMode; labelEn: string; labelTr: string }> = [
  { id: "enrich", labelEn: "Enrich & Sharpen", labelTr: "Detaylandır" },
  { id: "concise", labelEn: "Shorter & Clearer", labelTr: "Kısa & Net" },
  { id: "translate_en", labelEn: "Translate to English", labelTr: "İngilizceye Çevir" },
  { id: "system_prompt", labelEn: "Make System Prompt", labelTr: "Sistem Promptu Yap" },
];

type MainTab = "composer" | "templates";
type ToolPanel = "enhance" | "xray" | "angles";

interface SharePayload {
  c: CategoryId;
  t?: string;
  b?: string[];
  tpl?: string;
  v?: Record<string, string>;
}

function encodeSharePayload(payload: SharePayload): string {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeSharePayload(encoded: string): SharePayload | null {
  try {
    if (!encoded || encoded.length > 2400) return null;
    const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as SharePayload;
    if (
      !parsed ||
      !["chat", "design", "coding", "image", "marketing", "community"].includes(
        parsed.c
      )
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function PromptBuilder() {
  const [locale, setLocale] = useState<UILocale>("en");
  const [mainTab, setMainTab] = useState<MainTab>("composer");
  const [state, setState] = useState<BasePromptState>(DEFAULT_PROMPT_STATE);
  const [activeTemplate, setActiveTemplate] = useState<PromptTemplate | null>(
    null
  );
  const [variableValues, setVariableValues] = useState<Record<string, string>>(
    {}
  );
  const [boosterIds, setBoosterIds] = useState<string[]>(["no-fluff"]);

  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const [showTools, setShowTools] = useState(false);
  const [activeTool, setActiveTool] = useState<ToolPanel>("enhance");

  const [enhanceMode, setEnhanceMode] = useState<EnhanceMode>("enrich");
  const [enhancedOutput, setEnhancedOutput] = useState<string>("");
  const [showingEnhanced, setShowingEnhanced] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [enhanceNotice, setEnhanceNotice] = useState<string>("");
  const [enhanceError, setEnhanceError] = useState<string>("");

  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedAngleId, setCopiedAngleId] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [serverConfigured, setServerConfigured] = useState(false);

  const [byok, setByok] = useState<BYOKSettings>(DEFAULT_BYOK);
  const [history, setHistory] = useState<SavedPrompt[]>([]);
  const [communityTemplates, setCommunityTemplates] = useState<PromptTemplate[]>(
    []
  );
  const [authStatus, setAuthStatus] = useState<AuthStatusInfo>({
    googleConfigured: false,
    dbConfigured: false,
    signedIn: false,
    user: null,
  });

  const isTr = locale === "tr";

  const allTemplates = useMemo(
    () => [...communityTemplates, ...BUILTIN_TEMPLATES],
    [communityTemplates]
  );

  useEffect(() => {
    let active = true;

    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const rawLocale = localStorage.getItem(STORAGE_LOCALE_KEY);
        if (rawLocale === "en" || rawLocale === "tr") {
          setLocale(rawLocale);
        }
        const rawHistory = localStorage.getItem(STORAGE_HISTORY_KEY);
        if (rawHistory) {
          setHistory(JSON.parse(rawHistory) as SavedPrompt[]);
        }
        const rawByok = localStorage.getItem(STORAGE_BYOK_KEY);
        if (rawByok) {
          setByok(JSON.parse(rawByok) as BYOKSettings);
        }

        const hash = window.location.hash;
        if (hash.startsWith("#pf=")) {
          const payload = decodeSharePayload(hash.slice(4));
          if (payload) {
            if (payload.tpl) {
              const found = BUILTIN_TEMPLATES.find((x) => x.id === payload.tpl);
              if (found) {
                setActiveTemplate(found);
                setState((prev) => ({
                  ...prev,
                  ...found.values,
                  category: found.category,
                  topic: payload.t ?? "",
                }));
                if (payload.v) setVariableValues(payload.v);
              }
            } else {
              setState((prev) => ({
                ...prev,
                category: payload.c,
                topic: payload.t ?? "",
              }));
            }
            if (Array.isArray(payload.b)) {
              setBoosterIds(payload.b.slice(0, 4));
            }
          }
        }
      } catch {
        // ignore storage errors
      }
    });

    fetch("/api/enhance")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { serverConfigured?: boolean } | null) => {
        if (active && data?.serverConfigured) {
          setServerConfigured(true);
        }
      })
      .catch(() => {});

    fetch("/api/auth/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: AuthStatusInfo | null) => {
        if (active && data) setAuthStatus(data);
      })
      .catch(() => {});

    fetch("/api/community/templates")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { templates?: PromptTemplate[] } | null) => {
        if (active && Array.isArray(data?.templates)) {
          setCommunityTemplates(data.templates);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const handleChangeLocale = (next: UILocale) => {
    setLocale(next);
    try {
      localStorage.setItem(STORAGE_LOCALE_KEY, next);
    } catch {
      // ignore
    }
  };

  const categoryBoosters = useMemo(
    () => getBoostersForCategory(state.category),
    [state.category]
  );

  const generatedPrompt = useMemo(
    () =>
      buildFinalPrompt(
        state,
        activeTemplate ? activeTemplate.promptBlueprint : null,
        variableValues,
        boosterIds
      ),
    [state, activeTemplate, variableValues, boosterIds]
  );

  const quality = useMemo(
    () =>
      evaluatePromptQuality(
        state,
        generatedPrompt,
        activeTemplate ? activeTemplate.promptBlueprint : null,
        variableValues,
        boosterIds.length
      ),
    [state, generatedPrompt, activeTemplate, variableValues, boosterIds.length]
  );

  const xray = useMemo(() => analyzePromptXRay(generatedPrompt), [generatedPrompt]);
  const angles = useMemo(
    () => buildThreeCreativeAngles(generatedPrompt),
    [generatedPrompt]
  );

  const detectedVariables = useMemo(() => {
    if (activeTemplate) return activeTemplate.variables;
    const keys = extractVariableKeys(state.topic);
    return keys.map((key) => ({
      key,
      label: key.replace(/_/g, " "),
      placeholder: `Enter ${key.replace(/_/g, " ")}…`,
    }));
  }, [activeTemplate, state.topic]);

  const categoryStarters = useMemo(
    () => allTemplates.filter((t) => t.category === state.category).slice(0, 3),
    [allTemplates, state.category]
  );

  const displayedPrompt =
    showingEnhanced && enhancedOutput ? enhancedOutput : generatedPrompt;

  const updateField = <K extends keyof BasePromptState>(
    key: K,
    value: BasePromptState[K]
  ) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const handleSelectCategory = (category: CategoryId) => {
    setState((prev) => ({ ...prev, category }));
    if (activeTemplate && activeTemplate.category !== category) {
      setActiveTemplate(null);
      setVariableValues({});
    }
    const allowed = new Set(getBoostersForCategory(category).map((b) => b.id));
    setBoosterIds((prev) => prev.filter((id) => allowed.has(id)));
    setShowingEnhanced(false);
    setEnhanceError("");
    setEnhanceNotice("");
  };

  const handleToggleBooster = (id: string) => {
    setBoosterIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSelectTemplate = (template: PromptTemplate) => {
    setActiveTemplate(template);
    const defaults: Record<string, string> = {};
    for (const v of template.variables) {
      defaults[v.key] = v.defaultValue ?? "";
    }
    setVariableValues(defaults);
    setState((prev) => ({
      ...DEFAULT_PROMPT_STATE,
      ...template.values,
      category: template.category,
      language: template.values.language ?? prev.language,
      topic: "",
    }));
    const allowed = new Set(
      getBoostersForCategory(template.category).map((b) => b.id)
    );
    setBoosterIds((prev) => prev.filter((id) => allowed.has(id)));
    setEnhancedOutput("");
    setShowingEnhanced(false);
    setEnhanceError("");
    setEnhanceNotice("");
    setShowMoreOptions(false);
    setMainTab("composer");
  };

  const handlePublishedCommunityTemplate = (template: PromptTemplate) => {
    setCommunityTemplates((prev) => [template, ...prev]);
    handleSelectTemplate(template);
    showToast(
      isTr
        ? "Şablon güvenlik taramasından geçti ve yayınlandı."
        : "Blueprint passed safety review and is live in Community."
    );
  };

  const handleTemplateQuarantined = (id: string) => {
    setCommunityTemplates((prev) => prev.filter((t) => t.id !== id));
    if (activeTemplate?.id === id) {
      setActiveTemplate(null);
      setVariableValues({});
    }
  };

  const handleReset = () => {
    setActiveTemplate(null);
    setVariableValues({});
    setBoosterIds([]);
    setState((prev) => ({
      ...DEFAULT_PROMPT_STATE,
      category: prev.category,
    }));
    setEnhancedOutput("");
    setShowingEnhanced(false);
    setEnhanceError("");
    setEnhanceNotice("");
    if (window.location.hash.startsWith("#pf=")) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  const handleSaveByok = (next: BYOKSettings) => {
    setByok(next);
    try {
      localStorage.setItem(STORAGE_BYOK_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleEnhance = async () => {
    const sourcePrompt = generatedPrompt.trim();
    if (!sourcePrompt) return;

    setIsEnhancing(true);
    setEnhanceError("");
    setEnhanceNotice("");

    try {
      const res = await fetch("/api/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: sourcePrompt,
          category: state.category,
          mode: enhanceMode,
          language: state.language,
          provider: byok.apiKey ? byok.provider : undefined,
          apiKey: byok.apiKey || undefined,
          model: byok.apiKey ? byok.model : undefined,
        }),
      });

      const data = (await res.json()) as {
        enhancedPrompt?: string;
        notice?: string;
        error?: string;
      };

      if (!res.ok) {
        setEnhanceError(data.error || "Enhancement failed. Please try again.");
        return;
      }

      if (data.enhancedPrompt) {
        setEnhancedOutput(data.enhancedPrompt);
        setShowingEnhanced(true);
        if (data.notice) {
          setEnhanceNotice(
            isTr
              ? data.notice
              : "Enhanced locally ($0). Add a free Gemini or Groq key in Settings for live LLM refinement."
          );
        }
      }
    } catch {
      setEnhanceError("Could not reach the server. Check your connection.");
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleCopy = async () => {
    if (!displayedPrompt) return;
    await navigator.clipboard.writeText(displayedPrompt);
    setCopied(true);
    showToast(isTr ? "Prompt panoya kopyalandı." : "Prompt copied to clipboard.");
    setTimeout(() => setCopied(false), 1600);
  };

  const copyShortcutRef = useRef<() => void>(() => {});
  useEffect(() => {
    copyShortcutRef.current = () => {
      if (!commandOpen && !settingsOpen && !historyOpen && !createModalOpen) {
        void handleCopy();
      }
    };
  });

  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((v) => !v);
      } else if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        copyShortcutRef.current();
      }
    };
    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, []);

  const handleShareLink = async () => {
    if (!generatedPrompt) return;
    const payload: SharePayload = {
      c: state.category,
      t: state.topic.trim() || undefined,
      b: boosterIds.length > 0 ? boosterIds : undefined,
      tpl: activeTemplate?.id,
      v:
        activeTemplate && Object.keys(variableValues).length > 0
          ? variableValues
          : undefined,
    };
    const encoded = encodeSharePayload(payload);
    const url = `${window.location.origin}${window.location.pathname}#pf=${encoded}`;
    window.history.replaceState(null, "", `#pf=${encoded}`);
    await navigator.clipboard.writeText(url);
    setLinkCopied(true);
    showToast(
      isTr
        ? "Paylaşılabilir link kopyalandı."
        : "Shareable link copied—anyone can open this setup."
    );
    setTimeout(() => setLinkCopied(false), 1800);
  };

  const handleOpenInAI = async (target: "chatgpt" | "claude" | "perplexity") => {
    if (!displayedPrompt) return;
    await navigator.clipboard.writeText(displayedPrompt);
    const q = encodeURIComponent(displayedPrompt.slice(0, 1800));
    const url =
      target === "chatgpt"
        ? `https://chatgpt.com/?q=${q}`
        : target === "perplexity"
        ? `https://www.perplexity.ai/search?q=${q}`
        : `https://claude.ai/new?q=${q}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSaveHistory = () => {
    if (!displayedPrompt) return;
    const title =
      activeTemplate?.title ||
      state.topic.trim().slice(0, 56) ||
      `${CATEGORIES.find((c) => c.id === state.category)?.shortName ?? "AI"} Prompt`;

    const nextItem: SavedPrompt = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      category: state.category,
      prompt: displayedPrompt,
      createdAt: new Date().toISOString(),
      enhanced: showingEnhanced && Boolean(enhancedOutput),
    };

    const updated = [nextItem, ...history].slice(0, 50);
    setHistory(updated);
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
    setSavedToast(true);
    showToast(isTr ? "Kayıtlı geçmişine eklendi." : "Saved to your prompt vault.");
    setTimeout(() => setSavedToast(false), 1600);
  };

  const handleDeleteHistory = (id: string) => {
    const updated = history.filter((i) => i.id !== id);
    setHistory(updated);
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleToggleFavorite = (id: string) => {
    const updated = history.map((i) =>
      i.id === id ? { ...i, isFavorite: !i.isFavorite } : i
    );
    setHistory(updated);
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleUseHistoryPrompt = (item: SavedPrompt) => {
    setActiveTemplate(null);
    setVariableValues({});
    setState((prev) => ({
      ...prev,
      category: item.category,
      topic: item.title,
    }));
    setEnhancedOutput(item.prompt);
    setShowingEnhanced(true);
    setMainTab("composer");
  };

  const handleDownloadMd = () => {
    if (!displayedPrompt) return;
    const blob = new Blob([`${displayedPrompt}\n`], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `promptforge-${state.category}-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const hasLiveAI = Boolean(byok.apiKey || serverConfigured);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      {/* Ultra-Minimal Top Bar: Brand | Create & Templates | Saved & Settings */}
      <header className="sticky top-0 z-30 border-b border-[#23252a] bg-[#08090a]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:h-14 sm:flex-nowrap sm:px-6 sm:py-0">
          <button
            type="button"
            onClick={() => setMainTab("composer")}
            className="order-1 flex items-center gap-2 rounded-lg py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#34343a] bg-[#141516] text-[#f7f8f8]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span
              translate="no"
              className="text-sm font-semibold tracking-tight text-[#f7f8f8]"
            >
              PromptForge
            </span>
          </button>

          <nav
            aria-label="Primary navigation"
            className="order-3 grid w-full grid-cols-2 items-center gap-1 rounded-full border border-[#23252a] bg-[#0f1011] p-1 sm:order-2 sm:flex sm:w-auto"
          >
            <button
              type="button"
              onClick={() => setMainTab("composer")}
              aria-current={mainTab === "composer" ? "page" : undefined}
              className={`inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-full px-4 text-xs font-medium transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70 sm:min-h-[32px] ${
                mainTab === "composer"
                  ? "bg-[#18191a] text-[#f7f8f8]"
                  : "text-[#8a8f98] hover:text-[#f7f8f8]"
              }`}
            >
              <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
              {isTr ? "Oluştur" : "Create"}
            </button>
            <button
              type="button"
              onClick={() => setMainTab("templates")}
              aria-current={mainTab === "templates" ? "page" : undefined}
              className={`inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-full px-4 text-xs font-medium transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70 sm:min-h-[32px] ${
                mainTab === "templates"
                  ? "bg-[#18191a] text-[#f7f8f8]"
                  : "text-[#8a8f98] hover:text-[#f7f8f8]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              {isTr ? "Şablonlar" : "Templates"}
              <span className="tabular-nums text-[11px] text-[#62666d]">
                {allTemplates.length}
              </span>
            </button>
          </nav>

          <div className="order-2 flex shrink-0 items-center gap-1.5 sm:order-3">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label={isTr ? "Hızlı arama (Ctrl+K)" : "Quick search (Cmd+K)"}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#23252a] bg-[#0f1011] px-2.5 text-xs font-medium text-[#8a8f98] transition-[background-color,border-color,color] duration-150 hover:border-[#34343a] hover:bg-[#141516] hover:text-[#f7f8f8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <kbd className="hidden rounded border border-[#23252a] bg-[#08090a] px-1 py-0.5 font-mono text-[10px] text-[#62666d] md:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setHistoryOpen(true)}
              aria-label={isTr ? "Kayıtlı promptlar" : "Saved prompts"}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#23252a] bg-[#0f1011] px-2.5 text-xs font-medium text-[#d0d6e0] transition-[background-color,border-color] duration-150 hover:border-[#34343a] hover:bg-[#141516] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70"
            >
              <History className="h-3.5 w-3.5 text-[#8a8f98]" aria-hidden="true" />
              <span className="hidden sm:inline">
                {isTr ? "Kayıtlı" : "Saved"}
              </span>
              {history.length > 0 && (
                <span className="tabular-nums text-[11px] text-[#8a8f98]">
                  {history.length}
                </span>
              )}
            </button>

            {authStatus.googleConfigured && !authStatus.signedIn && (
              <Link
                href="/signin"
                className="hidden min-h-[36px] items-center gap-1.5 rounded-lg border border-[#34343a] bg-[#141516] px-2.5 text-xs font-medium text-[#f7f8f8] transition-[background-color,border-color] duration-150 hover:border-[#62666d] hover:bg-[#18191a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70 md:inline-flex"
              >
                <LogIn className="h-3.5 w-3.5 text-[#8a8f98]" aria-hidden="true" />
                <span>{isTr ? "Giriş" : "Sign in"}</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label={isTr ? "Ayarlar ve Dil" : "Settings and Language"}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#23252a] bg-[#0f1011] px-2.5 text-xs font-medium text-[#d0d6e0] transition-[background-color,border-color] duration-150 hover:border-[#34343a] hover:bg-[#141516] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  authStatus.signedIn || hasLiveAI
                    ? "bg-[#27a644]"
                    : "bg-[#62666d]"
                }`}
                aria-hidden="true"
              />
              <Settings2 className="h-3.5 w-3.5 text-[#8a8f98]" aria-hidden="true" />
              <span className="hidden max-w-[110px] truncate sm:inline">
                {authStatus.signedIn && authStatus.user
                  ? authStatus.user.name.split(" ")[0]
                  : isTr
                  ? "Ayarlar"
                  : "Settings"}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:py-8"
      >
        {mainTab === "templates" ? (
          <TemplateLibrary
            locale={locale}
            templates={allTemplates}
            authStatus={authStatus}
            initialCategory="all"
            onSelectTemplate={handleSelectTemplate}
            onOpenCreateModal={() => setCreateModalOpen(true)}
            onTemplateQuarantined={handleTemplateQuarantined}
          />
        ) : (
          <div className="pf-enter-up space-y-6">
            {/* Welcoming 2-line Studio Intro */}
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#23252a] pb-5">
              <div>
                <h1 className="text-balance text-xl font-semibold tracking-tight text-[#f7f8f8] sm:text-2xl">
                  {isTr
                    ? "Ham fikirleri net AI promptlarına dönüştür."
                    : "Turn rough ideas into zero-ambiguity AI prompts."}
                </h1>
                <p className="mt-1 text-xs text-[#8a8f98] sm:text-sm">
                  {isTr
                    ? "Kısa bir hedef yaz veya 105 uzman şablondan birini seç — kopyalayıp anında kullan."
                    : "Write a plain goal or pick from 105 engineered blueprints—copy and run in seconds."}
                </p>
              </div>
              {!displayedPrompt && categoryStarters[0] && (
                <button
                  type="button"
                  onClick={() => handleSelectTemplate(categoryStarters[0])}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#34343a] bg-[#141516] px-3.5 text-xs font-medium text-[#f7f8f8] transition-[background-color,border-color,transform] duration-150 hover:border-[#62666d] hover:bg-[#18191a] active:scale-[0.98]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#27a644]" aria-hidden="true" />
                  {isTr ? "Örnek Şablon Dene" : "Try an Example"}
                </button>
              )}
            </div>

            {/* Calm Category Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                className="flex flex-wrap items-center gap-1"
                role="tablist"
                aria-label="Prompt categories"
              >
                {CATEGORIES.map((cat) => {
                  const active = state.category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectCategory(cat.id)}
                      className={`min-h-[36px] rounded-lg px-3 text-[13px] font-medium transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70 ${
                        active
                          ? "bg-[#141516] text-[#f7f8f8] ring-1 ring-[#23252a]"
                          : "text-[#8a8f98] hover:text-[#f7f8f8]"
                      }`}
                    >
                      {isTr ? cat.shortNameTr : cat.shortName}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                {state.category === "community" && (
                  <button
                    type="button"
                    onClick={() => setCreateModalOpen(true)}
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#34343a] bg-[#141516] px-2.5 text-xs font-medium text-[#f7f8f8] transition-[background-color] duration-150 hover:bg-[#18191a]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    {isTr ? "Şablon Ekle" : "Add Template"}
                  </button>
                )}
                {(state.topic || activeTemplate) && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[34px] items-center gap-1 text-xs text-[#8a8f98] hover:text-[#f7f8f8]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    {isTr ? "Temizle" : "Clear"}
                  </button>
                )}
              </div>
            </div>

            {/* Calm 2-Column Workspace */}
            <div className="grid items-start gap-6 lg:grid-cols-12">
              {/* LEFT: Clean Input + 4 Self-Explanatory Boosters */}
              <div className="pf-surface min-w-0 divide-y divide-[#23252a] rounded-xl border border-[#23252a] bg-[#0f1011] lg:col-span-6">
                {activeTemplate && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-t-xl bg-[#141516] px-5 py-3.5">
                    <div className="min-w-0">
                      <span className="text-[11px] text-[#8a8f98]">
                        {activeTemplate.technique}
                        {activeTemplate.author ? ` · ${activeTemplate.author}` : ""}
                      </span>
                      <p className="truncate text-sm font-medium text-[#f7f8f8]">
                        {activeTemplate.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTemplate(null);
                        setVariableValues({});
                      }}
                      className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-lg border border-[#23252a] bg-[#0f1011] px-2.5 text-xs text-[#8a8f98] hover:text-[#f7f8f8]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      {isTr ? "Kaldır" : "Detach"}
                    </button>
                  </div>
                )}

                {/* Dynamic {{variable}} Fill-in Fields */}
                {detectedVariables.length > 0 && (
                  <div className="space-y-3.5 p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#d0d6e0]">
                        {isTr ? "Şablon Alanları" : "Fill in the details"}
                      </span>
                      <span className="text-[11px] tabular-nums text-[#62666d]">
                        {detectedVariables.length} {isTr ? "alan" : "fields"}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {detectedVariables.map((v) => {
                        const val = variableValues[v.key] ?? "";
                        const isLong = val.length > 75;
                        return (
                          <div key={v.key}>
                            <label
                              htmlFor={`var-${v.key}`}
                              className="mb-1.5 block text-xs font-medium text-[#8a8f98]"
                            >
                              {v.label}
                            </label>
                            {isLong ? (
                              <textarea
                                id={`var-${v.key}`}
                                name={v.key}
                                rows={3}
                                autoComplete="off"
                                value={val}
                                onChange={(e) =>
                                  setVariableValues((prev) => ({
                                    ...prev,
                                    [v.key]: e.target.value,
                                  }))
                                }
                                placeholder={v.placeholder}
                                className="w-full resize-y rounded-lg border border-[#23252a] bg-[#08090a] px-3 py-2.5 text-sm leading-relaxed text-[#f7f8f8] placeholder:text-[#62666d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/50"
                              />
                            ) : (
                              <input
                                id={`var-${v.key}`}
                                name={v.key}
                                type="text"
                                autoComplete="off"
                                value={val}
                                onChange={(e) =>
                                  setVariableValues((prev) => ({
                                    ...prev,
                                    [v.key]: e.target.value,
                                  }))
                                }
                                placeholder={v.placeholder}
                                className="min-h-[42px] w-full rounded-lg border border-[#23252a] bg-[#08090a] px-3 text-sm text-[#f7f8f8] placeholder:text-[#62666d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/50"
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Primary Calm Input */}
                <div className="p-5">
                  <label
                    htmlFor="prompt-topic"
                    className="block text-sm font-medium text-[#f7f8f8]"
                  >
                    {activeTemplate
                      ? isTr
                        ? "Ek Not (Opsiyonel)"
                        : "Extra notes (optional)"
                      : isTr
                      ? "Yapay zekadan ne istiyorsun?"
                      : "What do you want the AI to do?"}
                  </label>
                  <textarea
                    id="prompt-topic"
                    name="topic"
                    rows={activeTemplate ? 2 : 4}
                    autoComplete="off"
                    value={state.topic}
                    onChange={(e) => updateField("topic", e.target.value)}
                    placeholder={
                      activeTemplate
                        ? isTr
                          ? "Şablona eklemek istediğin özel bir kural varsa yaz…"
                          : "Add any custom constraints or extra context…"
                        : isTr
                        ? "Örn: 0$ bütçeli açık kaynak SaaS fikrim için 30 günlük büyüme planı çıkar…"
                        : "e.g., Design a calm dark-mode onboarding flow for an open-source AI tool…"
                    }
                    className="mt-2.5 w-full resize-y rounded-lg border border-[#23252a] bg-[#08090a] px-3.5 py-3 text-[15px] leading-relaxed text-[#f7f8f8] placeholder:text-[#62666d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/50"
                  />
                </div>

                {/* 4 Crystal-Clear, Self-Explanatory Quality Boosters */}
                <div className="p-5">
                  <span className="block text-xs font-medium text-[#d0d6e0]">
                    {isTr
                      ? "Kalite Güçlendiriciler (İsteğe bağlı)"
                      : "Quality Boosters (Optional)"}
                  </span>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {categoryBoosters.map((b) => {
                      const active = boosterIds.includes(b.id);
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => handleToggleBooster(b.id)}
                          aria-pressed={active}
                          className={`flex flex-col items-start rounded-lg border p-3 text-left transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70 ${
                            active
                              ? "border-[#f7f8f8]/60 bg-[#18191a]"
                              : "border-[#23252a] bg-[#08090a] hover:border-[#34343a] hover:bg-[#141516]/60"
                          }`}
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#f7f8f8]">
                              {isTr ? b.labelTr : b.labelEn}
                            </span>
                            <span
                              className={`h-2 w-2 rounded-full ${
                                active ? "bg-[#27a644]" : "bg-[#23252a]"
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                          <span className="mt-1 text-[11px] leading-snug text-[#8a8f98]">
                            {isTr ? b.descTr : b.descEn}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Collapsible More Options (Closed by Default — Zero Cockpit Feel) */}
                <div>
                  <button
                    type="button"
                    onClick={() => setShowMoreOptions((v) => !v)}
                    aria-expanded={showMoreOptions}
                    className="flex min-h-[46px] w-full items-center justify-between px-5 text-xs font-medium text-[#8a8f98] transition-colors duration-150 hover:text-[#f7f8f8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f7f8f8]/70"
                  >
                    <span>
                      {isTr
                        ? "Daha fazla ayar (Dil, Ton, Format, Rol)"
                        : "More options (Output language, Tone, Format, Role)"}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-150 ${
                        showMoreOptions ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {showMoreOptions && (
                    <div className="pf-panel-in grid gap-4 border-t border-[#23252a] p-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="out-lang"
                          className="mb-1.5 block text-xs font-medium text-[#8a8f98]"
                        >
                          {isTr ? "Çıktı Dili" : "Output Language"}
                        </label>
                        <select
                          id="out-lang"
                          name="language"
                          value={state.language}
                          onChange={(e) =>
                            updateField(
                              "language",
                              e.target.value as OutputLanguage
                            )
                          }
                          className="min-h-[40px] w-full rounded-lg border border-[#23252a] bg-[#08090a] px-3 text-sm text-[#f7f8f8]"
                        >
                          <option value="en">English</option>
                          <option value="tr">Türkçe</option>
                          <option value="both">English + Türkçe</option>
                        </select>
                      </div>

                      {state.category === "design" ? (
                        <div>
                          <label
                            htmlFor="design-surface"
                            className="mb-1.5 block text-xs font-medium text-[#8a8f98]"
                          >
                            Design Surface
                          </label>
                          <select
                            id="design-surface"
                            name="designSurface"
                            value={state.designSurface}
                            onChange={(e) =>
                              updateField("designSurface", e.target.value)
                            }
                            className="min-h-[40px] w-full rounded-lg border border-[#23252a] bg-[#08090a] px-3 text-sm text-[#f7f8f8]"
                          >
                            {OPTIONS.designSurfaces.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      ) : state.category === "image" ? (
                        <div>
                          <label
                            htmlFor="img-ratio"
                            className="mb-1.5 block text-xs font-medium text-[#8a8f98]"
                          >
                            Aspect Ratio
                          </label>
                          <select
                            id="img-ratio"
                            name="aspectRatio"
                            value={state.aspectRatio}
                            onChange={(e) =>
                              updateField("aspectRatio", e.target.value)
                            }
                            className="min-h-[40px] w-full rounded-lg border border-[#23252a] bg-[#08090a] px-3 font-mono text-sm text-[#f7f8f8]"
                          >
                            {OPTIONS.aspectRatios.map((ar) => (
                              <option key={ar} value={ar}>
                                {ar}
                              </option>
                            ))}
                          </select>
                        </div>
                      ) : state.category === "coding" ? (
                        <div>
                          <label
                            htmlFor="code-stack"
                            className="mb-1.5 block text-xs font-medium text-[#8a8f98]"
                          >
                            Tech Stack
                          </label>
                          <input
                            id="code-stack"
                            name="techStack"
                            type="text"
                            autoComplete="off"
                            spellCheck={false}
                            value={state.techStack}
                            onChange={(e) =>
                              updateField("techStack", e.target.value)
                            }
                            className="min-h-[40px] w-full rounded-lg border border-[#23252a] bg-[#08090a] px-3 text-sm text-[#f7f8f8]"
                          />
                        </div>
                      ) : (
                        <div>
                          <label
                            htmlFor="chat-format"
                            className="mb-1.5 block text-xs font-medium text-[#8a8f98]"
                          >
                            Output Format
                          </label>
                          <select
                            id="chat-format"
                            name="format"
                            value={state.format}
                            onChange={(e) =>
                              updateField("format", e.target.value)
                            }
                            className="min-h-[40px] w-full rounded-lg border border-[#23252a] bg-[#08090a] px-3 text-sm text-[#f7f8f8]"
                          >
                            {OPTIONS.formats.map((f) => (
                              <option key={f} value={f}>
                                {f}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="custom-role"
                          className="mb-1.5 block text-xs font-medium text-[#8a8f98]"
                        >
                          {isTr ? "Uzman Rolü" : "Expert Role"}
                        </label>
                        <input
                          id="custom-role"
                          name="role"
                          type="text"
                          autoComplete="off"
                          value={state.role}
                          onChange={(e) => updateField("role", e.target.value)}
                          className="min-h-[40px] w-full rounded-lg border border-[#23252a] bg-[#08090a] px-3 text-sm text-[#f7f8f8]"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT: Calm Output + Quiet Collapsible Tools */}
              <div className="min-w-0 lg:sticky lg:top-20 lg:col-span-6">
                <div className="pf-surface divide-y divide-[#23252a] rounded-xl border border-[#23252a] bg-[#0f1011]">
                  {/* Output Header: 1 Clear Primary Button + 2 Quiet Icons */}
                  <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-semibold text-[#f7f8f8]">
                        {showingEnhanced
                          ? isTr
                            ? "Geliştirilmiş Prompt"
                            : "Enhanced Prompt"
                          : isTr
                          ? "Prompt Çıktısı"
                          : "Your Prompt"}
                      </span>
                      {displayedPrompt && (
                        <span className="font-mono text-[11px] tabular-nums text-[#62666d]">
                          ~{xray.estimatedTokens} tok · {quality.score}/100
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {enhancedOutput && (
                        <button
                          type="button"
                          onClick={() => setShowingEnhanced((v) => !v)}
                          className="min-h-[34px] rounded-lg border border-[#23252a] bg-[#08090a] px-2.5 text-[11px] font-medium text-[#d0d6e0] hover:bg-[#141516]"
                        >
                          {showingEnhanced
                            ? isTr
                              ? "Orijinal"
                              : "Original"
                            : "AI"}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleShareLink}
                        disabled={!generatedPrompt}
                        aria-label="Copy shareable link"
                        title={linkCopied ? "Link Copied" : "Share Link"}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#23252a] bg-[#08090a] text-[#d0d6e0] transition-[background-color] duration-150 hover:bg-[#141516] disabled:opacity-40"
                      >
                        {linkCopied ? (
                          <Check
                            className="h-4 w-4 text-[#27a644]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Link2 className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveHistory}
                        disabled={!displayedPrompt}
                        aria-label="Save prompt"
                        title={savedToast ? "Saved" : "Save"}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#23252a] bg-[#08090a] text-[#d0d6e0] transition-[background-color] duration-150 hover:bg-[#141516] disabled:opacity-40"
                      >
                        {savedToast ? (
                          <Check
                            className="h-4 w-4 text-[#27a644]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Bookmark className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleCopy}
                        disabled={!displayedPrompt}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#f7f8f8] px-3.5 text-xs font-semibold text-[#08090a] transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] disabled:opacity-40"
                      >
                        {copied ? (
                          <>
                            <Check
                              className="h-3.5 w-3.5 text-[#27a644]"
                              aria-hidden="true"
                            />
                            {isTr ? "Kopyalandı" : "Copied"}
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            {isTr ? "Kopyala" : "Copy Prompt"}
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Clean Prompt Preview or Starter List */}
                  <div className="p-5">
                    {displayedPrompt ? (
                      <>
                        <label htmlFor="live-prompt-output" className="sr-only">
                          Generated prompt
                        </label>
                        <textarea
                          id="live-prompt-output"
                          rows={13}
                          value={displayedPrompt}
                          onChange={(e) => {
                            if (showingEnhanced) {
                              setEnhancedOutput(e.target.value);
                            }
                          }}
                          readOnly={!showingEnhanced}
                          className="w-full resize-y rounded-lg border border-[#23252a] bg-[#08090a] p-4 font-mono text-[13px] leading-relaxed text-[#d0d6e0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/50"
                        />

                        {linkCopied && (
                          <p
                            aria-live="polite"
                            className="mt-2.5 text-xs text-[#27a644]"
                          >
                            {isTr
                              ? "Paylaşılabilir link kopyalandı."
                              : "Shareable link copied—anyone can open this exact setup."}
                          </p>
                        )}
                      </>
                    ) : (
                      <div className="space-y-4 py-2">
                        <div>
                          <p className="text-sm font-medium text-[#f7f8f8]">
                            {isTr
                              ? "Hızlı başlangıç şablonları"
                              : "Pick a detailed blueprint to start"}
                          </p>
                          <p className="mt-1 text-xs text-[#8a8f98]">
                            {isTr
                              ? "Soldan kendi konunu yaz veya bu kategoriden bir şablon seç:"
                              : "Write your own request on the left, or load one of our zero-ambiguity blueprints:"}
                          </p>
                        </div>
                        <div className="divide-y divide-[#23252a] rounded-lg border border-[#23252a] bg-[#08090a]">
                          {categoryStarters.map((tpl) => (
                            <button
                              key={tpl.id}
                              type="button"
                              onClick={() => handleSelectTemplate(tpl)}
                              className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition-[background-color] duration-150 hover:bg-[#141516]"
                            >
                              <div className="min-w-0">
                                <span className="block truncate text-xs font-medium text-[#f7f8f8]">
                                  {tpl.title}
                                </span>
                                <span className="block truncate text-[11px] text-[#62666d]">
                                  {tpl.description}
                                </span>
                              </div>
                              <ArrowRight
                                className="h-3.5 w-3.5 shrink-0 text-[#62666d]"
                                aria-hidden="true"
                              />
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => setMainTab("templates")}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#d0d6e0] hover:text-[#f7f8f8]"
                        >
                          {isTr
                            ? `Tüm ${allTemplates.length} şablona göz at`
                            : `Explore all ${allTemplates.length} blueprints`}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Quiet Expandable Tools Drawer (Keeps main screen calm!) */}
                  {displayedPrompt && (
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowTools((v) => !v)}
                        aria-expanded={showTools}
                        className="flex min-h-[46px] w-full items-center justify-between px-5 text-xs font-medium text-[#8a8f98] transition-colors duration-150 hover:text-[#f7f8f8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f7f8f8]/70"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                          {isTr
                            ? "Araçlar (AI ile Güçlendir, X-Ray, 3 Açı, ChatGPT'de Aç)"
                            : "Tools (Enhance with AI, X-Ray Check, 3 Angles, Open in AI)"}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-150 ${
                            showTools ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {showTools && (
                        <div className="pf-panel-in space-y-4 border-t border-[#23252a] p-5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="inline-flex rounded-lg border border-[#23252a] bg-[#08090a] p-0.5">
                              {(
                                [
                                  {
                                    id: "enhance",
                                    label: isTr ? "AI Güçlendir" : "AI Enhance",
                                  },
                                  { id: "xray", label: "X-Ray" },
                                  {
                                    id: "angles",
                                    label: isTr ? "3 Açı" : "3 Angles",
                                  },
                                ] as const
                              ).map((tab) => (
                                <button
                                  key={tab.id}
                                  type="button"
                                  onClick={() => setActiveTool(tab.id)}
                                  className={`min-h-[30px] rounded-md px-3 text-xs font-medium transition-[background-color,color] duration-150 ${
                                    activeTool === tab.id
                                      ? "bg-[#18191a] text-[#f7f8f8]"
                                      : "text-[#8a8f98] hover:text-[#d0d6e0]"
                                  }`}
                                >
                                  {tab.label}
                                </button>
                              ))}
                            </div>

                            <button
                              type="button"
                              onClick={handleDownloadMd}
                              className="inline-flex min-h-[30px] items-center gap-1 text-[11px] text-[#8a8f98] hover:text-[#f7f8f8]"
                            >
                              <Download className="h-3 w-3" aria-hidden="true" />
                              .md
                            </button>
                          </div>

                          {activeTool === "enhance" && (
                            <div className="space-y-3">
                              <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
                                <label
                                  htmlFor="enhance-mode-select"
                                  className="sr-only"
                                >
                                  Enhancement mode
                                </label>
                                <select
                                  id="enhance-mode-select"
                                  value={enhanceMode}
                                  onChange={(e) =>
                                    setEnhanceMode(e.target.value as EnhanceMode)
                                  }
                                  className="min-h-[40px] min-w-[140px] flex-1 rounded-lg border border-[#23252a] bg-[#08090a] px-3 text-xs text-[#d0d6e0]"
                                >
                                  {ENHANCE_MODES.map((m) => (
                                    <option key={m.id} value={m.id}>
                                      {isTr ? m.labelTr : m.labelEn}
                                    </option>
                                  ))}
                                </select>
                                <button
                                  type="button"
                                  onClick={handleEnhance}
                                  disabled={isEnhancing}
                                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#34343a] bg-[#141516] px-4 text-xs font-medium text-[#f7f8f8] hover:bg-[#18191a] disabled:opacity-40"
                                >
                                  {isEnhancing ? (
                                    <>
                                      <Loader2
                                        className="h-3.5 w-3.5 animate-spin"
                                        aria-hidden="true"
                                      />
                                      {isTr ? "Çalışıyor…" : "Enhancing…"}
                                    </>
                                  ) : (
                                    <>
                                      <Wand2
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                      />
                                      {isTr ? "Güçlendir" : "Enhance"}
                                    </>
                                  )}
                                </button>
                              </div>

                              {enhanceError && (
                                <p className="text-xs text-rose-300">
                                  {enhanceError}
                                </p>
                              )}
                              {enhanceNotice && (
                                <p className="text-xs text-[#8a8f98]">
                                  {enhanceNotice}{" "}
                                  <button
                                    type="button"
                                    onClick={() => setSettingsOpen(true)}
                                    className="font-medium text-[#f7f8f8] underline"
                                  >
                                    {isTr ? "Ayarlar" : "Settings"}
                                  </button>
                                </p>
                              )}
                            </div>
                          )}

                          {activeTool === "xray" && (
                            <div className="space-y-2.5">
                              <div className="rounded-lg border border-[#23252a] bg-[#08090a] p-3">
                                <div className="flex items-center justify-between text-xs">
                                  <span className="font-medium text-[#f7f8f8]">
                                    {isTr
                                      ? "Zayıf Kelime Kontrolü"
                                      : "Weak-Word Check"}
                                  </span>
                                  <span className="font-mono text-[11px] tabular-nums text-[#8a8f98]">
                                    {xray.sections.length} sections · ~
                                    {xray.estimatedTokens} tokens
                                  </span>
                                </div>
                                {xray.weakWords.length === 0 ? (
                                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#27a644]">
                                    <CheckCircle2
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    {isTr
                                      ? "Keskin ifade — muğlak kelime bulunmadı."
                                      : "Sharp wording—zero vague filler detected."}
                                  </p>
                                ) : (
                                  <ul className="mt-2 space-y-1.5">
                                    {xray.weakWords.map((hit) => (
                                      <li
                                        key={hit.word}
                                        className="flex items-start gap-2 text-[11px] text-[#8a8f98]"
                                      >
                                        <AlertTriangle
                                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400"
                                          aria-hidden="true"
                                        />
                                        <span>
                                          <strong className="text-[#f7f8f8]">
                                            &ldquo;{hit.word}&rdquo;
                                          </strong>{" "}
                                          → {hit.suggestion}
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            </div>
                          )}

                          {activeTool === "angles" && (
                            <div className="space-y-2">
                              {angles.map((ang) => (
                                <div
                                  key={ang.id}
                                  className="flex items-center justify-between gap-3 rounded-lg border border-[#23252a] bg-[#08090a] px-3.5 py-2.5"
                                >
                                  <div className="min-w-0">
                                    <p className="text-xs font-medium text-[#f7f8f8]">
                                      {ang.name}
                                    </p>
                                    <p className="truncate text-[11px] text-[#8a8f98]">
                                      {ang.tagline}
                                    </p>
                                  </div>
                                  <div className="flex shrink-0 items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={async () => {
                                        await navigator.clipboard.writeText(
                                          ang.prompt
                                        );
                                        setCopiedAngleId(ang.id);
                                        setTimeout(
                                          () => setCopiedAngleId(null),
                                          1500
                                        );
                                      }}
                                      className="min-h-[30px] rounded-md border border-[#23252a] px-2.5 text-[11px] text-[#d0d6e0] hover:bg-[#141516]"
                                    >
                                      {copiedAngleId === ang.id
                                        ? isTr
                                          ? "Kopyalandı"
                                          : "Copied"
                                        : isTr
                                        ? "Kopyala"
                                        : "Copy"}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEnhancedOutput(ang.prompt);
                                        setShowingEnhanced(true);
                                      }}
                                      className="min-h-[30px] rounded-md bg-[#f7f8f8] px-2.5 text-[11px] font-semibold text-[#08090a] hover:bg-white"
                                    >
                                      {isTr ? "Kullan" : "Use"}
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* 1-Click Open in AI */}
                          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#23252a] pt-3">
                            <span className="text-[11px] text-[#62666d]">
                              {isTr ? "Doğrudan aç:" : "Open directly in:"}
                            </span>
                            <div className="flex flex-wrap items-center gap-1.5">
                              {(
                                [
                                  { id: "chatgpt", label: "ChatGPT" },
                                  { id: "claude", label: "Claude" },
                                  { id: "perplexity", label: "Perplexity" },
                                ] as const
                              ).map((target) => (
                                <button
                                  key={target.id}
                                  type="button"
                                  onClick={() => handleOpenInAI(target.id)}
                                  className="inline-flex min-h-[30px] items-center gap-1 rounded-md border border-[#23252a] bg-[#08090a] px-2.5 text-[11px] font-medium text-[#d0d6e0] hover:bg-[#141516]"
                                >
                                  <span translate="no">{target.label}</span>
                                  <ExternalLink
                                    className="h-2.5 w-2.5 text-[#62666d]"
                                    aria-hidden="true"
                                  />
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-[#23252a] py-4 text-xs text-[#62666d]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6">
          <span>
            <strong translate="no" className="font-medium text-[#8a8f98]">
              PromptForge
            </strong>{" "}
            · MIT Open Source · $0
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <span className="tabular-nums">
              {allTemplates.length} blueprints · 6 categories
            </span>
            <span aria-hidden="true">·</span>
            <Link
              href="/terms"
              className="text-[#8a8f98] transition-colors duration-150 hover:text-[#f7f8f8]"
            >
              {isTr ? "Kullanım Şartları" : "Terms"}
            </Link>
            <Link
              href="/privacy"
              className="text-[#8a8f98] transition-colors duration-150 hover:text-[#f7f8f8]"
            >
              {isTr ? "Gizlilik" : "Privacy"}
            </Link>
          </div>
        </div>
      </footer>

      <SettingsModal
        locale={locale}
        onChangeLocale={handleChangeLocale}
        authStatus={authStatus}
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={byok}
        serverConfigured={serverConfigured}
        onSave={handleSaveByok}
      />

      <HistoryDrawer
        locale={locale}
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        items={history}
        onDelete={handleDeleteHistory}
        onToggleFavorite={handleToggleFavorite}
        onUsePrompt={handleUseHistoryPrompt}
      />

      <CreateTemplateModal
        locale={locale}
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        authStatus={authStatus}
        onPublished={handlePublishedCommunityTemplate}
      />

      <CommandPalette
        open={commandOpen}
        locale={locale}
        templates={allTemplates}
        hasPrompt={Boolean(displayedPrompt)}
        onClose={() => setCommandOpen(false)}
        onSelectTemplate={handleSelectTemplate}
        onGoCreate={() => setMainTab("composer")}
        onGoTemplates={() => setMainTab("templates")}
        onOpenSaved={() => setHistoryOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenPublish={() => setCreateModalOpen(true)}
        onCopyPrompt={() => void handleCopy()}
      />

      {/* GPU-Accelerated Floating Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="pf-toast-in pf-surface fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-xl border border-[#34343a] bg-[#141516] px-4 py-2.5 text-xs font-medium text-[#f7f8f8] sm:right-6 sm:bottom-6"
        >
          <CheckCircle2
            className="pf-pop h-4 w-4 shrink-0 text-[#27a644]"
            aria-hidden="true"
          />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
