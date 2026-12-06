"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  Search,
  ArrowUpRight,
  Eye,
  X,
  Plus,
  Flag,
  MessageSquare,
  Send,
  Loader2,
  CheckCircle2,
  Copy,
  Check,
} from "lucide-react";
import { CategoryId, PromptTemplate } from "@/lib/types";
import { CATEGORIES } from "@/lib/templates";
import { interpolateVariables } from "@/lib/prompt-engine";
import { UILocale } from "@/lib/i18n";
import { CommunityComment, ReportReason } from "@/lib/db";
import { AuthStatusInfo } from "./CreateTemplateModal";

interface TemplateLibraryProps {
  locale: UILocale;
  templates: PromptTemplate[];
  authStatus: AuthStatusInfo;
  initialCategory?: CategoryId | "all";
  onSelectTemplate: (template: PromptTemplate) => void;
  onOpenCreateModal: () => void;
  onTemplateQuarantined: (templateId: string) => void;
}

const PAGE_SIZE = 12;

const REPORT_REASONS: Array<{ id: ReportReason; labelEn: string; labelTr: string }> = [
  { id: "malicious", labelEn: "Malicious / Jailbreak", labelTr: "Kötü niyetli / Jailbreak" },
  { id: "spam_link", labelEn: "Spam / Hidden Link", labelTr: "Spam / Gizli Link" },
  { id: "harmful", labelEn: "Harmful Content", labelTr: "Zararlı İçerik" },
  { id: "low_quality", labelEn: "Low Quality / Broken", labelTr: "Düşük Kalite / Bozuk" },
];

export function TemplateLibrary({
  locale,
  templates,
  authStatus,
  initialCategory = "all",
  onSelectTemplate,
  onOpenCreateModal,
  onTemplateQuarantined,
}: TemplateLibraryProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | "all">(
    initialCategory
  );
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [previewTemplate, setPreviewTemplate] = useState<PromptTemplate | null>(
    null
  );

  // Comments & Report state inside preview modal
  const [comments, setComments] = useState<CommunityComment[]>([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [commentBody, setCommentBody] = useState("");
  const [commentError, setCommentError] = useState("");
  const [postingComment, setPostingComment] = useState(false);

  const [showReportBox, setShowReportBox] = useState(false);
  const [reportReason, setReportReason] = useState<ReportReason>("malicious");
  const [reportStatus, setReportStatus] = useState("");
  const [reporting, setReporting] = useState(false);
  const [reportingCommentId, setReportingCommentId] = useState<string | null>(
    null
  );
  const [copiedPreview, setCopiedPreview] = useState(false);

  const isTr = locale === "tr";

  useEffect(() => {
    if (!previewTemplate) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewTemplate(null);
    };
    window.addEventListener("keydown", onKeyDown);

    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      setLoadingComments(true);
      setComments([]);
      setCommentBody("");
      setCommentError("");
      setShowReportBox(false);
      setReportStatus("");
      setCopiedPreview(false);
    });

    fetch(
      `/api/community/comments?templateId=${encodeURIComponent(previewTemplate.id)}`
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { comments?: CommunityComment[] } | null) => {
        if (active && data?.comments) setComments(data.comments);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingComments(false);
      });

    return () => {
      active = false;
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [previewTemplate]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: templates.length };
    for (const cat of CATEGORIES) {
      map[cat.id] = templates.filter((t) => t.category === cat.id).length;
    }
    return map;
  }, [templates]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return templates.filter((t) => {
      if (categoryFilter !== "all" && t.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.technique.toLowerCase().includes(q) ||
        (t.author?.toLowerCase().includes(q) ?? false) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [templates, categoryFilter, query]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const previewRendered = useMemo(() => {
    if (!previewTemplate) return "";
    const defaults: Record<string, string> = {};
    for (const v of previewTemplate.variables) {
      if (v.defaultValue) defaults[v.key] = v.defaultValue;
    }
    return interpolateVariables(previewTemplate.promptBlueprint, defaults);
  }, [previewTemplate]);

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!previewTemplate || !commentBody.trim()) return;
    setPostingComment(true);
    setCommentError("");

    try {
      const res = await fetch("/api/community/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateId: previewTemplate.id,
          body: commentBody.trim(),
        }),
      });
      const data = (await res.json()) as {
        comment?: CommunityComment;
        error?: string;
      };
      if (!res.ok || !data.comment) {
        setCommentError(data.error || "Could not post comment.");
        return;
      }
      setComments((prev) => [data.comment!, ...prev]);
      setCommentBody("");
    } catch {
      setCommentError("Network error while posting comment.");
    } finally {
      setPostingComment(false);
    }
  };

  const handleSubmitReport = async () => {
    if (!previewTemplate) return;
    setReporting(true);
    setReportStatus("");

    try {
      const res = await fetch("/api/community/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetType: "template",
          targetId: previewTemplate.id,
          reason: reportReason,
        }),
      });
      const data = (await res.json()) as {
        reported?: boolean;
        quarantined?: boolean;
        error?: string;
      };

      if (!res.ok) {
        setReportStatus(data.error || "Report failed.");
        return;
      }

      if (data.quarantined) {
        setReportStatus(
          isTr
            ? "3 rapor eşiğine ulaşıldı — şablon otomatik karantinaya alındı."
            : "3-report threshold reached—template automatically quarantined."
        );
        onTemplateQuarantined(previewTemplate.id);
      } else {
        setReportStatus(
          isTr
            ? "Rapor kaydedildi. Teşekkürler."
            : "Report submitted. Thank you for keeping the community safe."
        );
      }
      setShowReportBox(false);
    } catch {
      setReportStatus("Network error while submitting report.");
    } finally {
      setReporting(false);
    }
  };

  const handleReportComment = async (commentId: string) => {
    setReportingCommentId(commentId);
    setReportStatus("");

    try {
      const res = await fetch("/api/community/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetType: "comment",
          targetId: commentId,
          reason: "harmful",
        }),
      });
      const data = (await res.json()) as {
        reported?: boolean;
        quarantined?: boolean;
        error?: string;
      };
      if (!res.ok) {
        setReportStatus(data.error || "Could not report comment.");
        return;
      }
      if (data.quarantined) {
        setComments((prev) => prev.filter((c) => c.id !== commentId));
        setReportStatus(
          isTr
            ? "Yorum 3 rapor eşiğine ulaştı ve otomatik gizlendi."
            : "Comment reached the 3-report threshold and was automatically quarantined."
        );
      } else {
        setReportStatus(
          isTr
            ? "Yorum raporlandı. Teşekkürler."
            : "Comment reported. Thank you for helping keep discussions safe."
        );
      }
    } catch {
      setReportStatus("Network error while reporting comment.");
    } finally {
      setReportingCommentId(null);
    }
  };

  return (
    <section
      aria-label="Prompt Template Library"
      className="pf-enter-up space-y-6"
    >
      {/* Header + Search + Add Template CTA */}
      <div className="flex flex-col gap-4 border-b border-[#23252a] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-balance text-2xl font-semibold tracking-tight text-[#f7f8f8]">
            {isTr ? "Şablon Kütüphanesi" : "Prompt Blueprint Library"}
          </h1>
          <p className="mt-1.5 text-sm text-[#8a8f98]">
            {isTr ? (
              <>
                AI&rsquo;a inisiyatif bırakmayan{" "}
                <span className="tabular-nums text-[#d0d6e0]">
                  {templates.length}
                </span>{" "}
                şablon. Yorum yap, zararlı içeriği raporla veya Community&rsquo;ye şablon ekle.
              </>
            ) : (
              <>
                <span className="tabular-nums text-[#d0d6e0]">
                  {templates.length}
                </span>{" "}
                zero-ambiguity blueprints with XML isolation & few-shot calibration. Comment, report, or publish to Community.
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
          <div className="relative min-w-0 flex-1 sm:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#62666d]"
              aria-hidden="true"
            />
            <label htmlFor="template-search" className="sr-only">
              {isTr ? "Şablonlarda ara" : "Search templates"}
            </label>
            <input
              id="template-search"
              name="templateSearch"
              type="search"
              autoComplete="off"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder={
                isTr
                  ? "Design, OWASP, Red Team, SEO…"
                  : "Search Design, OWASP, Cinema, SEO…"
              }
              className="min-h-[42px] w-full rounded-lg border border-[#23252a] bg-[#0f1011] py-2 pr-3 pl-9 text-sm text-[#f7f8f8] placeholder:text-[#62666d] transition-[border-color] duration-150 focus-visible:border-[#34343a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/50"
            />
          </div>

          <button
            type="button"
            onClick={onOpenCreateModal}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-lg bg-[#f7f8f8] px-3.5 text-xs font-semibold text-[#08090a] transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            {isTr ? "Şablon Ekle" : "Add Template"}
          </button>
        </div>
      </div>

      {/* Category Filter Row */}
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="tablist"
        aria-label="Category filter"
      >
        <button
          type="button"
          role="tab"
          aria-selected={categoryFilter === "all"}
          onClick={() => {
            setCategoryFilter("all");
            setVisibleCount(PAGE_SIZE);
          }}
          className={`min-h-[36px] rounded-full px-3.5 text-xs font-medium transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70 ${
            categoryFilter === "all"
              ? "bg-[#18191a] text-[#f7f8f8]"
              : "text-[#8a8f98] hover:text-[#f7f8f8]"
          }`}
        >
          {isTr ? "Tümü" : "All"}{" "}
          <span className="ml-1 tabular-nums text-[#62666d]">{counts.all}</span>
        </button>

        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={categoryFilter === cat.id}
            onClick={() => {
              setCategoryFilter(cat.id);
              setVisibleCount(PAGE_SIZE);
            }}
            className={`min-h-[36px] rounded-full px-3.5 text-xs font-medium transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70 ${
              categoryFilter === cat.id
                ? "bg-[#18191a] text-[#f7f8f8]"
                : "text-[#8a8f98] hover:text-[#f7f8f8]"
            }`}
          >
            {isTr ? cat.shortNameTr : cat.shortName}{" "}
            <span className="ml-1 tabular-nums text-[#62666d]">
              {counts[cat.id]}
            </span>
          </button>
        ))}
      </div>

      {/* Grid */}
      {visibleItems.length === 0 ? (
        <div className="rounded-xl border border-[#23252a] bg-[#0f1011] px-6 py-16 text-center">
          <p className="text-sm font-medium text-[#d0d6e0]">
            {isTr
              ? "Aramanla eşleşen şablon bulunamadı."
              : "No templates match your search."}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategoryFilter("all");
            }}
            className="mt-3 min-h-[38px] rounded-lg border border-[#23252a] bg-[#141516] px-3.5 text-xs font-medium text-[#f7f8f8] hover:bg-[#18191a]"
          >
            {isTr ? "Filtreyi Temizle" : "Reset Filter"}
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((tpl, idx) => {
              const catMeta = CATEGORIES.find((c) => c.id === tpl.category);
              return (
                <article
                  key={tpl.id}
                  style={
                    idx < 6
                      ? { animationDelay: `${idx * 25}ms` }
                      : undefined
                  }
                  className="pf-enter-up pf-surface flex flex-col justify-between rounded-xl border border-[#23252a] bg-[#0f1011] p-5 transition-[background-color,border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#34343a] hover:bg-[#141516]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="truncate font-medium text-[#8a8f98]">
                        {isTr ? catMeta?.shortNameTr : catMeta?.shortName} ·{" "}
                        {tpl.technique}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-[#62666d]">
                        {tpl.author || tpl.level}
                      </span>
                    </div>

                    <h2 className="mt-2.5 text-[15px] font-semibold leading-snug tracking-tight text-[#f7f8f8]">
                      {tpl.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#8a8f98]">
                      {tpl.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#23252a] pt-3.5">
                    <span className="text-[11px] tabular-nums text-[#62666d]">
                      {tpl.variables.length} {isTr ? "alan" : "fields"}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPreviewTemplate(tpl)}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-[#8a8f98] transition-[background-color,color] duration-150 hover:bg-[#18191a] hover:text-[#f7f8f8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        {isTr ? "İncele" : "Inspect"}
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectTemplate(tpl)}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[#f7f8f8] px-3 text-xs font-semibold text-[#08090a] transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]"
                      >
                        {isTr ? "Kullan" : "Use"}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                className="min-h-[42px] rounded-lg border border-[#23252a] bg-[#0f1011] px-5 text-xs font-medium text-[#d0d6e0] transition-[background-color,border-color] duration-150 hover:border-[#34343a] hover:bg-[#141516]"
              >
                {isTr
                  ? `Daha fazla göster (${filtered.length - visibleCount} kaldı)`
                  : `Show more (${filtered.length - visibleCount} remaining)`}
              </button>
            </div>
          )}
        </>
      )}

      {/* Inspect Modal: Portal-mounted to body so viewport centering is 100% immune to ancestor transforms */}
      {previewTemplate &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="pf-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px] overscroll-contain"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tpl-preview-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setPreviewTemplate(null);
            }}
          >
            <div className="pf-modal-in pf-surface flex max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#23252a] bg-[#0f1011] shadow-2xl">
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#23252a] px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#8a8f98]">
                    <span>{previewTemplate.technique}</span>
                    <span aria-hidden="true">·</span>
                    <span>{previewTemplate.author || previewTemplate.level}</span>
                  </div>
                  <h3
                    id="tpl-preview-title"
                    className="mt-1 truncate text-base font-semibold text-[#f7f8f8]"
                  >
                    {previewTemplate.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setShowReportBox((v) => !v)}
                    aria-label="Report template"
                    title={isTr ? "Raporla" : "Report"}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-[#8a8f98] transition-colors duration-150 hover:bg-[#18191a] hover:text-rose-400"
                  >
                    <Flag className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewTemplate(null)}
                    aria-label="Close preview"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-[#8a8f98] transition-colors duration-150 hover:bg-[#18191a] hover:text-[#f7f8f8]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-4 sm:px-6">
              {/* Inline Report Box */}
              {showReportBox && (
                <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3.5 space-y-2.5">
                  <p className="text-xs font-medium text-rose-200">
                    {isTr
                      ? "Bu şablonu neden raporluyorsun? (3 rapor otomatik gizler)"
                      : "Why are you reporting this template? (Auto-quarantined at 3 reports)"}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label="Report reason"
                      value={reportReason}
                      onChange={(e) =>
                        setReportReason(e.target.value as ReportReason)
                      }
                      className="min-h-[36px] flex-1 rounded-lg border border-[#23252a] bg-[#08090a] px-3 text-xs text-[#f7f8f8]"
                    >
                      {REPORT_REASONS.map((r) => (
                        <option key={r.id} value={r.id}>
                          {isTr ? r.labelTr : r.labelEn}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={handleSubmitReport}
                      disabled={reporting}
                      className="min-h-[36px] rounded-lg bg-rose-500 px-3.5 text-xs font-semibold text-white hover:bg-rose-400 disabled:opacity-50"
                    >
                      {reporting
                        ? isTr
                          ? "Gönderiliyor…"
                          : "Sending…"
                        : isTr
                        ? "Raporu Gönder"
                        : "Submit Report"}
                    </button>
                  </div>
                </div>
              )}

              {reportStatus && (
                <p
                  aria-live="polite"
                  className="flex items-center gap-1.5 rounded-lg border border-[#23252a] bg-[#08090a] px-3 py-2 text-xs text-[#d0d6e0]"
                >
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0 text-[#27a644]"
                    aria-hidden="true"
                  />
                  {reportStatus}
                </p>
              )}

              <div>
                <p className="text-xs leading-relaxed text-[#8a8f98]">
                  {previewTemplate.description}
                </p>
                <pre className="mt-3 max-h-64 overflow-y-auto whitespace-pre-wrap rounded-lg border border-[#23252a] bg-[#08090a] p-4 font-mono text-xs leading-relaxed text-[#d0d6e0]">
                  {previewRendered}
                </pre>
              </div>

              {/* Community Comments Section */}
              <div className="border-t border-[#23252a] pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f7f8f8]">
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    {isTr
                      ? `Yorumlar (${comments.length})`
                      : `Comments (${comments.length})`}
                  </span>
                  <span className="text-[11px] text-[#62666d]">
                    {isTr ? "Link yasak · Maks 15/gün" : "No links · Max 15/day"}
                  </span>
                </div>

                {authStatus.googleConfigured && !authStatus.signedIn ? (
                  <p className="text-xs text-[#8a8f98]">
                    <Link
                      href="/api/auth/signin"
                      prefetch={false}
                      className="font-medium text-[#f7f8f8] underline"
                    >
                      {isTr ? "Google ile giriş yap" : "Sign in with Google"}
                    </Link>{" "}
                    {isTr ? "ve yorum ekle." : "to leave a comment."}
                  </p>
                ) : (
                  <form onSubmit={handlePostComment} className="flex gap-2">
                    <label htmlFor="tpl-comment-input" className="sr-only">
                      Add a comment
                    </label>
                    <input
                      id="tpl-comment-input"
                      type="text"
                      autoComplete="off"
                      maxLength={500}
                      value={commentBody}
                      onChange={(e) => {
                        setCommentBody(e.target.value);
                        if (commentError) setCommentError("");
                      }}
                      placeholder={
                        isTr
                          ? "Geri bildirim veya iyileştirme önerisi yaz (link yasak)…"
                          : "Share feedback or a tip (no links allowed)…"
                      }
                      className="min-h-[38px] flex-1 rounded-lg border border-[#23252a] bg-[#08090a] px-3 text-xs text-[#f7f8f8] placeholder:text-[#62666d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/50"
                    />
                    <button
                      type="submit"
                      disabled={postingComment || !commentBody.trim()}
                      aria-label="Send comment"
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#34343a] bg-[#141516] px-3 text-xs font-medium text-[#f7f8f8] hover:bg-[#18191a] disabled:opacity-40"
                    >
                      {postingComment ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </form>
                )}

                {commentError && (
                  <p role="alert" className="text-xs text-rose-300">
                    {commentError}
                  </p>
                )}

                {loadingComments ? (
                  <p className="text-xs text-[#62666d]">
                    {isTr ? "Yorumlar yükleniyor…" : "Loading comments…"}
                  </p>
                ) : comments.length === 0 ? (
                  <p className="text-xs text-[#62666d]">
                    {isTr
                      ? "Henüz yorum yok. İlk yorumu sen yaz."
                      : "No comments yet. Be the first to share feedback."}
                  </p>
                ) : (
                  <ul className="divide-y divide-[#23252a] rounded-lg border border-[#23252a] bg-[#08090a]">
                    {comments.map((c) => (
                      <li key={c.id} className="px-3.5 py-2.5">
                        <div className="flex items-center justify-between gap-2 text-[11px] text-[#62666d]">
                          <span className="font-medium text-[#d0d6e0]">
                            {c.authorName}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="tabular-nums">
                              {new Intl.DateTimeFormat(
                                isTr ? "tr-TR" : "en-US",
                                {
                                  day: "2-digit",
                                  month: "short",
                                }
                              ).format(new Date(c.createdAt))}
                            </span>
                            <button
                              type="button"
                              disabled={reportingCommentId === c.id}
                              onClick={() => void handleReportComment(c.id)}
                              aria-label={
                                isTr ? "Yorumu raporla" : "Report comment"
                              }
                              title={isTr ? "Yorumu raporla" : "Report comment"}
                              className="inline-flex h-6 w-6 items-center justify-center rounded text-[#62666d] transition-colors duration-150 hover:bg-[#18191a] hover:text-rose-400 disabled:opacity-40"
                            >
                              <Flag className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#8a8f98]">
                          {c.body}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#23252a] px-5 py-4 sm:px-6">
                <button
                  type="button"
                  onClick={async () => {
                    if (!previewRendered) return;
                    await navigator.clipboard.writeText(previewRendered);
                    setCopiedPreview(true);
                    setTimeout(() => setCopiedPreview(false), 1600);
                  }}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#23252a] bg-[#141516] px-3.5 text-xs font-medium text-[#d0d6e0] transition-colors duration-150 hover:bg-[#18191a]"
                >
                  {copiedPreview ? (
                    <Check className="h-3.5 w-3.5 text-[#27a644]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#8a8f98]" aria-hidden="true" />
                  )}
                  {copiedPreview
                    ? isTr
                      ? "Kopyalandı"
                      : "Copied"
                    : isTr
                    ? "Kopyala"
                    : "Copy"}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewTemplate(null)}
                    className="min-h-[38px] rounded-lg border border-[#23252a] bg-[#141516] px-3.5 text-xs font-medium text-[#d0d6e0] hover:bg-[#18191a]"
                  >
                    {isTr ? "Kapat" : "Close"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = previewTemplate;
                      setPreviewTemplate(null);
                      onSelectTemplate(chosen);
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#f7f8f8] px-4 text-xs font-semibold text-[#08090a] hover:bg-white active:scale-[0.98]"
                  >
                    {isTr ? "Bu Şablonla Başla" : "Use Blueprint"}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
