# Deus

Personal website for Oleksii Gapchenko. Built with React, TypeScript, and Vinext, with self-hosted fonts (`Newsreader`, `Literata` for Cyrillic, `Inter`, and `IBM Plex Mono` via `next/font/google`) and a static export.

Live at **https://deus42.github.io/**.

## Develop

```sh
npm ci
npm run dev -- --port 4310
```

## Verify and build

```sh
npx tsc --noEmit
npm run lint
npm run build
# Output: dist/client
```

## Content

The homepage lives in `app/page.tsx`, the bilingual Agentic Playbook in `app/playbook/`, the design in `app/globals.css`, metadata in `app/layout.tsx`, and small progressive interactions in `app/site-interactions.tsx`.

The site is an editorial, architectural-monograph layout: warm alabaster paper (`#faf9f6`), obsidian ink (`#141413`), `1px` hairline rules (`#e6e3dc`), a `1120px` frame, `Newsreader` (Latin) and `Literata` (Cyrillic) for display and titles, `Inter` for body and UI, and `IBM Plex Mono` for indices, metadata, and captions. Deep pine (`#2c4a3e`) marks the open-beta status, the forward arrows in the diagram, and focus outlines; muted bronze (`#8a6934`) marks the private-beta status and the verification gate in the diagram. Images are presented as framed editorial plates on a warm stone mat (`#f3f1eb`) with quiet mono captions. There are no screenshots, portraits, accordions, collapsible sections, side panels, image hover effects, or decorative animation.

- **Header:** `Oleksii Gapchenko` wordmark and `Products`, `Experience`, `Playbook`, `Contact` links.
- **Opening (`/#top`):** a two-column split with `Software Architect`, the `<h1>` `Oleksii Gapchenko`, and a one-sentence lead with two restrained italic accents on the left, and the architectural study plate (ink top rule, `Architectural Study` / `Croatia · Adriatic` caption) on the right. A four-column specification strip (Career, Focus, Location, Direct) runs below; it has no bottom rule of its own, so the Products chapter's top rule closes it.
- **01 / Products (`/#products`):** an asymmetric layout. AllCheck (`01`, open beta, `allcheck.app`) is a full-width flagship spread with a large plate on the left and its details on the right. Capsula (`02`, private beta, `capsula.fit` and GitHub) and MoneyWave (`03`, open source, GitHub) sit below as a balanced two-column pair. Each product has a mono index, status, and category, a short description, a concise feature/tech line (for example `SQLCipher · Local-first · Multi-bank · MIT`), and a link bar. A single `Also built` line links Untagged, StandUp Pal, and Afterchess.
- **02 / Experience (`/#experience`):** a short rail note (`Twenty years in enterprise systems, plus software of my own.`) and two paragraphs covering enterprise architecture and building own software with AI coding agents and independent review, then Fig. 01, an inline SVG two-band schematic. The upper band (`Delivery Loop`) runs Written Spec → Design and Build → Independent Verification (the bronze gate) → Production, with a dashed `Iterate` return path back to Written Spec. A datum line labelled `Same Standards`, with three tie-lines, sits on the lower band: `Enterprise Experience · Since 2006` divided into four pillars, Identity and Access, API Governance, Azure and AWS, and Distributed Workflows. A three-column competency matrix (with a link to `/playbook` under AI-Assisted Engineering) and the stack line follow. Fig. 01 defaults to a compact stacked drawing and switches to the wide drawing at desktop widths (`1120px` and up); print always uses the wide drawing.
- **03 / Contact (`/#contact`) and colophon:** a full-bleed obsidian closing band. The left rail has `03 / Contact` and a decorative `OG` monogram (`2006 — 2026`, hidden at `960px` and below); the right column has the `Get in touch` heading, one line on architecture consulting, technical leadership, and software and AI, the copyable email, and LinkedIn, GitHub, and X. The colophon closes the band. Print renders the band as white paper with dark ink.
- **Agentic Playbook (`/playbook`):** a standalone bilingual (`EN` default, `UA` toggle synced via `?lang=uk`) long-form editorial guide covering chapters `00` through `06` (foundations, second brain & skill registry, principles, model roles, task lifecycle, context hygiene, and traps), with a sticky chapter rail, reading progress bar, and direct citations.

The four plates are conceptual, generated editorial imagery. They are not product screenshots, photographs of real places, or records of real data, and they contain no text, faces, or logos. They are the only files in `public/images/`:

- `public/images/architecture-study.webp` (1536×1024) — a conceptual architectural study of a cast-concrete spiral staircase above the Adriatic.
- `public/images/plate-allcheck.webp` (1200×750) — a still life of books, a film reel, and a glass prism.
- `public/images/plate-capsula.webp` (1200×750) — a still life of three folded garments on travertine.
- `public/images/plate-moneywave.webp` (1200×750) — a still life of graduated blocks and a knurled cylinder.

`public/og-card.png` (1200×630) is the Open Graph and Twitter `summary_large_image` card, wired up in `app/layout.tsx`.

Keep employer names, private hostnames, operational logs, internal credentials, private environment setups, and personal records out of public copy. `/playbook` intentionally publishes a generalized engineering methodology and a replaceable public model-role snapshot without private operational details.

No personal project databases, financial records, personal wardrobe photos, or local Road to AGI analytics are part of the public website.

## Deployment

GitHub Actions verifies and builds every push to `main`, then publishes `dist/client` to GitHub Pages. The workflow can also be run manually from the Actions tab. No deployment secrets are needed; GitHub provides a token scoped to each run.

The repository is named `deus42.github.io` so the site and its assets are served from the account's root URL. If the domain changes, update the metadata in `app/layout.tsx`.

`.openai/hosting.json` retains the original Sites preview configuration. Local research and verification output are ignored and are not part of the deployment.

Lint checks site-owned code; the unmodified scaffold component catalog and generated browser artifacts are excluded. The deployment contains only static public output, with no React server or image-processing endpoint.
