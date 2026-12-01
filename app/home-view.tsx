/* oxlint-disable nextjs/no-html-link-for-pages -- static export: cross-page links are plain full-document loads */

import { home, type Blueprint, type Product } from './home-content';
import { CopyEmail, HomeHeader, LegacyLangRedirect } from './site-interactions';
import { ROUTES, type Lang } from './site-metadata';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;
const ownProductExternal = { target: '_blank', rel: 'noopener' } as const;

/* ---------- FIG. 01 two-band schematic ---------- */

const INK = '#141413';
const STONE = '#5b5954';
const PINE = '#2c4a3e';
const BRONZE = '#8a6934';
const PAPER = '#faf9f6';
const SOFT = '#c8c4bc';

function stageStyle(i: number) {
  if (i === 3) return { stroke: INK, fill: INK, text: PAPER, index: SOFT };
  if (i === 2) return { stroke: BRONZE, fill: PAPER, text: INK, index: STONE };
  return { stroke: INK, fill: PAPER, text: INK, index: STONE };
}

function Tick({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x - 5} ${y}H${x + 5}M${x} ${y - 5}V${y + 5}`}
      stroke={STONE}
      strokeWidth="0.85"
    />
  );
}

function Diamond({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y - 4}L${x + 4} ${y}L${x} ${y + 4}L${x - 4} ${y}Z`}
      fill={BRONZE}
    />
  );
}

function Stage({
  i,
  label,
  x,
  y,
  w,
  h,
  inline,
}: {
  i: number;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  inline?: boolean;
}) {
  const style = stageStyle(i);
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={style.fill}
        stroke={style.stroke}
        strokeWidth={i === 2 ? 1.2 : 0.85}
      />
      {i === 2 ? <Diamond x={x + w} y={y} /> : null}
      <text
        className="bp-index"
        x={x + 12}
        y={inline ? y + h / 2 + 3.5 : y + 15}
        fill={style.index}
      >
        {`0${i + 1}`}
      </text>
      <text
        className="bp-node"
        x={inline ? x + 38 : x + 12}
        y={inline ? y + h / 2 + 4 : y + 30}
        fill={style.text}
      >
        {label}
      </text>
    </g>
  );
}

function ArrowMarker({ id, color }: { id: string; color: string }) {
  return (
    <marker
      id={id}
      viewBox="0 0 6 6"
      refX="5.6"
      refY="3"
      markerWidth="6"
      markerHeight="6"
      markerUnits="userSpaceOnUse"
      orient="auto"
    >
      <path
        d="M0.6 0.7L5.6 3L0.6 5.3"
        fill="none"
        stroke={color}
        strokeWidth="0.85"
      />
    </marker>
  );
}

function Datum({
  label,
  x1,
  x2,
  y,
  ties,
  tieEnd,
  labelX,
}: {
  label: string;
  x1: number;
  x2: number;
  y: number;
  ties: number[];
  tieEnd: number;
  labelX: number;
}) {
  return (
    <g>
      <text
        className="bp-index"
        x={labelX}
        y={y - 9}
        textAnchor="middle"
        fill={STONE}
      >
        {label}
      </text>
      <path
        d={`M${x1} ${y}H${x2}M${x1} ${y - 4}V${y + 4}M${x2} ${y - 4}V${y + 4}`}
        stroke={INK}
        strokeWidth="0.85"
      />
      {ties.map((x) => (
        <g key={x}>
          <path d={`M${x} ${y}V${tieEnd}`} stroke={INK} strokeWidth="0.85" />
          <rect x={x - 2} y={y - 2} width="4" height="4" fill={INK} />
        </g>
      ))}
    </g>
  );
}

function BlueprintWide({ bp }: { bp: Blueprint }) {
  const x0 = 22;
  const x1 = 786;
  const w = 176;
  const gap = 20;
  const y = 42;
  const h = 40;
  const loopY = 102;
  const datumY = 138;
  const plinthY = 160;
  const plinthH = 54;
  const pillarW = (x1 - x0) / 4;
  const left = (i: number) => x0 + i * (w + gap);
  const center = (i: number) => left(i) + w / 2;
  const mid = (center(0) + center(3)) / 2;
  const dividers = [1, 2, 3].map((k) => x0 + k * pillarW);
  return (
    <svg
      className="blueprint blueprint-wide"
      viewBox="0 0 808 256"
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- inline SVG drawing exposes title/desc as one image
      role="img"
      aria-labelledby="blueprint-title"
      aria-describedby="blueprint-desc"
    >
      <title id="blueprint-title">{bp.title}</title>
      <desc id="blueprint-desc">{bp.desc}</desc>
      <defs>
        <ArrowMarker id="bp-arrow-wide" color={PINE} />
        <ArrowMarker id="bp-return-wide" color={STONE} />
      </defs>
      <Tick x={10} y={10} />
      <Tick x={798} y={10} />
      <Tick x={10} y={246} />
      <Tick x={798} y={246} />

      <text className="bp-tier" x={x0} y={28} fill={INK}>
        {bp.loop}
      </text>
      {[0, 1, 2].map((i) => (
        <path
          key={`a${i}`}
          d={`M${left(i) + w + 2} ${y + h / 2}H${left(i + 1) - 2}`}
          stroke={PINE}
          strokeWidth="0.85"
          markerEnd="url(#bp-arrow-wide)"
        />
      ))}
      {bp.stages.map((label, i) => (
        <Stage
          key={label}
          i={i}
          label={label}
          x={left(i)}
          y={y}
          w={w}
          h={h}
        />
      ))}
      <path
        d={`M${center(3)} ${y + h + 2}V${loopY}H${mid + 34}`}
        fill="none"
        stroke={STONE}
        strokeWidth="0.85"
        strokeDasharray="3 3"
      />
      <path
        d={`M${mid - 34} ${loopY}H${center(0)}V${y + h + 2}`}
        fill="none"
        stroke={STONE}
        strokeWidth="0.85"
        strokeDasharray="3 3"
        markerEnd="url(#bp-return-wide)"
      />
      <text
        className="bp-index"
        x={mid}
        y={loopY + 3.5}
        textAnchor="middle"
        fill={STONE}
      >
        {bp.iterate}
      </text>

      <Datum
        label={bp.datum}
        x1={x0}
        x2={x1}
        y={datumY}
        ties={dividers}
        tieEnd={plinthY}
        labelX={mid}
      />

      <rect
        x={x0}
        y={plinthY}
        width={x1 - x0}
        height={plinthH}
        fill={PAPER}
        stroke={INK}
        strokeWidth="0.85"
      />
      {dividers.map((x) => (
        <path
          key={x}
          d={`M${x} ${plinthY}V${plinthY + plinthH}`}
          stroke={STONE}
          strokeWidth="0.85"
        />
      ))}
      {bp.pillars.map((label, k) => (
        <text
          key={label}
          className="bp-node"
          x={x0 + k * pillarW + pillarW / 2}
          y={plinthY + plinthH / 2 + 4}
          textAnchor="middle"
          fill={INK}
        >
          {label}
        </text>
      ))}
      <path d="M16 220H792" stroke={INK} strokeWidth="1.2" />
      <text className="bp-tier" x={x0} y={238} fill={INK}>
        {bp.foundation}
      </text>
    </svg>
  );
}

function BlueprintCompact({ bp }: { bp: Blueprint }) {
  const x0 = 24;
  const w = 216;
  const h = 30;
  const pitch = 46;
  const top = 40;
  const cx = x0 + w / 2;
  const stageY = (i: number) => top + i * pitch;
  const loopX = 270;
  const loopTop = stageY(0) + h / 2;
  const loopBottom = stageY(3) + h / 2;
  const datumY = 246;
  const plinthY = 266;
  const rowH = 34;
  const cellW = 146;
  return (
    <svg
      className="blueprint blueprint-compact"
      viewBox="0 0 320 380"
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- inline SVG drawing exposes title/desc as one image
      role="img"
      aria-labelledby="blueprint-title-compact"
      aria-describedby="blueprint-desc-compact"
    >
      <title id="blueprint-title-compact">{bp.title}</title>
      <desc id="blueprint-desc-compact">{bp.desc}</desc>
      <defs>
        <ArrowMarker id="bp-arrow-compact" color={PINE} />
        <ArrowMarker id="bp-return-compact" color={STONE} />
      </defs>
      <Tick x={8} y={8} />
      <Tick x={312} y={8} />
      <Tick x={8} y={372} />
      <Tick x={312} y={372} />

      <text className="bp-tier" x={14} y={26} fill={INK}>
        {bp.loop}
      </text>
      {[0, 1, 2].map((i) => (
        <path
          key={`a${i}`}
          d={`M${cx} ${stageY(i) + h + 2}V${stageY(i + 1) - 2}`}
          stroke={PINE}
          strokeWidth="0.85"
          markerEnd="url(#bp-arrow-compact)"
        />
      ))}
      {bp.stages.map((label, i) => (
        <Stage
          key={label}
          i={i}
          label={label}
          x={x0}
          y={stageY(i)}
          w={w}
          h={h}
          inline
        />
      ))}
      <path
        d={`M${x0 + w + 2} ${loopBottom}H${loopX}V${loopTop}H${x0 + w + 2}`}
        fill="none"
        stroke={STONE}
        strokeWidth="0.85"
        strokeDasharray="3 3"
        markerEnd="url(#bp-return-compact)"
      />
      <text
        className="bp-index"
        x={loopX + 10}
        y={(loopTop + loopBottom) / 2}
        textAnchor="middle"
        transform={`rotate(90 ${loopX + 10} ${(loopTop + loopBottom) / 2})`}
        fill={STONE}
      >
        {bp.iterate}
      </text>

      <Datum
        label={bp.datum}
        x1={14}
        x2={306}
        y={datumY}
        ties={[87, 160, 233]}
        tieEnd={plinthY}
        labelX={160}
      />

      <rect
        x={14}
        y={plinthY}
        width={2 * cellW}
        height={2 * rowH}
        fill={PAPER}
        stroke={INK}
        strokeWidth="0.85"
      />
      <path
        d={`M160 ${plinthY}V${plinthY + 2 * rowH}M14 ${plinthY + rowH}H306`}
        stroke={STONE}
        strokeWidth="0.85"
      />
      {bp.pillars.map((label, k) => (
        <text
          key={label}
          className="bp-node"
          x={14 + (k % 2) * cellW + cellW / 2}
          y={plinthY + Math.floor(k / 2) * rowH + rowH / 2 + 4}
          textAnchor="middle"
          fill={INK}
        >
          {label}
        </text>
      ))}
      <path d="M10 340H310" stroke={INK} strokeWidth="1.2" />
      <text className="bp-tier" x={14} y={358} fill={INK}>
        {bp.foundation}
      </text>
    </svg>
  );
}

/* ---------- Plates ---------- */

function Arrow({ glyph = '↗' }: { glyph?: '↗' | '→' }) {
  return (
    <span className="arrow" aria-hidden="true">
      {glyph}
    </span>
  );
}

function PlateImage({ product }: { product: Product }) {
  return (
    <div className="plate-frame">
      <div className="plate-media">
        {/* oxlint-disable-next-line nextjs/no-img-element -- static export has no image optimizer */}
        <img
          src={product.image.src}
          alt={product.image.alt}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}

function PlateDetails({
  product,
  linksLabel,
}: {
  product: Product;
  linksLabel: string;
}) {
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
      <h3>{product.name}</h3>
      <p className="plate-text">{product.text}</p>
      <p className="plate-spec">
        {product.spec.map((item, i) => (
          <span key={item}>
            {i > 0 ? <span className="visually-hidden">; </span> : null}
            {item}
          </span>
        ))}
      </p>
      <ul className="plate-links" aria-label={linksLabel}>
        {product.links.map((link) => (
          <li key={link.href}>
            <a
              className="text-link"
              href={link.href}
              aria-label={link.ariaLabel}
              {...(link.allowReferrer ? ownProductExternal : external)}
            >
              {link.label}
              <Arrow />
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

/* ---------- Page ---------- */

export function HomeView({ lang }: { lang: Lang }) {
  const t = home[lang];
  const { products, experience, contact, colophon } = t;
  const { flagship } = products;

  return (
    <>
      {lang === 'en' ? <LegacyLangRedirect target={ROUTES.home.uk} /> : null}
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <HomeHeader lang={lang} />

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
            <figure className="hero-plate">
              {/* oxlint-disable-next-line nextjs/no-img-element -- static export has no image optimizer */}
              <img
                src="/images/architecture-study.webp"
                alt={t.heroAlt}
                width={1536}
                height={1024}
                fetchPriority="high"
                decoding="async"
              />
              <figcaption className="plate-caption">
                <span>{t.heroCaption[0]}</span>
                <span>{t.heroCaption[1]}</span>
              </figcaption>
            </figure>
          </div>
          <dl className="spec-strip">
            {t.spec.map((item) => (
              <div key={item.term}>
                <dt>{item.term}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
            <div>
              <dt>{t.directLabel}</dt>
              <dd>
                <a className="text-link" href="mailto:deusson@gmail.com">
                  deusson@gmail.com
                </a>
              </dd>
            </div>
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
            <p className="chapter-note">{products.note}</p>
          </div>
          <div className="plates">
            <article id={flagship.id} className="plate-feature">
              <PlateImage product={flagship} />
              <div className="plate-body">
                <PlateDetails
                  product={flagship}
                  linksLabel={products.linksLabel(flagship.name)}
                />
              </div>
            </article>
            <div className="plate-pair">
              {products.pair.map((product) => (
                <article
                  key={product.id}
                  id={product.id}
                  className="plate-card"
                >
                  <PlateImage product={product} />
                  <PlateDetails
                    product={product}
                    linksLabel={products.linksLabel(product.name)}
                  />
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
            <p className="chapter-note">{experience.note}</p>
          </div>
          <div className="chapter-body">
            <div className="prose">
              {experience.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <figure className="blueprint-plate">
              <div className="blueprint-canvas">
                <BlueprintWide bp={experience.blueprint} />
                <BlueprintCompact bp={experience.blueprint} />
              </div>
              <figcaption className="plate-caption">
                <span>{experience.caption[0]}</span>
                <span>{experience.caption[1]}</span>
              </figcaption>
            </figure>
            <dl className="matrix">
              {experience.competencies.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>
                    {item.text}
                    {item.link ? (
                      <a
                        className="text-link matrix-link"
                        href={item.link.href}
                      >
                        {item.link.label}
                        <Arrow glyph="→" />
                      </a>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="stack">
              .NET · TypeScript · React · Python · Swift · Azure · AWS
            </p>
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
              <span>03</span> / {contact.label}
            </p>
            <div className="monogram-mark" aria-hidden="true">
              <span className="monogram-letters">{contact.monogram}</span>
              <span className="monogram-years">2006 — 2026</span>
            </div>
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

        <footer className="colophon frame">
          <span>{colophon.owner}</span>
          <span>{colophon.place}</span>
          <a className="text-link" href="#top">
            {colophon.top} <span aria-hidden="true">↑</span>
          </a>
        </footer>
      </div>
    </>
  );
}
