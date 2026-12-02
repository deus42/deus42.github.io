/* oxlint-disable nextjs/no-html-link-for-pages -- static export: cross-page links are plain full-document loads */

import { SiteFooter, SiteHeader } from '../site-header';
import { ROUTES, type Lang } from '../site-metadata';
import { ARTICLES } from './articles-registry';

const COPY = {
  en: {
    skip: 'Skip to content',
    title: 'Articles',
    lead: 'Long-form notes on architecture and working with AI agents, drawn from real production work.',
    listLabel: 'Published articles',
    minutes: (count: number) => `${count} min read`,
  },
  uk: {
    skip: 'Перейти до змісту',
    title: 'Статті',
    lead: 'Довгі нотатки про архітектуру й роботу з AI\u2011агентами, лише з реальних задач.',
    listLabel: 'Опубліковані статті',
    minutes: (count: number) => `${count} хв читання`,
  },
} as const;

export function ArticlesIndexView({ lang }: { lang: Lang }) {
  const t = COPY[lang];

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <SiteHeader lang={lang} section="articles" />

      <main id="main">
        <section className="ar-hero frame" id="top" aria-labelledby="ar-title">
          <h1 id="ar-title">{t.title}</h1>
          <p className="ar-lead">{t.lead}</p>
        </section>

        <section className="ar-index frame" aria-label={t.listLabel}>
          <ol className="ar-list">
            {ARTICLES.map((article) => (
              <li key={article.slug} className="ar-item">
                <span className="ar-no" aria-hidden="true">
                  {article.number}
                </span>
                <article
                  className="ar-entry"
                  aria-labelledby={`${article.slug}-title`}
                >
                  <p className="ar-meta">
                    <time dateTime={article.published}>
                      {article.date[lang]}
                    </time>
                    <span>{t.minutes(article.minutes[lang])}</span>
                  </p>
                  <h2 className="ar-title" id={`${article.slug}-title`}>
                    <a href={article.route[lang]} lang={article.titleLang}>
                      {article.title[lang]}
                      <span className="ar-arrow" aria-hidden="true">
                        →
                      </span>
                    </a>
                  </h2>
                  <p className="ar-excerpt">{article.excerpt[lang]}</p>
                </article>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <div className="closing-band">
        <SiteFooter lang={lang} route={ROUTES.articles} />
      </div>
    </>
  );
}
