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

/** OG · Open Swiss Monogram: paired geometric O and open G with a deep-pine crossbar. */
function BrandMark() {
  return (
    <svg
      width="44"
      height="28"
      viewBox="0 0 55 36"
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="14.2"
        cy="18"
        r="10.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <g transform="translate(23.8 0)">
        <path
          d="M27.2 11.4C25 8.1 21.6 6.2 17.7 6.2C11.2 6.2 6.2 11.4 6.2 18C6.2 24.6 11.2 29.8 17.7 29.8C23.5 29.8 27.8 26.1 28.4 20.4V17.4H17.6V19.6H25.9C25.3 24.4 22 27.4 17.7 27.4C12.5 27.4 8.7 23.3 8.7 18C8.7 12.7 12.5 8.6 17.7 8.6C20.9 8.6 23.6 10.1 25.3 12.7L27.2 11.4Z"
          fill="currentColor"
        />
        <rect
          className="brand-accent"
          x="17.6"
          y="17.4"
          width="3.5"
          height="2.2"
          fill="#2c4a3e"
        />
      </g>
    </svg>
  );
}

/** One header for every route: G2 mark on the left, main navigation on the right. */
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
