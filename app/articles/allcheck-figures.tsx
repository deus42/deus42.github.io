// Editorial Print plates for Article 03 (Fig. 01 and Fig. 02).
// Pure HTML and CSS in the same printed-plate language as ./benchmark-figures:
// labels never shrink with the plate, and every track position is derived from
// its stored value on a fixed scale. Beta figures are rounded shares only.

import type { CSSProperties } from 'react';
import type { Lang } from '../site-metadata';

export type AllcheckFigureId =
  | 'fig-ac-01-architecture'
  | 'fig-ac-02-beta-signals';

export function isAllcheckFigureId(id: string): id is AllcheckFigureId {
  return id === 'fig-ac-01-architecture' || id === 'fig-ac-02-beta-signals';
}

type Local = Record<Lang, string>;

function PlateHead({
  id,
  lang,
  no,
  title,
}: {
  id: AllcheckFigureId;
  lang: Lang;
  no: Local;
  title: Local;
}) {
  return (
    <div className="bm-fig-head">
      <div>
        <span className="bm-fig-no">{no[lang]}</span>
        <p className="bm-fig-title" id={`${id}-title`}>
          {title[lang]}
        </p>
      </div>
    </div>
  );
}

/* ---------- Fig. 01 · Two-world architecture ---------- */

const PRODUCTION_LAYERS: { name: Local; detail: Local }[] = [
  {
    name: { en: 'Cloudflare Tunnel', uk: 'Cloudflare Tunnel' },
    detail: {
      en: 'Zero open inbound ports',
      uk: 'Жодного відкритого вхідного порту',
    },
  },
  {
    name: { en: 'Single immutable container', uk: 'Один незмінний контейнер' },
    detail: {
      en: 'Next.js 16 · React 19 · Prisma · SQLite',
      uk: 'Next.js 16 · React 19 · Prisma · SQLite',
    },
  },
  {
    name: { en: 'Temporal + PostgreSQL', uk: 'Temporal + PostgreSQL' },
    detail: {
      en: '25+ background sync pipelines',
      uk: '25+ фонових пайплайнів синхронізації',
    },
  },
];

/** `out` travels production → ControlRoom; `in` travels back. */
const CHANNELS: {
  key: string;
  dir: 'out' | 'in';
  label: Local;
  detail: Local;
  sr: Local;
}[] = [
  {
    key: 'telemetry',
    dir: 'out',
    label: { en: 'Read-only telemetry', uk: 'Телеметрія лише на читання' },
    detail: { en: 'Logs, probes', uk: 'Журнали, проби' },
    sr: {
      en: 'From production to ControlRoom: ',
      uk: 'Із продакшну в ControlRoom: ',
    },
  },
  {
    key: 'challenges',
    dir: 'in',
    label: {
      en: 'Leased edge challenges',
      uk: 'Тимчасові Managed Challenges',
    },
    detail: { en: 'Cloudflare', uk: 'Cloudflare' },
    sr: {
      en: 'From ControlRoom to production: ',
      uk: 'Із ControlRoom у продакшн: ',
    },
  },
  {
    key: 'deploys',
    dir: 'in',
    label: {
      en: 'Gated CMS & CI deploys',
      uk: 'CMS і CI-деплої через перевірку',
    },
    detail: { en: 'Staging → prod', uk: 'Стейджинг → продакшн' },
    sr: {
      en: 'From ControlRoom to production: ',
      uk: 'Із ControlRoom у продакшн: ',
    },
  },
];

const AGENTS = [
  'Log Monitor & Fixer',
  'Anti-Scraping',
  'Perf Suite',
  'Festivals Curator',
  'X Agent',
  'Reddit + Letterboxd',
] as const;

function ArchitectureFigure({ lang }: { lang: Lang }) {
  const id = 'fig-ac-01-architecture';
  return (
    <figure className="bm-fig ac-fig" aria-labelledby={`${id}-title`}>
      <PlateHead
        id={id}
        lang={lang}
        no={{
          en: 'Fig. 01 · Two-World Architecture',
          uk: 'Рис. 01 · Архітектура двох світів',
        }}
        title={{
          en: 'Production and the private ControlRoom meet through three narrow channels',
          uk: 'Продакшн і приватний ControlRoom сходяться лише через три вузькі канали',
        }}
      />

      <div className="ac-arch">
        <section
          className="ac-zone ac-zone-prod"
          aria-label={
            lang === 'en' ? 'AllCheck Production' : 'Продакшн AllCheck'
          }
        >
          <header className="ac-zone-head">
            <p className="ac-zone-name">
              {lang === 'en' ? 'AllCheck Production' : 'Продакшн AllCheck'}
            </p>
            <p className="ac-zone-meta">Hetzner · 2 vCPU / 4 GiB</p>
          </header>
          <ol className="ac-layers">
            {PRODUCTION_LAYERS.map((layer) => (
              <li key={layer.name.en}>
                <span className="ac-layer-name">{layer.name[lang]}</span>
                <span className="ac-layer-detail">{layer.detail[lang]}</span>
              </li>
            ))}
          </ol>
          <p className="ac-zone-foot ac-zone-invariant">
            {lang === 'en'
              ? 'No agent writes directly to the production database'
              : 'Жоден агент не пише напряму в продакшн-базу'}
          </p>
        </section>

        <div className="ac-boundary">
          <p className="ac-boundary-label">
            {lang === 'en' ? 'Trust boundary' : 'Межа довіри'}
          </p>
          <ul className="ac-channels">
            {CHANNELS.map((channel) => (
              <li
                key={channel.key}
                className={`ac-channel ac-channel-${channel.dir}`}
              >
                <span className="ac-channel-arrow" aria-hidden="true">
                  <span className="ac-arrow-shaft" />
                  <svg
                    className="ac-arrow-head"
                    viewBox="0 0 7 10"
                    width="7"
                    height="10"
                    fill="none"
                  >
                    <path
                      d={
                        channel.dir === 'out'
                          ? 'M1.25 1.25L5.5 5L1.25 8.75'
                          : 'M5.75 1.25L1.5 5L5.75 8.75'
                      }
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="ac-arrow-y">
                    {channel.dir === 'out' ? '↓' : '↑'}
                  </span>
                </span>
                <span className="ac-channel-text">
                  <span className="ac-channel-label">
                    <span className="sr-only">{channel.sr[lang]}</span>
                    {channel.label[lang]}
                  </span>
                  <span className="ac-channel-detail">
                    {channel.detail[lang]}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <section className="ac-zone ac-zone-ops" aria-label="ControlRoom">
          <header className="ac-zone-head">
            <p className="ac-zone-name">ControlRoom</p>
            <p className="ac-zone-meta">
              {lang === 'en'
                ? 'Local Mac · Tailscale'
                : 'Домашній Mac · Tailscale'}
            </p>
          </header>
          <ul className="ac-agents">
            {AGENTS.map((agent) => (
              <li key={agent}>{agent}</li>
            ))}
          </ul>
          <p className="ac-zone-foot">
            {lang === 'en'
              ? 'Multi-subscription fallback · Human-in-the-loop gate'
              : 'Перехід між підписками · Рішення за людиною'}
          </p>
        </section>
      </div>

      <figcaption className="bm-fig-note">
        {lang === 'en'
          ? 'Arrows show the direction of travel. Telemetry leaves production read-only; edge rules come back leased with a rollback, and content or code changes come back through staging and CI.'
          : 'Стрілки показують напрям руху. Телеметрія виходить із продакшну лише на читання; правила на edge повертаються тимчасово й з відкатом, а зміни контенту чи коду проходять через стейджинг і CI.'}
      </figcaption>
    </figure>
  );
}

/* ---------- Fig. 02 · Open beta signals ---------- */

const SUMMARY: { prefix: string; figure: string; label: Local; detail: Local }[] =
  [
    {
      prefix: '~',
      figure: '99%',
      label: {
        en: 'Raw Umami traffic filtered as bots',
        uk: 'Сирого трафіку Umami відфільтровано як ботів',
      },
      detail: {
        en: '~175k bot sessions → ~18 humans/day',
        uk: '~175 тис. ботів → ~18 людей/день',
      },
    },
    {
      prefix: '~',
      figure: '80%',
      label: { en: 'Day-1 activation', uk: 'Активація в перший день' },
      detail: {
        en: 'Library imports up to ~4,500 titles',
        uk: 'Імпорт бібліотек до ~4500 творів',
      },
    },
    {
      prefix: '~',
      figure: '10%',
      label: { en: 'Day-7 return', uk: 'Повернення після сьомого дня' },
      detail: {
        en: 'Updated library past week 1',
        uk: 'Оновили бібліотеку після тижня',
      },
    },
  ];

const SHARE_MAX = 60;
const SHARE_TICKS = [0, 20, 40, 60];
const share = (value: number) => Math.round((value / SHARE_MAX) * 10000) / 100;
const at = (left: number): CSSProperties => ({ left: `${left}%` });

const CHANNEL_ROWS: {
  name: Local;
  bar: number;
  share: string;
  signal: Local;
  hi?: boolean;
  zero?: boolean;
}[] = [
  {
    name: { en: 'Reddit', uk: 'Reddit' },
    bar: 58,
    share: '>50%',
    signal: { en: '>35% peak reply CVR', uk: '>35% CVR найкращої відповіді' },
    hi: true,
  },
  {
    name: { en: 'Direct / Dark social', uk: 'Прямі / Dark social' },
    bar: 26,
    share: '~25%',
    signal: {
      en: 'Shared links & chats',
      uk: 'Посилання в чатах і листуванні',
    },
  },
  {
    name: { en: 'Google Organic', uk: 'Google, органіка' },
    bar: 11,
    share: '~10%',
    signal: {
      en: '~10% CVR · ~100 URLs indexed',
      uk: '~10% CVR · ~100 URL в індексі',
    },
  },
  {
    name: { en: 'Letterboxd', uk: 'Letterboxd' },
    bar: 5,
    share: '~5%',
    signal: { en: '>70% bounce', uk: '>70% відмов' },
  },
  {
    name: { en: 'X', uk: 'X' },
    bar: 0,
    share: '0%',
    signal: {
      en: '~388 posts · >1B tokens',
      uk: '~388 постів · >1 млрд токенів',
    },
    zero: true,
  },
];

function BetaSignalsFigure({ lang }: { lang: Lang }) {
  const id = 'fig-ac-02-beta-signals';
  const lines = SHARE_TICKS.slice(0, -1).map(share);
  return (
    <figure className="bm-fig ac-fig" aria-labelledby={`${id}-title`}>
      <PlateHead
        id={id}
        lang={lang}
        no={{
          en: 'Fig. 02 · Open Beta Signals · 30-Day Filtered Snapshot',
          uk: 'Рис. 02 · Сигнали відкритої бети · 30 днів після фільтрації',
        }}
        title={{
          en: 'Reddit brought more than half of early signups; X brought none',
          uk: 'Reddit дав більше половини ранніх реєстрацій, X не дав жодної',
        }}
      />

      <dl className="ac-summary">
        {SUMMARY.map((item) => (
          <div key={item.figure} className="ac-summary-item">
            <dt className="ac-summary-label">
              {item.label[lang]}
              <span className="ac-summary-detail">{item.detail[lang]}</span>
            </dt>
            <dd className="ac-summary-value">
              <span className="ac-tilde">{item.prefix}</span>
              {item.figure}
            </dd>
          </div>
        ))}
      </dl>

      <div className="bm-rows ac-share-rows">
        {CHANNEL_ROWS.map((row) => (
          <div
            key={row.name.en}
            className={
              row.hi ? 'bm-row bm-row-hi ac-share-row' : 'bm-row ac-share-row'
            }
          >
            <span className="ac-share-label">
              <span className="ac-share-name">{row.name[lang]}</span>
              <span
                className={`ac-share-signal${row.zero ? ' ac-share-signal-warn' : ''}`}
              >
                {row.signal[lang]}
              </span>
            </span>
            <div className="bm-track" aria-hidden="true">
              {lines.map((left) => (
                <span key={left} className="bm-grid-line" style={at(left)} />
              ))}
              {row.zero ? (
                <span className="ac-zero-mark" />
              ) : (
                <span
                  className={`ac-share-bar ${row.hi ? 'bm-tone-accent' : 'bm-tone-accent-soft'}`}
                  style={{ width: `${share(row.bar)}%` }}
                />
              )}
            </div>
            <span
              className={
                row.zero
                  ? 'bm-val bm-val-warn'
                  : row.hi
                    ? 'bm-val bm-val-accent'
                    : 'bm-val'
              }
            >
              {row.share}
            </span>
          </div>
        ))}
      </div>
      <div className="bm-axis-row ac-share-axis" aria-hidden="true">
        <span className="bm-axis-spacer" />
        <div className="bm-axis">
          {SHARE_TICKS.map((tick) => (
            <span
              key={tick}
              className={tick === SHARE_MAX ? 'bm-axis-end' : undefined}
              style={at(share(tick))}
            >
              {tick}%
            </span>
          ))}
        </div>
        <span className="bm-axis-spacer" />
      </div>

      <figcaption className="bm-fig-note">
        {lang === 'en'
          ? 'Rounded shares by first-touch channel after bot filtering, same 30-day window. CVR is visitor-to-signup conversion. A small early sample: the rates describe this beta and do not extrapolate.'
          : 'Округлені частки за каналом першого візиту після фільтрації ботів, ті самі 30 днів. CVR означає конверсію відвідувача в реєстрацію. Вибірка мала й рання: показники описують цю бету і не масштабуються.'}
      </figcaption>
    </figure>
  );
}

/* ---------- Entry ---------- */

export function AllcheckFigure({
  id,
  lang,
}: {
  id: AllcheckFigureId;
  lang: Lang;
}) {
  return id === 'fig-ac-01-architecture' ? (
    <ArchitectureFigure lang={lang} />
  ) : (
    <BetaSignalsFigure lang={lang} />
  );
}
