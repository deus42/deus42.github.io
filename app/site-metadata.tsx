import type { Metadata, Viewport } from 'next';

export type Lang = 'en' | 'uk';

export const SITE_URL = 'https://deus42.github.io';

/** Counterpart routes: every page exists once per language, with trailing slashes. */
export const ROUTES = {
  home: { en: '/', uk: '/uk/' },
  playbook: { en: '/playbook/', uk: '/uk/playbook/' },
} as const;

export type PageKey = keyof typeof ROUTES;

export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', uk: 'uk_UA' };

export const baseMetadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  icons: { icon: '/favicon.svg' },
};

export const siteViewport: Viewport = {
  themeColor: '#faf9f6',
};

export function pageMetadata({
  page,
  lang,
  title,
  description,
  author,
  type,
}: {
  page: PageKey;
  lang: Lang;
  title: string;
  description: string;
  author: string;
  type: 'profile' | 'article';
}): Metadata {
  const route = ROUTES[page];
  return {
    title,
    description,
    authors: [{ name: author }],
    alternates: {
      canonical: route[lang],
      languages: { en: route.en, uk: route.uk, 'x-default': route.en },
    },
    openGraph: {
      title,
      description,
      type,
      locale: OG_LOCALE[lang],
      url: `${SITE_URL}${route[lang]}`,
      images: [{ url: '/og-card.png', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: '/og-card.png', alt: title }],
    },
  };
}

/**
 * vinext omits openGraph.alternateLocale, so each page renders this tag and
 * React 19 hoists it into <head>.
 */
export function AlternateLocaleMeta({ lang }: { lang: Lang }) {
  return (
    <meta
      property="og:locale:alternate"
      content={OG_LOCALE[lang === 'en' ? 'uk' : 'en']}
    />
  );
}
