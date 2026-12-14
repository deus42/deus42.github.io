/* oxlint-disable nextjs/no-html-link-for-pages -- static export: cross-page links are plain full-document loads */

import { Fragment } from 'react';
import {
  ROUTES,
  type Lang,
  type LocalizedRoute,
  type SiteSection,
} from './site-metadata';

const COPY = {
  en: {
    name: 'Oleksii Gapchenko',
    owner: '© 2026 Oleksii Gapchenko',
    nav: 'Main navigation',
    language: 'Language',
    products: 'Products',
    experience: 'Experience',
    articles: 'Articles',
    contact: 'Contact',
  },
  uk: {
    name: 'Олексій Гапченко',
    owner: '© 2026 Олексій Гапченко',
    nav: 'Основна навігація',
    language: 'Мова',
    products: 'Продукти',
    experience: 'Досвід',
    articles: 'Статті',
    contact: 'Контакти',
  },
} as const;

const LANG_LABEL: Record<Lang, string> = { en: 'EN', uk: 'UA' };
const LANGS: readonly Lang[] = ['en', 'uk'];

/** DEUS · Swiss Geometric Wordmark: open geometric letterforms with a deep-pine E crossbar. */
function BrandMark() {
  return (
    <svg
      width="78"
      height="22"
      viewBox="0 0 106 30"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2 5H10.5C17 5 21.5 9.2 21.5 15C21.5 20.8 17 25 10.5 25H2V5Z"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinejoin="miter"
      />
      <path d="M46 5H30.5V25H46" stroke="currentColor" strokeWidth="2.3" />
      <rect
        className="brand-accent"
        x="30.5"
        y="13.85"
        width="12.5"
        height="2.3"
        fill="#2c4a3e"
      />
      <path
        d="M55.5 5V17.2C55.5 21.8 58.9 25 64 25C69.1 25 72.5 21.8 72.5 17.2V5"
        stroke="currentColor"
        strokeWidth="2.3"
      />
      <path
        d="M98.5 9.3C97.1 6.6 94.3 5 90.6 5C85.7 5 82.4 7.5 82.4 10.7C82.4 13.7 84.9 14.9 90.2 15.6C95.8 16.3 99.4 17.8 99.4 20.9C99.4 23.8 96 25.5 91.2 25.5C86.7 25.5 83.4 23.7 81.8 20.8"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** One header for every route: DEUS mark on the left, main navigation on the right. */
export function SiteHeader({
  lang,
  section,
}: {
  lang: Lang;
  section: SiteSection;
}) {
  const t = COPY[lang];
  const home = ROUTES.home[lang];
  const onHome = section === 'home';
  const homeSection = (id: string) => (onHome ? `#${id}` : `${home}#${id}`);

  return (
    <header className="site-header">
      <div className="frame header-inner">
        <a className="brand-mark" href={home} aria-label={t.name}>
          <BrandMark />
        </a>
        <nav aria-label={t.nav}>
          <a href={homeSection('products')}>{t.products}</a>
          <a href={homeSection('experience')}>{t.experience}</a>
          <a
            href={homeSection('articles')}
            aria-current={section === 'articles' ? 'page' : undefined}
          >
            {t.articles}
          </a>
          <a href={homeSection('contact')}>{t.contact}</a>
        </nav>
      </div>
    </header>
  );
}

/** One footer for every route: copyright on the left, EN / UA switch on the right. */
export function SiteFooter({
  lang,
  route,
}: {
  lang: Lang;
  route: LocalizedRoute;
}) {
  const t = COPY[lang];

  return (
    <footer className="colophon frame">
      <span>{t.owner}</span>
      <fieldset className="lang-toggle">
        <legend className="visually-hidden">{t.language}</legend>
        {LANGS.map((code, i) => (
          <Fragment key={code}>
            {i > 0 ? (
              <span className="lang-sep" aria-hidden="true">
                /
              </span>
            ) : null}
            {code === lang ? (
              <span className="lang-active" aria-current="true">
                {LANG_LABEL[code]}
              </span>
            ) : (
              <a href={route[code]} hrefLang={code} lang={code}>
                {LANG_LABEL[code]}
              </a>
            )}
          </Fragment>
        ))}
      </fieldset>
    </footer>
  );
}
