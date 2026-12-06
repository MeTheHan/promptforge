# PromptForge

**Open-source, $0-budget AI Prompt Studio** with **105 zero-ambiguity prompt blueprints**, a moderated **Community** library, **Google OAuth**, and **BYOK / Free-Tier AI** enhancement.

---

## Why PromptForge?

- **105 Zero-Ambiguity Blueprints (6 Categories):** General (20), Design & UX (20), Coding (20), Image Gen (20), Marketing (20), and Community (5+ user-published).
- **Modern Prompt Engineering Built In:** Every blueprint uses `<user_inputs>` XML data isolation (prompt-injection defense), Few-Shot quality calibration (`Weak ❌ → Target ✅`), deterministic step-by-step protocols, explicit prohibitions, and self-verification gates.
- **Calm, Distraction-Free Workspace:** Clean two-tab flow (`Create` + `Templates`), plain-English Quality Boosters, dynamic `{{variable}}` auto-forms, and a quiet collapsible `Tools` drawer (*AI Enhance*, *X-Ray Weak-Word Check*, *3 Creative Angles*, *Shareable `#pf=` URL*, and 1-click *Open in ChatGPT / Claude / Perplexity*).
- **English-First with Instant `EN / TR` Switch:** Switch interface language anytime inside **Settings**.
- **Built-In Community Security & Moderation:**
  - **Deterministic Link & Security Firewall (0ms):** Blocks URLs, obfuscated domains, XSS/HTML scripts, jailbreaks, prompt injections, and malware/phishing requests.
  - **AI Safety & Quality Judge:** Screens submissions via free-tier Gemini or Groq before publishing.
  - **Daily Quotas & Auto-Quarantine:** Max 3 templates/day, 15 comments/day, 5 reports/day per user (distributed via Upstash Redis). Items reaching 3 unique reports are automatically quarantined.

---

## $0 Production Stack

| Layer | Free Service | Cost |
| --- | --- | --- |
| Framework & Hosting | Next.js 16 + Vercel Hobby | $0 |
| Database | Neon Serverless PostgreSQL (0.5 GB free) | $0 |
| Authentication | Auth.js v5 + Google OAuth | $0 |
| Distributed Rate Limiting | Upstash Redis REST (500k cmds/mo free) | $0 |
| AI Moderation & Enhance | Google Gemini Free Tier / Groq / BYOK | $0 |

> Runs locally out-of-the-box in **Local Sandbox Mode** with zero env configuration—add `.env.local` keys whenever you're ready for production persistence and Google Sign-In.

---

## Quick Start (Local)

```bash
git clone https://github.com/MeTheHan/promptforge.git
cd promptforge
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Production Setup ($0)

1. **Database (Neon):** Create a free project at [console.neon.tech](https://console.neon.tech), open **SQL Editor**, and run [`db/schema.sql`](./db/schema.sql).
2. **Google OAuth:** Create an OAuth 2.0 Web Client in Google Cloud Console and add `https://your-domain.vercel.app/api/auth/callback/google` as an Authorized Redirect URI.
3. **Rate Limiting (Upstash):** Create a free Redis database at [console.upstash.com](https://console.upstash.com) and copy the REST URL & Token.
4. **AI Key (Free Tier):** Grab a free key from [Google AI Studio](https://aistudio.google.com/apikey) (`GEMINI_API_KEY`) or [Groq](https://console.groq.com/keys) (`GROQ_API_KEY`).
5. **Deploy on Vercel:** Import the repo on [vercel.com](https://vercel.com), add the environment variables listed in [`.env.example`](./.env.example), and click **Deploy**.

---

## License

Released under the [MIT License](./LICENSE).
