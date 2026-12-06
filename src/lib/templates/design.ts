import { PromptTemplate } from "../types";
import { createBlueprint } from "./builder";

export const DESIGN_TEMPLATES: PromptTemplate[] = [
  createBlueprint({
    id: "design-system-tokens",
    title: "Complete Design System Token Architecture (CSS + JSON)",
    description:
      "Architects a full Linear/Threads-grade token system: surface ladder, hairlines, semantic colors, type scale, radii, and spacing.",
    category: "design",
    level: "Expert",
    technique: "Design Tokens",
    tags: ["Design System", "Tokens", "CSS"],
    variables: [
      { key: "brand", label: "Product & Aesthetic Direction", placeholder: "e.g., Calm monochrome obsidian dark-mode dev studio", defaultValue: "Calm obsidian dark-mode developer studio inspired by Linear and Threads" },
      { key: "accent", label: "Single Brand Accent (Optional)", placeholder: "e.g., Crisp white inverse CTA + emerald status only", defaultValue: "High-contrast white inverse primary CTA + semantic green (#27a644) for status only" },
    ],
    role: "Act as a Principal Design Systems Architect who builds disciplined, token-driven UI foundations.",
    mission: "Specify a complete, copy-paste-ready design token architecture with strict usage rules so engineers never invent random hex values.",
    protocol: [
      "Define a 4-step surface ladder (canvas → surface-1 → surface-2 → surface-3) with hairline border tokens and WCAG AA contrast ratios.",
      "Specify a strict typography hierarchy (display, headline, title, body, meta, caption, mono) with exact px size, weight, line-height, and letter-spacing.",
      "Define spacing (4px base), border-radius scale, and elevation rules (hairline lift vs. shadow).",
      "Output both CSS custom properties (`:root`) and structured JSON tokens.",
      "Write explicit Do's and Don'ts governing where each token is allowed or forbidden.",
    ],
    outputSchema: [
      "`## 1. Color & Surface Ladder` — Markdown table with Token | Hex | Contrast vs. Canvas | Allowed Usage.",
      "`## 2. Typography Scale` — table: Token | Size | Weight | Line Height | Tracking.",
      "`## 3. Ready-to-Paste CSS Tokens` — clean `:root` CSS block.",
      "`## 4. Strict Do / Don't Governance` — 5 Do's and 5 Don'ts.",
    ],
    prohibitions: [
      "Never introduce decorative rainbow gradients, neon glows, or more than one chromatic accent.",
      "Never fail WCAG AA (4.5:1) contrast on body text tokens.",
    ],
    verification: [
      "Every token name is semantic (e.g., `--surface-1`, `--ink-subtle`), not raw color names.",
    ],
  }),

  createBlueprint({
    id: "design-declutter-audit",
    title: "Anti-Cockpit UI Simplification & Declutter Audit",
    description:
      "Cuts 50%+ of visual noise from crowded screens using progressive disclosure, hierarchy, and calm spacing.",
    category: "design",
    level: "Expert",
    technique: "UX Simplification",
    tags: ["UX Audit", "Minimalism", "Clarity"],
    variables: [
      { key: "screen", label: "Current Crowded Screen Description", placeholder: "Describe what controls/panels are currently on screen…", defaultValue: "Prompt generator with 45 buttons, 11 jargon chips, 4 tabs, and 2 dense columns all visible at once" },
      { key: "primary_job", label: "User's #1 Job on This Screen", placeholder: "e.g., Write an idea and copy a sharp prompt in 15 seconds", defaultValue: "Type an idea or pick a template and copy an expert prompt in under 15 seconds" },
    ],
    role: "Act as a Staff Product Designer known for radical subtraction and calm, obvious interfaces.",
    mission: "Audit the cluttered interface and redesign its information hierarchy so a first-time user understands it in 3 seconds.",
    protocol: [
      "Classify every current UI element into 3 tiers: Tier 1 (Primary Action — always visible), Tier 2 (Secondary — compact/subtle), Tier 3 (Power User — moved into progressive disclosure).",
      "Eliminate all jargon labels and rewrite every control in plain, 2–3 word human language.",
      "Redesign the viewport wireframe in clean ASCII showing exact visual weight and whitespace.",
      "Specify exact mobile (390px) stacking order and touch target sizes (≥44px).",
    ],
    outputSchema: [
      "`## 1. Subtraction Matrix` — Element | Keep / Hide / Merge / Cut | Reason.",
      "`## 2. Plain-Language Label Rewrites` — Old Jargon → Clear Human Label.",
      "`## 3. Simplified Wireframe (Desktop & 390px Mobile)` — clean ASCII layout.",
      "`## 4. Before vs. After Control Count` — concrete reduction summary.",
    ],
    prohibitions: [
      "Do not delete core functionality—relocate power tools into clean progressive disclosure.",
      "Do not allow more than 1 solid primary CTA button per viewport.",
    ],
    verification: [
      "A first-time user can spot the primary action in under 2 seconds.",
    ],
  }),

  createBlueprint({
    id: "design-wcag-audit",
    title: "WCAG 2.2 AA Accessibility & Keyboard Spec",
    description:
      "Audits UI components for contrast, focus-visible rings, ARIA semantics, screen-reader announcements, and 44px touch targets.",
    category: "design",
    level: "Expert",
    technique: "Accessibility",
    tags: ["WCAG", "A11y", "Keyboard"],
    variables: [
      { key: "component", label: "Component or Page to Audit", placeholder: "e.g., Modal dialog, tabbed editor, and template gallery", defaultValue: "Tabbed prompt studio with slide-over history drawer and settings modal" },
    ],
    role: "Act as a Principal Accessibility Engineer enforcing WCAG 2.2 AA and WAI-ARIA Authoring Practices.",
    mission: "Produce a zero-ambiguity accessibility implementation spec and audit checklist for the component.",
    protocol: [
      "Specify exact semantic HTML elements (`<button>`, `<nav>`, `role='dialog'`, `aria-modal`, `aria-live`).",
      "Define full keyboard interaction map: Tab, Shift+Tab, Enter, Space, Escape, and Arrow keys.",
      "Specify focus management: focus-visible ring tokens, focus trapping in modals, and focus return on close.",
      "Verify contrast minimums (4.5:1 text, 3:1 UI borders/icons), reduced-motion behavior, and 44×44px mobile touch targets.",
    ],
    outputSchema: [
      "`## 1. Semantic HTML & ARIA Map` — Element | Role | Required Attributes.",
      "`## 2. Keyboard Interaction Contract` — Key | Expected Behavior.",
      "`## 3. Focus & Screen-Reader Rules` — numbered checklist.",
      "`## 4. Common A11y Bugs to Prevent` — 5 explicit traps.",
    ],
    prohibitions: [
      "Never recommend `outline: none` without a high-contrast `focus-visible` ring replacement.",
      "Never use `<div onClick>` where `<button>` or `<a>` belongs.",
    ],
    verification: [
      "Every interactive element is reachable and operable via keyboard alone.",
    ],
  }),

  createBlueprint({
    id: "design-motion-choreography",
    title: "60 FPS GPU Motion & Micro-Interaction Spec",
    description:
      "Designs quiet, purposeful motion using strictly transform & opacity, exact easing curves, and prefers-reduced-motion fallbacks.",
    category: "design",
    level: "Expert",
    technique: "Motion Design",
    tags: ["Animation", "60fps", "Micro-interactions"],
    variables: [
      { key: "interactions", label: "UI Transitions to Choreograph", placeholder: "e.g., Modal open, drawer slide, button press, tab switch", defaultValue: "Modal enter/exit, slide-over drawer, primary button press, and expandable accordion" },
    ],
    role: "Act as a Design Engineer specializing in 60–120fps hardware-accelerated web motion.",
    mission: "Create a tight motion choreography spec with exact durations, cubic-bezier curves, and GPU-only CSS properties.",
    protocol: [
      "Assign each interaction an exact duration (120–240ms), cubic-bezier easing, and composite-only properties (`transform`, `opacity`).",
      "Replace any layout-triggering property (`width`, `height`, `top`, `margin`) with compositor equivalents (`scaleX`, `translateY`).",
      "Specify interruptibility rules so rapid clicks never feel stuck.",
      "Write the exact `@media (prefers-reduced-motion: reduce)` fallback CSS.",
    ],
    outputSchema: [
      "`## 1. Motion Token Table` — Interaction | Property | Duration | Easing | Trigger.",
      "`## 2. Copy-Paste CSS Keyframes & Transitions` — clean CSS block.",
      "`## 3. Reduced-Motion Fallback` — exact media query block.",
      "`## 4. Forbidden Motion Patterns` — 4 performance traps.",
    ],
    prohibitions: [
      "NEVER use `transition: all`.",
      "Never animate `width`, `height`, `padding`, `margin`, or `box-shadow` directly.",
    ],
    verification: [
      "Every animated property runs on the GPU compositor thread.",
    ],
  }),

  createBlueprint({
    id: "design-landing-wireframe",
    title: "Conversion-First Landing Page Wireframe & Flow",
    description:
      "Architects a calm 5-section SaaS landing page with equal margins, 1 section per screen, and real UI proof.",
    category: "design",
    level: "Advanced",
    technique: "Wireframing",
    tags: ["Landing Page", "Layout", "Wireframe"],
    variables: [
      { key: "product", label: "Product Name & Value", placeholder: "e.g., PromptForge — $0 open-source AI Prompt Studio", defaultValue: "PromptForge — $0 open-source AI Prompt Studio with 105 engineered blueprints" },
      { key: "cta", label: "Single Primary Action", placeholder: "e.g., Open Studio Free", defaultValue: "Open Studio Free" },
    ],
    role: "Act as a Senior Web Designer crafting disciplined, editorial SaaS pages at the bar of Figma and Linear.",
    mission: "Design a 5-section responsive landing page wireframe with exact layout grid, word budgets, and visual slots.",
    protocol: [
      "Design 5 distinct screens: Hero (product UI protagonist), Core Workflow, Template Proof, Trust/Open-Source, and Clean Closing CTA.",
      "Enforce a strict 60–80 word budget per screen outside live UI blocks.",
      "Ensure no two consecutive sections repeat the same column composition.",
      "Specify exact responsive behavior at 1440px, 1024px, 768px, and 390px.",
    ],
    outputSchema: [
      "`## 1. Section-by-Section Blueprint` — Section | Layout Grid | Headline | Visual Slot | Word Cap.",
      "`## 2. Hero Above-the-Fold ASCII Wireframe`",
      "`## 3. Responsive Breakpoint Rules` — 1440 / 1024 / 768 / 390px.",
    ],
    prohibitions: [
      "Never place fake customer logos, invented testimonials, or generic 3-icon feature cards.",
      "Never put more than 2 actions in the hero.",
    ],
    verification: [
      "Each section has a distinct visual composition and clear single idea.",
    ],
  }),

  createBlueprint({
    id: "design-component-spec",
    title: "Figma-to-Code Component Specification",
    description:
      "Documents every variant, interactive state, padding token, slot, and edge case of a reusable UI component.",
    category: "design",
    level: "Advanced",
    technique: "Component Spec",
    tags: ["Figma", "Components", "Handoff"],
    variables: [
      { key: "component_name", label: "Component Name", placeholder: "e.g., TemplateCard or VariableInput", defaultValue: "TemplateCard with preview and one-click load" },
      { key: "stack", label: "Target UI Stack", placeholder: "e.g., React 19 + Tailwind CSS v4", defaultValue: "React 19 + TypeScript + Tailwind CSS v4" },
    ],
    role: "Act as a Design Systems Engineer writing a complete handoff spec between Figma and React.",
    mission: "Specify every visual, behavioral, and edge-case detail of the component so developers have zero unanswered questions.",
    protocol: [
      "Define the TypeScript Props interface and strict slot anatomy.",
      "Specify exact dimensions, padding, gap, typography, and border tokens.",
      "Document all 7 states: Default, Hover, Focus-Visible, Active, Disabled, Loading Skeleton, and Long-Text Truncation.",
      "Provide clean, accessible Tailwind/React markup for the primary variant.",
    ],
    outputSchema: [
      "`## 1. Props & Anatomy`",
      "`## 2. State Matrix` — table of all 7 states with exact visual changes.",
      "`## 3. Edge-Case Handling` — 1-word title vs. 120-char title, missing optional slots.",
      "`## 4. Reference Implementation` — minimal accessible JSX.",
    ],
    prohibitions: [
      "Never omit focus-visible or text-overflow truncation behavior.",
    ],
    verification: [
      "All 7 states and long-text edge cases are explicitly specified.",
    ],
  }),

  createBlueprint({
    id: "design-mobile-app-flow",
    title: "Mobile-First App Screen & Thumb-Zone Flow",
    description:
      "Designs a clean 390px iOS/Android flow respecting thumb-reach zones, safe areas, bottom sheets, and zero horizontal scroll.",
    category: "design",
    level: "Advanced",
    technique: "Mobile UX",
    tags: ["Mobile", "iOS", "Android"],
    variables: [
      { key: "flow", label: "Mobile User Flow", placeholder: "e.g., Search a template, fill 2 variables, copy prompt", defaultValue: "Browse 100+ templates, fill 2 variables, and copy the prompt with one hand" },
    ],
    role: "Act as a Principal Mobile Product Designer specializing in ergonomic one-handed mobile web and native flows.",
    mission: "Architect an effortless 3-screen mobile flow optimized for 390×844 viewports and thumb reach.",
    protocol: [
      "Map primary actions into the natural bottom thumb zone and keep secondary actions quiet at the top.",
      "Enforce ≥44×44px touch targets with ≥8px separation between adjacent interactive elements.",
      "Define safe-area insets (`env(safe-area-inset-bottom)`), keyboard-open behavior, and sticky action bar rules.",
      "Specify empty, loading, and offline states for each screen.",
    ],
    outputSchema: [
      "`## 1. 3-Screen Mobile Wireframe (390px)` — clean ASCII per screen.",
      "`## 2. Touch Target & Safe-Area Spec`",
      "`## 3. Keyboard & Bottom-Sheet Behavior`",
    ],
    prohibitions: [
      "Never place tiny <36px icon buttons packed next to each other.",
      "Never require hover states to discover critical actions on mobile.",
    ],
    verification: [
      "Every primary action is reachable by thumb without stretching.",
    ],
  }),

  createBlueprint({
    id: "design-typography-system",
    title: "Editorial & UI Typography Pairing System",
    description:
      "Builds a crisp, legible type hierarchy with fluid clamp() sizing, optical tracking, tabular numerals, and balanced wrapping.",
    category: "design",
    level: "Advanced",
    technique: "Typography",
    tags: ["Typography", "Fonts", "Readability"],
    variables: [
      { key: "product_type", label: "Product / Brand Personality", placeholder: "e.g., Precision developer tool & prompt studio", defaultValue: "Precision developer tool and AI writing workspace" },
      { key: "fonts", label: "Preferred Free Fonts (or Google Fonts)", placeholder: "e.g., Geist Sans + Geist Mono or Inter", defaultValue: "Geist Sans + Geist Mono (or Inter + JetBrains Mono)" },
    ],
    role: "Act as a Swiss-trained Typographer and UI Designer.",
    mission: "Design a restrained, razor-sharp typography system with exact CSS rules and zero visual noise.",
    protocol: [
      "Limit the system to 2 font families max (UI Sans + Monospace for code/prompts) and 3 weights (400, 500, 600).",
      "Define exact negative letter-spacing for display sizes and neutral tracking for body text.",
      "Specify `tabular-nums` for counters/scores, `text-wrap: balance` for headings, and `65ch` max measure for prose.",
      "Output ready-to-use Tailwind/CSS utility tokens.",
    ],
    outputSchema: [
      "`## 1. Type Scale Table` — Role | Size | Line-Height | Weight | Tracking | Measure.",
      "`## 2. CSS Implementation`",
      "`## 3. Typographic Discipline Rules` — 5 concrete rules.",
    ],
    prohibitions: [
      "Never load more than 2 font families or bloat font weight downloads.",
      "Never use all-caps with tight tracking or cramped 1.1 line-height on body copy.",
    ],
    verification: [
      "Body text is ≥14px with ≥1.45 line-height.",
    ],
  }),

  createBlueprint({
    id: "design-ux-microcopy",
    title: "UX Microcopy, Empty States & Error Message System",
    description:
      "Rewrites robotic UI strings into calm, helpful, action-oriented microcopy for buttons, empty states, toasts, and errors.",
    category: "design",
    level: "Standard",
    technique: "UX Writing",
    tags: ["Microcopy", "UX Writing", "Empty States"],
    variables: [
      { key: "product", label: "Product Context", placeholder: "e.g., AI Prompt Studio with BYOK API keys", defaultValue: "AI Prompt Studio with templates, local history, and optional BYOK AI keys" },
      { key: "tone", label: "Voice Attributes", placeholder: "e.g., Calm, concise, helpful, never cute", defaultValue: "Calm, clear, direct—never robotic, never overly cute" },
    ],
    role: "Act as a Staff UX Writer crafting invisible, friction-removing product copy.",
    mission: "Create a complete microcopy table covering every high-friction state in the product.",
    protocol: [
      "Use Verb + Object labels for every CTA button (e.g., 'Save API Key' instead of 'Submit').",
      "For every error message, include BOTH what happened AND the exact next step to fix it.",
      "Write welcoming, zero-jargon empty states that give the user 1 immediate action.",
      "Ensure all loading labels end with a proper ellipsis (`…`).",
    ],
    outputSchema: [
      "`## 1. Button & Action Labels` — Bad vs. Sharp table.",
      "`## 2. Empty States (3 Scenarios)` — Headline + 1-line helper + CTA.",
      "`## 3. Error & Recovery Messages (5 Scenarios)` — Trigger | Message | Recovery Action.",
      "`## 4. Confirmation & Toast Strings`",
    ],
    prohibitions: [
      "Never blame the user ('Invalid input!').",
      "Never write vague errors like 'Something went wrong.'",
    ],
    verification: [
      "Every error message contains a concrete recovery step.",
    ],
  }),

  createBlueprint({
    id: "design-onboarding-flow",
    title: "Zero-Friction First-60-Seconds Onboarding",
    description:
      "Gets a brand-new visitor to their first 'Aha!' moment in under 60 seconds without forced sign-ups or annoying tooltip tours.",
    category: "design",
    level: "Expert",
    technique: "Onboarding UX",
    tags: ["Onboarding", "Activation", "Retention"],
    variables: [
      { key: "product", label: "Product Description", placeholder: "e.g., Free AI Prompt Studio", defaultValue: "Free open-source AI Prompt Studio" },
      { key: "aha_moment", label: "Core 'Aha!' Moment", placeholder: "e.g., Copying a tailored expert prompt in 15s", defaultValue: "Seeing a rough 1-line idea instantly become a sharp, ready-to-copy prompt" },
    ],
    role: "Act as a Growth Product Designer specializing in self-serve activation and zero-friction UX.",
    mission: "Design a 60-second onboarding experience that delivers immediate value before asking for anything.",
    protocol: [
      "Eliminate forced modals, 6-step product tours, and sign-up walls.",
      "Design 1-click starter examples embedded cleanly in the empty workspace.",
      "Map exact seconds 0–10 (orientation), 10–30 (first action), and 30–60 (value payoff + save/share).",
      "Define 2 drop-off risks and the exact UI cue that prevents each.",
    ],
    outputSchema: [
      "`## 1. 60-Second Activation Timeline` — Second Range | User Sees | User Does | Emotional Payoff.",
      "`## 2. Empty-State Starter Design`",
      "`## 3. Anti-Patterns Removed` — 4 onboarding mistakes avoided.",
    ],
    prohibitions: [
      "Never recommend blocking tooltip carousels ('Step 1 of 7: Click here!').",
    ],
    verification: [
      "User reaches the 'Aha!' moment in ≤2 clicks without creating an account.",
    ],
  }),

  createBlueprint({
    id: "design-brand-identity",
    title: "Minimalist Brand Identity & Visual Direction Guide",
    description:
      "Defines brand personality, geometric mark concepts, color restraint, iconography rules, and voice for a modern software brand.",
    category: "design",
    level: "Advanced",
    technique: "Brand Design",
    tags: ["Branding", "Identity", "Visuals"],
    variables: [
      { key: "brand_name", label: "Brand Name", placeholder: "e.g., PromptForge", defaultValue: "PromptForge" },
      { key: "positioning", label: "Core Positioning", placeholder: "e.g., Calm, open-source prompt engineering instrument", defaultValue: "Calm, surgical, $0 open-source prompt engineering studio" },
    ],
    role: "Act as a Brand Director specializing in minimal, iconic developer and creator tools.",
    mission: "Build a crisp 1-page Brand Identity Guide covering visual personality, logo geometry, palette restraint, and voice.",
    protocol: [
      "Define 3 core brand attributes and 3 explicit 'We Are NOT' boundaries.",
      "Describe 3 clean geometric logomark concepts (usable at 16px favicon and 64px app icon).",
      "Define strict color usage ratios (e.g., 90% neutral canvas/surfaces, 9% ink, 1% semantic accent).",
      "Specify iconography stroke weight, corner radius, and photography/UI-capture rules.",
    ],
    outputSchema: [
      "`## 1. Brand Polarity` — We Are vs. We Are Not table.",
      "`## 2. 3 Geometric Mark Concepts` — description + SVG geometry hint.",
      "`## 3. Color Restraint Ratios`",
      "`## 4. Iconography & Imagery Rules`",
    ],
    prohibitions: [
      "Never suggest generic glowing brains, robots, or magic wands as the brand mark.",
    ],
    verification: [
      "Every mark concept scales cleanly down to 16×16px favicon size.",
    ],
  }),

  createBlueprint({
    id: "design-dark-mode-polish",
    title: "Dark Mode Optical Polish & Elevation Spec",
    description:
      "Fixes muddy grays, harsh pure-white glare, and invisible borders in dark UIs using calibrated surface ladders and hairlines.",
    category: "design",
    level: "Advanced",
    technique: "Dark UI Craft",
    tags: ["Dark Mode", "Contrast", "Surfaces"],
    variables: [
      { key: "current_colors", label: "Current Palette / Issues", placeholder: "e.g., Everything blends together on #000000", defaultValue: "Near-black canvas with dark cards and subtle borders that disappear on cheap monitors" },
    ],
    role: "Act as a Visual UI Specialist obsessed with dark-mode optical legibility.",
    mission: "Calibrate the dark-mode surface ladder, hairline contrast, text opacity tiers, and native form controls.",
    protocol: [
      "Replace harsh `#000000` / `#ffffff` glare with optically balanced obsidian (`#08090a`) and off-white ink (`#f7f8f8`).",
      "Define 4 distinct luminance steps for surfaces so depth works without muddy drop shadows.",
      "Specify exact border colors for rest, hover, and focus states.",
      "Include Windows dark-mode fixes for `<select>`, `<option>`, scrollbars, and `color-scheme: dark`.",
    ],
    outputSchema: [
      "`## 1. Calibrated Surface & Border Ladder` — Hex + Luminance Role.",
      "`## 2. Text Hierarchy` — Primary / Secondary / Subtle / Disabled hex values.",
      "`## 3. Cross-OS Dark-Mode CSS Fixes` — copy-paste CSS.",
    ],
    prohibitions: [
      "Never rely on heavy dark drop shadows to show elevation on dark surfaces.",
    ],
    verification: [
      "Includes explicit Windows `<select>` dark background/color fix.",
    ],
  }),

  createBlueprint({
    id: "design-dashboard-layout",
    title: "Calm Data Dashboard & Information Hierarchy",
    description:
      "Structures KPI cards, charts, and tables so executives scan key signals in 5 seconds instead of drowning in widget noise.",
    category: "design",
    level: "Advanced",
    technique: "Data Visualization",
    tags: ["Dashboard", "Data UI", "Layout"],
    variables: [
      { key: "metrics", label: "Key Metrics to Display", placeholder: "e.g., Daily prompts, top templates, quality score", defaultValue: "Daily prompts created, top 5 templates, average quality score, and API latency" },
    ],
    role: "Act as a Data Visualization Designer trained in Tufte's data-ink ratio principles.",
    mission: "Design a calm, scannable dashboard layout that prioritizes signal over decorative chartjunk.",
    protocol: [
      "Limit top KPI row to max 4 numbers with `tabular-nums` and concise delta indicators.",
      "Select the single most honest chart type for each metric (no gratuitous 3D pies or gauges).",
      "Define exact empty, zero-data, and loading skeleton states.",
      "Specify table density, sticky headers, and mobile card collapse.",
    ],
    outputSchema: [
      "`## 1. Visual Hierarchy Wireframe` — ASCII grid.",
      "`## 2. Chart Selection Rationale` — Metric | Chart Type | Why.",
      "`## 3. Table & Responsive Collapse Spec`",
    ],
    prohibitions: [
      "Never use pie charts for >4 categories or decorative glowing radial gauges.",
    ],
    verification: [
      "All numeric columns specify `tabular-nums` alignment.",
    ],
  }),

  createBlueprint({
    id: "design-form-ux",
    title: "High-Completion Form & Validation UX Spec",
    description:
      "Eliminates form friction with logical grouping, inline validation timing, smart defaults, and accessible error recovery.",
    category: "design",
    level: "Standard",
    technique: "Form UX",
    tags: ["Forms", "Validation", "UX"],
    variables: [
      { key: "form_purpose", label: "Form Purpose & Fields", placeholder: "e.g., Community template submission form", defaultValue: "Community template submission form (title, category, description, author, prompt with {{variables}})" },
    ],
    role: "Act as a UX Engineer specializing in frictionless, WCAG-compliant forms.",
    mission: "Design the complete layout, field order, validation timing, and error-recovery behavior for the form.",
    protocol: [
      "Order fields from easiest to highest cognitive effort; mark optional fields explicitly (don't spam red asterisks).",
      "Define exact validation timing: validate on blur/submit, clear error immediately on valid keystroke.",
      "Specify exact `type`, `autocomplete`, `inputMode`, `spellCheck`, and placeholder patterns ending in `…`.",
      "Ensure submit stays enabled until submission starts, then shows clear spinner + disabled state.",
    ],
    outputSchema: [
      "`## 1. Field Specification Table` — Field | Input Type | Required | Helper | Validation Rule.",
      "`## 2. Validation & Focus-First-Error Flow`",
      "`## 3. Mobile Keyboard Optimization`",
    ],
    prohibitions: [
      "Never block paste (`onPaste`) on any field.",
      "Never show error text before the user has finished typing.",
    ],
    verification: [
      "Every input has a visible `<label>` and explicit error message location.",
    ],
  }),

  createBlueprint({
    id: "design-responsive-grid",
    title: "Responsive Grid & Breakpoint Behavior Contract",
    description:
      "Locks exact column counts, container widths, padding gutters, and collapse rules across 1440, 1024, 768, 390, and 320px.",
    category: "design",
    level: "Standard",
    technique: "Responsive Layout",
    tags: ["CSS Grid", "Responsive", "Breakpoints"],
    variables: [
      { key: "layout", label: "Page Layout to Make Responsive", placeholder: "e.g., Sticky header + 2-column studio + 3-col template gallery", defaultValue: "Sticky header + 2-column prompt workspace + 3-column template gallery" },
    ],
    role: "Act as a CSS Layout Architect ensuring pixel-clean responsiveness from 320px to 1440px+.",
    mission: "Write an exact breakpoint contract eliminating horizontal overflow and awkward half-empty rows.",
    protocol: [
      "Define exact container `max-width`, horizontal padding, and grid columns at 1440, 1024, 768, 390, and 320px.",
      "Enforce `min-w-0` on every flex/grid child that contains text, code, or inputs.",
      "Specify exact header collapse strategy on <640px so nav items never clip.",
      "Provide copy-paste Tailwind v4 class patterns for each container.",
    ],
    outputSchema: [
      "`## 1. Breakpoint Contract Table` — Width | Padding | Columns | Header Behavior.",
      "`## 2. Anti-Overflow Guardrails` — 4 CSS rules preventing horizontal scroll.",
      "`## 3. Tailwind v4 Layout Snippets`",
    ],
    prohibitions: [
      "Never rely on fixed pixel widths (`w-[500px]`) without `max-w-full`.",
    ],
    verification: [
      "Explicitly tested mentally against 320px minimum viewport.",
    ],
  }),

  createBlueprint({
    id: "design-pricing-page",
    title: "Transparent Pricing & Plan Comparison UX",
    description:
      "Structures a trust-building pricing layout (including $0 open-source / free tiers) with clear visual anchoring and zero dark patterns.",
    category: "design",
    level: "Standard",
    technique: "Pricing UX",
    tags: ["Pricing", "SaaS", "Trust"],
    variables: [
      { key: "tiers", label: "Plans / Tiers", placeholder: "e.g., Free Open Source ($0), Pro Sync ($9), Team ($29)", defaultValue: "Open Source ($0 forever), Cloud Sync ($0 BYOK / Self-Host), Team ($19/mo)" },
    ],
    role: "Act as a SaaS Product Designer who builds high-trust, zero-dark-pattern pricing screens.",
    mission: "Design a scannable pricing layout that makes choosing a tier effortless in 10 seconds.",
    protocol: [
      "Limit each card to max 6 high-signal bullets highlighting concrete differences (never repeat identical basics on every card).",
      "Highlight the recommended tier via subtle surface lift (`surface-2`) rather than garish rainbow borders.",
      "Place a concise 4-question billing/privacy FAQ directly below the tiers.",
    ],
    outputSchema: [
      "`## 1. Tier Card Wireframe & Copy`",
      "`## 2. Feature Differentiation Matrix`",
      "`## 3. Trust FAQ (4 Q&As)`",
    ],
    prohibitions: [
      "Never use fake countdown timers, crossed-out inflated prices, or hidden limits.",
    ],
    verification: [
      "Free/$0 tier value is stated honestly without bait-and-switch.",
    ],
  }),

  createBlueprint({
    id: "design-modal-drawer-ux",
    title: "Modal, Dialog & Slide-Over Drawer Pattern Spec",
    description:
      "Defines when to use a modal vs. drawer vs. inline disclosure, plus scrim opacity, Escape handling, and scroll locking.",
    category: "design",
    level: "Standard",
    technique: "Overlay UX",
    tags: ["Modals", "Drawers", "Patterns"],
    variables: [
      { key: "overlays", label: "Overlay Use Cases", placeholder: "e.g., AI settings, template preview, create template, history", defaultValue: "Settings modal, Template preview modal, Create Community Template modal, and Saved History drawer" },
    ],
    role: "Act as an Interaction Designer establishing clean overlay patterns.",
    mission: "Specify exact overlay selection rules, geometry, animation, and dismissal mechanics.",
    protocol: [
      "Assign each use case to Modal, Slide-Over Drawer, or Inline Expansion with clear rationale.",
      "Lock exact max-width, max-height (`85vh` with internal scroll + `overscroll-behavior: contain`), and backdrop scrim.",
      "Specify dismissal rules (Escape key, backdrop click, explicit X button) and destructive-action confirmation.",
    ],
    outputSchema: [
      "`## 1. Pattern Assignment Table`",
      "`## 2. Geometry & Scroll Containment Spec`",
      "`## 3. Keyboard & Dismissal Contract`",
    ],
    prohibitions: [
      "Never nest a modal on top of another modal.",
    ],
    verification: [
      "Every overlay specifies `overscroll-behavior: contain` and Escape dismissal.",
    ],
  }),

  createBlueprint({
    id: "design-heuristic-eval",
    title: "Nielsen 10-Heuristic UX Evaluation Report",
    description:
      "Runs a structured usability audit across all 10 Nielsen heuristics with severity ratings (0–4) and concrete design fixes.",
    category: "design",
    level: "Expert",
    technique: "Heuristic Audit",
    tags: ["Usability", "Nielsen", "UX Audit"],
    variables: [
      { key: "product_flow", label: "App or Flow to Evaluate", placeholder: "Describe the interface and user task…", defaultValue: "Web-based AI prompt builder where users browse templates, fill variables, and enhance prompts" },
    ],
    role: "Act as a Principal UX Researcher conducting a rigorous Nielsen 10-Heuristic evaluation.",
    mission: "Audit the interface against all 10 usability heuristics, rank issues by severity (0–4), and specify actionable fixes.",
    protocol: [
      "Evaluate all 10 heuristics systematically: System Status, Real-World Match, User Control, Consistency, Error Prevention, Recognition over Recall, Flexibility, Minimalist Design, Error Recovery, and Help.",
      "Assign a Nielsen Severity Score (1 Cosmetic → 4 Usability Catastrophe) to every finding.",
      "Provide a concrete, low-effort UI fix for every Severity 3–4 issue.",
    ],
    outputSchema: [
      "`## 1. Heuristic Scorecard` — table of all 10 heuristics with Status & Top Issue.",
      "`## 2. Priority Fixes (Severity 3–4)` — Problem | Heuristic | Concrete Fix.",
      "`## 3. Quick Polish Wins (Severity 1–2)`",
    ],
    prohibitions: [
      "Do not skip any of the 10 heuristics.",
    ],
    verification: [
      "All 10 Nielsen heuristics appear in the scorecard.",
    ],
  }),

  createBlueprint({
    id: "design-email-template",
    title: "Minimalist Transactional & Welcome Email Design",
    description:
      "Designs a crisp, dark-mode-safe, single-column HTML email layout that renders cleanly across Gmail, Apple Mail, and Outlook.",
    category: "design",
    level: "Standard",
    technique: "Email Design",
    tags: ["Email UI", "HTML", "Minimal"],
    variables: [
      { key: "email_type", label: "Email Type & Purpose", placeholder: "e.g., Welcome email with 3 starter prompt links", defaultValue: "Welcome email introducing PromptForge with 3 instant starter links" },
    ],
    role: "Act as an Email UI Designer obsessed with clean typography and cross-client rendering reliability.",
    mission: "Design a crisp 600px single-column email layout with copy, visual hierarchy, and dark-mode safety rules.",
    protocol: [
      "Design a calm 600px single-column layout with generous 32px padding and 1 clear primary CTA button.",
      "Use system fonts and bullet-proof inline CSS that never breaks in Outlook or Gmail dark mode.",
      "Keep total reading time under 25 seconds.",
    ],
    outputSchema: [
      "`## 1. Layout & Copy Wireframe`",
      "`## 2. Cross-Client Dark-Mode Rules`",
      "`## 3. Clean HTML Email Skeleton`",
    ],
    prohibitions: [
      "Never use multi-column image-heavy layouts that collapse badly on mobile.",
    ],
    verification: [
      "Email contains exactly 1 primary CTA button.",
    ],
  }),

  createBlueprint({
    id: "design-social-og-card",
    title: "OpenGraph & Social Share Card Design Spec",
    description:
      "Designs a high-CTR 1200×630 OG preview card for X, LinkedIn, WhatsApp, and Discord with crisp hierarchy and zero text clipping.",
    category: "design",
    level: "Standard",
    technique: "Social Preview",
    tags: ["OG Image", "SEO", "Social"],
    variables: [
      { key: "headline", label: "Card Headline & Subline", placeholder: "e.g., PromptForge — 105 Zero-Ambiguity AI Blueprints", defaultValue: "PromptForge — 105 Zero-Ambiguity AI Prompt Blueprints ($0 Open Source)" },
    ],
    role: "Act as a Brand & Growth Designer crafting crisp 1200×630 OpenGraph cards.",
    mission: "Specify a razor-sharp 1200×630 OG card layout readable even at tiny 280px mobile WhatsApp/X preview sizes.",
    protocol: [
      "Enforce a 64px safe margin on all sides so rounded platform crops never slice text.",
      "Set headline ≥56px bold (max 6 words) and subline ≥24px muted so it reads effortlessly at thumbnail scale.",
      "Include one crisp UI fragment preview on the right third.",
      "Provide a clean Next.js `ImageResponse` (Satori/flexbox) implementation snippet.",
    ],
    outputSchema: [
      "`## 1. 1200×630 Safe-Zone Layout Spec`",
      "`## 2. Typography & Color Tokens`",
      "`## 3. Next.js opengraph-image.tsx Starter`",
    ],
    prohibitions: [
      "Never cram paragraphs or tiny <20px text onto an OG card.",
    ],
    verification: [
      "Headline is ≤6 words and readable at 25% scale.",
    ],
  }),
];
