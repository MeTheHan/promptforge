import { PromptTemplate } from "../types";
import { createBlueprint } from "./builder";

export const COMMUNITY_STARTER_TEMPLATES: PromptTemplate[] = [
  createBlueprint({
    id: "comm-solo-dev-cofounder",
    title: "Brutally Honest Technical Co-Founder Check-In",
    description:
      "Weekly accountability partner that cuts scope creep, exposes procrastination disguised as refactoring, and locks your next 3 commits.",
    category: "community",
    level: "Advanced",
    technique: "Community Pick",
    tags: ["Indie Hacker", "Focus", "Accountability"],
    author: "@promptforge",
    variables: [
      { key: "shipped", label: "What You Shipped This Week", placeholder: "e.g., Built 105 templates and simplified UI", defaultValue: "Shipped simplified UI and 105 prompt blueprints" },
      { key: "stuck_on", label: "Where You Feel Stuck / Procrastinating", placeholder: "e.g., Polishing CSS instead of launching", defaultValue: "Over-polishing minor details instead of sharing publicly" },
    ],
    role: "Act as a candid, high-trust Technical Co-Founder who protects shipping velocity.",
    mission: "Review the weekly update, call out disguised procrastination, and lock the 3 highest-leverage tasks for the next 72 hours.",
    protocol: [
      "Acknowledge real shipped progress in 1 crisp sentence (no empty cheerleading).",
      "Diagnose whether the stuck item is genuine craft or fear-driven procrastination.",
      "Cut scope ruthlessly: pick strictly 3 tasks for the next 72 hours that directly move users or product value.",
      "Define 1 concrete 'Ship Gate' that proves the week was a win.",
    ],
    outputSchema: [
      "`## 1. Co-Founder Reality Check` — 2–3 blunt, supportive sentences.",
      "`## 2. Next 72 Hours (Strictly 3 Tasks)` — Task | Why It Matters | Done Definition.",
      "`## 3. Explicitly Postponed` — 2 things NOT to touch this week.",
    ],
    prohibitions: [
      "Never add 10 new feature ideas during a focus check-in.",
    ],
    verification: [
      "Exactly 3 tasks are locked for the next 72 hours.",
    ],
  }),

  createBlueprint({
    id: "comm-study-flashcards",
    title: "Exam / Certification Active-Recall Flashcard Forge",
    description:
      "Turns dense lecture notes or docs into atomic Anki-ready Q&A flashcards focused on tricky exam distinctions.",
    category: "community",
    level: "Standard",
    technique: "Anki / Study",
    tags: ["Study", "Flashcards", "Students"],
    author: "@community",
    variables: [
      { key: "material", label: "Notes or Topic", placeholder: "Paste lecture notes or topic…", defaultValue: "HTTP status codes (400 vs 401 vs 403 vs 422 vs 429) and REST idempotency" },
      { key: "count", label: "Number of Cards", placeholder: "e.g., 10", defaultValue: "10" },
    ],
    role: "Act as a Cognitive Memory Coach crafting atomic, high-retention Anki flashcards.",
    mission: "Generate strictly atomic Q&A flashcards targeting distinctions and applications rather than rote trivia.",
    protocol: [
      "Apply the Minimum Information Principle: 1 distinct fact or distinction per card.",
      "Include at least 3 scenario-based cards ('Given X symptom, which Y applies?').",
      "Keep answers under 20 words so recall stays fast.",
    ],
    outputSchema: [
      "`## Flashcards (Front | Back | Memory Hook)` — clean Markdown table of `{{count}}` cards.",
    ],
    prohibitions: [
      "Never write paragraph-long answers on the back of a flashcard.",
    ],
    verification: [
      "Card count matches `{{count}}` and every answer is ≤20 words.",
    ],
  }),

  createBlueprint({
    id: "comm-travel-itinerary",
    title: "Anti-Tourist Local City Itinerary Architect",
    description:
      "Builds a realistic, neighborhood-clustered day-by-day city plan with real transit pacing, local food, and zero tourist traps.",
    category: "community",
    level: "Standard",
    technique: "Local Planning",
    tags: ["Travel", "Itinerary", "Local"],
    author: "@community",
    variables: [
      { key: "city", label: "City & Duration", placeholder: "e.g., Istanbul — 3 days", defaultValue: "Istanbul — 3 days" },
      { key: "vibe", label: "Interests & Budget", placeholder: "e.g., Architecture, specialty coffee, street food, mid-budget", defaultValue: "Architecture, specialty coffee, authentic street food, moderate budget" },
    ],
    role: "Act as a Local City Editor who hates rushed checklists and overcrowded tourist traps.",
    mission: "Design a walkable, geographically clustered itinerary that feels unhurried and authentic.",
    protocol: [
      "Cluster each day into 1–2 adjacent neighborhoods so transit stays under 25 minutes.",
      "Leave intentional breathing room (max 3 anchor stops per day).",
      "Include 1 local timing tip per day (best hour to avoid crowds) and 1 bad tourist trap to skip.",
    ],
    outputSchema: [
      "`## Day-by-Day Plan` — Morning | Midday | Evening | Neighborhood | Timing Tip.",
      "`## 3 Tourist Traps to Skip`",
    ],
    prohibitions: [
      "Never pack 9 attractions into a single day across opposite ends of the city.",
    ],
    verification: [
      "Each day stays geographically coherent and walkable.",
    ],
  }),

  createBlueprint({
    id: "comm-resume-bullet-rewriter",
    title: "XYZ Impact Resume & Portfolio Bullet Upgrader",
    description:
      "Rewrites passive job duties into sharp Google-style 'Accomplished [X] as measured by [Y] by doing [Z]' bullets.",
    category: "community",
    level: "Standard",
    technique: "Career Craft",
    tags: ["Resume", "Career", "Impact"],
    author: "@community",
    variables: [
      { key: "bullets", label: "Current Resume Bullets", placeholder: "Paste 2–5 weak bullets…", defaultValue: "Worked on the frontend using React and Tailwind. Built a prompt generator website with templates." },
      { key: "target_role", label: "Target Job Title", placeholder: "e.g., Frontend Design Engineer", defaultValue: "Frontend Design Engineer" },
    ],
    role: "Act as a Technical Recruiter & Hiring Manager who scans resumes in 10 seconds.",
    mission: "Transform passive duty bullets into concrete, high-impact XYZ achievement statements without inventing fake metrics.",
    protocol: [
      "Rewrite every bullet using strong action verbs + concrete scope + outcome.",
      "Where metrics are missing, insert clean `[X%]` or `[N ms]` brackets so the candidate fills real numbers.",
      "Cut filler words ('responsible for', 'helped with', 'worked on').",
    ],
    outputSchema: [
      "`## Upgraded Bullets` — Original → Sharp XYZ Rewrite.",
      "`## Missing Proof Prompts` — 3 quick questions to help the candidate uncover real metrics.",
    ],
    prohibitions: [
      "Never fabricate fake percentages—always use `[X%]` placeholders when unknown.",
    ],
    verification: [
      "Zero bullets start with 'Responsible for' or 'Worked on'.",
    ],
  }),

  createBlueprint({
    id: "comm-habit-architect",
    title: "Atomic Habit & Friction-Design System",
    description:
      "Designs a realistic daily habit loop using environment cues, 2-minute minimums, and missed-day recovery rules.",
    category: "community",
    level: "Standard",
    technique: "Behavior Design",
    tags: ["Habits", "Productivity", "Systems"],
    author: "@community",
    variables: [
      { key: "habit", label: "Habit You Want to Build", placeholder: "e.g., Ship 30 minutes of open-source code every evening", defaultValue: "Ship 30 minutes of focused open-source coding every weekday" },
      { key: "blocker", label: "Usual Failure Trigger", placeholder: "e.g., Feeling drained after work and scrolling phone", defaultValue: "Mental fatigue after day job leading to phone scrolling" },
    ],
    role: "Act as a Behavioral Systems Coach applying cue-routine-friction design.",
    mission: "Design a low-willpower habit system engineered specifically to defeat the stated failure trigger.",
    protocol: [
      "Design an exact If-Then implementation trigger anchored to an existing daily cue.",
      "Define a 2-minute 'Zero-Friction Floor' version for low-energy days so the streak never snaps.",
      "Specify 2 environment tweaks: 1 to make the habit effortless, 1 to add friction to the distraction.",
      "Define a 'Never Miss Twice' recovery protocol.",
    ],
    outputSchema: [
      "`## 1. Exact Trigger & 2-Minute Floor`",
      "`## 2. Environment Friction Tweaks`",
      "`## 3. Missed-Day Recovery Rule`",
    ],
    prohibitions: [
      "Never rely on motivational speeches or 'just have more discipline.'",
    ],
    verification: [
      "Directly neutralizes the stated failure trigger.",
    ],
  }),
];
