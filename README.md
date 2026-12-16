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

`scripts/verify-dist.mjs` checks the built output for all twelve content routes: `<html lang>`, title, canonical, `hreflang`, `og:locale` and `og:locale:alternate` (all inside `<head>`), landmarks, same-page and cross-page `#fragment` targets, local assets (with `/the-getaway/` allowlisted as a separate same-origin site), and the email markup on both homepages. It also checks that the two redirect pages exist, are not indexed, point their canonical, `<noscript>` refresh, and fallback link at the new article URL, that `404.html` exists, and that no `<name>.html` shadows a `<name>/` directory without `index.html`. The Pages workflow runs it after every build.

## Routes and structure

The static export has twelve content pages, each with its own true `<html lang>`, plus two redirect pages for retired URLs:

| Route | Output | Page |
|---|---|---|
| `/` | `index.html` | English homepage |
| `/uk/` | `uk/index.html` | Ukrainian homepage |
| `/articles/` | `articles/index.html` | English Articles index |
| `/uk/articles/` | `uk/articles/index.html` | Ukrainian Articles index (`Статті`) |
| `/articles/architecture-beyond-the-diagram/` | `articles/architecture-beyond-the-diagram/index.html` | English Architecture Beyond the Diagram |
| `/uk/articles/architecture-beyond-the-diagram/` | `uk/articles/architecture-beyond-the-diagram/index.html` | Ukrainian Architecture Beyond the Diagram |
| `/articles/building-allcheck/` | `articles/building-allcheck/index.html` | English Building and Running AllCheck |
| `/uk/articles/building-allcheck/` | `uk/articles/building-allcheck/index.html` | Ukrainian Building and Running AllCheck |
| `/articles/technical-writing-with-ai/` | `articles/technical-writing-with-ai/index.html` | English Technical Writing with AI |
| `/uk/articles/technical-writing-with-ai/` | `uk/articles/technical-writing-with-ai/index.html` | Ukrainian Technical Writing with AI |
| `/articles/agentic-playbook/` | `articles/agentic-playbook/index.html` | English Agentic Playbook |
| `/uk/articles/agentic-playbook/` | `uk/articles/agentic-playbook/index.html` | Ukrainian Agentic Playbook |
| `/playbook/` | `playbook/index.html` | Redirect to `/articles/agentic-playbook/` (`?lang=uk` goes to the Ukrainian article) |
| `/uk/playbook/` | `uk/playbook/index.html` | Redirect to `/uk/articles/agentic-playbook/` |

`next.config.ts` sets `output: 'export'` and `trailingSlash: true`, so every page is a real `index.html` inside its own directory and no route collides with a nested one on GitHub Pages. Prerendering under `trailingSlash: true` needs vinext `1.0.0-beta.10` or newer; older betas skip every non-root route and the 404 page.

- `app/(en)/layout.tsx` and `app/(uk)/layout.tsx` are the two root layouts (route groups), sharing `app/fonts.ts` and `app/globals.css`.
- `app/site-metadata.tsx` holds the site URL, the counterpart routes (`ROUTES`, `articleRoute(slug)`), and per-page metadata: localized title and description, canonical, `hreflang` alternates (`en`, `uk`, `x-default`), Open Graph (`en_US` or `uk_UA`, plus an `og:locale:alternate` tag), and the Twitter card.
- `app/site-header.tsx` holds the shared header (`SiteHeader`) and footer (`SiteFooter`) for every page; `app/site-interactions.tsx` holds the copy-email control and the legacy and moved-URL redirects; `app/site-hooks.ts` tracks the active chapter in the Playbook; `app/moved-page.tsx` renders the redirect pages.
- `app/home-content.ts` (both languages) and `app/home-view.tsx` render the homepage; `app/globals.css` holds the design.
- `app/articles/articles-registry.ts` lists published articles (number, slug, localized title, date, reading time, excerpt, description). Adding an article means one registry entry, its content module and view, and two route files under `app/(en)/articles/` and `app/(uk)/uk/articles/`. `app/articles/articles-index-view.tsx` renders the index; `app/articles/agentic-playbook-content.ts` and `app/articles/agentic-playbook-view.tsx` render the Playbook.

## Content

The site is an editorial, architectural-monograph layout: warm alabaster paper (`#faf9f6`), obsidian ink (`#141413`), `1px` hairline rules (`#e6e3dc`), a `1120px` frame, `Newsreader` (Latin) and `Literata` (Cyrillic) for display and titles, `Inter` for body and UI, and `IBM Plex Mono` for indices, metadata, and captions. Deep pine (`#2c4a3e`) marks the open-beta status, the forward arrows in the diagram, and focus outlines; muted bronze (`#8a6934`) marks the private-beta status and the verification gate in the diagram. Images are presented as framed editorial plates on a warm stone mat (`#f3f1eb`) with quiet mono captions. There are no screenshots, portraits, accordions, collapsible sections, side panels, image hover effects, or decorative animation.

- **Header (all routes):** the `DEUS · Swiss Geometric Wordmark` (an inline `78×22` SVG geometric wordmark in ink with a deep-pine crossbar accent inside `E`, linking to `/` or `/uk/` with the name as its accessible label) and the `Products`, `Experience`, `Articles`, `Contact` links (`Продукти`, `Досвід`, `Статті`, `Контакти` in Ukrainian), mapping 1:1 to chapters `01`–`04` on the homepage so every header link scrolls consistently on home (and jumps to that section from article pages). Cross-document view transitions keep the header in place while the page cross-fades in `140ms` (off under `prefers-reduced-motion`). Old `?lang=uk` links on `/` forward to `/uk/`.
- **Opening (`/#top`):** a two-column split with `Solution Architect`, the `<h1>` `Oleksii Gapchenko`, and a single lead sentence on the left, and the frameless architectural study plate on the right with no caption. A four-column specification strip (`Career`, `Focus`, `GitHub`, `Location`) runs below; it has no bottom rule of its own, so the Products chapter's top rule closes it.
- **01 / Products (`/#products`):** AllCheck (`01`, open beta) is a flagship strip with its plate on the left and details on the right. Below it a `2×2` grid holds Capsula (`02`, private beta), Routewise (`03`, prototype), MoneyWave (`04`, open source), and Untagged (`05`, playable demo); it collapses to one column on phones. All five plates crop to `16:9`. Each product's plate and heading link straight to its primary destination (`allcheck.app`, `capsula.fit`, `github.com/deus42/Routewise`, `github.com/deus42/moneywave`, `deus42.github.io/the-getaway/`); products that also have a public repository (`Capsula`, `Untagged`) carry a quiet right-aligned `GitHub ↗` on the title baseline, with no separate bottom link bar. A single `Also` (`Також`) line describes what `StandUp Pal` and `Afterchess` do.
- **02 / Experience (`/#experience`):** a one-sentence opening (linking inline to `Architecture Beyond the Diagram`), followed by a four-row experience elevation plate (`01 Product & Business Architecture`, `02 Enterprise Systems & Cloud`, `03 Teams, Contracts & Delivery`, `04 ML, R&D, and AI`), and the stack line (`AWS · Azure · .NET · Java · TypeScript · React · Python · ML`).
- **03 / Articles (`/#articles`):** published essays pulled directly from `articles-registry.ts` (number, date, reading time, clickable title with arrow, one-sentence excerpt). Standalone `/articles/` and `/uk/articles/` routes remain available as direct directory URLs.
- **04 / Contact (`/#contact`) and footer:** a full-bleed obsidian closing band anchored flush to the bottom of the viewport via a `100svh` flex-column body. The left rail has `04 / Contact`; the right column has `Get in touch`, the copyable email (`deusson@gmail.com` appears once on the page), and `LinkedIn` and `X`. The shared footer (`SiteFooter`, identical across all six pages) holds only the copyright on the left and the `EN / UA` typographic slash switch on the right. Print renders the band as white paper with dark ink.
- **Articles (`/articles/` and `/uk/articles/`):** a calm editorial index of published articles from the registry: number, date, reading time, clickable title with a quiet arrow, and a one-sentence excerpt.
- **Agentic Playbook (`/articles/agentic-playbook/` and `/uk/articles/agentic-playbook/`):** an essay in chapters `00`–`05` (Foundations, Memory and Skills, Model Roles, How Work Runs, Context and Discipline, The Code Stays with the Team), with a sticky chapter rail, reading progress bar, and direct citations. The Ukrainian text is the canonical source; the English page is a first-person translation with the same blocks and the same 15 links in the same order. Section anchors from earlier revisions (`principles`, `principle-mechanisms`, `principle-source`, `principle-delegation`, `principle-remove`, `principle-verification`, `traps`) stay attached to their current sections. Inline links accept `https://` only, and nothing is rendered as raw HTML.
- **Retired URLs (`/playbook/` and `/uk/playbook/`):** static pages that forward to the article at once with any `#fragment` (and `/playbook/?lang=uk` straight to the Ukrainian article), use a `<noscript>` refresh without script, show a visible fallback link, and are marked `noindex` with the article as canonical.

The six plates are conceptual, generated editorial imagery. They are not product screenshots, photographs of real places, or records of real data, and they contain no text, faces, or logos. They are the only files in `public/images/`:

- `public/images/architecture-study.webp` (1536×1024) — a conceptual architectural study of a cast-concrete spiral staircase above the Adriatic.
- `public/images/plate-allcheck.webp` (1200×750) — a still life of books, a film reel, and a glass prism.
- `public/images/plate-capsula.webp` (1200×750) — a still life of three folded garments on travertine.
- `public/images/plate-moneywave.webp` (1200×750) — a still life of graduated blocks and a knurled cylinder.
- `public/images/plate-routewise.webp` (1200×675) — a carved travertine low-relief map of Europe on alabaster with a deep-pine dashed flight arc and hair-thin brass alternative route curves.
- `public/images/plate-untagged.webp` (1200×675) — an architectural scale maquette of Tokyo on travertine with cast-concrete mid-rises, matte basalt blocks, smoked deep-pine glass towers, and a brushed-brass elevated expressway.

`public/og-card.png` (1200×630) is the Open Graph and Twitter `summary_large_image` card, wired up in `app/site-metadata.tsx`. `public/favicon.svg` is the geometric `D` mark in paper on an ink rounded square with a pine vertical stem.

Keep employer names, private hostnames, operational logs, internal credentials, private environment setups, and personal records out of public copy. The Playbook intentionally publishes a generalized engineering methodology and a replaceable public model-role snapshot without private operational details.

No personal project databases, financial records, personal wardrobe photos, or local Road to AGI analytics are part of the public website.

## Deployment

GitHub Actions verifies and builds every push to `main`, then publishes `dist/client` to GitHub Pages. The workflow can also be run manually from the Actions tab. No deployment secrets are needed; GitHub provides a token scoped to each run.

The repository is named `deus42.github.io` so the site and its assets are served from the account's root URL. If the domain changes, update `SITE_URL` in `app/site-metadata.tsx` and `SITE` in `scripts/verify-dist.mjs`.

`.openai/hosting.json` retains the original Sites preview configuration. Local research and verification output are ignored and are not part of the deployment.

Lint checks site-owned code; the unmodified scaffold component catalog and generated browser artifacts are excluded. The deployment contains only static public output, with no React server or image-processing endpoint.
