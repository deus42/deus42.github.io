/* oxlint-disable nextjs/no-html-link-for-pages -- static export: cross-page links are plain full-document loads */

import type { Metadata } from 'next';
import { SiteHeader } from './site-header';
import { MovedRedirect } from './site-interactions';
import { SITE_URL, type Lang, type LocalizedRoute } from './site-metadata';

const COPY = {
  en: {
    title: 'This page has moved',
    line: 'The Agentic Playbook now lives under Articles.',
    link: 'Open the Agentic Playbook',
  },
  uk: {
    title: 'Сторінка переїхала',
    line: 'Agentic Playbook тепер живе в розділі Статті.',
    link: 'Відкрити Agentic Playbook',
  },
} as const;

/** Metadata for a retired URL: not indexed, canonical points at the new home. */
export function movedMetadata(lang: Lang, target: string): Metadata {
  return {
    title: `${COPY[lang].title} — Agentic Playbook`,
    description: COPY[lang].line,
    robots: { index: false, follow: true },
    alternates: { canonical: `${SITE_URL}${target}` },
  };
}

/**
 * A static stand-in for a retired URL. Script users are forwarded at once with
 * their #fragment (and old `?lang=uk` links straight to Ukrainian); without
 * script the <noscript> refresh forwards them; the visible link always works.
 */
export function MovedPage({
  lang,
  route,
  ukTarget,
}: {
  lang: Lang;
  route: LocalizedRoute;
  ukTarget?: string;
}) {
  const t = COPY[lang];
  const target = route[lang];
  return (
    <>
      <MovedRedirect target={target} ukTarget={ukTarget} />
      <noscript>
        <meta httpEquiv="refresh" content={`0;url=${target}`} />
      </noscript>
      <SiteHeader lang={lang} section="articles" />
      <main id="main">
        <section className="ar-hero frame" id="top" aria-labelledby="moved-title">
          <h1 id="moved-title">{t.title}</h1>
          <p className="ar-lead">{t.line}</p>
          <p className="moved-link">
            <a className="text-link" href={target}>
              {t.link}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </a>
          </p>
        </section>
      </main>
    </>
  );
}
