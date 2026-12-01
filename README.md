# Deus

Personal website for Oleksii Gapchenko, in English and Ukrainian. Built with React, TypeScript, and Vinext, with self-hosted fonts (`Newsreader`, `Literata` for Cyrillic, `Inter`, and `IBM Plex Mono` via `next/font/google`) and a static export.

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
node scripts/verify-dist.mjs
# Output: dist/client
```

`scripts/verify-dist.mjs` checks the built output for all four routes: `<html lang>`, canonical, `hreflang`, `og:locale`, landmarks, same-page and cross-page `#fragment` targets, local assets, the email markup on both homepages, `404.html`, and that no `<name>.html` shadows a `<name>/` directory without `index.html`. The Pages workflow runs it after every build.

## Routes and structure

The static export has four pages, one per language, each with its own true `<html lang>`:

| Route | Output | Language |
|---|---|---|
| `/` | `index.html` | English homepage |
| `/playbook/` | `playbook/index.html` | English Agentic Playbook |
| `/uk/` | `uk/index.html` | Ukrainian homepage |
| `/uk/playbook/` | `uk/playbook/index.html` | Ukrainian Agentic Playbook |

`next.config.ts` sets `output: 'export'` and `trailingSlash: true`, so every page is a real `index.html` inside its own directory and `/uk/` never collides with `/uk/playbook/` on GitHub Pages. Prerendering under `trailingSlash: true` needs vinext `1.0.0-beta.10` or newer; older betas skip every non-root route and the 404 page.

- `app/(en)/layout.tsx` and `app/(uk)/layout.tsx` are the two root layouts (route groups), sharing `app/fonts.ts` and `app/globals.css`.
- `app/site-metadata.tsx` holds the site URL, the counterpart routes, and per-page metadata: localized title and description, canonical, `hreflang` alternates (`en`, `uk`, `x-default`), Open Graph (`en_US` or `uk_UA`, plus an `og:locale:alternate` tag), and the Twitter card.
- `app/site-header.tsx` is the one header for all four pages; `app/site-interactions.tsx` holds the copy-email control, the homepage header wrapper, and the legacy redirect; `app/site-hooks.ts` tracks the section being read.
- `app/home-content.ts` (both languages) and `app/home-view.tsx` render the homepage; `app/playbook/` holds the Playbook content and view; `app/globals.css` holds the design.

## Content

The site is an editorial, architectural-monograph layout: warm alabaster paper (`#faf9f6`), obsidian ink (`#141413`), `1px` hairline rules (`#e6e3dc`), a `1120px` frame, `Newsreader` (Latin) and `Literata` (Cyrillic) for display and titles, `Inter` for body and UI, and `IBM Plex Mono` for indices, metadata, and captions. Deep pine (`#2c4a3e`) marks the open-beta status, the forward arrows in the diagram, and focus outlines; muted bronze (`#8a6934`) marks the private-beta status and the verification gate in the diagram. Images are presented as framed editorial plates on a warm stone mat (`#f3f1eb`) with quiet mono captions. There are no screenshots, portraits, accordions, collapsible sections, side panels, image hover effects, or decorative animation.

- **Header (all routes):** the wordmark (`Oleksii Gapchenko` → `/`, or `Олексій Гапченко` → `/uk/`), the `Products`, `Experience`, `Playbook`, `Contact` links (`Продукти`, `Досвід`, `Плейбук`, `Контакти` in Ukrainian), and an `EN`/`UA` language switch pinned flush right. Structure and height are identical on every page (`72px`, or `92px` with the links on a second row below `760px`), the switch cells are a fixed `38×28px`, and `html { scrollbar-gutter: stable }` keeps the frame from shifting, so the switch sits at the same position on all four routes at every width. The current language is an ink-filled label; the other is a link to the counterpart route. Once the reader is past the hero, the link carries the current section or Playbook chapter as a `#fragment`, so switching lands in the same place. Old `?lang=uk` links on `/` and `/playbook/` forward to the Ukrainian route, keeping any fragment.
- **Opening (`/#top`):** a two-column split with `Software Architect`, the `<h1>` `Oleksii Gapchenko`, and a one-sentence lead with two restrained italic accents on the left, and the architectural study plate (ink top rule, `Architectural Study` / `Croatia · Adriatic` caption) on the right. A four-column specification strip (Career, Focus, Location, Direct) runs below; it has no bottom rule of its own, so the Products chapter's top rule closes it.
- **01 / Products (`/#products`):** an asymmetric layout. AllCheck (`01`, open beta, `allcheck.app`) is a full-width flagship spread with a large plate on the left and its details on the right. Capsula (`02`, private beta, `capsula.fit` and GitHub) and MoneyWave (`03`, open source, GitHub) sit below as a balanced two-column pair. Each product has a mono index, status, and category, a short description, a concise feature/tech line (for example `SQLCipher · Local-first · Multi-bank · MIT`), and a link bar. A single `Also built` line links Untagged, StandUp Pal, and Afterchess.
- **02 / Experience (`/#experience`):** a short rail note (`Twenty years in enterprise systems, plus software of my own.`) and two paragraphs covering enterprise architecture and building own software with AI coding agents and independent review, then Fig. 01, an inline SVG two-band schematic. The upper band (`Delivery Loop`) runs Plan and Scope → Design and Build → Independent Verification (the bronze gate) → Production, with a dashed `Iterate` return path back to Plan and Scope. A datum line labelled `Same Standards`, with three tie-lines, sits on the lower band: `Enterprise Experience · Since 2006` divided into four pillars, Identity and Access, API Governance, Azure and AWS, and Distributed Workflows. The caption reads `Fig. 01 · Architecture and Delivery` / `Agentic Delivery`. A three-column competency matrix (AI-Assisted Engineering: clear plans, structured project memory, and independent cross-model review, with a link to `/playbook/`) and the stack line follow. The Ukrainian page carries the same drawing with translated labels (`Цикл постачання`: `План і межі` → `Дизайн і розробка` → `Незалежна перевірка` → `Продакшн`; `Рис. 01 · Архітектура й постачання` / `Агентна розробка`), checked to fit both the wide and compact drawings. Fig. 01 defaults to a compact stacked drawing and switches to the wide drawing at desktop widths (`1120px` and up); print always uses the wide drawing.
- **03 / Contact (`/#contact`) and colophon:** a full-bleed obsidian closing band. The left rail has `03 / Contact` and a decorative `OG` monogram (`2006 — 2026`, hidden at `960px` and below); the right column has the `Get in touch` heading, one line on architecture consulting, technical leadership, and software and AI, the copyable email, and LinkedIn, GitHub, and X. The colophon closes the band. Print renders the band as white paper with dark ink.
- **Agentic Playbook (`/playbook/` and `/uk/playbook/`):** a long-form editorial guide in chapters `00`–`05` (Foundations, Groundwork, Model Roles, Task Lifecycle, Context Hygiene, Operator Traps), with a sticky chapter rail, reading progress bar, and direct citations. The Ukrainian text is the canonical source and matches the Vault-Tec `36 Agents/Agentic Playbook.md` note verbatim; the English page is a first-person translation with the same blocks and the same 15 links in the same order. Inline links accept `https://` only, and nothing is rendered as raw HTML. The footer carries the copyright, a link home, and `Top ↑`.

The four plates are conceptual, generated editorial imagery. They are not product screenshots, photographs of real places, or records of real data, and they contain no text, faces, or logos. They are the only files in `public/images/`:

- `public/images/architecture-study.webp` (1536×1024) — a conceptual architectural study of a cast-concrete spiral staircase above the Adriatic.
- `public/images/plate-allcheck.webp` (1200×750) — a still life of books, a film reel, and a glass prism.
- `public/images/plate-capsula.webp` (1200×750) — a still life of three folded garments on travertine.
- `public/images/plate-moneywave.webp` (1200×750) — a still life of graduated blocks and a knurled cylinder.

`public/og-card.png` (1200×630) is the Open Graph and Twitter `summary_large_image` card, wired up in `app/site-metadata.tsx`.

Keep employer names, private hostnames, operational logs, internal credentials, private environment setups, and personal records out of public copy. The Playbook intentionally publishes a generalized engineering methodology and a replaceable public model-role snapshot without private operational details.

No personal project databases, financial records, personal wardrobe photos, or local Road to AGI analytics are part of the public website.

## Deployment

GitHub Actions verifies and builds every push to `main`, then publishes `dist/client` to GitHub Pages. The workflow can also be run manually from the Actions tab. No deployment secrets are needed; GitHub provides a token scoped to each run.

The repository is named `deus42.github.io` so the site and its assets are served from the account's root URL. If the domain changes, update `SITE_URL` in `app/site-metadata.tsx` and `SITE` in `scripts/verify-dist.mjs`.

`.openai/hosting.json` retains the original Sites preview configuration. Local research and verification output are ignored and are not part of the deployment.

Lint checks site-owned code; the unmodified scaffold component catalog and generated browser artifacts are excluded. The deployment contains only static public output, with no React server or image-processing endpoint.
