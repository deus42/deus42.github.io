import type { Metadata } from 'next';
import { PlaybookView } from './playbook-view';

const title = 'Agentic Playbook — Oleksii Gapchenko';

const description =
  'A field manual for agentic engineering: the harness around the model, a shared second brain and skill registry, model roles, the task lifecycle, context hygiene, and the traps worth avoiding. In English and Ukrainian.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/playbook' },
  openGraph: {
    title,
    description,
    type: 'article',
    locale: 'en_US',
    url: '/playbook',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [{ url: '/og-card.png', alt: title }],
  },
};

export default function PlaybookPage() {
  return (
    <>
      {/* vinext omits openGraph.alternateLocale; React 19 hoists this into <head> */}
      <meta property="og:locale:alternate" content="uk_UA" />
      <PlaybookView />
    </>
  );
}
