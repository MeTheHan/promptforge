"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Sparkles,
  Copy,
  LayoutGrid,
  History,
  Settings2,
  Plus,
  CornerDownLeft,
  X,
} from "lucide-react";
import { PromptTemplate } from "@/lib/types";
import { CATEGORIES } from "@/lib/templates";
import { UILocale } from "@/lib/i18n";

interface CommandPaletteProps {
  open: boolean;
  locale: UILocale;
  templates: PromptTemplate[];
  hasPrompt: boolean;
  onClose: () => void;
  onSelectTemplate: (template: PromptTemplate) => void;
  onGoCreate: () => void;
  onGoTemplates: () => void;
  onOpenSaved: () => void;
  onOpenSettings: () => void;
  onOpenPublish: () => void;
  onCopyPrompt: () => void;
}

interface PaletteItem {
  id: string;
  kind: "action" | "template";
  title: string;
  subtitle: string;
  badge?: string;
  onSelect: () => void;
}

export function CommandPalette({
  open,
  locale,
  templates,
  hasPrompt,
  onClose,
  onSelectTemplate,
  onGoCreate,
  onGoTemplates,
  onOpenSaved,
  onOpenSettings,
  onOpenPublish,
  onCopyPrompt,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const isTr = locale === "tr";

  useEffect(() => {
    if (!open) return;
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      setQuery("");
      setActiveIndex(0);
      inputRef.current?.focus();
    });
    return () => {
      active = false;
    };
  }, [open]);

  const items = useMemo<PaletteItem[]>(() => {
    const q = query.trim().toLowerCase();

    const quickActions: PaletteItem[] = [
      ...(hasPrompt
        ? [
            {
              id: "act-copy",
              kind: "action" as const,
              title: isTr ? "Aktif promptu kopyala" : "Copy current prompt",
              subtitle: isTr ? "Panoya kopyala (Ctrl+Enter)" : "Copy to clipboard (Ctrl+Enter)",
              badge: "⌘↵",
              onSelect: () => {
                onCopyPrompt();
                onClose();
              },
            },
          ]
        : []),
      {
        id: "act-templates",
        kind: "action",
        title: isTr ? "Tüm şablonlara göz at" : "Browse all blueprints",
        subtitle: isTr
          ? `${templates.length} şablon ve topluluk kütüphanesi`
          : `${templates.length} blueprints & community library`,
        onSelect: () => {
          onGoTemplates();
          onClose();
        },
      },
      {
        id: "act-publish",
        kind: "action",
        title: isTr ? "Topluluğa yeni şablon ekle" : "Publish a Community blueprint",
        subtitle: isTr
          ? "AI güvenlik taramalı topluluk şablonu paylaş"
          : "Share a blueprint screened by AI safety review",
        onSelect: () => {
          onOpenPublish();
          onClose();
        },
      },
      {
        id: "act-saved",
        kind: "action",
        title: isTr ? "Kayıtlı geçmişi aç" : "Open saved vault",
        subtitle: isTr ? "Favori ve önceki promptların" : "Your saved & favorited prompts",
        onSelect: () => {
          onOpenSaved();
          onClose();
        },
      },
      {
        id: "act-settings",
        kind: "action",
        title: isTr ? "Ayarlar, Dil & Google Hesabı" : "Settings, Language & Google Account",
        subtitle: isTr ? "EN / TR değiştir, API anahtarı veya giriş" : "Switch EN / TR, BYOK key, or sign in",
        onSelect: () => {
          onOpenSettings();
          onClose();
        },
      },
      {
        id: "act-create",
        kind: "action",
        title: isTr ? "Oluşturma ekranına dön" : "Go to Create workspace",
        subtitle: isTr ? "Sıfırdan prompt yaz veya düzenle" : "Compose or customize a prompt",
        onSelect: () => {
          onGoCreate();
          onClose();
        },
      },
    ];

    const matchedActions = q
      ? quickActions.filter(
          (a) =>
            a.title.toLowerCase().includes(q) ||
            a.subtitle.toLowerCase().includes(q)
        )
      : quickActions.slice(0, 4);

    const matchedTemplates = templates
      .filter((t) => {
        if (!q) return true;
        return (
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.technique.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
        );
      })
      .slice(0, q ? 12 : 6)
      .map<PaletteItem>((t) => {
        const cat = CATEGORIES.find((c) => c.id === t.category);
        return {
          id: `tpl-${t.id}`,
          kind: "template",
          title: t.title,
          subtitle: t.description,
          badge: isTr ? cat?.shortNameTr ?? t.category : cat?.shortName ?? t.category,
          onSelect: () => {
            onSelectTemplate(t);
            onClose();
          },
        };
      });

    return [...matchedActions, ...matchedTemplates];
  }, [
    query,
    hasPrompt,
    isTr,
    templates,
    onCopyPrompt,
    onClose,
    onGoTemplates,
    onOpenPublish,
    onOpenSaved,
    onOpenSettings,
    onGoCreate,
    onSelectTemplate,
  ]);

  const safeIndex = items.length > 0 ? Math.min(activeIndex, items.length - 1) : 0;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (items.length ? (i + 1) % items.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) =>
          items.length ? (i - 1 + items.length) % items.length : 0
        );
      } else if (e.key === "Enter" && items[safeIndex]) {
        e.preventDefault();
        items[safeIndex].onSelect();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, items, safeIndex, onClose]);

  if (!open) return null;

  const renderIcon = (item: PaletteItem) => {
    if (item.kind === "template") {
      return <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#8a8f98]" aria-hidden="true" />;
    }
    switch (item.id) {
      case "act-copy":
        return <Copy className="h-3.5 w-3.5 shrink-0 text-[#27a644]" aria-hidden="true" />;
      case "act-templates":
        return <LayoutGrid className="h-3.5 w-3.5 shrink-0 text-[#8a8f98]" aria-hidden="true" />;
      case "act-publish":
        return <Plus className="h-3.5 w-3.5 shrink-0 text-[#8a8f98]" aria-hidden="true" />;
      case "act-saved":
        return <History className="h-3.5 w-3.5 shrink-0 text-[#8a8f98]" aria-hidden="true" />;
      case "act-settings":
        return <Settings2 className="h-3.5 w-3.5 shrink-0 text-[#8a8f98]" aria-hidden="true" />;
      default:
        return <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#8a8f98]" aria-hidden="true" />;
    }
  };

  return (
    <div
      className="pf-fade-in fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[12vh] pb-4 overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-label={isTr ? "Hızlı komut paleti" : "Quick command palette"}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="pf-modal-in pf-surface flex max-h-[72vh] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-[#23252a] bg-[#0f1011]">
        {/* Search Input */}
        <div className="flex items-center gap-2.5 border-b border-[#23252a] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#62666d]" aria-hidden="true" />
          <label htmlFor="cmd-palette-input" className="sr-only">
            {isTr ? "Şablon veya komut ara" : "Search blueprints or actions"}
          </label>
          <input
            ref={inputRef}
            id="cmd-palette-input"
            type="text"
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={
              isTr
                ? "105+ şablon ara (OWASP, Design, SEO…) veya komut yaz…"
                : "Search 105+ blueprints (OWASP, Design, SEO…) or type a command…"
            }
            className="w-full bg-transparent text-sm text-[#f7f8f8] placeholder:text-[#62666d] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={isTr ? "Kapat" : "Close"}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#62666d] transition-colors duration-150 hover:bg-[#18191a] hover:text-[#f7f8f8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-2">
          {items.length === 0 ? (
            <p className="px-3 py-10 text-center text-xs text-[#62666d]">
              {isTr
                ? "Eşleşen şablon veya komut bulunamadı."
                : "No matching blueprints or actions."}
            </p>
          ) : (
            <ul role="listbox" className="space-y-0.5">
              {items.map((item, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <li key={item.id} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.onSelect}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-100 ${
                        isActive
                          ? "bg-[#18191a] text-[#f7f8f8]"
                          : "text-[#d0d6e0] hover:bg-[#141516]"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        {renderIcon(item)}
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-[#f7f8f8]">
                            {item.title}
                          </p>
                          <p className="truncate text-[11px] text-[#8a8f98]">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        {item.badge && (
                          <span className="rounded border border-[#23252a] bg-[#08090a] px-1.5 py-0.5 font-mono text-[10px] text-[#8a8f98]">
                            {item.badge}
                          </span>
                        )}
                        {isActive && (
                          <CornerDownLeft
                            className="h-3.5 w-3.5 text-[#62666d]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Quiet Keyboard Footer */}
        <div className="flex items-center justify-between border-t border-[#23252a] bg-[#08090a]/60 px-4 py-2 text-[11px] text-[#62666d]">
          <span>
            <kbd className="rounded border border-[#23252a] bg-[#141516] px-1 py-0.5 font-mono text-[10px] text-[#8a8f98]">
              ↑↓
            </kbd>{" "}
            {isTr ? "gezin" : "navigate"} ·{" "}
            <kbd className="rounded border border-[#23252a] bg-[#141516] px-1 py-0.5 font-mono text-[10px] text-[#8a8f98]">
              ↵
            </kbd>{" "}
            {isTr ? "seç" : "select"}
          </span>
          <span>
            <kbd className="rounded border border-[#23252a] bg-[#141516] px-1 py-0.5 font-mono text-[10px] text-[#8a8f98]">
              Esc
            </kbd>{" "}
            {isTr ? "kapat" : "close"}
          </span>
        </div>
      </div>
    </div>
  );
}
