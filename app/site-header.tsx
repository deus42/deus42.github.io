/* oxlint-disable nextjs/no-html-link-for-pages -- static export: cross-page links are plain full-document loads */

import { ROUTES, type Lang, type PageKey } from './site-metadata';

const COPY = {
  en: {
    name: 'Oleksii Gapchenko',
    nav: 'Main navigation',
    language: 'Language',
    products: 'Products',
    experience: 'Experience',
    playbook: 'Playbook',
    contact: 'Contact',
  },
  uk: {
    name: 'Олексій Гапченко',
    nav: 'Основна навігація',
    language: 'Мова',
    products: 'Продукти',
    experience: 'Досвід',
    playbook: 'Плейбук',
    contact: 'Контакти',
  },
} as const;

const LANG_LABEL: Record<Lang, string> = { en: 'EN', uk: 'UA' };
const LANGS: readonly Lang[] = ['en', 'uk'];

/**
 * One header for every route. The structure, height, and toggle size never
 * change between pages or languages, so switching never shifts the layout.
 * `activeSection` (a section or chapter id shared by both languages) is
 * appended to the counterpart link so a switch lands on the same place.
 */
export function SiteHeader({
  lang,
  page,
  activeSection,
}: {
  lang: Lang;
  page: PageKey;
  activeSection?: string;
}) {
  const t = COPY[lang];
  const home = ROUTES.home[lang];
  const onHome = page === 'home';
  const section = (id: string) => (onHome ? `#${id}` : `${home}#${id}`);
  const hash = activeSection ? `#${activeSection}` : '';

  return (
    <header className="site-header">
      <div className="frame header-inner">
        <a className="wordmark" href={home}>
          {t.name}
        </a>
        <nav aria-label={t.nav}>
          <a href={section('products')}>{t.products}</a>
          <a href={section('experience')}>{t.experience}</a>
          <a
            href={ROUTES.playbook[lang]}
            aria-current={page === 'playbook' ? 'page' : undefined}
          >
            {t.playbook}
          </a>
          <a href={section('contact')}>{t.contact}</a>
        </nav>
        <fieldset className="lang-toggle">
          <legend className="visually-hidden">{t.language}</legend>
          {LANGS.map((code) =>
            code === lang ? (
              <span key={code} className="lang-active" aria-current="true">
                {LANG_LABEL[code]}
              </span>
            ) : (
              <a
                key={code}
                href={`${ROUTES[page][code]}${hash}`}
                hrefLang={code}
                lang={code}
              >
                {LANG_LABEL[code]}
              </a>
            ),
          )}
        </fieldset>
      </div>
    </header>
  );
}
