# Mahdi Elmi — Bilingual Portfolio & Resume Generator

Public workspace for Mahdi Elmi's bilingual (English LTR + Persian RTL) Astro + Tailwind CSS v4 developer portfolio and one-page A4 resume PDF generator.

## Workspace Structure

```text
mahdi-elmi/
├── apps/
│   └── web/                      # Bilingual (EN + FA/RTL) Astro + Tailwind CSS v4 portfolio
├── resumes/
│   ├── en/resume-en.html         # 1-page A4 English resume source
│   ├── fa/resume-fa.html         # 1-page A4 Persian RTL resume source (Vazirmatn)
│   └── build-pdfs.mjs            # Playwright headless Chromium PDF generator
└── scripts/
    └── capture-screenshots.mjs   # Reproducible Playwright + Sharp project screenshot pipeline
```

## Commands

```bash
bun install             # Install workspace dependencies
bun run dev             # Run bilingual Astro portfolio locally (http://localhost:4321)
bun run build           # Build static production site to apps/web/dist/
bun run check-types     # Run Astro & TypeScript checks
bun run check           # Format and lint with Biome
bun run resumes:build   # Regenerate EN & FA 1-page PDFs into resumes/dist & apps/web/public/resume
```

## Deployment

`apps/web` builds as a pure static site (`apps/web/dist/`) deployed on **Cloudflare Pages** (`https://mahdi-elmi.pages.dev`) with `netlify.toml` compatibility included. Set `SITE_URL` when attaching a custom domain to update canonical URLs, `hreflang`, sitemap, and `robots.txt` automatically.
