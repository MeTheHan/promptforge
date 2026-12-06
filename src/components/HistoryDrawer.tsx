"use client";

import { useEffect, useState } from "react";
import { X, Star, Copy, Check, Trash2, Search, Sparkles } from "lucide-react";
import { SavedPrompt } from "@/lib/types";
import { UILocale } from "@/lib/i18n";

interface HistoryDrawerProps {
  locale: UILocale;
  open: boolean;
  onClose: () => void;
  items: SavedPrompt[];
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onUsePrompt: (item: SavedPrompt) => void;
}

const CATEGORY_LABELS: Record<
  SavedPrompt["category"],
  { en: string; tr: string }
> = {
  chat: { en: "General", tr: "Genel" },
  design: { en: "Design", tr: "Tasarım" },
  coding: { en: "Coding", tr: "Kodlama" },
  image: { en: "Image", tr: "Görsel" },
  marketing: { en: "Marketing", tr: "Pazarlama" },
  community: { en: "Community", tr: "Topluluk" },
};

export function HistoryDrawer({
  locale,
  open,
  onClose,
  items,
  onDelete,
  onToggleFavorite,
  onUsePrompt,
}: HistoryDrawerProps) {
  const [query, setQuery] = useState("");
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const isTr = locale === "tr";
  const dateFormatter = new Intl.DateTimeFormat(isTr ? "tr-TR" : "en-US", {
    day: "2-digit",
    month: "short",
  });

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const filtered = items.filter((item) => {
    if (onlyFavs && !item.isFavorite) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.prompt.toLowerCase().includes(q)
    );
  });

  const handleCopy = async (item: SavedPrompt) => {
    await navigator.clipboard.writeText(item.prompt);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div
      className="pf-fade-in fixed inset-0 z-50 flex justify-end bg-black/75 overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Prompts"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="pf-drawer-in flex h-full w-full max-w-md flex-col border-l border-[#23252a] bg-[#08090a]">
        <div className="flex items-center justify-between border-b border-[#23252a] px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold tabular-nums text-[#f7f8f8]">
              {isTr
                ? `Kayıtlı Promptlar (${items.length})`
                : `Saved Prompts (${items.length})`}
            </h2>
            <p className="text-xs text-[#8a8f98]">
              {isTr
                ? "Yalnızca tarayıcında saklanır."
                : "Stored locally in your browser—zero database cost."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close history"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#8a8f98] transition-[background-color,color] duration-150 hover:bg-[#141516] hover:text-[#f7f8f8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-2 border-b border-[#23252a] px-5 py-3">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#62666d]"
              aria-hidden="true"
            />
            <label htmlFor="history-search" className="sr-only">
              Search saved prompts
            </label>
            <input
              id="history-search"
              name="historySearch"
              type="search"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isTr ? "Promptlarda ara…" : "Search saved prompts…"}
              className="min-h-[40px] w-full rounded-lg border border-[#23252a] bg-[#0f1011] py-2 pr-3 pl-9 text-xs text-[#f7f8f8] placeholder:text-[#62666d] transition-[border-color] duration-150 focus-visible:border-[#34343a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/50"
            />
          </div>
          <button
            type="button"
            onClick={() => setOnlyFavs((v) => !v)}
            aria-pressed={onlyFavs}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-[background-color,border-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70 ${
              onlyFavs
                ? "border-[#34343a] bg-[#18191a] text-[#f7f8f8]"
                : "border-[#23252a] bg-[#0f1011] text-[#8a8f98] hover:text-[#f7f8f8]"
            }`}
          >
            <Star
              className="h-3.5 w-3.5"
              fill={onlyFavs ? "currentColor" : "none"}
              aria-hidden="true"
            />
            {isTr ? "Favori" : "Starred"}
          </button>
        </div>

        <div className="flex-1 divide-y divide-[#23252a] overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="text-sm font-medium text-[#d0d6e0]">
                {isTr ? "Henüz kayıtlı prompt yok" : "No saved prompts yet"}
              </p>
              <p className="mt-1 text-xs text-[#8a8f98]">
                {isTr
                  ? "Oluşturduğun promptları Kaydet butonuyla burada arşivleyebilirsin."
                  : "Hit the Save icon on any prompt to build your personal vault."}
              </p>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className="px-5 py-4 transition-[background-color] duration-150 hover:bg-[#0f1011]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] text-[#8a8f98]">
                      <span className="font-medium text-[#d0d6e0]">
                        {isTr
                          ? CATEGORY_LABELS[item.category].tr
                          : CATEGORY_LABELS[item.category].en}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {dateFormatter.format(new Date(item.createdAt))}
                      </span>
                      {item.enhanced && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#27a644]">
                            <Sparkles className="h-3 w-3" aria-hidden="true" />
                            AI
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-1 truncate text-sm font-medium text-[#f7f8f8]">
                      {item.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(item.id)}
                    aria-label={
                      item.isFavorite ? "Remove star" : "Star prompt"
                    }
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70 ${
                      item.isFavorite
                        ? "text-[#f7f8f8]"
                        : "text-[#62666d] hover:text-[#d0d6e0]"
                    }`}
                  >
                    <Star
                      className="h-4 w-4"
                      fill={item.isFavorite ? "currentColor" : "none"}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <p className="mt-2 line-clamp-2 font-mono text-xs leading-relaxed text-[#8a8f98]">
                  {item.prompt}
                </p>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onUsePrompt(item);
                      onClose();
                    }}
                    className="min-h-[34px] rounded-md px-2 text-xs font-medium text-[#f7f8f8] underline decoration-[#34343a] underline-offset-4 transition-colors duration-150 hover:decoration-[#f7f8f8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70"
                  >
                    {isTr ? "Stüdyoya Yükle" : "Load in Studio"}
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleCopy(item)}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#23252a] bg-[#0f1011] px-2.5 text-xs text-[#d0d6e0] transition-[background-color,border-color] duration-150 hover:border-[#34343a] hover:bg-[#141516] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70"
                    >
                      {copiedId === item.id ? (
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
                          {isTr ? "Kopyala" : "Copy"}
                        </>
                      )}
                    </button>

                    {confirmDeleteId === item.id ? (
                      <button
                        type="button"
                        onClick={() => {
                          onDelete(item.id);
                          setConfirmDeleteId(null);
                        }}
                        className="min-h-[34px] rounded-md border border-rose-500/40 bg-rose-500/15 px-2.5 text-xs font-medium text-rose-300 transition-colors duration-150 hover:bg-rose-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                      >
                        {isTr ? "Silmeyi Onayla" : "Confirm Delete"}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        aria-label="Delete prompt"
                        className="flex h-8 w-8 items-center justify-center rounded-md text-[#62666d] transition-[background-color,color] duration-150 hover:bg-[#18191a] hover:text-rose-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
