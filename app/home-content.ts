// Bilingual homepage content. Both languages share one shape, so the view
// renders either route from the same markup.

import type { Lang } from './site-metadata';

export type ProductLink = {
  label: string;
  href: string;
  ariaLabel?: string;
  allowReferrer?: boolean;
};

export type Product = {
  id: string;
  index: string;
  name: string;
  status: string;
  tone: 'open' | 'private' | 'source';
  category: string;
  text: string;
  spec: string[];
  image: { src: string; alt: string };
  links: ProductLink[];
};

export type Competency = {
  title: string;
  text: string;
  link?: { label: string; href: string };
};

/** A run of text; `em` marks the restrained italic accents in the hero lead. */
export type Run = { text: string; em?: boolean };

export type Blueprint = {
  title: string;
  desc: string;
  loop: string;
  stages: [string, string, string, string];
  iterate: string;
  datum: string;
  pillars: [string, string, string, string];
  foundation: string;
};

export type HomeContent = {
  skip: string;
  eyebrow: string;
  name: string;
  lead: Run[];
  heroAlt: string;
  heroCaption: [string, string];
  spec: { term: string; value: string }[];
  directLabel: string;
  products: {
    label: string;
    note: string;
    linksLabel: (name: string) => string;
    flagship: Product;
    pair: Product[];
    alsoLabel: string;
    alsoListLabel: string;
    also: { name: string; note: string; href: string }[];
  };
  experience: {
    label: string;
    note: string;
    paragraphs: string[];
    blueprint: Blueprint;
    caption: [string, string];
    competencies: Competency[];
  };
  contact: {
    label: string;
    title: string;
    line: string;
    monogram: string;
    profilesLabel: string;
    links: { label: string; href: string; ariaLabel: string }[];
  };
  colophon: { owner: string; place: string; top: string };
};

const IMAGES = {
  allcheck: '/images/plate-allcheck.webp',
  capsula: '/images/plate-capsula.webp',
  moneywave: '/images/plate-moneywave.webp',
};

const URLS = {
  allcheck:
    'https://allcheck.app/?utm_source=deus&utm_medium=referral&utm_campaign=portfolio',
  capsula: 'https://capsula.fit/',
  capsulaGithub: 'https://github.com/deus42/capsula',
  moneywaveGithub: 'https://github.com/deus42/moneywave',
  untagged: 'https://deus42.github.io/the-getaway/',
  standup: 'https://github.com/deus42/standup-pal/releases/latest',
  afterchess: 'https://github.com/deus42/afterchess',
  linkedin: 'https://www.linkedin.com/in/deus42/',
  github: 'https://github.com/deus42',
  x: 'https://x.com/deuslexic',
};

/* -------------------------------------------------------------------------- */
/*                                   English                                  */
/* -------------------------------------------------------------------------- */

const en: HomeContent = {
  skip: 'Skip to content',
  eyebrow: 'Software Architect',
  name: 'Oleksii Gapchenko',
  lead: [
    { text: 'Twenty years designing ' },
    { text: 'enterprise systems', em: true },
    { text: ' and cloud platforms — and building ' },
    { text: 'independent software', em: true },
    { text: ' with AI.' },
  ],
  heroAlt:
    'Conceptual architectural study of a cast-concrete spiral staircase overlooking the Adriatic sea',
  heroCaption: ['Architectural Study', 'Croatia · Adriatic'],
  spec: [
    { term: 'Career', value: 'Since 2006' },
    { term: 'Focus', value: 'Cloud platforms, identity, AI' },
    { term: 'Location', value: 'Croatia, European Union' },
  ],
  directLabel: 'Direct',
  products: {
    label: 'Products',
    note: 'Independent software I design, build, and run in production.',
    linksLabel: (name) => `${name} links`,
    flagship: {
      id: 'allcheck',
      index: '01',
      name: 'AllCheck',
      status: 'Open beta',
      tone: 'open',
      category: 'Media Tracker',
      text: 'Track, rate, and organize films, series, games, and books in one place — with personal lists, a watch journal, and semantic search.',
      spec: ['Films, TV, games, books', 'Lists, journal', 'Semantic search'],
      image: {
        src: IMAGES.allcheck,
        alt: 'Conceptual editorial still life: a stack of cloth-bound books beside a dark film reel and a smoked glass prism on travertine',
      },
      links: [{ label: 'allcheck.app', href: URLS.allcheck, allowReferrer: true }],
    },
    pair: [
      {
        id: 'capsula',
        index: '02',
        name: 'Capsula',
        status: 'Private beta',
        tone: 'private',
        category: 'Personal Style',
        text: 'Build a capsule wardrobe where every piece works together, and preview outfits privately on your own photos.',
        spec: ['Virtual try-on', 'Capsule outfits', 'AGPL-3.0'],
        image: {
          src: IMAGES.capsula,
          alt: 'Conceptual editorial still life: a folded charcoal jacket, an ivory linen shirt, and a camel knit arranged on a travertine bench',
        },
        links: [
          { label: 'capsula.fit', href: URLS.capsula },
          {
            label: 'GitHub',
            href: URLS.capsulaGithub,
            ariaLabel: 'Capsula on GitHub',
          },
        ],
      },
      {
        id: 'moneywave',
        index: '03',
        name: 'MoneyWave',
        status: 'Open source',
        tone: 'source',
        category: 'Personal Finance',
        text: 'Private, local-first personal finance app that turns bank statements into an encrypted database and clear spending reports.',
        spec: ['SQLCipher', 'Local-first', 'Multi-bank', 'MIT'],
        image: {
          src: IMAGES.moneywave,
          alt: 'Conceptual editorial still life: graduated blocks in black, brass, and deep green beside a knurled cylinder on travertine',
        },
        links: [
          {
            label: 'GitHub',
            href: URLS.moneywaveGithub,
            ariaLabel: 'MoneyWave on GitHub',
          },
        ],
      },
    ],
    alsoLabel: 'Also built',
    alsoListLabel: 'Additional projects',
    also: [
      { name: 'Untagged', note: 'surveillance RPG prototype', href: URLS.untagged },
      {
        name: 'StandUp Pal',
        note: 'native macOS utility in Swift',
        href: URLS.standup,
      },
      {
        name: 'Afterchess',
        note: 'Chess.com to Lichess browser extension',
        href: URLS.afterchess,
      },
    ],
  },
  experience: {
    label: 'Experience',
    note: 'Twenty years in enterprise systems, plus software of my own.',
    paragraphs: [
      'For twenty years I have led enterprise architecture: identity and access, Azure and AWS cloud platforms, API governance, distributed workflows, and complex migrations on live systems.',
      'I build my own software the same way: start from a clear plan, build with AI coding agents, and verify every change independently before shipping.',
    ],
    blueprint: {
      title:
        'Delivery loop resting on twenty years of enterprise architecture experience',
      desc: 'Two-band diagram. Upper band, Delivery Loop: runs from 01 Plan and Scope to 02 Design and Build, to 03 Independent Verification, marked as the verification gate, to 04 Production. A dashed return path labeled Iterate leads from Production back to Plan and Scope. Between the bands, a continuous datum line labeled Same Standards carries three evenly spaced tie-lines down to the foundation. Lower band, Enterprise Experience since 2006: one continuous foundation divided into four pillars: Identity and Access, API Governance, Azure and AWS, and Distributed Workflows.',
      loop: 'DELIVERY LOOP',
      stages: [
        'Plan and Scope',
        'Design and Build',
        'Independent Verification',
        'Production',
      ],
      iterate: 'ITERATE',
      datum: 'SAME STANDARDS',
      pillars: [
        'Identity and Access',
        'API Governance',
        'Azure and AWS',
        'Distributed Workflows',
      ],
      foundation: 'ENTERPRISE EXPERIENCE · SINCE 2006',
    },
    caption: ['Fig. 01 · Architecture and Delivery', 'Agentic Delivery'],
    competencies: [
      {
        title: 'Enterprise Architecture',
        text: 'Cloud migrations on Azure and AWS, identity and SSO, API governance, and distributed workflows.',
      },
      {
        title: 'Product Engineering',
        text: 'End-to-end software delivery in TypeScript, React, .NET, Python, and Swift.',
      },
      {
        title: 'AI-Assisted Engineering',
        text: 'Clear plans, structured project memory, and independent cross-model review before shipping.',
        link: { label: 'Read the Agentic Playbook', href: '/playbook/' },
      },
    ],
  },
  contact: {
    label: 'Contact',
    title: 'Get in touch',
    line: 'For architecture consulting, technical leadership, or a conversation about software and AI.',
    monogram: 'OG',
    profilesLabel: 'Profiles',
    links: [
      {
        label: 'LinkedIn',
        href: URLS.linkedin,
        ariaLabel: 'Oleksii Gapchenko on LinkedIn',
      },
      {
        label: 'GitHub',
        href: URLS.github,
        ariaLabel: 'Oleksii Gapchenko on GitHub',
      },
      { label: 'X', href: URLS.x, ariaLabel: 'Oleksii Gapchenko on X' },
    ],
  },
  colophon: {
    owner: '© 2026 Oleksii Gapchenko',
    place: 'Croatia, EU',
    top: 'Top',
  },
};

/* -------------------------------------------------------------------------- */
/*                                 Українська                                 */
/* -------------------------------------------------------------------------- */

const uk: HomeContent = {
  skip: 'Перейти до змісту',
  eyebrow: 'Архітектор ПЗ',
  name: 'Олексій Гапченко',
  lead: [
    { text: 'Двадцять років проєктую ' },
    { text: 'корпоративні системи', em: true },
    { text: ' й хмарні платформи — та створюю ' },
    { text: 'власні продукти', em: true },
    { text: ' з AI.' },
  ],
  heroAlt:
    'Концептуальний архітектурний етюд: бетонні гвинтові сходи з видом на Адріатичне море',
  heroCaption: ['Архітектурний етюд', 'Хорватія · Адріатика'],
  spec: [
    { term: 'Досвід', value: 'З 2006 року' },
    { term: 'Фокус', value: 'Хмарні платформи, ідентичність, AI' },
    { term: 'Локація', value: 'Хорватія, Європейський Союз' },
  ],
  directLabel: 'Прямий контакт',
  products: {
    label: 'Продукти',
    note: 'Власні продукти, які я проєктую, розробляю й підтримую в продакшні.',
    linksLabel: (name) => `${name}: посилання`,
    flagship: {
      id: 'allcheck',
      index: '01',
      name: 'AllCheck',
      status: 'Відкрита бета',
      tone: 'open',
      category: 'Медіа-трекер',
      text: 'Відстежуйте, оцінюйте й упорядковуйте фільми, серіали, ігри та книжки в одному місці — з особистими списками, журналом переглядів і семантичним пошуком.',
      spec: [
        'Фільми, серіали, ігри, книжки',
        'Списки, журнал',
        'Семантичний пошук',
      ],
      image: {
        src: IMAGES.allcheck,
        alt: 'Концептуальний редакційний натюрморт: стос книжок у тканинних палітурках поруч із темною кінобобіною та димчастою скляною призмою на травертині',
      },
      links: [{ label: 'allcheck.app', href: URLS.allcheck, allowReferrer: true }],
    },
    pair: [
      {
        id: 'capsula',
        index: '02',
        name: 'Capsula',
        status: 'Закрита бета',
        tone: 'private',
        category: 'Персональний стиль',
        text: 'Збирайте капсульний гардероб, де кожна річ поєднується з рештою, і приватно приміряйте образи на власних фото.',
        spec: ['Віртуальна примірка', 'Капсульні образи', 'AGPL-3.0'],
        image: {
          src: IMAGES.capsula,
          alt: 'Концептуальний редакційний натюрморт: складений графітовий піджак, лляна сорочка кольору слонової кістки й трикотаж кольору кемел на травертиновій лаві',
        },
        links: [
          { label: 'capsula.fit', href: URLS.capsula },
          {
            label: 'GitHub',
            href: URLS.capsulaGithub,
            ariaLabel: 'Capsula на GitHub',
          },
        ],
      },
      {
        id: 'moneywave',
        index: '03',
        name: 'MoneyWave',
        status: 'Відкритий код',
        tone: 'source',
        category: 'Особисті фінанси',
        text: 'Приватний локальний застосунок для особистих фінансів: перетворює банківські виписки на зашифровану базу даних і зрозумілі звіти про витрати.',
        spec: ['SQLCipher', 'Local-first', 'Кілька банків', 'MIT'],
        image: {
          src: IMAGES.moneywave,
          alt: 'Концептуальний редакційний натюрморт: ступінчасті бруски чорного, латунного й темно-зеленого кольору поруч із рифленим циліндром на травертині',
        },
        links: [
          {
            label: 'GitHub',
            href: URLS.moneywaveGithub,
            ariaLabel: 'MoneyWave на GitHub',
          },
        ],
      },
    ],
    alsoLabel: 'Також створено',
    alsoListLabel: 'Інші проєкти',
    also: [
      { name: 'Untagged', note: 'прототип RPG про стеження', href: URLS.untagged },
      {
        name: 'StandUp Pal',
        note: 'нативна утиліта для macOS на Swift',
        href: URLS.standup,
      },
      {
        name: 'Afterchess',
        note: 'браузерне розширення для переходу з Chess.com на Lichess',
        href: URLS.afterchess,
      },
    ],
  },
  experience: {
    label: 'Досвід',
    note: 'Двадцять років у корпоративних системах — і власні продукти.',
    paragraphs: [
      'Двадцять років я веду корпоративну архітектуру: ідентичність і доступ, хмарні платформи на Azure та AWS, управління API, розподілені потоки й складні міграції живих систем.',
      'Власні продукти я будую так само: починаю з чіткого плану, розробляю з AI-агентами й незалежно перевіряю кожну зміну перед релізом.',
    ],
    blueprint: {
      title:
        'Цикл постачання, що спирається на двадцять років досвіду в корпоративній архітектурі',
      desc: 'Діаграма з двох смуг. Верхня смуга, цикл постачання: від 01 «План і межі» до 02 «Дизайн і розробка», далі до 03 «Незалежна перевірка», позначеної як контрольна точка, і до 04 «Продакшн». Пунктирна зворотна лінія з підписом «Ітерація» веде від продакшну назад до плану й меж. Між смугами проходить суцільна базова лінія з підписом «Єдині стандарти», від якої до фундаменту опускаються три рівномірні звʼязки. Нижня смуга, корпоративний досвід з 2006 року: один суцільний фундамент, поділений на чотири опори: доступ і SSO, API-управління, Azure та AWS, розподілені потоки.',
      loop: 'ЦИКЛ ПОСТАЧАННЯ',
      stages: [
        'План і межі',
        'Дизайн і розробка',
        'Незалежна перевірка',
        'Продакшн',
      ],
      iterate: 'ІТЕРАЦІЯ',
      datum: 'ЄДИНІ СТАНДАРТИ',
      pillars: [
        'Доступ і SSO',
        'API-управління',
        'Azure та AWS',
        'Розподілені потоки',
      ],
      foundation: 'КОРПОРАТИВНИЙ ДОСВІД · З 2006',
    },
    caption: ['Рис. 01 · Архітектура й постачання', 'Агентна розробка'],
    competencies: [
      {
        title: 'Корпоративна архітектура',
        text: 'Хмарні міграції на Azure та AWS, ідентичність і SSO, управління API та розподілені потоки.',
      },
      {
        title: 'Продуктова розробка',
        text: 'Повний цикл розробки на TypeScript, React, .NET, Python і Swift.',
      },
      {
        title: 'Розробка з AI\u2011агентами',
        text: 'Чіткі плани, структурована памʼять проєкту й незалежне перехресне ревʼю перед релізом.',
        link: { label: 'Читати Agentic Playbook', href: '/uk/playbook/' },
      },
    ],
  },
  contact: {
    label: 'Контакти',
    title: 'Звʼязатися',
    line: 'Для консультацій з архітектури, технічного лідерства чи розмови про розробку й AI.',
    monogram: 'ОГ',
    profilesLabel: 'Профілі',
    links: [
      {
        label: 'LinkedIn',
        href: URLS.linkedin,
        ariaLabel: 'Олексій Гапченко в LinkedIn',
      },
      {
        label: 'GitHub',
        href: URLS.github,
        ariaLabel: 'Олексій Гапченко на GitHub',
      },
      { label: 'X', href: URLS.x, ariaLabel: 'Олексій Гапченко в X' },
    ],
  },
  colophon: {
    owner: '© 2026 Олексій Гапченко',
    place: 'Хорватія, ЄС',
    top: 'Догори',
  },
};

export const home: Record<Lang, HomeContent> = { en, uk };
