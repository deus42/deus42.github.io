// Editorial Print plate for Article 04 (Fig. 01).
// Pure HTML and CSS in the same printed-plate language as ./benchmark-figures
// and ./allcheck-figures: two side-by-side data models for one bulk purchase,
// each flowing through the same three boundaries, stacking on narrow screens.

import type { Lang } from '../site-metadata';

export type ArchitectureFigureId = 'fig-arch-01-order-model';

export function isArchitectureFigureId(id: string): id is ArchitectureFigureId {
  return id === 'fig-arch-01-order-model';
}

type Step = { title: string; detail: string };

type Model = {
  label: string;
  steps: [Step, Step, Step];
  /** Arrow labels between step 1→2 and step 2→3. */
  arrows: [string, string];
  verdict: string;
};

type OrderModelCopy = {
  no: string;
  title: string;
  naive: Model;
  simplified: Model;
  caption: string;
};

/* ---------- Fig. 01 · One bulk purchase, two data models ---------- */

const ORDER_MODEL: Record<Lang, OrderModelCopy> = {
  en: {
    no: 'Fig. 01',
    title: 'One bulk purchase, two data models',
    naive: {
      label: 'Naive',
      steps: [
        { title: 'Commerce', detail: '100 single-seat orders' },
        { title: 'Entitlements & Access', detail: '1 entitlement per order' },
        {
          title: 'Billing & Reporting',
          detail: 'Group 100 orders for one invoice',
        },
      ],
      arrows: ['Assign at checkout', 'Report order activation'],
      verdict: 'A retry can duplicate an order.',
    },
    simplified: {
      label: 'Simplified',
      steps: [
        { title: 'Commerce', detail: '1 order for 100 seats' },
        { title: 'Entitlements & Access', detail: '100 seat entitlements' },
        { title: 'Billing & Reporting', detail: '1 invoice, usage by seat' },
      ],
      arrows: ['Assign as needed', 'Report seat activation'],
      verdict: 'Activation leaves the order intact.',
    },
    caption:
      'The order records the purchase, the seat entitlement controls access, and the billing record tracks what the buyer owes.',
  },
  uk: {
    no: 'Рис. 01',
    title: 'Одна корпоративна покупка, дві моделі даних',
    naive: {
      label: 'Наївна',
      steps: [
        { title: 'Комерція', detail: '100 замовлень по одному місцю' },
        { title: 'Права й доступ', detail: '1 право на кожне замовлення' },
        {
          title: 'Білінг і звітність',
          detail: 'Зведення 100 замовлень в один рахунок',
        },
      ],
      arrows: [
        'Призначення під час оформлення',
        'Дані про активацію замовлення',
      ],
      verdict: 'Повторна спроба може створити дублікат замовлення.',
    },
    simplified: {
      label: 'Спрощена',
      steps: [
        { title: 'Комерція', detail: '1 замовлення на 100 місць' },
        { title: 'Права й доступ', detail: '100 прав на місце' },
        {
          title: 'Білінг і звітність',
          detail: '1 рахунок, використання за місцями',
        },
      ],
      arrows: ['Призначення за потреби', 'Дані про активацію місця'],
      verdict: 'Активація не зачіпає замовлення.',
    },
    caption:
      'Замовлення реєструє покупку, право на місце керує доступом, а запис білінгу відстежує, скільки винен покупець.',
  },
};

function FlowArrow() {
  return (
    <svg
      className="arch-arrow"
      viewBox="0 0 10 22"
      width="10"
      height="22"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 1V20M1.5 16.5L5 20L8.5 16.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ModelColumn({
  model,
  tone,
}: {
  model: Model;
  tone: 'naive' | 'simplified';
}) {
  return (
    <section
      className={`arch-model arch-model-${tone}`}
      aria-label={model.label}
    >
      <p className="arch-model-label">{model.label}</p>
      <ol className="arch-flow">
        {model.steps.map((step, index) => (
          <li key={step.title} className="arch-node">
            {index > 0 ? (
              <p className="arch-edge">
                <FlowArrow />
                <span>{model.arrows[index - 1]}</span>
              </p>
            ) : null}
            <div className="arch-step">
              <span className="arch-step-title">{step.title}</span>
              <span className="arch-step-detail">{step.detail}</span>
            </div>
          </li>
        ))}
      </ol>
      <p className="arch-verdict">{model.verdict}</p>
    </section>
  );
}

function OrderModelFigure({ lang }: { lang: Lang }) {
  const id = 'fig-arch-01-order-model';
  const copy = ORDER_MODEL[lang];
  return (
    <figure className="bm-fig arch-fig" aria-labelledby={`${id}-title`}>
      <div className="bm-fig-head">
        <div>
          <span className="bm-fig-no">{copy.no}</span>
          <p className="bm-fig-title" id={`${id}-title`}>
            {copy.title}
          </p>
        </div>
      </div>
      <div className="arch-models">
        <ModelColumn model={copy.naive} tone="naive" />
        <ModelColumn model={copy.simplified} tone="simplified" />
      </div>
      <figcaption className="bm-fig-note">{copy.caption}</figcaption>
    </figure>
  );
}

export function ArchitectureFigure({
  id,
  lang,
}: {
  id: ArchitectureFigureId;
  lang: Lang;
}) {
  switch (id) {
    case 'fig-arch-01-order-model':
      return <OrderModelFigure lang={lang} />;
  }
}
