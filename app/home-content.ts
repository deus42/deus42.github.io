// Bilingual homepage content. Both languages share one shape, so the view
// renders either route from the same markup.

import type { Lang } from './site-metadata';

export type ProductRepo = {
  label: string;
  href: string;
  ariaLabel: string;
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
  image: { src: string; alt: string; width: number; height: number };
  href: string;
  ariaLabel?: string;
  allowReferrer?: boolean;
  repo?: ProductRepo;
};

export type SpecItem = {
  term: string;
  value: string;
  href?: string;
  external?: boolean;
  ariaLabel?: string;
};

export type SystemLayer = {
  index: string;
  title: string;
  text: string;
};

/** A run of text; `em` marks the restrained italic accents in the hero lead. */
export type Run = { text: string; em?: boolean };

export type HomeContent = {
  skip: string;
  eyebrow: string;
  name: string;
  lead: Run[];
  heroAlt: string;
  spec: SpecItem[];
  products: {
    label: string;
    flagship: Product;
    grid: Product[];
    alsoLabel: string;
    alsoListLabel: string;
    also: { name: string; note: string; href: string }[];
  };
  experience: {
    label: string;
    intro: {
      before: string;
      linkLabel: string;
      linkHref: string;
      after: string;
    };
    layersLabel: string;
    layersHeader: [string, string];
    layers: SystemLayer[];
  };
  articles: {
    label: string;
    listLabel: string;
    minutes: (count: number) => string;
  };
  contact: {
    label: string;
    title: string;
    line: string;
    profilesLabel: string;
    links: { label: string; href: string; ariaLabel: string }[];
  };
};

// Plate files and their intrinsic sizes (all plates crop to 16:9 on screen).
const IMAGES = {
  allcheck: { src: '/images/plate-allcheck.webp', width: 1200, height: 750 },
  capsula: { src: '/images/plate-capsula.webp', width: 1200, height: 750 },
  moneywave: { src: '/images/plate-moneywave.webp', width: 1200, height: 750 },
  routewise: { src: '/images/plate-routewise.webp', width: 1200, height: 675 },
  untagged: { src: '/images/plate-untagged.webp', width: 1200, height: 675 },
};

const URLS = {
  allcheck:
    'https://allcheck.app/?utm_source=deus&utm_medium=referral&utm_campaign=portfolio',
  capsula: 'https://capsula.fit/',
  capsulaGithub: 'https://github.com/deus42/capsula',
  moneywaveGithub: 'https://github.com/deus42/moneywave',
  routewiseGithub: 'https://github.com/deus42/Routewise',
  untagged: 'https://deus42.github.io/the-getaway/',
  untaggedGithub: 'https://github.com/deus42/the-getaway',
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
  eyebrow: 'Solution Architect',
  name: 'Oleksii Gapchenko',
  lead: [
    { text: 'Twenty years designing ' },
    { text: 'enterprise systems', em: true },
    { text: ', cloud platforms, and building ' },
    { text: 'independent software', em: true },
    { text: '.' },
  ],
  heroAlt:
    'Conceptual architectural study of a cast-concrete spiral staircase overlooking the Adriatic sea',
  spec: [
    { term: 'Career', value: 'Since 2006' },
    {
      term: 'GitHub',
      value: 'github.com/deus42',
      href: URLS.github,
      external: true,
      ariaLabel: 'Oleksii Gapchenko on GitHub',
    },
    { term: 'Location', value: 'Croatia, EU' },
  ],
  products: {
    label: 'Products',
    flagship: {
      id: 'allcheck',
      index: '01',
      name: 'AllCheck',
      status: 'Open beta',
      tone: 'open',
      category: 'Media Tracker',
      text: 'Track, rate, and organize films, series, games, and books in one place, with personal lists, a watch journal, and semantic search.',
      spec: ['Films, TV, games, books', 'Lists, journal', 'Semantic search'],
      image: {
        ...IMAGES.allcheck,
        alt: 'Conceptual editorial still life: a stack of cloth-bound books beside a dark film reel and a smoked glass prism on travertine',
      },
      href: URLS.allcheck,
      ariaLabel: 'AllCheck (allcheck.app)',
      allowReferrer: true,
    },
    grid: [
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
          ...IMAGES.capsula,
          alt: 'Conceptual editorial still life: a folded charcoal jacket, an ivory linen shirt, and a camel knit arranged on a travertine bench',
        },
        href: URLS.capsula,
        ariaLabel: 'Capsula (capsula.fit)',
        repo: {
          label: 'GitHub',
          href: URLS.capsulaGithub,
          ariaLabel: 'Capsula on GitHub',
        },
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
          ...IMAGES.moneywave,
          alt: 'Conceptual editorial still life: graduated blocks in black, brass, and deep green beside a knurled cylinder on travertine',
        },
        href: URLS.moneywaveGithub,
        ariaLabel: 'MoneyWave on GitHub',
      },
      {
        id: 'routewise',
        index: '04',
        name: 'Routewise',
        status: 'Prototype',
        tone: 'private',
        category: 'Travel Economics',
        text: 'Honest door-to-door European trip comparison: stacks nearby airports, hidden transfers, direct drive, and train side by side.',
        spec: ['Door-to-door', '.NET 9 · React', 'Leaflet'],
        image: {
          ...IMAGES.routewise,
          alt: 'Conceptual editorial still life: a carved travertine low-relief map of Europe on pale alabaster with a deep-pine dashed flight arc from the Adriatic to northern France and hair-thin brass alternative route curves',
        },
        href: URLS.routewiseGithub,
        ariaLabel: 'Routewise on GitHub',
      },
      {
        id: 'untagged',
        index: '05',
        name: 'Untagged',
        status: 'Playable demo',
        tone: 'private',
        category: 'Noir Stealth RPG',
        text: 'Isometric noir stealth RPG about someone with an erased registry record breaking a city surveillance network from the inside.',
        spec: ['Isometric 2D', 'Playable slice', 'EN / UA'],
        image: {
          ...IMAGES.untagged,
          alt: 'Conceptual architectural maquette on a carved travertine plinth: cast-concrete Tokyo mid-rises, matte basalt blocks, smoked deep-pine glass towers, and a brushed-brass elevated expressway in raking light',
        },
        href: URLS.untagged,
        ariaLabel: 'Play the Untagged demo',
        allowReferrer: true,
        repo: {
          label: 'GitHub',
          href: URLS.untaggedGithub,
          ariaLabel: 'Untagged on GitHub',
        },
      },
    ],
    alsoLabel: 'Also',
    alsoListLabel: 'Additional projects',
    also: [
      {
        name: 'StandUp Pal',
        note: 'macOS desktop app with hourly stretch reminders',
        href: URLS.standup,
      },
      {
        name: 'Afterchess',
        note: 'browser extension to analyze Chess.com games in Lichess',
        href: URLS.afterchess,
      },
    ],
  },
  experience: {
    label: 'Experience',
    intro: {
      before:
        'Good architecture starts with the product, not a slide deck. Working directly with business and product teams, I unpack real user flows, constraints, and edge cases, then carry the solution end to end into production. That same discipline drives both enterprise modernization and my own software built with ',
      linkLabel: 'Agentic\u00a0Workflows',
      linkHref: '/articles/agentic-playbook/',
      after: '.',
    },
    layersLabel: 'How systems are built across four architectural layers',
    layersHeader: ['How systems are built', 'Product ↓ Production'],
    layers: [
      {
        index: '01',
        title: 'Product and Business',
        text: 'Deep discovery with stakeholders, real user workflows, attention to UX detail, and cutting scope down to what actually matters.',
      },
      {
        index: '02',
        title: 'System Architecture',
        text: 'Domain boundaries, data ownership, failure modes, and pragmatic tradeoffs across cloud platforms and legacy estates.',
      },
      {
        index: '03',
        title: 'API and Integration Contracts',
        text: 'Explicit service interfaces, schemas, federated SSO and access boundaries, and clean integration seams between teams.',
      },
      {
        index: '04',
        title: 'End-to-End Delivery',
        text: 'Hands-on implementation, live migrations without downtime, cost and performance tuning, and independent verification before release.',
      },
    ],
  },
  articles: {
    label: 'Articles',
    listLabel: 'Published articles',
    minutes: (count) => `${count} min read`,
  },
  contact: {
    label: 'Contact',
    title: 'Get in touch',
    line: 'For architecture consulting, technical leadership, or a conversation about software and AI.',
    profilesLabel: 'Profiles',
    links: [
      {
        label: 'LinkedIn',
        href: URLS.linkedin,
        ariaLabel: 'Oleksii Gapchenko on LinkedIn',
      },
      { label: 'X', href: URLS.x, ariaLabel: 'Oleksii Gapchenko on X' },
    ],
  },
};

/* -------------------------------------------------------------------------- */
/*                                 Українська                                 */
/* -------------------------------------------------------------------------- */

const uk: HomeContent = {
  skip: 'Перейти до змісту',
  eyebrow: 'Solution Architect',
  name: 'Олексій Гапченко',
  lead: [
    { text: 'Двадцять років проєктую ' },
    { text: 'корпоративні системи', em: true },
    { text: ', хмарні платформи й створюю ' },
    { text: 'власні продукти', em: true },
    { text: '.' },
  ],
  heroAlt:
    'Концептуальний архітектурний етюд: бетонні гвинтові сходи з видом на Адріатичне море',
  spec: [
    { term: 'Досвід', value: 'З 2006 року' },
    {
      term: 'GitHub',
      value: 'github.com/deus42',
      href: URLS.github,
      external: true,
      ariaLabel: 'Олексій Гапченко на GitHub',
    },
    { term: 'Локація', value: 'Хорватія, ЄС' },
  ],
  products: {
    label: 'Продукти',
    flagship: {
      id: 'allcheck',
      index: '01',
      name: 'AllCheck',
      status: 'Відкрита бета',
      tone: 'open',
      category: 'Медіа-трекер',
      text: 'Відстежуйте, оцінюйте й упорядковуйте фільми, серіали, ігри та книжки в одному місці: з особистими списками, журналом переглядів і семантичним пошуком.',
      spec: [
        'Фільми, серіали, ігри, книжки',
        'Списки, журнал',
        'Семантичний пошук',
      ],
      image: {
        ...IMAGES.allcheck,
        alt: 'Концептуальний редакційний натюрморт: стос книжок у тканинних палітурках поруч із темною кінобобіною та димчастою скляною призмою на травертині',
      },
      href: URLS.allcheck,
      ariaLabel: 'AllCheck (allcheck.app)',
      allowReferrer: true,
    },
    grid: [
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
          ...IMAGES.capsula,
          alt: 'Концептуальний редакційний натюрморт: складений графітовий піджак, лляна сорочка кольору слонової кістки й трикотаж кольору кемел на травертиновій лаві',
        },
        href: URLS.capsula,
        ariaLabel: 'Capsula (capsula.fit)',
        repo: {
          label: 'GitHub',
          href: URLS.capsulaGithub,
          ariaLabel: 'Capsula на GitHub',
        },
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
          ...IMAGES.moneywave,
          alt: 'Концептуальний редакційний натюрморт: ступінчасті бруски чорного, латунного й темно-зеленого кольору поруч із рифленим циліндром на травертині',
        },
        href: URLS.moneywaveGithub,
        ariaLabel: 'MoneyWave на GitHub',
      },
      {
        id: 'routewise',
        index: '04',
        name: 'Routewise',
        status: 'Прототип',
        tone: 'private',
        category: 'Економіка поїздок',
        text: 'Чесне порівняння поїздок від дверей до дверей у Європі: сусідні аеропорти, приховані трансфери, авто й поїзд поруч.',
        spec: ['Від дверей до дверей', '.NET 9 · React', 'Leaflet'],
        image: {
          ...IMAGES.routewise,
          alt: 'Концептуальний редакційний натюрморт: різьблена барельєфна мапа Європи з травертину на світлому алебастрі з темно-зеленою пунктирною дугою перельоту з Адріатики до півночі Франції та тонкими латунними кривими альтернативних маршрутів',
        },
        href: URLS.routewiseGithub,
        ariaLabel: 'Routewise на GitHub',
      },
      {
        id: 'untagged',
        index: '05',
        name: 'Untagged',
        status: 'Ігрове демо',
        tone: 'private',
        category: 'Нуарний стелс-трилер',
        text: 'Ізометричний нуарний стелс-трилер про людину зі стертим записом у реєстрі, яка ламає міську систему стеження зсередини.',
        spec: ['Ізометрія 2D', 'Ігровий слайс', 'EN / UA'],
        image: {
          ...IMAGES.untagged,
          alt: 'Концептуальний архітектурний макет на травертиновій плиті: бетонна міська забудова Токіо, темні базальтові вежі, димчасто-зелені скляні хмарочоси та латунна естакада у косому світлі',
        },
        href: URLS.untagged,
        ariaLabel: 'Грати в демо Untagged',
        allowReferrer: true,
        repo: {
          label: 'GitHub',
          href: URLS.untaggedGithub,
          ariaLabel: 'Untagged на GitHub',
        },
      },
    ],
    alsoLabel: 'Також',
    alsoListLabel: 'Інші проєкти',
    also: [
      {
        name: 'StandUp Pal',
        note: 'десктоп-застосунок для macOS, що щогодини нагадує розімʼятися',
        href: URLS.standup,
      },
      {
        name: 'Afterchess',
        note: 'розширення, що відкриває партії з Chess.com на аналіз у Lichess',
        href: URLS.afterchess,
      },
    ],
  },
  experience: {
    label: 'Досвід',
    intro: {
      before:
        'Хороша архітектура починається з продукту, а не зі слайдів. Працюючи напряму з бізнесом і продуктом, я розбираю реальні сценарії користувачів, обмеження й крайові випадки, а далі проводжу рішення наскрізно до продакшну. Та сама дисципліна працює і в корпоративній модернізації, і у власних продуктах, побудованих через ',
      linkLabel: 'Agentic\u00a0Workflows',
      linkHref: '/uk/articles/agentic-playbook/',
      after: '.',
    },
    layersLabel: 'Як будуються системи крізь чотири архітектурні шари',
    layersHeader: ['Як будуються системи', 'Продукт ↓ Продакшн'],
    layers: [
      {
        index: '01',
        title: 'Продукт і бізнес',
        text: 'Глибоке дослідження зі стейкхолдерами, реальні сценарії користувачів, увага до деталей UX і відсікання зайвого.',
      },
      {
        index: '02',
        title: 'Технічний дизайн систем',
        text: 'Межі доменів, володіння даними, сценарії відмов і прагматичні компроміси між хмарними платформами та легасі.',
      },
      {
        index: '03',
        title: 'API-контракти й інтеграції',
        text: 'Чіткі інтерфейси сервісів, схеми даних, федеративний SSO й межі доступу та прозорі стики між командами.',
      },
      {
        index: '04',
        title: 'Наскрізне впровадження',
        text: 'Участь у реалізації, живі міграції без простою, оптимізація вартості й швидкодії та незалежна перевірка перед релізом.',
      },
    ],
  },
  articles: {
    label: 'Статті',
    listLabel: 'Опубліковані статті',
    minutes: (count) => `${count} хв читання`,
  },
  contact: {
    label: 'Контакти',
    title: 'Звʼязатися',
    line: 'Для консультацій з архітектури, технічного лідерства чи розмови про розробку й AI.',
    profilesLabel: 'Профілі',
    links: [
      {
        label: 'LinkedIn',
        href: URLS.linkedin,
        ariaLabel: 'Олексій Гапченко в LinkedIn',
      },
      { label: 'X', href: URLS.x, ariaLabel: 'Олексій Гапченко в X' },
    ],
  },
};

export const home: Record<Lang, HomeContent> = { en, uk };
