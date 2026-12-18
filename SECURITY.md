# Security Policy

## Supported Versions

Security fixes are applied to the `main` branch and automatically deployed to the live production instance.

| Version / Branch | Supported |
| --- | --- |
| `main` (latest) | :white_check_mark: |
| Older commits | :x: |

## Built-In Security Architecture

PromptForge enforces defense-in-depth across every layer:

- **HTTP & Browser Hardening (`next.config.ts`)**: Production CSP without `'unsafe-eval'`, HSTS (`preload`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `Permissions-Policy`, `poweredByHeader: false`, and `Cache-Control: no-store` on `/api/*`.
- **CSRF & Request Integrity (`src/lib/security.ts`)**: OWASP Fetch Metadata (`Sec-Fetch-Site: cross-site`) + `Origin` / `Referer` same-origin checks, strict `Content-Type: application/json` (`415`) and byte-cap payload limits (`413`), and ASCII/Trojan-Source bidi sanitization (`sanitizePlainText`).
- **Community Moderation & Anti-Spam (`src/lib/moderation.ts`, `src/lib/rate-limit.ts`)**: Deterministic 0ms link/XSS/prompt-injection/malware firewall, AI safety screening (Groq/Gemini), SHA-256 duplicate-submission locking (`409`), anti-bot honeypots, Upstash Redis distributed rate limits & daily quotas, and automatic 3-report quarantine.
- **Authentication (`src/auth.ts`)**: Auth.js v5 with Google OAuth 2.0, 7-day `HttpOnly` JWT sessions, and strict write-actor enforcement whenever `DATABASE_URL` or `AUTH_GOOGLE_ID` is configured.

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities.

1. Use GitHub's **Private Vulnerability Reporting** under the **Security** tab of [`MeTheHan/promptforge`](https://github.com/MeTheHan/promptforge/security/advisories/new).
2. Include a clear description of the vulnerability, reproduction steps, and potential impact.
3. We aim to acknowledge reports within **48 hours** and ship a fix as quickly as possible.

> Never commit `.env.local`, API keys, database connection strings, or OAuth secrets to the repository.
