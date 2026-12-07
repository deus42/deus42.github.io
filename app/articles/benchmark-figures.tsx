// Editorial Print data plates for Article 02 (Fig. 01 to Fig. 04).
// Pure HTML and CSS tracks, so labels never shrink with the plate. Every value
// is stored once and every track position is derived from it on a fixed scale.

import type { CSSProperties, ReactNode } from 'react';
import type { Lang } from '../site-metadata';

export type BenchmarkFigureId =
  | 'fig-01-inversion'
  | 'fig-02-judge-bias'
  | 'fig-03-field-lift'
  | 'fig-04-token-audit';

type Tone =
  | 'accent'
  | 'accent-soft'
  | 'bronze'
  | 'ink'
  | 'muted'
  | 'rule'
  | 'cached'
  | 'terracotta'
  | 'terracotta-soft';

type Local = Record<Lang, string>;

type Scale = { min: number; max: number };

const pct = (value: number, { min, max }: Scale) =>
  Math.round(((value - min) / (max - min)) * 10000) / 100;

const at = (left: number): CSSProperties => ({ left: `${left}%` });

/* ---------- Shared chrome ---------- */

type LegendItem = { tone: Tone; shape: 'dot' | 'swatch'; label: Local };

function Plate({
  id,
  lang,
  no,
  title,
  legend,
  ticks,
  note,
  children,
}: {
  id: BenchmarkFigureId;
  lang: Lang;
  no: Local;
  title: Local;
  legend: LegendItem[];
  ticks: { left: number; label: string; gate?: boolean }[];
  note: Local;
  children: ReactNode;
}) {
  const titleId = `${id}-title`;
  return (
    <figure className="bm-fig" aria-labelledby={titleId}>
      <div className="bm-fig-head">
        <div>
          <span className="bm-fig-no">{no[lang]}</span>
          <p className="bm-fig-title" id={titleId}>
            {title[lang]}
          </p>
        </div>
        <div className="bm-legend" aria-hidden="true">
          {legend.map((item) => (
            <span className="bm-legend-item" key={item.label.en}>
              <span className={`bm-${item.shape} bm-tone-${item.tone}`} />
              {item.label[lang]}
            </span>
          ))}
        </div>
      </div>
      <div className="bm-rows">{children}</div>
      <div className="bm-axis-row" aria-hidden="true">
        <span className="bm-axis-spacer" />
        <div className="bm-axis">
          {ticks.map((tick) => {
            const cls = [
              tick.gate ? 'bm-axis-gate' : '',
              tick.left >= 98 ? 'bm-axis-end' : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <span
                key={tick.label}
                className={cls || undefined}
                style={at(tick.left)}
              >
                {tick.label}
              </span>
            );
          })}
        </div>
        <span className="bm-axis-spacer" />
      </div>
      <figcaption className="bm-fig-note">{note[lang]}</figcaption>
    </figure>
  );
}

function GridLines({ lines, gate }: { lines: number[]; gate?: number }) {
  return (
    <>
      {lines.map((left) => (
        <span key={left} className="bm-grid-line" style={at(left)} />
      ))}
      {gate === undefined ? null : (
        <span className="bm-gate-line" style={at(gate)} />
      )}
    </>
  );
}

type Emphasis = 'strong' | 'accent' | 'warn' | undefined;

function Label({ text, emphasis }: { text: string; emphasis?: Emphasis }) {
  if (emphasis === 'strong') {
    return (
      <span className="bm-label">
        <strong>{text}</strong>
      </span>
    );
  }
  const tone =
    emphasis === 'accent'
      ? ' bm-label-accent'
      : emphasis === 'warn'
        ? ' bm-label-warn'
        : '';
  return <span className={`bm-label${tone}`}>{text}</span>;
}

function rowClass(variant?: 'hi' | 'sep') {
  return variant ? `bm-row bm-row-${variant}` : 'bm-row';
}

/* ---------- Fig. 01 · Genre inversion (dumbbell) ---------- */

const FIG01_SCALE: Scale = { min: 8.0, max: 9.1 };
const FIG01_LINES = [8.0, 8.5, 9.0].map((v) => pct(v, FIG01_SCALE));

const FIG01_ROWS: {
  route: string;
  essay: number;
  spec: number;
  rank: Local;
  emphasis?: Emphasis;
  stem: { tone: Tone; faded?: boolean };
  /** Which score is bold in the value column. */
  strong?: 'essay' | 'spec';
  valTone?: 'accent' | 'warn';
  hi?: boolean;
}[] = [
  {
    route: 'Astra → Neon → Opus',
    essay: 8.77,
    spec: 8.82,
    rank: { en: '#1 Essay', uk: '#1 есе' },
    emphasis: 'strong',
    stem: { tone: 'rule' },
    strong: 'essay',
  },
  {
    route: 'Astra → Fable → Opus',
    essay: 8.71,
    spec: 8.67,
    rank: { en: '#2 Essay', uk: '#2 есе' },
    stem: { tone: 'rule' },
  },
  {
    route: 'Sol → Neon → Opus',
    essay: 8.44,
    spec: 8.92,
    rank: { en: '#1 Layout', uk: '#1 верстка' },
    emphasis: 'strong',
    stem: { tone: 'accent', faded: true },
    strong: 'spec',
  },
  {
    route: 'Opus → Neon → Sol',
    essay: 8.19,
    spec: 8.99,
    rank: { en: '#1 Spec', uk: '#1 HLS/ADR' },
    emphasis: 'strong',
    stem: { tone: 'accent' },
    valTone: 'accent',
    hi: true,
  },
  {
    route: 'Opus → Sol → Neon',
    essay: 8.11,
    spec: 8.64,
    rank: { en: '#5 Both', uk: '#5 обидва' },
    stem: { tone: 'terracotta', faded: true },
    valTone: 'warn',
  },
];

function Fig01({ lang }: { lang: Lang }) {
  return (
    <Plate
      id="fig-01-inversion"
      lang={lang}
      no={{
        en: 'Fig. 01 · Blind 3-Family Mean · Pipelines',
        uk: 'Рис. 01 · Сліпе середнє трьох родин · Ланцюжки',
      }}
      title={{
        en: 'Document format flips the ranking: essay vs Confluence spec',
        uk: 'Тип документа перевертає рейтинг: есе проти специфікації Confluence',
      }}
      legend={[
        {
          tone: 'bronze',
          shape: 'dot',
          label: { en: 'EN Essay', uk: 'Есе EN' },
        },
        {
          tone: 'accent',
          shape: 'dot',
          label: { en: 'Confluence HLS and ADR', uk: 'Confluence HLS і ADR' },
        },
      ]}
      ticks={[
        { left: FIG01_LINES[0], label: '8.0' },
        { left: FIG01_LINES[1], label: '8.5' },
        { left: FIG01_LINES[2], label: '9.0' },
      ]}
      note={{
        en: 'Essay / Confluence 3-family blind mean (all xhigh). Sol → Neon → Opus placed #2 overall on specs and #1 on layout; Opus → Neon → Sol jumped +0.80 from #4 on essays to #1 on specs (Rigor 9.37, Mermaid 9.37).',
        uk: 'Есе / Confluence, сліпе середнє трьох родин (усі на xhigh). Sol → Neon → Opus став #2 загалом на специфікаціях і #1 за версткою; Opus → Neon → Sol стрибнув на +0.80 із #4 на есе до #1 на специфікаціях (строгість 9.37, Mermaid 9.37).',
      }}
    >
      {FIG01_ROWS.map((row) => {
        const essay = pct(row.essay, FIG01_SCALE);
        const spec = pct(row.spec, FIG01_SCALE);
        const from = Math.min(essay, spec);
        const essayText = row.essay.toFixed(2);
        const specText = row.spec.toFixed(2);
        const valClass = row.valTone
          ? `bm-val bm-val-${row.valTone}`
          : 'bm-val';
        return (
          <div className={rowClass(row.hi ? 'hi' : undefined)} key={row.route}>
            <Label text={row.route} emphasis={row.emphasis} />
            <div className="bm-track" aria-hidden="true">
              <GridLines lines={FIG01_LINES} />
              <span
                className={`bm-stem bm-tone-${row.stem.tone}${row.stem.faded ? ' bm-faded' : ''}`}
                style={{
                  left: `${from}%`,
                  width: `${Math.round(Math.abs(spec - essay) * 100) / 100}%`,
                }}
              />
              <span className="bm-pt bm-tone-bronze" style={at(essay)} />
              <span className="bm-pt bm-tone-accent" style={at(spec)} />
            </div>
            <span className={valClass}>
              {row.strong === 'essay' ? (
                <strong>{essayText}</strong>
              ) : (
                essayText
              )}{' '}
              / {row.strong === 'spec' ? <strong>{specText}</strong> : specText}{' '}
              · {row.rank[lang]}
            </span>
          </div>
        );
      })}
    </Plate>
  );
}

/* ---------- Fig. 02 · Self-family judge bias (grouped bars) ---------- */

const FIG02_SCALE: Scale = { min: 6.5, max: 9.5 };
const FIG02_LINES = [6.5, 7.5, 8.5].map((v) => pct(v, FIG02_SCALE));
const JUDGES = [
  { key: 'neon', name: 'Neon', tone: 'accent' },
  { key: 'sol', name: 'Sol', tone: 'ink' },
  { key: 'opus', name: 'Opus', tone: 'bronze' },
] as const;

const FIG02_ROWS: {
  editor: string;
  scores: { neon: number; sol: number; opus: number };
  val: Local;
  bold?: string;
  warn?: boolean;
  emphasis?: Emphasis;
  sep?: boolean;
}[] = [
  {
    editor: 'Fable xhigh',
    scores: { neon: 8.15, sol: 7.98, opus: 8.62 },
    bold: '8.25',
    val: { en: 'mean (#1)', uk: 'середнє (#1)' },
    emphasis: 'strong',
  },
  {
    editor: 'Neon xhigh',
    scores: { neon: 9.08, sol: 7.86, opus: 7.63 },
    val: { en: '9.08 Neon (+1.22 vs Sol)', uk: '9.08 Neon (+1.22 до Sol)' },
    warn: true,
    emphasis: 'strong',
  },
  {
    editor: 'Neon high',
    scores: { neon: 8.7, sol: 7.51, opus: 7.49 },
    val: { en: '7.90 mean (#3)', uk: '7.90 середнє (#3)' },
  },
  {
    editor: 'Opus xhigh',
    scores: { neon: 7.83, sol: 7.05, opus: 8.21 },
    val: { en: '8.21 Opus (+1.16 vs Sol)', uk: '8.21 Opus (+1.16 до Sol)' },
    warn: true,
    emphasis: 'strong',
  },
  {
    editor: 'Carbon high',
    scores: { neon: 8.22, sol: 7.76, opus: 7.09 },
    val: { en: '7.69 mean (#5)', uk: '7.69 середнє (#5)' },
  },
  {
    editor: 'Opus → Neon → Opus',
    scores: { neon: 8.41, sol: 8.22, opus: 9.05 },
    val: { en: '9.05 Opus (+0.83 vs Sol)', uk: '9.05 Opus (+0.83 до Sol)' },
    warn: true,
    emphasis: 'strong',
    sep: true,
  },
];

function Fig02({ lang }: { lang: Lang }) {
  return (
    <Plate
      id="fig-02-judge-bias"
      lang={lang}
      no={{
        en: 'Fig. 02 · Symmetric Self-Family Judge Bias',
        uk: 'Рис. 02 · Симетрична прихильність суддів до своєї родини',
      }}
      title={{
        en: 'Neon and Opus ranked their own family first on blind files',
        uk: 'Судді Neon і Opus ставили свою родину першою на сліпих файлах',
      }}
      legend={[
        {
          tone: 'accent',
          shape: 'swatch',
          label: { en: 'Neon (Google)', uk: 'Neon (Google)' },
        },
        {
          tone: 'ink',
          shape: 'swatch',
          label: { en: 'Sol (OpenAI)', uk: 'Sol (OpenAI)' },
        },
        {
          tone: 'bronze',
          shape: 'swatch',
          label: { en: 'Opus (Anthropic)', uk: 'Opus (Anthropic)' },
        },
      ]}
      ticks={[6.5, 7.5, 8.5, 9.5].map((v) => ({
        left: pct(v, FIG02_SCALE),
        label: v.toFixed(1),
      }))}
      note={{
        en: 'Top 5 rows: solo editor finalists (Sol had no OpenAI model in the pool and matched the 3-family mean). Bottom row: follow-up Confluence test where the writer also took the final pass; Opus ranked its own pipeline #1 while Neon and Sol ranked it #3.',
        uk: 'Верхні 5 рядків: фіналісти-редактори (у Sol не було моделі OpenAI в пулі, і він збігся із середнім трьох родин). Нижній рядок: додатковий тест на Confluence, де модель-автор робила й фінальний прохід; Opus поставив власний ланцюжок на #1, а Neon і Sol на #3.',
      }}
    >
      {FIG02_ROWS.map((row) => (
        <div className={rowClass(row.sep ? 'sep' : undefined)} key={row.editor}>
          <Label text={row.editor} emphasis={row.emphasis} />
          <div className="bm-track-tall" aria-hidden="true">
            <GridLines lines={FIG02_LINES} />
            {JUDGES.map((judge) => (
              <span
                key={judge.key}
                className={`bm-bar-mini bm-tone-${judge.tone}`}
                style={{ width: `${pct(row.scores[judge.key], FIG02_SCALE)}%` }}
              />
            ))}
          </div>
          <span className={row.warn ? 'bm-val bm-val-warn' : 'bm-val'}>
            {row.bold ? (
              <>
                <strong>{row.bold}</strong> {row.val[lang]}
              </>
            ) : (
              row.val[lang]
            )}
            <span className="sr-only">
              {' · '}
              {JUDGES.map(
                (judge) => `${judge.name} ${row.scores[judge.key].toFixed(2)}`,
              ).join(', ')}
            </span>
          </span>
        </div>
      ))}
    </Plate>
  );
}

/* ---------- Fig. 03 · Field lift across 16 live docs ---------- */

const FIG03_SCALE: Scale = { min: 6.0, max: 10.0 };
const FIG03_LINES = [6, 7, 8].map((v) => pct(v, FIG03_SCALE));
const FIG03_GATE = pct(9, FIG03_SCALE);

const FIG03_ROWS: {
  label: Local;
  before: number;
  after: number;
  delta: string;
  portfolio?: boolean;
}[] = [
  {
    label: { en: 'Portfolio mean (16)', uk: 'Середнє портфеля (16)' },
    before: 7.19,
    after: 9.15,
    delta: '+1.96',
    portfolio: true,
  },
  {
    label: { en: 'Typography (10%)', uk: 'Типографіка (10%)' },
    before: 6.89,
    after: 9.43,
    delta: '+2.54',
  },
  {
    label: { en: 'Layout (25%)', uk: 'Верстка (25%)' },
    before: 6.91,
    after: 9.22,
    delta: '+2.31',
  },
  {
    label: { en: 'No repetition (20%)', uk: 'Без повторів (20%)' },
    before: 6.59,
    after: 8.81,
    delta: '+2.22',
  },
  {
    label: { en: 'Technical rigor (20%)', uk: 'Строгість (20%)' },
    before: 7.15,
    after: 8.99,
    delta: '+1.84',
  },
  {
    label: { en: 'Human voice (25%)', uk: 'Голос (25%)' },
    before: 8.1,
    after: 9.29,
    delta: '+1.19',
  },
];

function Fig03({ lang }: { lang: Lang }) {
  return (
    <Plate
      id="fig-03-field-lift"
      lang={lang}
      no={{
        en: 'Fig. 03 · Field Validation · 16 Live Architecture Docs',
        uk: 'Рис. 03 · Польова перевірка · 16 живих архітектурних документів',
      }}
      title={{
        en: 'Before vs after across the 5-axis rubric (16/16 cleared 9.0)',
        uk: 'До і після за пʼятьма осями (16/16 пройшли 9.0)',
      }}
      legend={[
        { tone: 'rule', shape: 'dot', label: { en: 'Before', uk: 'До' } },
        { tone: 'accent', shape: 'dot', label: { en: 'After', uk: 'Після' } },
        {
          tone: 'bronze',
          shape: 'swatch',
          label: { en: '9.0 ship gate', uk: 'Поріг випуску 9.0' },
        },
      ]}
      ticks={[6, 7, 8, 9, 10].map((v) => ({
        left: pct(v, FIG03_SCALE),
        label: v.toFixed(1),
        gate: v === 9,
      }))}
      note={{
        en: 'Blind Gemini 4 Neon (xhigh) scoring before and after; Neon also edited every page. The 5 axis rows predate the final revision (one doc 8.99 → 9.23, mean 9.13 → 9.15). Pre-final: Group 1 7.13 → 9.13; Group 2 7.27 → 9.14. Final range 9.05–9.28.',
        uk: 'Сліпе оцінювання Gemini 4 Neon (xhigh) до й після; Neon також редагував кожну сторінку. Пʼять рядків за осями знято до фінальної правки (один документ 8.99 → 9.23, середнє 9.13 → 9.15). До фіналу: група 1 7.13 → 9.13; група 2 7.27 → 9.14. Фінальний діапазон 9.05–9.28.',
      }}
    >
      {FIG03_ROWS.map((row) => {
        const before = pct(row.before, FIG03_SCALE);
        const after = pct(row.after, FIG03_SCALE);
        const text = `${row.before.toFixed(2)} → ${row.after.toFixed(2)} (${row.delta})`;
        return (
          <div
            className={rowClass(row.portfolio ? 'hi' : undefined)}
            key={row.label.en}
          >
            <Label
              text={row.label[lang]}
              emphasis={row.portfolio ? 'strong' : undefined}
            />
            <div className="bm-track" aria-hidden="true">
              <GridLines lines={FIG03_LINES} gate={FIG03_GATE} />
              <span
                className={`bm-stem bm-tone-accent${row.portfolio ? '' : ' bm-faded-soft'}`}
                style={{
                  left: `${before}%`,
                  width: `${Math.round((after - before) * 100) / 100}%`,
                }}
              />
              <span className="bm-pt bm-tone-rule" style={at(before)} />
              <span className="bm-pt bm-tone-accent" style={at(after)} />
            </div>
            <span className={row.portfolio ? 'bm-val bm-val-accent' : 'bm-val'}>
              {text}
            </span>
          </div>
        );
      })}
    </Plate>
  );
}

/* ---------- Fig. 04 · Token audit (stacked bars) ---------- */

const FIG04_SCALE: Scale = { min: 0, max: 65 };
const FIG04_LINES = [0, 20, 40, 60].map((v) => pct(v, FIG04_SCALE));

const FIG04_ROWS: {
  label: Local;
  total: number;
  fresh: number;
  share: string;
  bg: Tone;
  fg: Tone;
  /** Fresh share of the bar when the true ratio would be too thin to see. */
  freshFloor?: number;
  emphasis?: Emphasis;
  valTone?: 'accent' | 'warn';
  hi?: boolean;
  callout?: Local;
}[] = [
  {
    label: { en: 'Coordinator (38 turns)', uk: 'Координатор (38 ходів)' },
    total: 60.46,
    fresh: 5.94,
    share: '57.2%',
    bg: 'terracotta-soft',
    fg: 'terracotta',
    emphasis: 'warn',
    valTone: 'warn',
    hi: true,
  },
  {
    label: { en: 'Stage 2 · Layout (Neon)', uk: 'Етап 2 · Верстка (Neon)' },
    total: 14.96,
    fresh: 1.16,
    share: '14.1%',
    bg: 'cached',
    fg: 'ink',
  },
  {
    label: { en: 'Blind judges (28 runs)', uk: 'Судді (28 запусків)' },
    total: 14.25,
    fresh: 4.38,
    share: '13.5%',
    bg: 'cached',
    fg: 'muted',
  },
  {
    label: { en: 'Stage 3 · Anti-AI (Opus)', uk: 'Етап 3 · Anti-AI (Opus)' },
    total: 13.62,
    fresh: 0.87,
    share: '12.9%',
    bg: 'cached',
    fg: 'ink',
  },
  {
    label: { en: 'Stage 1 · Rigor (Sol)', uk: 'Етап 1 · Строгість (Sol)' },
    total: 2.47,
    fresh: 0.34,
    share: '2.3%',
    bg: 'accent-soft',
    fg: 'accent',
    freshFloor: 25,
    emphasis: 'accent',
    valTone: 'accent',
    callout: { en: '50 defects caught', uk: '50 знайдених дефектів' },
  },
];

function Fig04({ lang }: { lang: Lang }) {
  return (
    <Plate
      id="fig-04-token-audit"
      lang={lang}
      no={{
        en: 'Fig. 04 · Token Audit · 16-Doc Field Refactor (40 Threads)',
        uk: 'Рис. 04 · Аудит токенів · Польовий рефакторинг 16 документів (40 тредів)',
      }}
      title={{
        en: 'One 38-turn coordinator used 57% of all tokens',
        uk: 'Один координатор на 38 ходів забрав 57% усіх токенів',
      }}
      legend={[
        {
          tone: 'ink',
          shape: 'swatch',
          label: {
            en: 'Non-cached (fresh input and output)',
            uk: 'Некешовані (свіжий вхід і вивід)',
          },
        },
        {
          tone: 'cached',
          shape: 'swatch',
          label: {
            en: 'Cached reads (90.3% hit)',
            uk: 'Читання з кешу (90.3% влучань)',
          },
        },
      ]}
      ticks={[0, 20, 40, 60].map((v) => ({
        left: pct(v, FIG04_SCALE),
        label: `${v}M`,
      }))}
      note={{
        en: 'All-in: 105.77M total (12.70M non-cached). Three-stage rewrite across 16 docs: 31.05M total, 2.37M non-cached (~148k per page). Estimate with coordinator chat rollover: roughly 45–50M at the same 9.0 bar. Sol’s non-cached slice is widened slightly for visibility.',
        uk: 'Увесь запуск: 105.77M токенів (12.70M некешованих). Три етапи переписування 16 документів: 31.05M, із них 2.37M некешованих (~148k на сторінку). Оцінка з перезапуском чату координатора: приблизно 45–50M за того самого порогу 9.0. Некешований сегмент Sol трохи розширено для видимості.',
      }}
    >
      {FIG04_ROWS.map((row) => {
        const width = pct(row.total, FIG04_SCALE);
        const fresh =
          row.freshFloor ?? Math.round((row.fresh / row.total) * 10000) / 100;
        const valClass = row.valTone
          ? `bm-val bm-val-${row.valTone}`
          : 'bm-val';
        return (
          <div
            className={rowClass(row.hi ? 'hi' : undefined)}
            key={row.label.en}
          >
            <Label text={row.label[lang]} emphasis={row.emphasis} />
            <div className="bm-stack-track">
              <GridLines lines={FIG04_LINES} />
              <div
                className={`bm-stack-bg bm-tone-${row.bg}`}
                style={{ width: `${width}%` }}
                aria-hidden="true"
              >
                <span
                  className={`bm-stack-fresh bm-tone-${row.fg}`}
                  style={{ width: `${fresh}%` }}
                />
              </div>
              {row.callout ? (
                <span className="bm-callout">{row.callout[lang]}</span>
              ) : null}
            </div>
            <span className={valClass}>
              {row.total.toFixed(2)}M ({row.fresh.toFixed(2)}M · {row.share})
            </span>
          </div>
        );
      })}
    </Plate>
  );
}

/* ---------- Entry ---------- */

const FIGURES: Record<BenchmarkFigureId, (props: { lang: Lang }) => ReactNode> =
  {
    'fig-01-inversion': Fig01,
    'fig-02-judge-bias': Fig02,
    'fig-03-field-lift': Fig03,
    'fig-04-token-audit': Fig04,
  };

export function BenchmarkFigure({
  id,
  lang,
}: {
  id: BenchmarkFigureId;
  lang: Lang;
}) {
  const Figure = FIGURES[id];
  return <Figure lang={lang} />;
}
