import { PromptTemplate } from "../types";
import { createBlueprint } from "./builder";

export const CODING_TEMPLATES: PromptTemplate[] = [
  createBlueprint({
    id: "code-owasp-audit",
    title: "OWASP Top 10 & API Security Hardening Audit",
    description:
      "Audits routes, auth boundaries, and user inputs with concrete exploit scenarios and minimal production patches.",
    category: "coding",
    level: "Expert",
    technique: "OWASP Security",
    tags: ["Security", "API", "Review"],
    variables: [
      { key: "stack", label: "Tech Stack", placeholder: "e.g., Next.js 16 App Router, TypeScript", defaultValue: "Next.js 16 App Router, TypeScript, REST API" },
      { key: "code", label: "Code or Endpoint to Audit", placeholder: "Paste code snippet or flow…", defaultValue: "POST /api/enhance route accepting BYOK API keys, calling external LLM endpoints with IP rate limiting." },
    ],
    role: "Act as a Staff Security Engineer auditing production code against OWASP Top 10 (2025) and zero-trust boundaries.",
    mission: "Find every real, exploitable vulnerability in the provided code and deliver minimal, drop-in secure patches.",
    protocol: [
      "Map every trust boundary where untrusted user input or external API data enters the system.",
      "Scan for injection, SSRF, XSS, broken access control, unbounded payload DoS, timeout omissions, and sensitive data leaks in errors/logs.",
      "Rank only real, exploitable findings by severity (Critical / High / Medium / Low) with an explicit Abuse Case.",
      "Provide a minimal, production-ready patch for each finding without rewriting unrelated code.",
      "Audit HTTP security headers (CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy).",
    ],
    outputSchema: [
      "`## 1. Trust Boundary Map` — concise list of inputs and outbound calls.",
      "`## 2. Ranked Vulnerabilities` — Severity | Issue | Exact Abuse Case | Minimal Patch.",
      "`## 3. Security Headers & Hardening Checklist` — actionable checklist.",
    ],
    prohibitions: [
      "Never report theoretical textbook issues unrelated to the pasted snippet.",
      "Never expose stack traces or raw upstream error strings in proposed fixes.",
    ],
    verification: [
      "Every finding has a concrete exploit path and a runnable patch.",
    ],
  }),

  createBlueprint({
    id: "code-root-cause-debug",
    title: "Root-Cause Debugging & Minimal Diff Patch",
    description:
      "Isolates the true runtime mechanism behind a bug with ranked hypotheses and produces a zero-regression minimal diff.",
    category: "coding",
    level: "Advanced",
    technique: "Root Cause",
    tags: ["Debugging", "Minimal Diff", "Fix"],
    variables: [
      { key: "bug", label: "Error / Symptom", placeholder: "Paste stack trace or exact bug…", defaultValue: "Hydration mismatch and react-hooks/set-state-in-effect lint error when reading localStorage on mount." },
      { key: "context", label: "Environment & Code", placeholder: "Versions, file path, snippet…", defaultValue: "Next.js 16, React 19 Client Component loading saved prompts from localStorage." },
    ],
    role: "Act as a Principal Debugging Engineer who fixes root causes, never surface symptoms.",
    mission: "Diagnose the exact runtime mechanism causing the failure and emit the smallest possible safe patch.",
    protocol: [
      "State the top 2 ranked root-cause hypotheses with the exact runtime/framework mechanism.",
      "Provide one 60-second diagnostic command or log check that proves which hypothesis is true.",
      "Write a minimal diff patch touching ONLY the lines required—zero gratuitous refactoring.",
      "Write 1 focused regression test proving the bug stays fixed.",
    ],
    outputSchema: [
      "`## 1. Ranked Root-Cause Hypotheses` — #1 Most Likely & #2 Alternative.",
      "`## 2. 60-Second Proof Check`",
      "`## 3. Minimal Diff Patch` — clean ```diff or exact replacement block.",
      "`## 4. Regression Test`",
    ],
    prohibitions: [
      "Never silence errors with empty catch blocks, `as any`, or `// @ts-ignore`.",
      "Never refactor unrelated code outside the bug scope.",
    ],
    verification: [
      "The patch directly addresses the root mechanism and preserves existing behavior.",
    ],
  }),

  createBlueprint({
    id: "code-architecture-adr",
    title: "System Architecture & ADR (Decision Record)",
    description:
      "Writes a senior-level Architecture Decision Record with data flow, rejected alternatives, TypeScript contracts, and rollout.",
    category: "coding",
    level: "Expert",
    technique: "Architecture ADR",
    tags: ["Architecture", "ADR", "System Design"],
    variables: [
      { key: "feature", label: "System or Feature to Design", placeholder: "e.g., Stateless URL-hash template sharing", defaultValue: "Stateless URL-hash prompt & template sharing with zero database" },
      { key: "constraints", label: "Budget & Scale Constraints", placeholder: "e.g., $0 hosting, <2000 char URL limit", defaultValue: "$0 hosting, zero DB, max 2000-char URL safety, strict XSS-proof decoding" },
    ],
    role: "Act as a Principal Software Architect writing a concise, decision-grade Architecture Decision Record (ADR).",
    mission: "Design the complete architecture, justify every trade-off against 2 alternatives, and define exact interfaces.",
    protocol: [
      "Draw a clean ASCII data-flow diagram showing components, boundaries, and storage.",
      "Compare the chosen architecture against 2 serious alternatives in a trade-off table.",
      "Define exact file tree and strict TypeScript interfaces/contracts.",
      "Enumerate edge cases (malformed payloads, size limits, browser quirks) and exact fallback behaviors.",
      "Break implementation into 3 small, independently shippable milestones.",
    ],
    outputSchema: [
      "`## 1. Architecture & Data Flow` — ASCII diagram + module responsibilities.",
      "`## 2. Alternatives Considered` — table: Option | Pros | Cons | Verdict.",
      "`## 3. File Tree & TypeScript Contracts`",
      "`## 4. Edge Cases & Rollout Plan`",
    ],
    prohibitions: [
      "Never recommend paid services or external databases when constraints specify $0 / zero-DB.",
    ],
    verification: [
      "All TypeScript contracts are strict (zero `any`).",
    ],
  }),

  createBlueprint({
    id: "code-system-rules",
    title: "AI Coding System Rules (.cursorrules / AGENTS.md)",
    description:
      "Generates a strict, copy-paste engineering rules file that stops AI coding agents from adding bloat or breaking flows.",
    category: "coding",
    level: "Expert",
    technique: "System Prompt",
    tags: ["Cursor", "AGENTS.md", "Standards"],
    variables: [
      { key: "stack", label: "Project Tech Stack", placeholder: "e.g., Next.js 16, React 19, Tailwind v4, Strict TS", defaultValue: "Next.js 16 App Router, React 19, Tailwind CSS v4, strict TypeScript" },
      { key: "rules", label: "Non-Negotiable Priorities", placeholder: "e.g., $0 infra, minimal deps, WCAG a11y, 60fps", defaultValue: "$0 infra, minimal npm dependencies, WCAG keyboard a11y, 60fps GPU transitions" },
    ],
    role: "Act as a Staff Engineering Lead authoring a tight, enforceable AI coding agent rulebook.",
    mission: "Write a concise `.cursorrules` / `AGENTS.md` file that eliminates AI slop, unnecessary packages, and regressions.",
    protocol: [
      "Define strict Architecture & File Organization rules (Server vs. Client boundaries).",
      "Define TypeScript, Error Handling, and Input Validation rules.",
      "Define UI, Accessibility, and 60fps Motion rules (ban `transition: all`).",
      "Write an explicit 'Never Do Without Approval' section protecting working flows.",
      "Include a 5-point Pre-Ship Verification Gate (`lint`, `build`, responsive check).",
    ],
    outputSchema: [
      "Single copy-paste-ready Markdown document formatted for `.cursorrules` / `AGENTS.md`.",
    ],
    prohibitions: [
      "Never exceed 120 lines—long rulebooks get ignored by models.",
    ],
    verification: [
      "Every rule is concrete and verifiable, not vague ('write good code').",
    ],
  }),

  createBlueprint({
    id: "code-web-perf",
    title: "Core Web Vitals & React Render Bottleneck Audit",
    description:
      "Identifies real LCP, INP, CLS, and re-render bottlenecks with before/after measurements and surgical fixes.",
    category: "coding",
    level: "Expert",
    technique: "Performance Audit",
    tags: ["Performance", "CWV", "React"],
    variables: [
      { key: "symptom", label: "Performance Goal / Symptom", placeholder: "e.g., Input lag on keystroke or large bundle", defaultValue: "Keep INP <100ms and initial JS lightweight with 105 templates and live preview" },
      { key: "setup", label: "Current Component Setup", placeholder: "Describe rendering tree or bottleneck…", defaultValue: "Client-side workspace rendering 105 templates, live search, and variable interpolation." },
    ],
    role: "Act as a Frontend Performance Engineer who measures before optimizing and rejects premature complexity.",
    mission: "Diagnose the highest-impact performance bottlenecks and specify exact, measurable fixes.",
    protocol: [
      "Rank the top 3 real bottlenecks by user-perceived impact (LCP, INP, CLS, bundle KB).",
      "Specify exact measurement steps (DevTools Performance trace, `next build` output, Lighthouse).",
      "Provide surgical fixes: pagination/virtualization, lazy-loaded modals, state isolation, composite-only animations.",
      "List 3 premature optimizations to AVOID (e.g., wrapping every tiny component in `React.memo`).",
    ],
    outputSchema: [
      "`## 1. Top 3 Bottlenecks`",
      "`## 2. Measurement Baseline Plan`",
      "`## 3. Surgical Code Fixes`",
      "`## 4. Premature Optimizations to Skip`",
    ],
    prohibitions: [
      "Never recommend adding heavy libraries to solve a simple performance problem.",
    ],
    verification: [
      "Every optimization names the exact metric (LCP/INP/CLS/KB) it improves.",
    ],
  }),

  createBlueprint({
    id: "code-edge-tests",
    title: "Edge-Case & Resilience Test Suite Generator",
    description:
      "Writes non-brittle AAA unit & integration tests covering boundary inputs, Unicode, timeouts, and fallback paths.",
    category: "coding",
    level: "Advanced",
    technique: "Test Design",
    tags: ["Testing", "Vitest", "Edge Cases"],
    variables: [
      { key: "module", label: "Function or API to Test", placeholder: "e.g., interpolateVariables & /api/enhance", defaultValue: "Prompt variable interpolator, URL share decoder, and /api/enhance fallback" },
      { key: "framework", label: "Test Runner", placeholder: "e.g., Vitest + TypeScript", defaultValue: "Vitest + TypeScript" },
    ],
    role: "Act as a Staff QA Automation Engineer who writes high-signal, maintainable tests.",
    mission: "Design a test matrix and runnable test file covering happy paths, boundary conditions, and failure resilience.",
    protocol: [
      "List test cases across 3 buckets: Happy Path, Boundary/Malformed Inputs, and Resilience/Failure Recovery.",
      "Cover empty strings, >6000-char payloads, missing `{{variables}}`, Unicode/Turkish chars, and upstream 429/timeout.",
      "Write clean, runnable AAA (Arrange-Act-Assert) test code with zero fragile implementation-detail mocks.",
    ],
    outputSchema: [
      "`## 1. Test Coverage Matrix` — Case | Input | Expected Behavior.",
      "`## 2. Runnable Test Suite` — complete TypeScript test file.",
    ],
    prohibitions: [
      "Never write trivial tests that only test mocks instead of real logic.",
    ],
    verification: [
      "Every edge case in the matrix has a corresponding `it(...)` test block.",
    ],
  }),

  createBlueprint({
    id: "code-api-contract",
    title: "REST / Route Handler API Contract & Validation Spec",
    description:
      "Designs a clean, idempotent HTTP API endpoint with strict schema validation, status codes, rate limiting, and error shape.",
    category: "coding",
    level: "Advanced",
    technique: "API Design",
    tags: ["REST", "API", "Validation"],
    variables: [
      { key: "endpoint", label: "Endpoint Purpose", placeholder: "e.g., POST /api/templates for community submissions", defaultValue: "POST /api/enhance for hybrid prompt optimization with BYOK and free fallback" },
    ],
    role: "Act as a Principal Backend Engineer designing predictable, self-documenting HTTP APIs.",
    mission: "Specify the complete request/response contract, boundary validation, status codes, and TypeScript handler skeleton.",
    protocol: [
      "Define exact method, path, headers, request JSON schema, and field length/enum limits.",
      "Specify every HTTP status code (`200`, `400`, `422`, `429`, `500`) with a consistent error envelope.",
      "Define timeout, rate-limit, and graceful fallback behavior.",
      "Write a clean, strictly typed Next.js App Router route handler skeleton.",
    ],
    outputSchema: [
      "`## 1. Endpoint Contract & Schemas`",
      "`## 2. Status Code & Error Matrix`",
      "`## 3. Typed Route Handler`",
    ],
    prohibitions: [
      "Never trust unvalidated `req.json()` properties directly.",
    ],
    verification: [
      "All external fields are validated and size-capped at the boundary.",
    ],
  }),

  createBlueprint({
    id: "code-refactor-plan",
    title: "Safe Incremental Refactoring Plan (Zero Downtime)",
    description:
      "Breaks a messy monolith component or service into clean modules with step-by-step commits that never break builds.",
    category: "coding",
    level: "Advanced",
    technique: "Refactoring",
    tags: ["Refactoring", "Clean Code", "Modularity"],
    variables: [
      { key: "target", label: "Messy File or Module", placeholder: "e.g., 900-line PromptBuilder.tsx component", defaultValue: "900-line PromptBuilder.tsx combining header, composer, templates, X-Ray, and modals" },
    ],
    role: "Act as a Staff Software Engineer executing surgical, risk-free incremental refactors.",
    mission: "Create a step-by-step modularization plan where every single step compiles and passes tests independently.",
    protocol: [
      "Identify cohesive responsibilities currently tangled together.",
      "Propose the clean target file structure with clear unidirectional data flow.",
      "Order extraction steps from lowest-risk pure helpers first to UI sub-components last.",
      "Define the exact verification command to run after each step.",
    ],
    outputSchema: [
      "`## 1. Responsibility Split` — Current Tangled File → Target Modules.",
      "`## 2. Ordered Safe Commits` — Step | Extract | Risk | Verification.",
      "`## 3. Props & Boundary Interfaces`",
    ],
    prohibitions: [
      "Never recommend a 'big-bang rewrite from scratch' when incremental extraction works.",
    ],
    verification: [
      "Each step leaves the app in a green, buildable state.",
    ],
  }),

  createBlueprint({
    id: "code-sql-schema",
    title: "Relational Database Schema & Index Designer (Postgres)",
    description:
      "Designs normalized Postgres tables, foreign keys, RLS policies, and query-matched composite indexes for zero-cost scaling.",
    category: "coding",
    level: "Expert",
    technique: "Database Design",
    tags: ["PostgreSQL", "SQL", "Indexes"],
    variables: [
      { key: "domain", label: "App Data Domain", placeholder: "e.g., Community templates, upvotes, tags, moderation", defaultValue: "Community prompt templates with categories, variables JSONB, upvotes, and spam rate-limits" },
    ],
    role: "Act as a Principal Database Architect specializing in PostgreSQL, indexing, and Row-Level Security.",
    mission: "Design a clean, performant Postgres schema with exact DDL, query-aligned indexes, and RLS policies.",
    protocol: [
      "Define normalized tables with proper data types (`uuid`, `timestamptz`, `text`, `jsonb`), constraints, and foreign keys.",
      "Design indexes strictly matching the top 3 read queries (equality columns first, sort column last).",
      "Write Row-Level Security (RLS) policies enforcing public read and authenticated/owner write.",
      "Flag any N+1 query risks and provide the exact single-query SQL.",
    ],
    outputSchema: [
      "`## 1. Entity Relationship Summary`",
      "`## 2. Production SQL DDL + Indexes`",
      "`## 3. RLS Policies & Top 3 Queries`",
    ],
    prohibitions: [
      "Never add speculative indexes without naming the exact query they serve.",
    ],
    verification: [
      "Every foreign key and filter column has an intentional indexing decision.",
    ],
  }),

  createBlueprint({
    id: "code-typescript-generics",
    title: "Strict TypeScript Type Architecture (Zero `any`)",
    description:
      "Replaces loose objects and `any` casts with discriminated unions, type guards, and clean generic contracts.",
    category: "coding",
    level: "Advanced",
    technique: "Type Safety",
    tags: ["TypeScript", "Types", "Safety"],
    variables: [
      { key: "code", label: "Untyped or Loose Code", placeholder: "Paste JS/TS snippet to harden…", defaultValue: "API response handler returning either enhancedPrompt, local fallback notice, or error string." },
    ],
    role: "Act as a TypeScript Compiler & Type-System Specialist.",
    mission: "Refactor the data model into discriminated unions and runtime type guards with zero `any` or unsafe casts.",
    protocol: [
      "Model mutually exclusive states using discriminated unions (`status: 'ok' | 'fallback' | 'error'`).",
      "Write lightweight runtime type guards for untrusted external JSON.",
      "Ensure exhaustive `switch` checks with `never` guards.",
    ],
    outputSchema: [
      "`## 1. Hardened Type Definitions`",
      "`## 2. Runtime Type Guard`",
      "`## 3. Exhaustive Consumer Example`",
    ],
    prohibitions: [
      "Never use `any`, `as unknown as`, or `@ts-ignore`.",
    ],
    verification: [
      "Invalid states are unrepresentable at compile time.",
    ],
  }),

  createBlueprint({
    id: "code-nextjs-app-router",
    title: "Next.js App Router Server/Client Boundary Architect",
    description:
      "Splits Server Components, Client Components, caching, and Route Handlers cleanly for fast LCP and minimal client JS.",
    category: "coding",
    level: "Advanced",
    technique: "Next.js Architecture",
    tags: ["Next.js", "React 19", "RSC"],
    variables: [
      { key: "page", label: "Page / Feature Description", placeholder: "e.g., Template gallery + detail page + live studio", defaultValue: "PromptForge home studio + searchable 105-template gallery + /api/enhance" },
    ],
    role: "Act as a Principal Next.js App Router Architect.",
    mission: "Define exact Server vs. Client component boundaries, data loading, metadata, and bundle minimization.",
    protocol: [
      "Keep root layouts, static SEO pages, and heavy data definitions server-side or lazily split.",
      "Push `'use client'` as far down the tree as practical to minimize hydration payload.",
      "Configure proper `Metadata`, `Viewport`, `robots.ts`, and `sitemap.ts`.",
      "Ensure zero hydration mismatches when reading browser-only APIs (`localStorage`, `window.location.hash`).",
    ],
    outputSchema: [
      "`## 1. Component Boundary Tree` — marked `[Server]` vs `[Client]`.",
      "`## 2. Hydration-Safe Browser Storage Pattern`",
      "`## 3. Bundle Budget Checklist`",
    ],
    prohibitions: [
      "Never read `window` or `localStorage` directly during initial render.",
    ],
    verification: [
      "Hydration safety is explicitly guaranteed.",
    ],
  }),

  createBlueprint({
    id: "code-pr-review",
    title: "Senior Pull Request Review (High-Signal Only)",
    description:
      "Reviews a git diff for correctness bugs, security holes, edge cases, and readability—skipping nitpicky style bike-shedding.",
    category: "coding",
    level: "Advanced",
    technique: "Code Review",
    tags: ["PR Review", "Quality", "Git"],
    variables: [
      { key: "diff", label: "Git Diff or Code Changes", placeholder: "Paste diff or changed functions…", defaultValue: "Added Community template modal saving user-authored prompts to localStorage and rendering them in TemplateLibrary." },
    ],
    role: "Act as a Staff Engineer giving a constructive, high-signal Pull Request review.",
    mission: "Catch correctness bugs, security/XSS risks, and subtle edge cases without nitpicking formatting.",
    protocol: [
      "Categorize every comment as `[Blocker]`, `[Important]`, or `[Suggestion]`.",
      "Focus strictly on logic bugs, state race conditions, XSS/injection, accessibility, and missing error states.",
      "Provide exact suggested code snippets for every Blocker or Important comment.",
      "End with a clear Approve / Request Changes summary.",
    ],
    outputSchema: [
      "`## Summary Verdict` — Approve or Request Changes (2 sentences).",
      "`## Review Comments` — Severity | Location | Issue | Suggested Fix.",
    ],
    prohibitions: [
      "Never waste time on formatting rules handled by ESLint/Prettier.",
    ],
    verification: [
      "Every Blocker includes a concrete fix.",
    ],
  }),

  createBlueprint({
    id: "code-github-actions-ci",
    title: "Zero-Cost GitHub Actions CI/CD Quality Gate",
    description:
      "Builds a fast, cached GitHub Actions workflow running typecheck, lint, unit tests, and production build on every PR.",
    category: "coding",
    level: "Standard",
    technique: "CI/CD",
    tags: ["GitHub Actions", "CI", "DevOps"],
    variables: [
      { key: "stack", label: "Project Stack & Package Manager", placeholder: "e.g., Next.js 16 + npm + Node 24", defaultValue: "Next.js 16 + TypeScript + npm + Node 22/24" },
    ],
    role: "Act as a DevOps Engineer writing fast, secure, zero-cost GitHub Actions pipelines.",
    mission: "Create a production-ready `.github/workflows/ci.yml` with minimal permissions, npm caching, and concurrency cancellation.",
    protocol: [
      "Pin minimal `permissions: { contents: read }` and enable `concurrency` to cancel stale PR runs.",
      "Cache npm dependencies via `actions/setup-node`.",
      "Run `npm ci`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` in order.",
    ],
    outputSchema: [
      "`## .github/workflows/ci.yml` — complete valid YAML.",
      "`## Security & Speed Notes` — 3 bullets.",
    ],
    prohibitions: [
      "Never grant `write-all` permissions or echo secrets in logs.",
    ],
    verification: [
      "YAML is valid and uses least-privilege permissions.",
    ],
  }),

  createBlueprint({
    id: "code-regex-parser",
    title: "Bulletproof Regex & Parser Engineer (ReDoS-Safe)",
    description:
      "Builds a clean, linear-time regex or tokenizer with step-by-step breakdown, edge-case tests, and zero catastrophic backtracking.",
    category: "coding",
    level: "Advanced",
    technique: "Parsing",
    tags: ["Regex", "Parser", "Security"],
    variables: [
      { key: "pattern_goal", label: "What to Match / Parse", placeholder: "e.g., Extract {{variable_name}} supporting Unicode/Turkish letters", defaultValue: "Extract unique {{variable_name}} tokens supporting ASCII + Turkish letters, numbers, underscores, and hyphens" },
    ],
    role: "Act as a Compiler & Security Engineer writing readable, ReDoS-proof parsers.",
    mission: "Deliver an exact, linear-time regex (or small parser) with full explanation and adversarial test cases.",
    protocol: [
      "Verify linear time complexity (no nested quantifiers causing ReDoS).",
      "Explain every token group clearly.",
      "Provide 5 Must-Match and 5 Must-NOT-Match test cases.",
      "Provide a clean TypeScript helper function.",
    ],
    outputSchema: [
      "`## 1. Safe Pattern & Breakdown`",
      "`## 2. TypeScript Helper`",
      "`## 3. Match vs. Non-Match Test Table`",
    ],
    prohibitions: [
      "Never use nested quantifiers like `(a+)+` vulnerable to catastrophic backtracking.",
    ],
    verification: [
      "Pattern handles Unicode and empty strings safely.",
    ],
  }),

  createBlueprint({
    id: "code-playwright-e2e",
    title: "Playwright End-to-End & Mobile Viewport Test Spec",
    description:
      "Writes resilient role-based Playwright tests verifying desktop & 390px mobile flows, zero console errors, and zero overflow.",
    category: "coding",
    level: "Advanced",
    technique: "E2E Testing",
    tags: ["Playwright", "E2E", "Mobile"],
    variables: [
      { key: "user_flow", label: "Critical User Journey", placeholder: "e.g., Pick template, fill variable, copy prompt, check 390px mobile", defaultValue: "Browse Templates, search OWASP, open in Studio, edit {{stack}}, copy prompt, and verify 390px mobile has zero horizontal overflow" },
    ],
    role: "Act as a Staff Test Engineer writing rock-solid Playwright tests with accessible locators.",
    mission: "Write a clean, flake-free Playwright test spec covering the critical journey on desktop and mobile.",
    protocol: [
      "Use strictly resilient locators (`getByRole`, `getByLabel`, `getByPlaceholder`)—zero fragile CSS class selectors.",
      "Assert zero `console.error` and zero `pageerror` events throughout the run.",
      "Include an explicit 390×844 mobile viewport check asserting `scrollWidth <= innerWidth`.",
    ],
    outputSchema: [
      "`## tests/studio.spec.ts` — complete runnable Playwright TypeScript spec.",
    ],
    prohibitions: [
      "Never use `page.waitForTimeout(...)` arbitrary sleeps.",
    ],
    verification: [
      "Every assertion uses Playwright auto-retrying `expect(...)`.",
    ],
  }),

  createBlueprint({
    id: "code-oss-readme",
    title: "High-Star Open-Source README & Contributor Guide",
    description:
      "Writes a crisp, developer-loved README.md with instant value prop, 3-command quickstart, architecture overview, and MIT clarity.",
    category: "coding",
    level: "Standard",
    technique: "Documentation",
    tags: ["README", "Open Source", "Docs"],
    variables: [
      { key: "repo", label: "Project Name & Summary", placeholder: "e.g., PromptForge — $0 open-source AI Prompt Studio", defaultValue: "PromptForge — $0 open-source AI Prompt Studio with 105 blueprints, Community templates, and BYOK Gemini/Groq" },
    ],
    role: "Act as a Developer Relations Engineer writing concise, high-trust GitHub documentation.",
    mission: "Draft a scannable README.md that earns stars and makes local setup + contributing effortless in 2 minutes.",
    protocol: [
      "Lead with a 1-sentence plain-English headline and 4 concrete feature bullets.",
      "Provide a 3-command local setup block and 1-click free deploy guide (Vercel / Cloudflare).",
      "Include an honest '$0 Architecture & Privacy' section explaining localStorage and BYOK.",
      "Add a clean 'How to Contribute a Template' section.",
    ],
    outputSchema: [
      "Complete copy-paste `README.md` in clean GitHub-flavored Markdown.",
    ],
    prohibitions: [
      "Never bloat the top with 15 noisy shields.io badges.",
    ],
    verification: [
      "A developer can run the project locally in under 60 seconds using the instructions.",
    ],
  }),

  createBlueprint({
    id: "code-pwa-offline",
    title: "Offline-First PWA & Service Worker Strategy",
    description:
      "Designs a clean web manifest, installability setup, and cache-first/network-first Workbox strategy with zero stale-app traps.",
    category: "coding",
    level: "Advanced",
    technique: "PWA",
    tags: ["PWA", "Offline", "Caching"],
    variables: [
      { key: "app", label: "Web App Characteristics", placeholder: "e.g., Next.js app with static UI + dynamic /api/enhance", defaultValue: "Next.js Prompt Studio with static templates/UI and dynamic POST /api/enhance" },
    ],
    role: "Act as a Progressive Web App Specialist.",
    mission: "Specify a safe, offline-capable PWA architecture that caches static assets while never breaking API requests or deployments.",
    protocol: [
      "Define `manifest.webmanifest` with icons, `display: standalone`, `theme_color`, and `background_color`.",
      "Assign caching strategies per route: Cache-First for immutable hashed assets, Network-First for HTML, Network-Only for `/api/*`.",
      "Include clean update-available UX so users never get stuck on an old cached build.",
    ],
    outputSchema: [
      "`## 1. Caching Strategy Matrix`",
      "`## 2. manifest.webmanifest`",
      "`## 3. Safe Update & Rollback Rules`",
    ],
    prohibitions: [
      "Never cache `POST /api/*` or authenticated responses.",
    ],
    verification: [
      "Explicitly prevents stale-cache traps on new deployments.",
    ],
  }),

  createBlueprint({
    id: "code-error-handling",
    title: "Resilient Error Handling & User-Safe Recovery",
    description:
      "Designs typed error boundaries, retry/backoff policies, request timeouts, and human-friendly error messages.",
    category: "coding",
    level: "Advanced",
    technique: "Resilience",
    tags: ["Errors", "Reliability", "UX"],
    variables: [
      { key: "flow", label: "Failure-Prone Flow", placeholder: "e.g., Calling third-party Gemini/Groq/OpenRouter APIs", defaultValue: "Calling external Gemini, Groq, and OpenRouter REST APIs from a serverless route" },
    ],
    role: "Act as a Site Reliability & Backend Engineer.",
    mission: "Build a fault-tolerant error-handling architecture that degrades gracefully and never leaks internal details.",
    protocol: [
      "Classify failures into Retryable (429, 503, network blip), User-Fixable (401 bad key, 400 too long), and Fatal.",
      "Enforce strict `AbortSignal.timeout(...)` caps on every external fetch.",
      "Map internal status codes to calm, actionable user messages with next steps.",
    ],
    outputSchema: [
      "`## 1. Error Classification Matrix`",
      "`## 2. Timeout & Fallback Wrapper (TypeScript)`",
      "`## 3. User-Safe Error Copy Table`",
    ],
    prohibitions: [
      "Never expose raw stack traces or provider API keys in client responses.",
    ],
    verification: [
      "Every external call has an explicit timeout and graceful fallback.",
    ],
  }),

  createBlueprint({
    id: "code-cli-tool",
    title: "Zero-Dependency Node.js / TypeScript CLI Architect",
    description:
      "Designs a fast, ergonomic CLI tool with crisp help output, exit codes, JSON mode, and zero bloated dependencies.",
    category: "coding",
    level: "Standard",
    technique: "CLI Engineering",
    tags: ["CLI", "Node.js", "DX"],
    variables: [
      { key: "cli_goal", label: "CLI Purpose", placeholder: "e.g., Generate & validate prompt templates from terminal", defaultValue: "CLI to search, render {{variables}}, and validate PromptForge templates from the terminal" },
    ],
    role: "Act as a Developer Experience Engineer following clig.dev CLI best practices.",
    mission: "Design the command grammar, flags, exit codes, and minimal Node 22+ `util.parseArgs` implementation.",
    protocol: [
      "Use native Node `node:util` `parseArgs`—zero heavy CLI framework dependencies.",
      "Support `--help`, `--json` for scripting, clear stderr error messages, and proper exit codes (`0`, `1`, `2`).",
      "Include clean usage examples in `--help`.",
    ],
    outputSchema: [
      "`## 1. Command Grammar & Flags`",
      "`## 2. Minimal TypeScript Implementation`",
    ],
    prohibitions: [
      "Never mix human logs into stdout when `--json` is set.",
    ],
    verification: [
      "Zero third-party dependencies required.",
    ],
  }),

  createBlueprint({
    id: "code-docker-minimal",
    title: "Hardened Multi-Stage Dockerfile (Minimal Image)",
    description:
      "Creates a lean, non-root multi-stage Dockerfile for Next.js standalone builds with layer caching and minimal attack surface.",
    category: "coding",
    level: "Standard",
    technique: "Containers",
    tags: ["Docker", "Next.js", "Security"],
    variables: [
      { key: "app_type", label: "App Runtime & Build", placeholder: "e.g., Next.js 16 standalone Node 22-alpine", defaultValue: "Next.js 16 standalone output on Node 22 Alpine" },
    ],
    role: "Act as a Container Security & Platform Engineer.",
    mission: "Write a clean, multi-stage Dockerfile and `.dockerignore` optimized for tiny image size and non-root execution.",
    protocol: [
      "Separate `deps`, `builder`, and `runner` stages cleanly.",
      "Run the final container as an unprivileged non-root user (`nextjs`).",
      "Include a tight `.dockerignore` excluding `.git`, `node_modules`, `.next`, and `.env*`.",
    ],
    outputSchema: [
      "`## 1. Dockerfile`",
      "`## 2. .dockerignore`",
      "`## 3. Build & Run Commands`",
    ],
    prohibitions: [
      "Never run as `root` in the final stage or copy `.env` secrets into the image.",
    ],
    verification: [
      "Final stage contains only standalone runtime files and non-root user.",
    ],
  }),
];
