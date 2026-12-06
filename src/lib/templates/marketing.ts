import { PromptTemplate } from "../types";
import { createBlueprint } from "./builder";

export const MARKETING_TEMPLATES: PromptTemplate[] = [
  createBlueprint({
    id: "mkt-oss-launch",
    title: "Open-Source & Product Hunt Launch Pack",
    description: "Builder-authentic launch copy for GitHub, LinkedIn, X, and Product Hunt with zero AI hype or buzzwords.",
    category: "marketing",
    level: "Expert",
    technique: "Hook-Story-Offer",
    tags: ["Launch", "GitHub", "Product Hunt"],
    variables: [
      { key: "product", label: "Product / Repo Name", placeholder: "e.g., PromptForge", defaultValue: "PromptForge" },
      { key: "edge", label: "Sharpest Differentiator", placeholder: "e.g., $0 budget, MIT, 105 zero-ambiguity blueprints + Community", defaultValue: "$0 MIT open-source Prompt Studio with 105 zero-ambiguity blueprints, Design & Community categories, and BYOK Gemini/Groq" },
      { key: "cta", label: "Primary CTA", placeholder: "e.g., Try the live studio & star on GitHub", defaultValue: "Try the live studio and star the repo on GitHub" },
    ],
    role: "Act as a DevTools Growth Copywriter writing strictly in a grounded, builder-to-builder voice.",
    mission: "Deliver a complete, cliché-free organic launch pack ready for LinkedIn, X, and Product Hunt.",
    protocol: [
      "Write 3 distinct opening hooks under 160 characters each—test curiosity, contrarian proof, and concrete constraint ($0).",
      "Draft a 150–190 word LinkedIn launch story: Real Frustration → Why $0 → Specific Craft Detail → Calm CTA.",
      "Write a Product Hunt tagline (strictly ≤60 chars) and a 120-word Maker First Comment.",
      "Scrub every sentence for banned AI buzzwords.",
    ],
    outputSchema: [
      "`## 1. 3 Opening Hooks` — with character counts.",
      "`## 2. LinkedIn Builder Post` — ready to publish.",
      "`## 3. Product Hunt Tagline + Maker Comment`",
    ],
    prohibitions: [
      "Strictly ban 'game-changer', 'revolutionize', 'unlock', 'seamless', 'delve', 'excited to announce'.",
      "Never use more than 2 emojis in the entire pack.",
    ],
    verification: [
      "Product Hunt tagline is ≤60 characters.",
      "Zero banned buzzwords appear anywhere.",
    ],
  }),

  createBlueprint({
    id: "mkt-landing-copy",
    title: "High-Converting Landing Page Copy Architecture",
    description: "Complete page copy from Hero H1 and Before/After proof to objection-crushing FAQs and closing CTA.",
    category: "marketing",
    level: "Expert",
    technique: "Conversion Copy",
    tags: ["Landing Page", "Hero", "Conversion"],
    variables: [
      { key: "product", label: "Product & Core Outcome", placeholder: "e.g., Turn rough ideas into zero-ambiguity AI prompts in 15s", defaultValue: "PromptForge — turn rough ideas into zero-ambiguity AI prompts in 15 seconds for $0" },
      { key: "objections", label: "Top 2 Visitor Doubts", placeholder: "e.g., Is it really $0? Is my API key stored on a server?", defaultValue: "Is it really $0 forever, and does my BYOK API key ever leave my browser?" },
    ],
    role: "Act as a Senior Conversion Copywriter crafting calm, high-trust software pages.",
    mission: "Write the full word-for-word landing page copy skeleton leaving zero vague placeholders.",
    protocol: [
      "Write 3 H1 headline options (strictly ≤8 words each, naming the concrete outcome) + 1 crisp subheadline (≤22 words) + 1 verb+object CTA.",
      "Write 3 concrete Old Way vs. New Way contrast blocks.",
      "Write a 3-step How It Works sequence (≤12 words per step).",
      "Write 4 transparent FAQ answers directly dismantling the stated visitor objections.",
      "Write a 1-line closing CTA band.",
    ],
    outputSchema: [
      "`## 1. Hero (3 H1s + Subhead + CTA)`",
      "`## 2. Before vs. After (3 Blocks)`",
      "`## 3. How It Works (3 Steps)`",
      "`## 4. Objection-Crushing FAQ (4 Q&As)`",
      "`## 5. Closing CTA`",
    ],
    prohibitions: [
      "Never use empty adjectives ('best-in-class', 'cutting-edge', 'world-class').",
    ],
    verification: [
      "Every H1 option is ≤8 words.",
    ],
  }),

  createBlueprint({
    id: "mkt-seo-pillar",
    title: "SEO Pillar Guide + Search Intent & Snippet FAQ",
    description: "Search-intent aligned H2/H3 outline, CTR meta tags, information-gain examples, and featured-snippet FAQs.",
    category: "marketing",
    level: "Advanced",
    technique: "SEO Pillar",
    tags: ["SEO", "Organic", "Blog"],
    variables: [
      { key: "keyword", label: "Primary Keyword", placeholder: "e.g., how to write zero ambiguity AI prompts", defaultValue: "how to write better AI prompts" },
      { key: "secondary", label: "Secondary Keywords", placeholder: "e.g., prompt engineering templates, free prompt generator", defaultValue: "prompt engineering templates, free AI prompt studio, system prompt guide" },
    ],
    role: "Act as a Technical SEO Editor focused on genuine information gain rather than keyword stuffing.",
    mission: "Produce a complete SEO brief, CTR meta pack, deep H2/H3 outline, opening draft, and snippet-ready FAQs.",
    protocol: [
      "Classify exact search intent (Informational / Commercial / Transactional) and what competing articles miss.",
      "Write 3 Title tags (50–60 chars) and 2 Meta Descriptions (145–155 chars).",
      "Design an H2/H3 skeleton packed with concrete before/after examples and checklists.",
      "Write the full Intro + first 2 H2 sections in crisp, scannable prose.",
      "Write 5 People-Also-Ask FAQs with direct 2-sentence answers.",
    ],
    outputSchema: [
      "`## 1. Search Intent & Meta Pack` — with exact char counts.",
      "`## 2. Information-Gain H2/H3 Outline`",
      "`## 3. Full Draft (Intro + First 2 Sections)`",
      "`## 4. 5 Featured-Snippet FAQs`",
    ],
    prohibitions: [
      "Never stuff keywords unnaturally or pad intro paragraphs with 'AI is everywhere today.'",
    ],
    verification: [
      "Title tags are 50–60 characters and Meta Descriptions are 145–155 characters.",
    ],
  }),

  createBlueprint({
    id: "mkt-x-thread",
    title: "High-Bookmark X (Twitter) Thread & Hook Lab",
    description: "7-post tactical thread where every post delivers a sharp Weak → Sharp contrast worth bookmarking.",
    category: "marketing",
    level: "Advanced",
    technique: "PAS / Thread",
    tags: ["X", "Thread", "Hooks"],
    variables: [
      { key: "topic", label: "Thread Topic", placeholder: "e.g., Why 90% of AI prompts fail and 5 surgical fixes", defaultValue: "Why 90% of AI prompts produce generic slop—and 5 surgical rules that fix it" },
      { key: "reader", label: "Target Reader", placeholder: "e.g., Builders using ChatGPT, Claude & Cursor daily", defaultValue: "Developers, designers, and founders using ChatGPT and Claude daily" },
    ],
    role: "Act as an X Content Strategist known for high-bookmark, zero-fluff craft threads.",
    mission: "Write a tight 7-post thread with 3 hook options and concrete before/after examples in every body post.",
    protocol: [
      "Write 3 Post-1 hook options strictly under 240 characters each (zero hashtags, zero '🧵👇' clichés).",
      "Write Posts 2–6: each post delivers exactly 1 rule + a concrete `Weak ❌` vs `Sharp ✅` example under 280 chars.",
      "Write Post 7: 1-line memorable summary + a genuine question that invites smart replies.",
    ],
    outputSchema: [
      "`## Post 1 (3 Hook Options)`",
      "`## Posts 2–6 (Payload)` — numbered, each ≤280 chars.",
      "`## Post 7 (Summary + Reply Prompt)`",
    ],
    prohibitions: [
      "Never exceed 280 characters per post.",
      "Never use hashtags or clickbait ALL-CAPS.",
    ],
    verification: [
      "Every post in 2–6 includes a concrete before/after contrast.",
    ],
  }),

  createBlueprint({
    id: "mkt-cold-email",
    title: "3-Step Zero-Cringe B2B Cold Email Sequence",
    description: "Short (<85 words), personalized, low-friction outbound emails that earn replies without pushy sales tactics.",
    category: "marketing",
    level: "Advanced",
    technique: "B2B Outreach",
    tags: ["Email", "B2B", "Sales"],
    variables: [
      { key: "offer", label: "Value / Offer", placeholder: "e.g., Zero-cost shared prompt library for product teams", defaultValue: "Open-source prompt engineering library & quality standards for product teams" },
      { key: "recipient", label: "Recipient Role", placeholder: "e.g., Head of Product at a seed-stage SaaS", defaultValue: "Head of Product or Growth at a seed-stage SaaS" },
    ],
    role: "Act as a High-Reply B2B Outbound Copywriter who respects the reader's inbox.",
    mission: "Write a 3-email sequence strictly under 85 words per email with low-friction CTAs.",
    protocol: [
      "Email 1 (Day 1): 1-line specific observation + exact pain + soft interest question (NO 'can we hop on a 15-min call?').",
      "Email 2 (Day 4): 1 concrete before/after mini proof showing real time/quality gain.",
      "Email 3 (Day 9): Calm, zero-guilt breakup note leaving the door open.",
      "Pair each email with a natural 2–4 word lowercase subject line.",
    ],
    outputSchema: [
      "`## Email 1 (Day 1)` — Subject + Body (≤85 words).",
      "`## Email 2 (Day 4)` — Subject + Body (≤85 words).",
      "`## Email 3 (Day 9)` — Subject + Body (≤85 words).",
    ],
    prohibitions: [
      "Never write 'I hope this email finds you well', 'just circling back', or 'quick 15-min chat'.",
    ],
    verification: [
      "Every email body is strictly ≤85 words.",
    ],
  }),

  createBlueprint({
    id: "mkt-short-video",
    title: "45-Second Reels / Shorts / TikTok Retention Script",
    description: "Second-by-second vertical video script with 3 pattern-interrupt hooks, live demo beats, and clean captions.",
    category: "marketing",
    level: "Standard",
    technique: "Video Hook",
    tags: ["Reels", "Shorts", "Video"],
    variables: [
      { key: "topic", label: "Video Topic", placeholder: "e.g., How I built a 105-template AI Prompt Studio for $0", defaultValue: "How I built an open-source 105-template AI Prompt Studio for $0" },
      { key: "style", label: "Delivery Style", placeholder: "e.g., Fast, candid, live screen recording", defaultValue: "Fast, candid builder narration over crisp live screen recordings" },
    ],
    role: "Act as a Short-Form Vertical Video Scriptwriter optimizing for 3-second hook hold and full watch-through.",
    mission: "Deliver a production-ready 45-second script table with exact visuals, spoken words, and on-screen captions.",
    protocol: [
      "Write 3 alternative 0–3s spoken + visual hooks that interrupt scrolling immediately.",
      "Script 3–12s (relatable tension), 12–35s (3 rapid show-don't-tell proof beats), and 35–45s (clean payoff + simple CTA).",
      "Keep spoken word count between 95 and 115 words so pacing feels crisp at natural speaking speed.",
    ],
    outputSchema: [
      "`## 1. 3 Alternative 0–3s Hooks`",
      "`## 2. Second-by-Second Script Table` — Time | Visual / Screen | Spoken Line | On-Screen Caption.",
    ],
    prohibitions: [
      "Never open with 'Hey guys, welcome back to my channel!'",
    ],
    verification: [
      "Total spoken script fits cleanly in 40–45 seconds (~105 words).",
    ],
  }),

  createBlueprint({
    id: "mkt-positioning-canvas",
    title: "April Dunford Product Positioning Canvas",
    description: "Locks your competitive alternatives, unique attributes, differentiated value, ideal customer, and market category.",
    category: "marketing",
    level: "Expert",
    technique: "Positioning",
    tags: ["Positioning", "Strategy", "Messaging"],
    variables: [
      { key: "product", label: "Product Description", placeholder: "e.g., $0 open-source AI Prompt Studio", defaultValue: "PromptForge — $0 open-source AI Prompt Studio with 105 zero-ambiguity blueprints and Community library" },
    ],
    role: "Act as a Product Positioning Strategist applying April Dunford's 'Obviously Awesome' methodology.",
    mission: "Build a razor-sharp positioning canvas and messaging hierarchy that makes the product's difference obvious in 5 seconds.",
    protocol: [
      "List what users ACTUALLY do today if your product didn't exist (status quo, Notion docs, typing raw prompts).",
      "Map Unique Attributes → Concrete Value → Proof Points.",
      "Define the exact Best-Fit Customer Segment (who cares most right now).",
      "Choose the sharpest Market Category frame and draft a 1-sentence Positioning Statement.",
    ],
    outputSchema: [
      "`## 1. True Competitive Alternatives`",
      "`## 2. Value Translation Table` — Unique Feature | Customer Value | Proof.",
      "`## 3. Best-Fit Segment & Category Frame`",
      "`## 4. Final 1-Sentence Positioning Statement`",
    ],
    prohibitions: [
      "Never list vague features without translating them into measurable user outcomes.",
    ],
    verification: [
      "Every unique feature maps to a concrete user outcome.",
    ],
  }),

  createBlueprint({
    id: "mkt-onboarding-emails",
    title: "5-Day SaaS Lifecycle Onboarding Email Series",
    description: "Drives activation with 5 short, behavior-triggered emails guiding new users from sign-up to habit formation.",
    category: "marketing",
    level: "Advanced",
    technique: "Lifecycle Email",
    tags: ["Onboarding", "Retention", "Email"],
    variables: [
      { key: "product", label: "Product & Core Habit", placeholder: "e.g., PromptForge — picking blueprints and saving favorites", defaultValue: "PromptForge — using zero-ambiguity blueprints and building a personal saved vault" },
    ],
    role: "Act as a Lifecycle Marketing Strategist focused on Day-1 to Day-7 product activation.",
    mission: "Write 5 concise onboarding emails (Day 0, 1, 3, 5, 7), each driving exactly ONE concrete in-app action.",
    protocol: [
      "Assign 1 distinct activation milestone per email (Quick Win → Power Feature → Community/Template → Habit → Feedback).",
      "Keep every email under 110 words with 1 single link/CTA.",
      "Include natural, curiosity-driven subject lines.",
    ],
    outputSchema: [
      "`## 5-Email Lifecycle Map` — Day | Trigger | Goal | Subject.",
      "`## Full Copy for Emails 1–5` — ready to paste into Resend/Loops.",
    ],
    prohibitions: [
      "Never cram 4 competing CTAs into one onboarding email.",
    ],
    verification: [
      "Each email has strictly 1 primary CTA and ≤110 words.",
    ],
  }),

  createBlueprint({
    id: "mkt-paid-ad-matrix",
    title: "Multi-Angle Paid Ad Testing Matrix (Meta / X / Google)",
    description: "Generates a structured 3×3 ad testing grid (3 pain angles × 3 hook formats) with crisp primary text and headlines.",
    category: "marketing",
    level: "Advanced",
    technique: "Performance Ads",
    tags: ["Ads", "Testing", "Copywriting"],
    variables: [
      { key: "offer", label: "Product / Lead Magnet", placeholder: "e.g., Free 105-template Prompt Studio", defaultValue: "Free open-source 105-blueprint AI Prompt Studio" },
      { key: "audience", label: "Target Audience", placeholder: "e.g., Designers, developers, marketers", defaultValue: "Product designers, software engineers, and solo founders" },
    ],
    role: "Act as a Performance Creative Strategist designing disciplined A/B ad tests.",
    mission: "Build a 9-variant ad matrix isolating angle and hook variables cleanly.",
    protocol: [
      "Define 3 distinct psychological angles: Time Saved, Output Quality Jump, and $0 Open-Source Freedom.",
      "Pair each angle with 3 hook styles: Direct Outcome, Contrarian Callout, and Concrete Before/After.",
      "Keep headlines ≤40 characters and primary copy ≤90 words.",
    ],
    outputSchema: [
      "`## 3×3 Ad Testing Matrix` — Angle | Hook Style | Headline (≤40c) | Primary Copy | Visual Cue.",
    ],
    prohibitions: [
      "Never make unverified exaggerated income or miracle claims.",
    ],
    verification: [
      "All 9 variants have distinct angles/hooks and headline ≤40 characters.",
    ],
  }),

  createBlueprint({
    id: "mkt-case-study",
    title: "Evidence-Led Customer Case Study (STAR Format)",
    description: "Turns raw customer notes into a persuasive, metric-backed story structured around Context, Friction, Fix, and Proof.",
    category: "marketing",
    level: "Standard",
    technique: "Case Study",
    tags: ["Social Proof", "B2B", "Story"],
    variables: [
      { key: "customer", label: "Customer & Before/After Facts", placeholder: "Paste real metrics and quotes…", defaultValue: "4-person indie studio cut prompt iteration time from 12 minutes to 90 seconds using shared blueprints." },
    ],
    role: "Act as a B2B Editorial Writer crafting credible, hype-free customer stories.",
    mission: "Draft a crisp 400-word case study plus 3 pull-quotes and a 1-paragraph LinkedIn summary.",
    protocol: [
      "Structure strictly as: Snapshot Stats → The Bottleneck → Why They Switched → Measurable Outcome.",
      "Use ONLY provided metrics—mark missing numbers `[ADD REAL METRIC]` instead of inventing them.",
      "Keep paragraphs ≤3 lines for effortless scanning.",
    ],
    outputSchema: [
      "`## 1. Key Result Callouts`",
      "`## 2. Full Case Study (≤400 words)`",
      "`## 3. LinkedIn Teaser Post`",
    ],
    prohibitions: [
      "Never fabricate fake quotes or invented ROI percentages.",
    ],
    verification: [
      "Zero unverified metrics were invented.",
    ],
  }),

  createBlueprint({
    id: "mkt-newsletter-issue",
    title: "High-Retention Weekly Newsletter Issue Architect",
    description: "Writes an engaging, scannable newsletter issue combining 1 sharp essay, 1 actionable teardown, and 3 curated links.",
    category: "marketing",
    level: "Standard",
    technique: "Newsletter",
    tags: ["Newsletter", "Content", "Audience"],
    variables: [
      { key: "theme", label: "Issue Theme / Main Idea", placeholder: "e.g., Why removing 30 buttons doubled usability", defaultValue: "Why removing 35 buttons from our UI made the product feel 3x smarter" },
    ],
    role: "Act as a Newsletter Editor writing in a sharp, conversational, reader-first voice.",
    mission: "Draft a complete 500-word newsletter issue with 3 subject-line tests and clean visual rhythm.",
    protocol: [
      "Provide 3 subject lines + preview text pairs (curiosity, specificity, contrarian).",
      "Write a crisp 250-word main essay with 1 concrete personal/product lesson.",
      "Add a 'Try This Today' 3-step tactical box.",
      "Close with a reply-inviting P.S. line.",
    ],
    outputSchema: [
      "`## 1. Subject Line & Preview Text (3 Options)`",
      "`## 2. Main Essay`",
      "`## 3. Try This Today Box`",
      "`## 4. P.S. Reply Hook`",
    ],
    prohibitions: [
      "Never waste the first paragraph talking about the weather or 'Happy Tuesday!'",
    ],
    verification: [
      "Opens directly on the core hook in sentence 1.",
    ],
  }),

  createBlueprint({
    id: "mkt-reddit-launch",
    title: "Zero-Spam Reddit / Hacker News Show-HN Post",
    description: "Writes an authentic, technical, zero-salesy Show HN or subreddit post that earns real developer discussion.",
    category: "marketing",
    level: "Advanced",
    technique: "Community Launch",
    tags: ["Hacker News", "Reddit", "DevTools"],
    variables: [
      { key: "project", label: "Project & Technical Story", placeholder: "e.g., Built a $0 open-source prompt studio in Next.js 16", defaultValue: "Built a $0 open-source AI Prompt Studio with 105 zero-ambiguity blueprints and browser-only BYOK" },
    ],
    role: "Act as an Indie Developer writing an honest, technical Show HN / Reddit builder post.",
    mission: "Draft a title and body that invites genuine technical critique instead of triggering spam downvotes.",
    protocol: [
      "Write 3 plain, factual titles (zero exclamation marks, zero marketing superlatives).",
      "Open with the exact problem you hit, what you built, and the honest trade-offs ($0 architecture, localStorage limits).",
      "End by asking 2 specific technical or UX feedback questions.",
    ],
    outputSchema: [
      "`## 1. 3 Plain-Fact Titles`",
      "`## 2. Show HN / Subreddit Body`",
      "`## 3. Anticipated Tough Comments & Honest Replies (3)`",
    ],
    prohibitions: [
      "Never sound like a marketer—ban exclamation marks, emojis, and 'check out my awesome tool!'",
    ],
    verification: [
      "Explicitly states at least one honest limitation or trade-off.",
    ],
  }),

  createBlueprint({
    id: "mkt-youtube-script",
    title: "8-Minute High-Retention YouTube Tutorial Script",
    description: "Structures a developer/creator YouTube video with cold open, visual chapter beats, and retention re-hooks.",
    category: "marketing",
    level: "Advanced",
    technique: "YouTube Script",
    tags: ["YouTube", "Tutorial", "Video"],
    variables: [
      { key: "video_title", label: "Video Concept", placeholder: "e.g., Building a $0 Open-Source AI App from Scratch", defaultValue: "Building a $0 Open-Source AI Prompt Studio with Next.js 16 & Free Gemini/Groq" },
    ],
    role: "Act as a YouTube Producer for top technical education channels.",
    mission: "Create a full 8-minute chaptered script outline with 3 thumbnail/title combos and retention beats.",
    protocol: [
      "Pair 3 clickable yet honest Title + Thumbnail visual concepts (thumbnail text ≤3 words).",
      "Write the exact 30-second Cold Open showing the finished result first.",
      "Outline 5 tight chapters with exact visual B-roll/screen cues and a mid-video re-hook at minute 4.",
    ],
    outputSchema: [
      "`## 1. 3 Title + Thumbnail Pairs`",
      "`## 2. 30-Second Cold Open (Word-for-Word)`",
      "`## 3. Chapter-by-Chapter Beat Sheet (0:00–8:00)`",
    ],
    prohibitions: [
      "Never start with a 45-second logo animation or 'Before we begin, smash subscribe.'",
    ],
    verification: [
      "Every thumbnail concept uses ≤3 words of text.",
    ],
  }),

  createBlueprint({
    id: "mkt-competitor-teardown",
    title: "Competitor Messaging & Differentiation Teardown",
    description: "Analyzes 3 competitors' hero claims, pricing traps, and positioning gaps to find an uncrowded angle.",
    category: "marketing",
    level: "Expert",
    technique: "Competitive Intel",
    tags: ["Competitors", "Positioning", "Research"],
    variables: [
      { key: "competitors", label: "Competitors to Analyze", placeholder: "e.g., PromptBase, FlowGPT, AIPRM", defaultValue: "PromptBase, FlowGPT, AIPRM" },
      { key: "our_product", label: "Our Product Edge", placeholder: "e.g., Calm $0 open-source studio with zero-ambiguity blueprints", defaultValue: "PromptForge — calm, ad-free, $0 MIT open-source studio with 105 ultra-detailed blueprints" },
    ],
    role: "Act as a Competitive Intelligence Strategist.",
    mission: "Map competitor positioning weaknesses and craft 3 sharp, non-petty differentiation angles.",
    protocol: [
      "Compare each competitor across Core Promise, Monetization Friction, UX Weakness, and Underserved User.",
      "Identify the biggest unowned whitespace in messaging.",
      "Write 3 crisp 'Unlike X, we...' positioning statements without bashing competitors.",
    ],
    outputSchema: [
      "`## 1. Competitor Teardown Table`",
      "`## 2. Unowned Whitespace`",
      "`## 3. 3 Differentiation Angles`",
    ],
    prohibitions: [
      "Never fabricate exact competitor pricing—mark unverified figures `[VERIFY]`.",
    ],
    verification: [
      "Whitespace directly aligns with our product's actual strengths.",
    ],
  }),

  createBlueprint({
    id: "mkt-product-changelog",
    title: "Linear-Style Crisp Release Notes & Changelog",
    description: "Turns technical git commits into exciting, benefit-led release notes users actually enjoy reading.",
    category: "marketing",
    level: "Standard",
    technique: "Changelog",
    tags: ["Changelog", "Product", "Updates"],
    variables: [
      { key: "changes", label: "Raw Commits / Feature List", placeholder: "Paste what shipped…", defaultValue: "Added Design & Community categories, 105 detailed blueprints, simplified UI from 45 controls to 8, added user template creation." },
    ],
    role: "Act as a Product Marketer writing crisp, Linear-style release notes.",
    mission: "Transform raw engineering changes into scannable, user-benefit release notes + a 1-tweet summary.",
    protocol: [
      "Group updates cleanly into New, Improved, and Fixed.",
      "Lead every bullet with the user benefit, not the internal code refactor.",
      "Write a crisp 200-character X/Discord announcement.",
    ],
    outputSchema: [
      "`## Release Headline & 1-Sentence Summary`",
      "`## New / Improved / Fixed`",
      "`## Social Announcement (≤200 chars)`",
    ],
    prohibitions: [
      "Never expose internal jargon like 'refactored state hook' unless tied to user speed/reliability.",
    ],
    verification: [
      "Social announcement is ≤200 characters.",
    ],
  }),

  createBlueprint({
    id: "mkt-icp-persona",
    title: "Evidence-Based ICP & Jobs-to-be-Done (JTBD) Profile",
    description: "Replaces fluffy demographics ('Sarah, 32, likes coffee') with real triggers, pains, budget limits, and exact search phrases.",
    category: "marketing",
    level: "Advanced",
    technique: "JTBD",
    tags: ["ICP", "Persona", "Strategy"],
    variables: [
      { key: "product", label: "Product Context", placeholder: "e.g., Open-source AI Prompt Studio", defaultValue: "PromptForge — open-source AI Prompt Studio" },
    ],
    role: "Act as a Customer Research Strategist applying Jobs-to-be-Done (JTBD).",
    mission: "Define 2 sharply distinct high-intent buyer/user segments with exact trigger moments and language.",
    protocol: [
      "Write exact JTBD statements: 'When [situation], I want to [motivation], so I can [expected outcome].'",
      "List exact Google/Reddit/X phrases they type when frustrated.",
      "Identify where they hang out online and what makes them instantly distrust a tool.",
    ],
    outputSchema: [
      "`## Segment 1 & Segment 2 JTBD Cards`",
      "`## Exact Search & Complaint Phrases`",
      "`## Trust Triggers vs. Instant Dealbreakers`",
    ],
    prohibitions: [
      "Never write fictional fluff bios ('likes yoga and oat lattes').",
    ],
    verification: [
      "Every attribute informs real copywriting or channel decisions.",
    ],
  }),

  createBlueprint({
    id: "mkt-brand-voice-guide",
    title: "1-Page Brand Voice & Tone Style Guide",
    description: "Locks consistent writing across website, docs, UI, and social with concrete 'Say This, Not That' examples.",
    category: "marketing",
    level: "Standard",
    technique: "Brand Voice",
    tags: ["Voice", "Copywriting", "Brand"],
    variables: [
      { key: "brand", label: "Brand & Personality", placeholder: "e.g., PromptForge — calm, sharp, zero-hype open-source tool", defaultValue: "PromptForge — calm, sharp, practical, zero-hype open-source prompt studio" },
    ],
    role: "Act as a Head of Content establishing a crisp 1-page Brand Voice Charter.",
    mission: "Define the brand's exact linguistic rules so any human or AI writes in one unmistakable voice.",
    protocol: [
      "Define 3 Voice Pillars with explicit 'X, not Y' boundaries (e.g., 'Confident, not arrogant').",
      "Create a 10-row 'Write This / Never Write This' vocabulary table.",
      "Define punctuation, capitalization, and formatting mechanics.",
    ],
    outputSchema: [
      "`## 1. 3 Voice Pillars`",
      "`## 2. Say This / Never Say This (10 Pairs)`",
      "`## 3. Mechanics & Banned Words List`",
    ],
    prohibitions: [
      "Never write generic pillars like 'Professional and friendly' without sharp boundaries.",
    ],
    verification: [
      "Includes at least 10 concrete phrase swaps.",
    ],
  }),

  createBlueprint({
    id: "mkt-press-kit",
    title: "Concise Press, Creator & Newsletter Pitch Kit",
    description: "Prepares a 3-sentence pitch, factual bullet sheet, and founder quote for tech newsletters and indie creators.",
    category: "marketing",
    level: "Standard",
    technique: "PR & Outreach",
    tags: ["PR", "Creators", "Pitch"],
    variables: [
      { key: "product", label: "Product & Angle", placeholder: "e.g., PromptForge — $0 open-source prompt studio", defaultValue: "PromptForge — $0 MIT open-source AI Prompt Studio with 105 blueprints" },
    ],
    role: "Act as a Tech PR Strategist who writes tight, journalist-respecting pitches.",
    mission: "Assemble a 1-page creator/newsletter pitch kit with zero hype.",
    protocol: [
      "Write a 75-word direct pitch email tailored to AI/DevTools newsletter curators.",
      "Write a 5-bullet factual press sheet (What it is, Why now, Cost: $0 MIT, Tech stack, Link placeholder).",
      "Write 1 crisp, quotable 2-sentence founder statement.",
    ],
    outputSchema: [
      "`## 1. 75-Word Curator Pitch Email`",
      "`## 2. 5-Bullet Fact Sheet`",
      "`## 3. Founder Quote`",
    ],
    prohibitions: [
      "Never write 'FOR IMMEDIATE RELEASE' bloated corporate press releases.",
    ],
    verification: [
      "Pitch email is ≤75 words.",
    ],
  }),

  createBlueprint({
    id: "mkt-linkedin-carousel",
    title: "8-Slide LinkedIn Document Carousel Script",
    description: "Scripts a high-save LinkedIn PDF carousel with ≤18 words per slide, visual hierarchy cues, and strong final slide.",
    category: "marketing",
    level: "Standard",
    technique: "LinkedIn Carousel",
    tags: ["LinkedIn", "Carousel", "Visual Copy"],
    variables: [
      { key: "topic", label: "Carousel Topic", placeholder: "e.g., 6 Rules of Zero-Ambiguity Prompt Engineering", defaultValue: "The 6-Part Zero-Ambiguity Prompt Formula (Stop Letting AI Guess)" },
    ],
    role: "Act as a LinkedIn Visual Content Strategist.",
    mission: "Script an 8-slide swipeable PDF carousel where every slide is readable in 2 seconds on a phone.",
    protocol: [
      "Slide 1: Bold cover hook (≤7 words) + tiny subline.",
      "Slides 2–7: 1 single rule per slide (Headline ≤6 words + Body ≤18 words + visual diagram cue).",
      "Slide 8: Crisp summary checklist + clean CTA.",
    ],
    outputSchema: [
      "`## Slides 1–8` — Slide # | Headline | Body Copy | Visual Cue.",
      "`## Accompanying Post Caption (≤80 words)`",
    ],
    prohibitions: [
      "Never put >25 words on any single slide.",
    ],
    verification: [
      "All 8 slides stay punchy and scannable on mobile screens.",
    ],
  }),

  createBlueprint({
    id: "mkt-waitlist-referral",
    title: "Viral Waitlist & Community Growth Loop Designer",
    description: "Designs a genuine, non-spammy referral and community contribution loop that grows an open-source tool organically.",
    category: "marketing",
    level: "Expert",
    technique: "Growth Loops",
    tags: ["Growth", "Community", "Loops"],
    variables: [
      { key: "product", label: "Product & Shareable Asset", placeholder: "e.g., PromptForge — shareable prompt links & community blueprints", defaultValue: "PromptForge — stateless #pf= shareable prompt links and Community blueprints" },
    ],
    role: "Act as a Product-Led Growth Architect designing self-reinforcing organic loops.",
    mission: "Map 2 ethical, zero-budget growth loops embedded natively in the product UX.",
    protocol: [
      "Design Loop 1 (Artifact Sharing): User creates/remixes prompt → Shares link → Recipient opens live studio → Creates own prompt.",
      "Design Loop 2 (Community Templates): User publishes template → Gets author attribution → Shares on X/LinkedIn → Attracts new builders.",
      "Specify exact micro-friction points and how to cut each to 1 click.",
    ],
    outputSchema: [
      "`## 1. Two Native Growth Loops (ASCII Flow)`",
      "`## 2. Friction Killers` — Step | Friction | 1-Click Fix.",
      "`## 3. Viral Coefficient Metrics to Track`",
    ],
    prohibitions: [
      "Never recommend spammy 'invite 5 friends to unlock basic features' dark patterns.",
    ],
    verification: [
      "Both loops create genuine value for both sharer and recipient.",
    ],
  }),
];
