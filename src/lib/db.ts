import { neon } from "@neondatabase/serverless";
import { PromptTemplate, TemplateVariable } from "./types";
import { AUTO_QUARANTINE_REPORTS } from "./rate-limit";

export interface CommunityComment {
  id: string;
  templateId: string;
  authorId: string;
  authorName: string;
  authorImage?: string | null;
  body: string;
  reportCount: number;
  createdAt: string;
}

export type ReportReason =
  | "malicious"
  | "spam_link"
  | "low_quality"
  | "harmful";

interface StoredTemplateRow {
  id: string;
  title: string;
  description: string;
  technique: string;
  prompt_blueprint: string;
  variables_json: TemplateVariable[];
  author_id: string;
  author_name: string;
  author_image: string | null;
  status: "published" | "quarantined" | "removed";
  report_count: number;
  ai_quality_score: number;
  created_at: string;
}

// Local sandbox in-memory store (used seamlessly when DATABASE_URL is not configured)
const sandboxTemplates: StoredTemplateRow[] = [];
const sandboxComments: Array<
  CommunityComment & { status: "published" | "quarantined" }
> = [];
const sandboxReports = new Set<string>(); // `${targetType}:${targetId}:${reporterId}`

export function isNeonConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

function getSql() {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return null;
  return neon(url);
}

function rowToTemplate(row: StoredTemplateRow): PromptTemplate {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: "community",
    level: row.ai_quality_score >= 85 ? "Advanced" : "Standard",
    technique: row.technique || "Community",
    tags: ["Community"],
    author: row.author_name,
    isCustom: true,
    variables: Array.isArray(row.variables_json) ? row.variables_json : [],
    promptBlueprint: row.prompt_blueprint,
    values: { category: "community" },
  };
}

export async function listCommunityTemplates(): Promise<PromptTemplate[]> {
  const sql = getSql();
  if (sql) {
    const rows = (await sql`
      SELECT id, title, description, technique, prompt_blueprint, variables_json,
             author_id, author_name, author_image, status, report_count, ai_quality_score, created_at
      FROM community_templates
      WHERE status = 'published'
      ORDER BY created_at DESC
      LIMIT 100
    `) as StoredTemplateRow[];
    return rows.map(rowToTemplate);
  }

  return sandboxTemplates
    .filter((t) => t.status === "published")
    .map(rowToTemplate);
}

export async function createCommunityTemplate(input: {
  id: string;
  title: string;
  description: string;
  technique: string;
  promptBlueprint: string;
  variables: TemplateVariable[];
  authorId: string;
  authorName: string;
  authorImage?: string | null;
  aiQualityScore: number;
}): Promise<PromptTemplate> {
  const sql = getSql();
  if (sql) {
    const rows = (await sql`
      INSERT INTO community_templates (
        id, title, description, technique, prompt_blueprint, variables_json,
        author_id, author_name, author_image, ai_quality_score
      )
      VALUES (
        ${input.id}, ${input.title}, ${input.description}, ${input.technique},
        ${input.promptBlueprint}, ${JSON.stringify(input.variables)}::jsonb,
        ${input.authorId}, ${input.authorName}, ${input.authorImage ?? null},
        ${input.aiQualityScore}
      )
      RETURNING *
    `) as StoredTemplateRow[];
    return rowToTemplate(rows[0]);
  }

  const row: StoredTemplateRow = {
    id: input.id,
    title: input.title,
    description: input.description,
    technique: input.technique,
    prompt_blueprint: input.promptBlueprint,
    variables_json: input.variables,
    author_id: input.authorId,
    author_name: input.authorName,
    author_image: input.authorImage ?? null,
    status: "published",
    report_count: 0,
    ai_quality_score: input.aiQualityScore,
    created_at: new Date().toISOString(),
  };
  sandboxTemplates.unshift(row);
  return rowToTemplate(row);
}

export async function listCommentsForTemplate(
  templateId: string
): Promise<CommunityComment[]> {
  const sql = getSql();
  if (sql) {
    const rows = (await sql`
      SELECT id, template_id, author_id, author_name, author_image, body, report_count, created_at
      FROM community_comments
      WHERE template_id = ${templateId} AND status = 'published'
      ORDER BY created_at DESC
      LIMIT 50
    `) as Array<{
      id: string;
      template_id: string;
      author_id: string;
      author_name: string;
      author_image: string | null;
      body: string;
      report_count: number;
      created_at: string;
    }>;

    return rows.map((r) => ({
      id: r.id,
      templateId: r.template_id,
      authorId: r.author_id,
      authorName: r.author_name,
      authorImage: r.author_image,
      body: r.body,
      reportCount: r.report_count,
      createdAt: r.created_at,
    }));
  }

  return sandboxComments
    .filter((c) => c.templateId === templateId && c.status === "published")
    .map(({ status: _s, ...rest }) => {
      void _s;
      return rest;
    });
}

export async function createComment(input: {
  id: string;
  templateId: string;
  authorId: string;
  authorName: string;
  authorImage?: string | null;
  body: string;
}): Promise<CommunityComment> {
  const sql = getSql();
  if (sql) {
    const rows = (await sql`
      INSERT INTO community_comments (id, template_id, author_id, author_name, author_image, body)
      VALUES (${input.id}, ${input.templateId}, ${input.authorId}, ${input.authorName}, ${input.authorImage ?? null}, ${input.body})
      RETURNING id, template_id, author_id, author_name, author_image, body, report_count, created_at
    `) as Array<{
      id: string;
      template_id: string;
      author_id: string;
      author_name: string;
      author_image: string | null;
      body: string;
      report_count: number;
      created_at: string;
    }>;
    const r = rows[0];
    return {
      id: r.id,
      templateId: r.template_id,
      authorId: r.author_id,
      authorName: r.author_name,
      authorImage: r.author_image,
      body: r.body,
      reportCount: r.report_count,
      createdAt: r.created_at,
    };
  }

  const comment: CommunityComment & { status: "published" | "quarantined" } = {
    id: input.id,
    templateId: input.templateId,
    authorId: input.authorId,
    authorName: input.authorName,
    authorImage: input.authorImage ?? null,
    body: input.body,
    reportCount: 0,
    createdAt: new Date().toISOString(),
    status: "published",
  };
  sandboxComments.unshift(comment);
  const { status: _s, ...pub } = comment;
  void _s;
  return pub;
}

export async function submitReport(input: {
  id: string;
  targetType: "template" | "comment";
  targetId: string;
  reporterId: string;
  reason: ReportReason;
  details?: string;
}): Promise<{ duplicate: boolean; quarantined: boolean; reportCount: number }> {
  const sql = getSql();
  if (sql) {
    const inserted = (await sql`
      INSERT INTO community_reports (id, target_type, target_id, reporter_id, reason, details)
      VALUES (${input.id}, ${input.targetType}, ${input.targetId}, ${input.reporterId}, ${input.reason}, ${input.details ?? null})
      ON CONFLICT (target_type, target_id, reporter_id) DO NOTHING
      RETURNING id
    `) as Array<{ id: string }>;

    if (inserted.length === 0) {
      return { duplicate: true, quarantined: false, reportCount: 0 };
    }

    if (input.targetType === "template") {
      const updated = (await sql`
        UPDATE community_templates
        SET report_count = report_count + 1,
            status = CASE WHEN report_count + 1 >= ${AUTO_QUARANTINE_REPORTS} THEN 'quarantined' ELSE status END
        WHERE id = ${input.targetId}
        RETURNING report_count, status
      `) as Array<{ report_count: number; status: string }>;
      const row = updated[0];
      return {
        duplicate: false,
        quarantined: row?.status === "quarantined",
        reportCount: row?.report_count ?? 1,
      };
    }

    const updated = (await sql`
      UPDATE community_comments
      SET report_count = report_count + 1,
          status = CASE WHEN report_count + 1 >= ${AUTO_QUARANTINE_REPORTS} THEN 'quarantined' ELSE status END
      WHERE id = ${input.targetId}
      RETURNING report_count, status
    `) as Array<{ report_count: number; status: string }>;
    const row = updated[0];
    return {
      duplicate: false,
      quarantined: row?.status === "quarantined",
      reportCount: row?.report_count ?? 1,
    };
  }

  // Sandbox mode
  const dedupeKey = `${input.targetType}:${input.targetId}:${input.reporterId}`;
  if (sandboxReports.has(dedupeKey)) {
    return { duplicate: true, quarantined: false, reportCount: 0 };
  }
  sandboxReports.add(dedupeKey);

  if (input.targetType === "template") {
    const tpl = sandboxTemplates.find((t) => t.id === input.targetId);
    if (tpl) {
      tpl.report_count += 1;
      if (tpl.report_count >= AUTO_QUARANTINE_REPORTS) {
        tpl.status = "quarantined";
      }
      return {
        duplicate: false,
        quarantined: tpl.status === "quarantined",
        reportCount: tpl.report_count,
      };
    }
    return { duplicate: false, quarantined: false, reportCount: 1 };
  }

  const cmt = sandboxComments.find((c) => c.id === input.targetId);
  if (cmt) {
    cmt.reportCount += 1;
    if (cmt.reportCount >= AUTO_QUARANTINE_REPORTS) {
      cmt.status = "quarantined";
    }
    return {
      duplicate: false,
      quarantined: cmt.status === "quarantined",
      reportCount: cmt.reportCount,
    };
  }
  return { duplicate: false, quarantined: false, reportCount: 1 };
}
