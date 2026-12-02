/* oxlint-disable nextjs/no-html-link-for-pages -- static export: cross-page links are plain full-document loads */

import { ARTICLES } from './articles/articles-registry';
import { home, type Product } from './home-content';
import { SiteFooter, SiteHeader } from './site-header';
import { CopyEmail, LegacyLangRedirect } from './site-interactions';
import { ROUTES, type Lang } from './site-metadata';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;
const ownProductExternal = { target: '_blank', rel: 'noopener' } as const;

/* ---------- Plates ---------- */

function Arrow({ glyph = '↗' }: { glyph?: '↗' | '→' }) {
  return (
    <span className="arrow" aria-hidden="true">
      {glyph}
    </span>
  );
}

function PlateImage({ product }: { product: Product }) {
  const linkProps = product.allowReferrer ? ownProductExternal : external;

  return (
    <a
      className="plate-frame plate-frame-link"
      href={product.href}
      tabIndex={-1}
      aria-hidden="true"
      {...linkProps}
    >
      <div className="plate-media">
        {/* oxlint-disable-next-line nextjs/no-img-element -- static export has no image optimizer */}
        <img
          src={product.image.src}
          alt={product.image.alt}
          width={product.image.width}
          height={product.image.height}
          loading="lazy"
          decoding="async"
        />
      </div>
    </a>
  );
}

function PlateDetails({ product }: { product: Product }) {
  const linkProps = product.allowReferrer ? ownProductExternal : external;

  return (
    <>
      <p className="plate-meta">
        <span className="plate-no">{product.index}</span>
        <span className={`status status-${product.tone}`}>
          <span className="status-dot" aria-hidden="true" />
          {product.status}
        </span>
        <span>{product.category}</span>
      </p>
      <div className="plate-head">
        <h3>
          <a
            className="plate-title-link"
            href={product.href}
            aria-label={product.ariaLabel}
            {...linkProps}
          >
            {product.name}
            <Arrow />
          </a>
        </h3>
        {product.repo ? (
          <a
            className="plate-repo-link"
            href={product.repo.href}
            aria-label={product.repo.ariaLabel}
            {...external}
          >
            {product.repo.label}
            <Arrow />
          </a>
        ) : null}
      </div>
      <p className="plate-text">{product.text}</p>
      <p className="plate-spec">
        {product.spec.map((item, i) => (
          <span key={item}>
            {i > 0 ? <span className="visually-hidden">; </span> : null}
            {item}
          </span>
        ))}
      </p>
    </>
  );
}

/* ---------- Page ---------- */

export function HomeView({ lang }: { lang: Lang }) {
  const t = home[lang];
  const { products, experience, articles, contact } = t;
  const { flagship } = products;

  return (
    <>
      {lang === 'en' ? <LegacyLangRedirect target={ROUTES.home.uk} /> : null}
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <SiteHeader lang={lang} section="home" />

      <main id="main">
        <section className="hero frame" id="top" aria-labelledby="hero-title">
          <div className="hero-split">
            <div className="hero-copy">
              <p className="eyebrow">{t.eyebrow}</p>
              <h1 id="hero-title">{t.name}</h1>
              <p className="hero-lead">
                {t.lead.map((run) =>
                  run.em ? <em key={run.text}>{run.text}</em> : run.text,
                )}
              </p>
            </div>
            <div className="hero-plate">
              {/* oxlint-disable-next-line nextjs/no-img-element -- static export has no image optimizer */}
              <img
                src="/images/architecture-study.webp"
                alt={t.heroAlt}
                width={1536}
                height={1024}
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
          <dl className="spec-strip">
            {t.spec.map((item) => (
              <div key={item.term}>
                <dt>{item.term}</dt>
                <dd>
                  {item.href ? (
                    <a
                      className="text-link"
                      href={item.href}
                      aria-label={item.ariaLabel}
                      {...(item.external ? external : {})}
                    >
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          className="chapter-wide frame"
          id="products"
          aria-labelledby="products-title"
        >
          <div className="chapter-head">
            <h2 className="chapter-index" id="products-title">
              <span>01</span> / {products.label}
            </h2>
          </div>
          <div className="plates">
            <article id={flagship.id} className="plate-feature">
              <PlateImage product={flagship} />
              <div className="plate-body">
                <PlateDetails product={flagship} />
              </div>
            </article>
            <div className="plate-grid">
              {products.grid.map((product) => (
                <article
                  key={product.id}
                  id={product.id}
                  className="plate-card"
                >
                  <PlateImage product={product} />
                  <PlateDetails product={product} />
                </article>
              ))}
            </div>
          </div>
          <div className="also-built">
            <span className="also-label">{products.alsoLabel}</span>
            <ul className="also-list" aria-label={products.alsoListLabel}>
              {products.also.map((item) => (
                <li key={item.href} className="also-item">
                  <a className="text-link" href={item.href} {...external}>
                    {item.name}
                  </a>{' '}
                  <span className="also-note">({item.note})</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="chapter frame"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="chapter-rail">
            <h2 className="chapter-index" id="experience-title">
              <span>02</span> / {experience.label}
            </h2>
          </div>
          <div className="chapter-body">
            <div className="prose">
              <p>
                {experience.intro.before}
                <a className="text-link" href={experience.intro.linkHref}>
                  {experience.intro.linkLabel}
                </a>
                {experience.intro.after}
              </p>
            </div>
            <section
              className="layers-plate"
              aria-label={experience.layersLabel}
            >
              <div className="layers-head">
                <span>{experience.layersHeader[0]}</span>
                <span>{experience.layersHeader[1]}</span>
              </div>
              <ol className="layers-stack">
                {experience.layers.map((layer) => (
                  <li key={layer.index} className="layer-row">
                    <span className="layer-marker" aria-hidden="true">
                      <span className="layer-index">{layer.index}</span>
                      <span className="layer-node" />
                    </span>
                    <div className="layer-content">
                      <h3 className="layer-title">{layer.title}</h3>
                      <p className="layer-text">{layer.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            <p className="stack">
              .NET · TypeScript · React · Python · Swift · Azure · AWS
            </p>
          </div>
        </section>

        <section
          className="chapter frame"
          id="articles"
          aria-labelledby="articles-title"
        >
          <div className="chapter-rail">
            <h2 className="chapter-index" id="articles-title">
              <span>03</span> / {articles.label}
            </h2>
          </div>
          <div className="chapter-body">
            <ol className="home-articles" aria-label={articles.listLabel}>
              {ARTICLES.map((article) => (
                <li key={article.slug} className="home-article-item">
                  <p className="ar-meta">
                    <span className="plate-no">{article.number}</span>
                    <time dateTime={article.published}>
                      {article.date[lang]}
                    </time>
                    <span>{articles.minutes(article.minutes[lang])}</span>
                  </p>
                  <h3 className="home-article-title">
                    <a href={article.route[lang]} lang={article.titleLang}>
                      {article.title[lang]}
                      <span className="ar-arrow" aria-hidden="true">
                        →
                      </span>
                    </a>
                  </h3>
                  <p className="home-article-excerpt">
                    {article.excerpt[lang]}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <div className="closing-band">
        <section
          className="chapter frame"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="chapter-rail">
            <p className="chapter-index">
              <span>04</span> / {contact.label}
            </p>
          </div>
          <div className="chapter-body">
            <h2 className="contact-title" id="contact-title">
              {contact.title}
            </h2>
            <p className="contact-line">{contact.line}</p>
            <CopyEmail lang={lang} />
            <ul className="contact-links" aria-label={contact.profilesLabel}>
              {contact.links.map((link) => (
                <li key={link.href}>
                  <a
                    className="text-link"
                    href={link.href}
                    aria-label={link.ariaLabel}
                    {...external}
                  >
                    {link.label}
                    <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SiteFooter lang={lang} route={ROUTES.home} />
      </div>
    </>
  );
}
