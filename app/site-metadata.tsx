import type { Metadata, Viewport } from 'next';

export type Lang = 'en' | 'uk';

export const SITE_URL = 'https://deus42.github.io';

/** One page in both languages, as absolute paths with trailing slashes. */
export type LocalizedRoute = Readonly<Record<Lang, string>>;

/** Counterpart routes: every page exists once per language. */
export const ROUTES = {
  home: { en: '/', uk: '/uk/' },
  articles: { en: '/articles/', uk: '/uk/articles/' },
} as const satisfies Record<string, LocalizedRoute>;

/** Each article lives under the articles index in both languages. */
export function articleRoute(slug: string): LocalizedRoute {
  return {
    en: `${ROUTES.articles.en}${slug}/`,
    uk: `${ROUTES.articles.uk}${slug}/`,
  };
}

/** The top-level site section a page belongs to (drives `aria-current`). */
export type SiteSection = 'home' | 'articles';

export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', uk: 'uk_UA' };

export const baseMetadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  icons: { icon: '/favicon.svg' },
};

export const siteViewport: Viewport = {
  themeColor: '#faf9f6',
};

export function pageMetadata({
  route,
  lang,
  title,
  description,
  author,
  type,
}: {
  route: LocalizedRoute;
  lang: Lang;
  title: string;
  description: string;
  author: string;
  type: 'profile' | 'article' | 'website';
}): Metadata {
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
