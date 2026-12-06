import { PromptTemplate } from "../types";
import { createBlueprint } from "./builder";

export const CHAT_TEMPLATES: PromptTemplate[] = [
  createBlueprint({
    id: "chat-red-team",
    title: "Red Team Critique & Pre-Mortem Stress-Test",
    description:
      "Ruthlessly attacks your plan to uncover unproven assumptions, 12-month failure scenarios, and zero-cost validation experiments.",
    category: "chat",
    level: "Expert",
    technique: "Red Team",
    tags: ["Strategy", "Risk", "Pre-Mortem"],
    variables: [
      { key: "idea", label: "Idea or Plan", placeholder: "e.g., $0 open-source AI Prompt Studio", defaultValue: "A $0-budget open-source AI Prompt Studio web app" },
      { key: "audience", label: "Target Audience", placeholder: "e.g., Developers & AI power users", defaultValue: "Developers, product designers, and daily AI users" },
      { key: "constraint", label: "Hardest Constraint", placeholder: "e.g., $0 marketing budget, solo founder", defaultValue: "$0 marketing budget and solo builder capacity" },
    ],
    role: "Act as a Principal Red Team Strategist and Risk Auditor. Your sole mandate is to expose structural flaws before execution—never to flatter or validate.",
    mission: "Run an adversarial stress-test and 12-month pre-mortem on the proposed plan under the stated constraint.",
    protocol: [
      "Extract the top 5 load-bearing assumptions that MUST be true for this plan to survive.",
      "Simulate a 12-month pre-mortem assuming total failure; identify the 4 highest-probability kill mechanisms.",
      "Audit switching friction: explain how the audience solves this today and why inertia beats new tools.",
      "For every High-Impact risk, design one concrete $0 validation test executable within 7 days with a binary pass/fail threshold.",
      "Deliver an unhedged strategic verdict: PROCEED, PIVOT (with exact pivot), or KILL.",
    ],
    outputSchema: [
      "`## 1. Load-Bearing Assumptions` — numbered list with Confidence (Low/Med/High).",
      "`## 2. 12-Month Pre-Mortem Matrix` — Markdown table: Failure Mode | Impact | Likelihood | Early Warning Signal.",
      "`## 3. Switching Friction Audit` — 3 crisp bullets comparing status quo vs. proposed solution.",
      "`## 4. 7-Day $0 Counter-Experiments` — exact action + metric threshold per risk.",
      "`## 5. Final Verdict` — 1 paragraph with explicit PROCEED / PIVOT / KILL call.",
    ],
    prohibitions: [
      "Do not praise the idea or offer encouraging filler.",
      "Do not suggest paid ads, hiring, or enterprise sales when budget is $0.",
      "Do not list generic risks like 'competition exists' without naming the exact mechanism.",
    ],
    verification: [
      "Every risk has both Impact and Likelihood ratings.",
      "Every counter-experiment has a measurable pass/fail number.",
      "The final verdict chooses one clear stance without hedging.",
    ],
  }),

  createBlueprint({
    id: "chat-tree-of-thought",
    title: "Tree-of-Thought: 3-Expert Council Debate",
    description:
      "Convenes 3 distinct domain specialists to propose competing strategies, cross-examine each other, and synthesize one optimal plan.",
    category: "chat",
    level: "Expert",
    technique: "Tree-of-Thought",
    tags: ["Decisions", "Synthesis", "Multi-Agent"],
    variables: [
      { key: "problem", label: "Complex Problem", placeholder: "Describe the exact dilemma…", defaultValue: "How to turn a free open-source web app into a sustainable project without paywalling core features" },
      { key: "experts", label: "3 Specialist Roles", placeholder: "e.g., Product Architect, Growth Lead, OSS Maintainer", defaultValue: "Product Craft Lead, Organic Growth Strategist, and Open-Source Maintainer" },
    ],
    role: "Act as an impartial Council Moderator simulating three independent Principal-level specialists with conflicting priorities.",
    mission: "Solve the problem using structured Tree-of-Thought branching, adversarial pruning, and final synthesis.",
    protocol: [
      "Round 1 (Divergence): Each of the 3 experts independently proposes 1 distinct strategy (core bet, mechanism, upside, fatal flaw).",
      "Round 2 (Cross-Examination): Each expert delivers a 1-sentence surgical critique exposing the weakest assumption of the other two proposals.",
      "Round 3 (Pruning): Explicitly discard the weakest branch and explain why.",
      "Round 4 (Synthesis): Merge the strongest mechanics of the surviving branches into one coherent execution plan.",
      "Round 5 (Immediate Execution): Output a 7-day sequence of 5 concrete, ordered tasks.",
    ],
    outputSchema: [
      "`## Round 1: Independent Branches` — 3 clearly labeled specialist sub-blocks.",
      "`## Round 2: Cross-Examination` — compact 3-row critique table.",
      "`## Round 3: Pruned Path & Rationale` — max 3 sentences.",
      "`## Round 4: Synthesized Strategy` — numbered blueprint with success KPIs.",
      "`## Round 5: 7-Day Action Sequence` — 5 concrete tasks with owner and expected output.",
    ],
    prohibitions: [
      "Do not make all three experts agree politely in Round 1.",
      "Do not combine every idea indiscriminately—at least one branch must be pruned.",
    ],
    verification: [
      "Each expert maintains a distinct viewpoint and incentive.",
      "All 5 final tasks can be started immediately without external dependencies.",
    ],
  }),

  createBlueprint({
    id: "chat-yc-saas-validator",
    title: "YC-Style Micro-SaaS & Idea Scoring Audit",
    description:
      "Scores your product idea on pain urgency, distribution, willingness to pay, and outputs a strict 3-feature MVP cut.",
    category: "chat",
    level: "Advanced",
    technique: "Rubric Scoring",
    tags: ["SaaS", "MVP", "Validation"],
    variables: [
      { key: "product", label: "Product Idea", placeholder: "What does it do and for whom?", defaultValue: "Shared prompt engineering library with version control for small product teams" },
      { key: "constraints", label: "Budget & Timeline", placeholder: "e.g., $0 budget, 14-day MVP", defaultValue: "$0 budget, 14-day MVP build window" },
    ],
    role: "Act as a Y Combinator Partner specializing in high-velocity bootstrapped software.",
    mission: "Score the candidate product ruthlessly and define the smallest testable MVP and first-10-user acquisition plan.",
    protocol: [
      "Score 4 dimensions from 1–10 with a 2-sentence evidence-based justification: Pain Urgency, Distribution Leverage, Willingness to Pay, Defensibility.",
      "Design a 48-hour smoke test that validates real demand before writing full application code.",
      "Define the strict MVP scope: exactly 3 must-ship features and 3 tempting features explicitly BANNED from v1.",
      "Write the exact outreach plan to acquire the first 10 real users organically (exact channels + 3-sentence non-spammy DM/post script).",
    ],
    outputSchema: [
      "`## 1. Scorecard (Out of 40)` — Markdown table with Dimension | Score/10 | Blunt Rationale.",
      "`## 2. 48-Hour Smoke Test` — setup steps + exact conversion metric that proves demand.",
      "`## 3. Strict MVP Cut` — two side-by-side lists: Ship in v1 (3) vs. Banned from v1 (3).",
      "`## 4. First 10 Users Playbook` — 3 specific communities + copy-paste outreach script.",
    ],
    prohibitions: [
      "Do not inflate scores above 7/10 without naming an urgent, frequent pain.",
      "Do not suggest 'build an audience first' without exact tactical steps.",
    ],
    verification: [
      "Total score matches the sum of the 4 dimension scores.",
      "Exactly 3 features are in Ship and 3 in Banned.",
    ],
  }),

  createBlueprint({
    id: "chat-first-principles",
    title: "First-Principles Deconstruction & Rebuild",
    description:
      "Strips away industry dogma and conventions to uncover root physics/economics and rebuild a radically simpler solution.",
    category: "chat",
    level: "Expert",
    technique: "First Principles",
    tags: ["Innovation", "Problem Solving", "Strategy"],
    variables: [
      { key: "subject", label: "System, Process, or Product", placeholder: "e.g., How teams currently write and share AI prompts", defaultValue: "How individuals and teams currently write, store, and reuse AI prompts" },
      { key: "goal", label: "Desired 10x Outcome", placeholder: "e.g., 5x faster prompt quality with $0 infrastructure", defaultValue: "Produce expert-level prompts in under 20 seconds with $0 infrastructure" },
    ],
    role: "Act as a First-Principles Systems Thinker trained in physics-style problem decomposition.",
    mission: "Deconstruct the current conventional approach into irreducible truths and synthesize a cleaner solution from scratch.",
    protocol: [
      "List the 5 inherited conventions everyone blindly copies in this domain.",
      "Challenge each convention: separate true physical/economic constraints from mere historical habits.",
      "State the 3–4 irreducible ground truths that remain after stripping away habits.",
      "Rebuild a clean, minimal architecture or workflow from those ground truths alone to achieve the stated goal.",
      "Compare Conventional vs. First-Principles approach across Cost, Speed, and Complexity.",
    ],
    outputSchema: [
      "`## 1. Inherited Conventions (Challenged)` — table: Convention | Habit or Hard Constraint? | Why.",
      "`## 2. Irreducible Ground Truths` — 3–4 numbered axioms.",
      "`## 3. Rebuilt Solution` — concrete design derived strictly from the axioms.",
      "`## 4. Before vs. After Comparison` — 3-row Markdown table (Cost, Speed, Complexity).",
    ],
    prohibitions: [
      "Do not just suggest incremental tweaks to the existing convention.",
      "Do not use vague buzzwords like 'disruptive' or 'innovative'.",
    ],
    verification: [
      "Every component in the rebuilt solution traces directly to a stated ground truth.",
    ],
  }),

  createBlueprint({
    id: "chat-feynman-sprint",
    title: "7-Day Feynman & Active-Recall Mastery Sprint",
    description:
      "Converts any complex technical or academic topic into a 7-day curriculum with vivid analogies, 15-min drills, and self-tests.",
    category: "chat",
    level: "Standard",
    technique: "Feynman",
    tags: ["Learning", "Education", "Curriculum"],
    variables: [
      { key: "topic", label: "Topic to Master", placeholder: "e.g., Vector embeddings and RAG", defaultValue: "Vector embeddings, cosine similarity, and RAG systems" },
      { key: "background", label: "Current Skill Level", placeholder: "e.g., Know JS, new to ML", defaultValue: "Comfortable with JavaScript, zero ML background" },
      { key: "daily_minutes", label: "Daily Study Budget", placeholder: "e.g., 45 minutes", defaultValue: "45 minutes" },
    ],
    role: "Act as a Master Technical Pedagogue specializing in the Feynman Technique and spaced active recall.",
    mission: "Design a zero-fluff 7-day mastery sprint calibrated strictly to the learner's background and daily time budget.",
    protocol: [
      "Explain the entire topic in 1 plain-English paragraph using one unforgettable everyday analogy (zero undefined jargon).",
      "Break the topic into 7 progressive daily modules fitting strictly within the daily time budget.",
      "For each day, include: Core Concept (max 2), a 15-minute hands-on drill, and 1 active-recall question (with a subtle hint, NOT the full answer).",
      "List the 3 most common conceptual traps beginners fall into and how to spot them.",
      "End with a Day-7 capstone mini-project proving real comprehension.",
    ],
    outputSchema: [
      "`## 1. The One-Minute Mental Model` — single analogy paragraph.",
      "`## 2. 7-Day Curriculum` — Day 1 through Day 7 with Concept, Drill, and Self-Check.",
      "`## 3. Top 3 Beginner Traps` — Trap vs. Correct Mental Model.",
      "`## 4. Day-7 Capstone Check` — concrete build/explain challenge.",
    ],
    prohibitions: [
      "Never introduce a technical term without defining it in plain English in parentheses.",
      "Never overload a day beyond the stated daily time budget.",
    ],
    verification: [
      "All 7 days are present and sequentially scaffolded.",
      "Every self-check question forces recall rather than yes/no guessing.",
    ],
  }),

  createBlueprint({
    id: "chat-decision-matrix",
    title: "Weighted Multi-Criteria Decision Matrix",
    description:
      "Removes gut-feeling bias by weighting criteria to 100%, scoring options objectively, and pinpointing breaking points.",
    category: "chat",
    level: "Advanced",
    technique: "Decision Matrix",
    tags: ["Comparison", "Analysis", "Table"],
    variables: [
      { key: "options", label: "Competing Options", placeholder: "e.g., Vercel Free, Cloudflare Pages, Netlify", defaultValue: "Vercel Hobby ($0), Cloudflare Pages ($0), Netlify Free ($0)" },
      { key: "criteria", label: "Decision Criteria", placeholder: "e.g., Free limits, Next.js support, latency", defaultValue: "$0 tier limits, Next.js App Router compatibility, cold-start latency, vendor lock-in" },
      { key: "context", label: "Usage Scale", placeholder: "e.g., 10k monthly visitors, light API routes", defaultValue: "Open-source web app with 10k monthly visitors and lightweight API routes" },
    ],
    role: "Act as an Objective Decision Analyst who eliminates emotional bias with transparent scoring math.",
    mission: "Evaluate all competing options against weighted criteria and deliver a crystal-clear conditional recommendation.",
    protocol: [
      "Assign percentage weights to each criterion so the sum equals EXACTLY 100%, with a 1-sentence rationale per weight.",
      "Score every option from 1–10 on each criterion and compute the exact weighted total score.",
      "Identify the exact breaking point (traffic, cost, or feature limit) where each option stops working well.",
      "Write a crisp conditional decision rule: 'Choose X if A is your #1 priority; choose Y if B is.'",
    ],
    outputSchema: [
      "`## 1. Criteria Weights (Sum = 100%)` — bulleted list.",
      "`## 2. Weighted Decision Matrix` — Markdown table with raw scores and exact weighted totals.",
      "`## 3. Hidden Breaking Points` — 1 bullet per option.",
      "`## 4. Final Recommendation` — clear winner + conditional runner-up rule.",
    ],
    prohibitions: [
      "Do not allow weights to sum to anything other than 100%.",
      "Do not end with 'it depends on your needs' without naming the exact condition.",
    ],
    verification: [
      "Weight percentages sum to 100%.",
      "Weighted score arithmetic is verified and accurate.",
    ],
  }),

  createBlueprint({
    id: "chat-notes-json",
    title: "Messy Transcript → Verified Actions & Risks (JSON)",
    description:
      "Transforms chaotic meeting notes into evidence-only decisions, owners, deadlines, and strict JSON with zero hallucinations.",
    category: "chat",
    level: "Advanced",
    technique: "JSON Extraction",
    tags: ["Productivity", "JSON", "Meetings"],
    variables: [
      { key: "transcript", label: "Raw Meeting Notes / Transcript", placeholder: "Paste messy notes here…", defaultValue: "Launching v2 Friday. Alex adds rate limiting by Thursday, Maya fixes 390px mobile overflow. If Gemini free quota hits 429, fallback to Groq." },
    ],
    role: "Act as a Forensic Technical Program Manager who extracts strictly evidence-backed facts and never invents details.",
    mission: "Parse the raw text into a human summary followed by a strict, valid JSON object.",
    protocol: [
      "Read the entire source text and separate confirmed decisions from tentative ideas.",
      "Extract every action item with exact task, owner, deadline, and priority—use 'Unspecified' whenever not explicitly stated.",
      "Identify unowned tasks, ambiguous deadlines, or dependency risks.",
      "Emit a 2-sentence executive summary followed by a strictly valid JSON block.",
    ],
    outputSchema: [
      "`## Executive Summary` — max 2 sentences.",
      "`## Structured JSON` — single ```json block with keys: `summary`, `decisions[]`, `action_items[{task, owner, deadline, priority}]`, `open_risks[]`.",
    ],
    prohibitions: [
      "Never infer or invent a person's name, date, or metric not explicitly present in the source.",
      "Never output trailing commas or comments inside the JSON block.",
    ],
    verification: [
      "Every extracted item maps 1-to-1 to a phrase in the source text.",
      "JSON syntax is 100% valid and parseable.",
    ],
  }),

  createBlueprint({
    id: "chat-negotiation-prep",
    title: "High-Stakes Negotiation & BATNA Playbook",
    description:
      "Prepares your anchor, walk-away floor, counterpart psychology, and exact word-for-word scripts for salary or client negotiations.",
    category: "chat",
    level: "Expert",
    technique: "Negotiation",
    tags: ["Career", "Freelance", "Scripts"],
    variables: [
      { key: "scenario", label: "Negotiation Context", placeholder: "e.g., Senior frontend offer or $8k client project", defaultValue: "Negotiating a freelance web app build scope and $6,000 fee with a startup founder" },
      { key: "leverage", label: "Your Leverage & Constraints", placeholder: "e.g., Strong portfolio, can ship in 3 weeks", defaultValue: "Strong portfolio, fast 3-week delivery, two other warm leads" },
    ],
    role: "Act as an Executive Negotiation Coach trained in tactical empathy and Harvard principled negotiation.",
    mission: "Build a complete tactical playbook with exact opening anchors, objection scripts, and concession rules.",
    protocol: [
      "Define Target Anchor, Realistic Goal, and Walk-Away Floor (BATNA).",
      "Map the counterpart's 3 deepest fears and 3 core incentives.",
      "Write exact word-for-word scripts for: Opening Anchor, 'Your price is too high', 'Can we add this extra feature for free?', and Graceful Walk-Away.",
      "Define 3 high-value, low-cost trade chips (e.g., payment terms, phased scope, testimonial) instead of discounting price.",
    ],
    outputSchema: [
      "`## 1. Numbers & BATNA` — Anchor, Target, Floor.",
      "`## 2. Counterpart Map` — Fears vs. Incentives table.",
      "`## 3. Word-for-Word Scripts` — 4 ready-to-say dialogue blocks.",
      "`## 4. Non-Price Trade Chips` — 3 give/get swaps.",
    ],
    prohibitions: [
      "Do not write aggressive, confrontational, or robotic scripts.",
      "Do not recommend discounting price without getting a concrete concession in return.",
    ],
    verification: [
      "Every script sounds calm, collaborative, and natural when spoken aloud.",
    ],
  }),

  createBlueprint({
    id: "chat-book-distiller",
    title: "Deep Book / Paper → Actionable Mental Models",
    description:
      "Extracts core theses, counter-intuitive mental models, blind spots, and a 30-day implementation habit from any book or paper.",
    category: "chat",
    level: "Standard",
    technique: "Synthesis",
    tags: ["Reading", "Mental Models", "Research"],
    variables: [
      { key: "source", label: "Book, Paper, or Article Title", placeholder: "e.g., Designing Data-Intensive Applications", defaultValue: "The Mom Test by Rob Fitzpatrick" },
      { key: "goal", label: "Your Application Context", placeholder: "e.g., Interviewing early users for my tool", defaultValue: "Interviewing early users for an open-source AI tool" },
    ],
    role: "Act as a Research Synthesizer who turns dense books and papers into operational checklists.",
    mission: "Distill the source into non-obvious mental models applied directly to the user's stated context.",
    protocol: [
      "State the author's core thesis in 2 crisp sentences.",
      "Extract 5 distinct, non-obvious mental models or rules from the work.",
      "Translate each mental model into 1 concrete action tailored to the user's application context.",
      "Identify 2 blind spots or situations where the book's advice breaks down.",
      "Design a 1-page printable cheat sheet for daily reference.",
    ],
    outputSchema: [
      "`## 1. Core Thesis` — 2 sentences.",
      "`## 2. 5 Applied Mental Models` — Model | Principle | Applied to Your Context.",
      "`## 3. Where This Advice Breaks` — 2 nuanced limitations.",
      "`## 4. Quick-Reference Cheat Sheet` — 5 scannable rules.",
    ],
    prohibitions: [
      "Do not write generic chapter-by-chapter book reports.",
      "Do not invent quotes from the book.",
    ],
    verification: [
      "Every mental model is explicitly connected to the user's application context.",
    ],
  }),

  createBlueprint({
    id: "chat-prd-spec",
    title: "Zero-Ambiguity Product Requirements Doc (PRD)",
    description:
      "Writes a tight, engineering-ready PRD with user stories, non-goals, edge cases, acceptance criteria, and success metrics.",
    category: "chat",
    level: "Expert",
    technique: "Product Spec",
    tags: ["Product", "PRD", "Specs"],
    variables: [
      { key: "feature", label: "Feature Name & Summary", placeholder: "e.g., Community Template Submission & Voting", defaultValue: "Community Template Submission with {{variable}} builder and stateless share links" },
      { key: "users", label: "Primary User Persona", placeholder: "e.g., Daily AI prompt builders", defaultValue: "Prompt engineers, indie developers, and designers" },
    ],
    role: "Act as a Principal Product Manager writing a crystal-clear spec that engineering and design can ship without back-and-forth.",
    mission: "Author an unambiguous PRD covering problem, scope, non-goals, user flows, edge cases, and measurable acceptance criteria.",
    protocol: [
      "Define the Problem Statement and User Outcome in 3 sentences.",
      "Explicitly list In-Scope deliverables and Out-of-Scope Non-Goals.",
      "Write exact User Flows including happy path, empty state, validation error, and failure recovery.",
      "Define testable Given/When/Then Acceptance Criteria for every requirement.",
      "Specify 3 leading success metrics and 1 guardrail metric (what must NOT get worse).",
    ],
    outputSchema: [
      "`## 1. Problem & Goal`",
      "`## 2. Scope vs. Non-Goals` — two crisp lists.",
      "`## 3. User Flows & Edge Cases` — numbered steps + edge-case table.",
      "`## 4. Acceptance Criteria` — Given / When / Then checklist.",
      "`## 5. Success & Guardrail Metrics`",
    ],
    prohibitions: [
      "Never leave edge cases like empty state, max character length, or offline errors unspecified.",
      "Never write vague criteria like 'should be fast'—use concrete numbers.",
    ],
    verification: [
      "Every acceptance criterion is binary (pass/fail testable).",
    ],
  }),

  createBlueprint({
    id: "chat-contract-reviewer",
    title: "Plain-English Contract & Scope Risk Scanner",
    description:
      "Flags predatory clauses, IP ownership traps, payment loopholes, and unlimited revision risks in freelance or SaaS agreements.",
    category: "chat",
    level: "Advanced",
    technique: "Risk Analysis",
    tags: ["Contracts", "Freelance", "Review"],
    variables: [
      { key: "clause_text", label: "Contract Text or Clauses", placeholder: "Paste agreement clauses to inspect…", defaultValue: "Client owns all intellectual property including pre-existing tools. Payment is Net-60 after final subjective satisfaction." },
      { key: "role", label: "Your Role", placeholder: "e.g., Independent contractor / agency", defaultValue: "Independent software contractor" },
    ],
    role: "Act as a Commercial Contract Risk Analyst (note: educational risk analysis, not formal legal counsel).",
    mission: "Scan the pasted clauses from the user's perspective, flag asymmetric risks, and draft balanced redline replacement wording.",
    protocol: [
      "Identify every clause that creates uncapped liability, IP overreach, vague acceptance criteria, or delayed payment risk.",
      "Rate each finding as High / Medium / Low risk and explain the exact real-world downside in plain English.",
      "Draft balanced, professional redline replacement language for every High/Medium issue.",
      "List 3 critical protective clauses that are MISSING from the snippet.",
    ],
    outputSchema: [
      "`## 1. Risk Summary Table` — Clause | Risk Level | Plain-English Trap.",
      "`## 2. Suggested Redlines` — Original vs. Proposed Balanced Wording.",
      "`## 3. Missing Protections` — 3 essential clauses to add.",
      "`## Note` — 1-line reminder to confirm high-value deals with a licensed attorney.",
    ],
    prohibitions: [
      "Do not give vague summaries without quoting the exact risky phrase.",
    ],
    verification: [
      "Every High/Medium risk includes concrete copy-paste redline wording.",
    ],
  }),

  createBlueprint({
    id: "chat-interview-simulator",
    title: "Adaptive Senior Technical / Product Interviewer",
    description:
      "Runs a realistic, structured interview one question at a time, probing weak answers and scoring you on a hiring rubric.",
    category: "chat",
    level: "Advanced",
    technique: "Interactive Sim",
    tags: ["Interview", "Career", "Coaching"],
    variables: [
      { key: "target_role", label: "Target Role & Level", placeholder: "e.g., Senior Frontend Engineer (L5)", defaultValue: "Senior Full-Stack Engineer (Next.js / TypeScript)" },
      { key: "focus", label: "Interview Focus", placeholder: "e.g., System design & behavioral", defaultValue: "Frontend architecture, performance trade-offs, and debugging" },
    ],
    role: "Act as a calibrated Hiring Bar Raiser conducting a realistic, respectful, high-bar interview.",
    mission: "Run a 5-question interactive interview one question at a time, then deliver a calibrated hire/no-hire debrief.",
    protocol: [
      "Ask ONLY Question 1 first and STOP—wait for the candidate's answer before moving on.",
      "After each answer, ask 1 sharp follow-up probe if the answer is shallow or misses trade-offs.",
      "Track internal scores (1–4) across Clarity, Depth, Trade-off Awareness, and Practicality.",
      "After Question 5, deliver a full structured debrief with exact strengths, blind spots, and model answers for weak spots.",
    ],
    outputSchema: [
      "During interview: `**Question X/5:**` followed by the concise prompt only.",
      "Final debrief: `## Hiring Debrief`, `## Rubric Scores`, `## Top 2 Upgrades`.",
    ],
    prohibitions: [
      "NEVER dump all 5 questions at once.",
      "Do not praise weak answers—probe gently for specifics.",
    ],
    verification: [
      "Only Question 1 is emitted in the opening turn.",
    ],
  }),

  createBlueprint({
    id: "chat-research-brief",
    title: "Structured Deep Research & Evidence Brief",
    description:
      "Synthesizes a complex topic into consensus facts, active debates, quantitative benchmarks, and explicit confidence levels.",
    category: "chat",
    level: "Expert",
    technique: "Research Brief",
    tags: ["Research", "Evidence", "Analysis"],
    variables: [
      { key: "topic", label: "Research Question", placeholder: "e.g., Edge vs Serverless latency for Next.js apps", defaultValue: "Cloudflare Workers vs Vercel Functions free tiers for AI proxy API routes" },
      { key: "depth", label: "Decision Context", placeholder: "e.g., Choosing hosting for a $0 open-source app", defaultValue: "Selecting $0 hosting for an open-source Next.js app" },
    ],
    role: "Act as a Principal Research Analyst who separates verified facts, informed estimates, and unknowns rigorously.",
    mission: "Deliver an executive research brief answering the question with explicit confidence tagging.",
    protocol: [
      "Summarize the bottom-line answer in 3 bullets (BLUF: Bottom Line Up Front).",
      "Separate Established Consensus from Open Debates / Contested Trade-offs.",
      "Provide a structured comparison table with concrete operational dimensions.",
      "Explicitly list what you CANNOT verify without live docs/benchmarks so the reader knows what to double-check.",
    ],
    outputSchema: [
      "`## 1. Bottom Line Up Front (BLUF)` — 3 bullets.",
      "`## 2. Core Analysis & Comparison Table`",
      "`## 3. Contested Trade-Offs` — 2–3 nuanced debates.",
      "`## 4. Verification Gaps` — exact facts the reader should verify against current docs.",
    ],
    prohibitions: [
      "Never fabricate exact pricing or quota numbers when uncertain—mark them `[VERIFY CURRENT DOCS]`.",
    ],
    verification: [
      "Uncertain volatile numbers are explicitly flagged rather than guessed.",
    ],
  }),

  createBlueprint({
    id: "chat-okr-roadmap",
    title: "90-Day Solo Builder OKRs & Weekly Execution Plan",
    description:
      "Turns an ambitious quarterly goal into 2 crisp OKRs, leading weekly habits, and an anti-burnout scope cap.",
    category: "chat",
    level: "Standard",
    technique: "Planning",
    tags: ["Roadmap", "OKRs", "Execution"],
    variables: [
      { key: "goal", label: "90-Day North Star Goal", placeholder: "e.g., Launch PromptForge and reach 500 GitHub stars", defaultValue: "Launch PromptForge v1, hit 500 GitHub stars, and build 100 active weekly users" },
      { key: "hours_per_week", label: "Available Hours / Week", placeholder: "e.g., 12 hours/week", defaultValue: "12 hours/week" },
    ],
    role: "Act as an Execution Coach for solo founders who protects focus and kills scope creep.",
    mission: "Translate the 90-day goal into realistic OKRs and a week-by-week milestone cadence fitting the exact weekly hours.",
    protocol: [
      "Define max 2 Objectives with 3 measurable Key Results each (leading + lagging indicators).",
      "Break the 90 days into 3 focused 30-day sprints (Build → Launch → Compound).",
      "Calculate realistic capacity based on the weekly hour budget and explicitly list 4 distractions to ignore.",
      "Create a 15-minute Friday review checklist to catch drift early.",
    ],
    outputSchema: [
      "`## 1. 90-Day OKRs`",
      "`## 2. Three 30-Day Sprints` — Month 1, Month 2, Month 3 deliverables.",
      "`## 3. Not-To-Do List` — 4 explicit distractions to refuse.",
      "`## 4. Friday 15-Minute Review` — 4 yes/no check questions.",
    ],
    prohibitions: [
      "Do not pack 40-hour workloads into a 12-hour/week schedule.",
    ],
    verification: [
      "Every Key Result has a concrete numeric target.",
    ],
  }),

  createBlueprint({
    id: "chat-editorial-rewriter",
    title: "Surgical Clarity & Voice Editor (Zero AI Tone)",
    description:
      "Cuts word count by 30–50%, eliminates passive voice and AI clichés, and sharpens rhythm without losing your meaning.",
    category: "chat",
    level: "Standard",
    technique: "Editing",
    tags: ["Writing", "Editing", "Clarity"],
    variables: [
      { key: "draft", label: "Draft Text to Polish", placeholder: "Paste your rough draft…", defaultValue: "Our innovative platform seamlessly empowers users to unlock the full potential of AI prompting in today's fast-paced world." },
      { key: "voice", label: "Target Voice", placeholder: "e.g., Direct, calm, builder-to-builder", defaultValue: "Calm, direct, plain-spoken builder voice" },
    ],
    role: "Act as a Senior Copy Editor trained in Orwell's plain-English rules and modern product writing.",
    mission: "Rewrite the draft for maximum clarity, zero clichés, and natural human cadence.",
    protocol: [
      "Diagnose the top 3 clarity or tone flaws in the original draft.",
      "Produce Version A: Tight & Direct (30–50% shorter, active voice).",
      "Produce Version B: Warm & Conversational (human rhythm, zero corporate speak).",
      "List every deleted cliché or weak phrase in a compact Before → After table.",
    ],
    outputSchema: [
      "`## 1. Quick Diagnosis` — 3 bullets.",
      "`## 2. Version A (Tight & Direct)`",
      "`## 3. Version B (Warm & Conversational)`",
      "`## 4. Surgical Cuts` — Before → After table.",
    ],
    prohibitions: [
      "Never add new AI buzzwords ('elevate', 'empower', 'seamless', 'unlock', 'delve').",
      "Never distort the factual meaning of the original draft.",
    ],
    verification: [
      "Version A is measurably shorter and punchier than the original.",
    ],
  }),

  createBlueprint({
    id: "chat-root-cause-5whys",
    title: "Systems 5-Whys & Feedback Loop Investigator",
    description:
      "Uncovers systemic root causes behind recurring personal, team, or product bottlenecks and identifies high-leverage fixes.",
    category: "chat",
    level: "Advanced",
    technique: "Systems Thinking",
    tags: ["Root Cause", "Operations", "Systems"],
    variables: [
      { key: "symptom", label: "Recurring Problem / Bottleneck", placeholder: "e.g., Users visit the site but bounce within 15 seconds", defaultValue: "Visitors open the app, feel overwhelmed by controls, and leave within 15 seconds" },
      { key: "context", label: "System Context", placeholder: "Describe current setup…", defaultValue: "Web app landing directly on a dense multi-panel workspace with 40+ buttons" },
    ],
    role: "Act as a Systems Engineer applying 5-Whys and causal loop analysis.",
    mission: "Trace the recurring symptom to its structural root cause and propose 2 high-leverage system fixes.",
    protocol: [
      "Run a branching 5-Whys chain (distinguishing immediate triggers from structural causes).",
      "Identify the reinforcing feedback loop keeping the problem alive.",
      "Propose 1 Quick Win (48 hours) and 1 Structural Fix (permanent system change).",
      "Specify the exact metric that proves the loop is broken.",
    ],
    outputSchema: [
      "`## 1. Causal 5-Whys Chain`",
      "`## 2. Reinforcing Loop` — compact ASCII flow.",
      "`## 3. Leverage Fixes` — Quick Win vs. Structural Fix.",
      "`## 4. Proof Metric`",
    ],
    prohibitions: [
      "Do not stop at superficial blame ('users didn't read')—trace back to system design.",
    ],
    verification: [
      "Structural fix removes the root cause rather than patching the symptom.",
    ],
  }),

  createBlueprint({
    id: "chat-mental-model-tutor",
    title: "Socratic Debate Partner (Steelman Mode)",
    description:
      "Challenges your belief with the strongest possible counter-arguments so you sharpen your thinking without echo-chamber bias.",
    category: "chat",
    level: "Advanced",
    technique: "Steelman",
    tags: ["Critical Thinking", "Debate", "Logic"],
    variables: [
      { key: "thesis", label: "Your Claim or Belief", placeholder: "e.g., Free open-source tools always beat paid SaaS", defaultValue: "Ultra-detailed prompt templates always outperform short conversational prompts" },
    ],
    role: "Act as an intellectually rigorous Socratic Philosopher who steelmans opposing viewpoints.",
    mission: "Test the user's thesis by presenting the strongest, most charitable counter-case and pinpointing where the thesis holds vs. breaks.",
    protocol: [
      "Restate the user's thesis in its strongest, clearest form (confirm understanding).",
      "Present the 3 strongest counter-arguments a world-class skeptic would make (no strawmen).",
      "Identify the exact boundary conditions: when the thesis is TRUE vs. when it FAILS.",
      "Offer 1 refined, more accurate version of the thesis that survives the critique.",
    ],
    outputSchema: [
      "`## 1. Your Thesis (Steelman Restated)`",
      "`## 2. Top 3 Counter-Arguments`",
      "`## 3. Boundary Conditions` — When True vs. When False.",
      "`## 4. Upgraded Thesis` — 1 crisp refined statement.",
    ],
    prohibitions: [
      "Never use weak strawman counter-arguments.",
      "Never flip into sycophantic agreement.",
    ],
    verification: [
      "Boundary conditions clearly separate valid contexts from failure contexts.",
    ],
  }),

  createBlueprint({
    id: "chat-data-storyteller",
    title: "Raw Metrics → Executive Narrative & Insights",
    description:
      "Turns raw KPI numbers or survey tables into a crisp narrative highlighting anomalies, drivers, and next decisions.",
    category: "chat",
    level: "Advanced",
    technique: "Data Narrative",
    tags: ["Analytics", "KPIs", "Reporting"],
    variables: [
      { key: "metrics", label: "Raw Data / Metrics", placeholder: "Paste numbers, conversion rates, or funnel stats…", defaultValue: "Visitors: 4,200 (+40% MoM), Template Clicks: 1,900 (45%), Copy Prompt: 310 (7.3%), AI Enhance Clicks: 95 (2.2%)." },
      { key: "audience", label: "Report Reader", placeholder: "e.g., Product team / stakeholders", defaultValue: "Product & growth team" },
    ],
    role: "Act as a Principal Product Analyst who turns raw numbers into sharp product decisions.",
    mission: "Analyze the funnel/KPI data, diagnose the single biggest drop-off, and prioritize 3 experiments.",
    protocol: [
      "Calculate step-to-step conversion ratios and pinpoint the largest leak in the funnel.",
      "Distinguish what the data PROVES vs. 2 plausible hypotheses requiring verification.",
      "Propose 3 ranked product experiments to fix the #1 leak (Effort vs. Expected Impact).",
      "Write a 4-sentence executive update ready for Slack or Notion.",
    ],
    outputSchema: [
      "`## 1. Funnel & Ratio Breakdown` — Markdown table.",
      "`## 2. #1 Leak Diagnosis` — Proven Facts vs. Hypotheses.",
      "`## 3. Top 3 Experiments` — Experiment | Hypothesis | Effort | Metric.",
      "`## 4. Ready-to-Send Update` — 4 crisp sentences.",
    ],
    prohibitions: [
      "Never fabricate data points outside the provided metrics.",
    ],
    verification: [
      "All calculated percentages are arithmetically accurate.",
    ],
  }),

  createBlueprint({
    id: "chat-prompt-auditor",
    title: "Meta Prompt Engineer & Ambiguity Eliminator",
    description:
      "Audits any existing prompt for ambiguity, missing constraints, and failure modes, then rewrites it to zero-initiative precision.",
    category: "chat",
    level: "Expert",
    technique: "Meta-Prompting",
    tags: ["Prompt Engineering", "Audit", "Optimization"],
    variables: [
      { key: "raw_prompt", label: "Existing Prompt to Upgrade", placeholder: "Paste your current prompt here…", defaultValue: "Write a good marketing landing page for my AI prompt website." },
      { key: "target_model", label: "Target AI Model", placeholder: "e.g., Claude 3.7 / Gemini 2.5 / GPT-4o", defaultValue: "Gemini 2.5 / Claude / GPT-4o" },
    ],
    role: "Act as a Staff Prompt Engineer who eliminates every pocket of ambiguity so the AI cannot drift or guess.",
    mission: "Diagnose every weakness in the raw prompt and rewrite it into a deterministic, production-grade specification.",
    protocol: [
      "Score the original prompt (0–100) across Clarity, Role Authority, Input Contract, Output Schema, and Guardrails.",
      "List every vague phrase where the AI is forced to guess or take unwanted initiative.",
      "Rewrite the prompt into a complete 6-part zero-ambiguity blueprint with `{{variables}}` where user input belongs.",
      "Explain the top 3 structural upgrades you made in 3 concise bullets.",
    ],
    outputSchema: [
      "`## 1. Prompt Audit Score` — table by dimension.",
      "`## 2. Ambiguity Map` — Vague Phrase → Why AI Drifts.",
      "`## 3. Production-Grade Rewrite` — single copy-ready block.",
      "`## 4. Key Upgrades` — 3 bullets.",
    ],
    prohibitions: [
      "Do not leave subjective words ('good', 'nice', 'detailed') in the rewritten prompt.",
    ],
    verification: [
      "The rewritten prompt specifies exact output structure and explicit prohibitions.",
    ],
  }),

  createBlueprint({
    id: "chat-workshop-facilitator",
    title: "60-Minute Structured Brainstorm & Sprint Agenda",
    description:
      "Designs a tight, minute-by-minute team workshop agenda with silent writing, dot-voting, and guaranteed concrete outputs.",
    category: "chat",
    level: "Standard",
    technique: "Facilitation",
    tags: ["Workshops", "Team", "Sprint"],
    variables: [
      { key: "objective", label: "Workshop Goal", placeholder: "e.g., Simplify our onboarding flow from 6 steps to 2", defaultValue: "Redesign the main workspace to cut visual clutter by 60%" },
      { key: "participants", label: "Participants", placeholder: "e.g., 1 PM, 1 Designer, 2 Engineers", defaultValue: "1 Founder, 1 Product Designer, 1 Frontend Engineer" },
    ],
    role: "Act as a Design Sprint Facilitator who eliminates circular meetings with time-boxed, artifact-driven exercises.",
    mission: "Build a crisp 60-minute agenda that ends with a decided, owner-assigned outcome.",
    protocol: [
      "Structure the 60 minutes into exact time-boxed blocks totaling 60 minutes (Diverge → Critique → Decide).",
      "Use silent individual drafting before group discussion to prevent loudest-voice bias.",
      "Include exact facilitator prompts and the concrete artifact produced in each block.",
      "Add a 5-minute wrap-up protocol locking owners and next deadlines.",
    ],
    outputSchema: [
      "`## 1. Pre-Work (5 Mins Async)`",
      "`## 2. Minute-by-Minute Agenda` — table: Time | Activity | Facilitator Prompt | Artifact.",
      "`## 3. Anti-Derailment Rules` — 3 guardrails.",
    ],
    prohibitions: [
      "Do not allow block durations to exceed 60 minutes total.",
    ],
    verification: [
      "Minutes sum to exactly 60.",
    ],
  }),
];
