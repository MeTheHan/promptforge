# Contributing to PromptForge

Thanks for your interest in contributing to **PromptForge**! Whether you want to add a zero-ambiguity prompt blueprint, improve accessibility, harden security, or fix a bug, pull requests are welcome.

## Local Development Setup

```bash
git clone https://github.com/MeTheHan/promptforge.git
cd promptforge
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app runs out-of-the-box in **Local Sandbox Mode** with zero environment variables required.

To test full persistence, Google OAuth, and distributed rate limiting locally, copy `.env.example` to `.env.local` and fill in your free-tier keys (Neon, Upstash, Google OAuth, Groq/Gemini).

## Quality Bar & Guidelines

1. **Zero-Ambiguity Blueprints**: New templates under `src/lib/templates/` should follow the existing schema (`PromptTemplate`), use `<user_inputs>` XML isolation for user variables, and avoid vague filler instructions.
2. **Design Discipline**: Keep the calm obsidian monochrome aesthetic (`#08090a` canvas, `#0f1011` surface, `#23252a` hairlines, `#f7f8f8` primary CTA, `#27a644` semantic status only). No rainbow gradients or cockpit clutter.
3. **Security First**: Every mutating API route must enforce `verifySameOrigin`, `readSafeJsonBody`, `resolveWriteActor`, `consumeRateLimit`, and `sanitizePlainText`.
4. **Verify Before Opening a PR**:
   ```bash
   npm run lint
   npm run build
   ```
   Both commands must exit with code `0` and zero warnings.

## Pull Request Process

1. Fork the repository and create a feature branch (`git checkout -b feat/your-improvement`).
2. Keep commits focused and descriptive (Conventional Commits style: `feat:`, `fix:`, `docs:`, `security:`).
3. Open a pull request against `main` describing what changed and how you verified it.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](./LICENSE).
