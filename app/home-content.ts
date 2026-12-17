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

/** A run of text; `href` turns it into an inline link inside the sentence. */
export type LinkRun = { text: string; href?: string };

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
    intro: LinkRun[];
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
  skills: 'https://github.com/deus42/deus-agent-skills',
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
  heroAlt: 'Cast-concrete spiral staircase overlooking the Adriatic sea',
  spec: [
    { term: 'Career', value: 'Since 2006' },
    {
      term: 'Focus',
      value:
        'Enterprise architecture, multi-system product launches, and AI-assisted engineering',
    },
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
      text: 'Keep lists of films, series, games, and books, rate them, log what you watched, and search by describing what you want to find.',
      spec: ['Lists and watch log', 'Semantic search', 'Web app'],
      image: {
        ...IMAGES.allcheck,
        alt: 'Cloth-bound books beside a dark film reel and a smoked glass prism on travertine',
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
        text: 'Put together outfits from the clothes you own and preview them on your own photos.',
        spec: ['Virtual try-on', 'Capsule wardrobe', 'AGPL-3.0'],
        image: {
          ...IMAGES.capsula,
          alt: 'Folded charcoal jacket, ivory linen shirt, and camel knit on a travertine bench',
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
        id: 'routewise',
        index: '03',
        name: 'Routewise',
        status: 'Prototype',
        tone: 'private',
        category: 'Trip Planning',
        text: 'Compare total door-to-door time and cost for flying, taking the train, or driving across Europe, including travel to and from nearby airports.',
        spec: ['Time and cost', 'Nearby airports', 'Air, rail, car'],
        image: {
          ...IMAGES.routewise,
          alt: 'Carved travertine low-relief map of Europe with route arcs',
        },
        href: URLS.routewiseGithub,
        ariaLabel: 'Routewise on GitHub',
      },
      {
        id: 'moneywave',
        index: '04',
        name: 'MoneyWave',
        status: 'Open source',
        tone: 'source',
        category: 'Personal Finance',
        text: 'Import statements from multiple banks and see where your money goes. Your data stays encrypted locally on your device.',
        spec: ['SQLCipher', 'Spending reports', 'MIT'],
        image: {
          ...IMAGES.moneywave,
          alt: 'Graduated black, brass, and green blocks beside a metal cylinder on travertine',
        },
        href: URLS.moneywaveGithub,
        ariaLabel: 'MoneyWave on GitHub',
      },
      {
        id: 'untagged',
        index: '05',
        name: 'Untagged',
        status: 'Playable demo',
        tone: 'private',
        category: 'Noir Stealth RPG',
        text: 'Your name has been erased from the city registry. Break into the surveillance network and take it down from the inside.',
        spec: ['Isometric 2D', 'Browser demo', 'EN / UA'],
        image: {
          ...IMAGES.untagged,
          alt: 'Architectural scale maquette of Tokyo with an elevated brass expressway',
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
      {
        name: 'deus-agent-skills',
        note: 'eight open-source skills for code review, writing, UI taste, and architecture',
        href: URLS.skills,
      },
    ],
  },
  experience: {
    label: 'Experience',
    intro: [
      { text: 'I’ve written about ' },
      {
        text: 'how I approach the role',
        href: '/articles/architecture-beyond-the-diagram/',
      },
      { text: ', from discovery to production.' },
    ],
    layersLabel: 'Four areas of experience',
    layersHeader: ['Area', 'In practice'],
    layers: [
      {
        index: '01',
        title: 'Product & Business Architecture',
        text: 'Working with product, business, legal, and security to define commercial rules and turn them into system boundaries and data models.',
      },
      {
        index: '02',
        title: 'Enterprise Systems & Cloud',
        text: 'Modernizing more than 50 enterprise applications across AWS, Azure, and SaaS: zero-downtime migrations, SSO and access control, integrations, performance, and cloud spend.',
      },
      {
        index: '03',
        title: 'Teams, Contracts & Delivery',
        text: 'Aligning up to eight teams on complex launches, agreeing on API contracts, verifying design assumptions against live systems, and mentoring engineers.',
      },
      {
        index: '04',
        title: 'ML, R&D, and AI',
        text: 'Prototyping document understanding tools and evaluating NLP models before LLMs. Now building software with AI agents and automating checks on architecture specs and contracts.',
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
    line: 'For architecture consulting or a conversation about software and AI.',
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
    { text: ', хмарні\u00a0платформи й\u00a0створюю ' },
    { text: 'власні продукти', em: true },
    { text: '.' },
  ],
  heroAlt: 'Бетонні гвинтові сходи з видом на Адріатичне море',
  spec: [
    { term: 'Карʼєра', value: 'З 2006 року' },
    {
      term: 'Фокус',
      value:
        'Корпоративна архітектура, запуски продуктів одразу в кількох системах і розробка з AI',
    },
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
      text: 'Ведіть списки фільмів, серіалів, ігор і книжок, ставте оцінки, фіксуйте переглянуте й шукайте за описом того, що хочете знайти.',
      spec: ['Списки й журнал', 'Семантичний пошук', 'Вебзастосунок'],
      image: {
        ...IMAGES.allcheck,
        alt: 'Стос книжок у тканинних палітурках поруч із кінобобіною та скляною призмою на травертині',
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
        text: 'Збирайте образи з речей у своєму гардеробі й приміряйте їх на власних фото.',
        spec: ['Віртуальна примірка', 'Капсульний гардероб', 'AGPL-3.0'],
        image: {
          ...IMAGES.capsula,
          alt: 'Складений темний піджак, світла лляна сорочка й трикотажний светр на травертиновій лаві',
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
        id: 'routewise',
        index: '03',
        name: 'Routewise',
        status: 'Прототип',
        tone: 'private',
        category: 'Планування поїздок',
        text: 'Порівнює повний час і вартість поїздки Європою літаком, потягом чи авто, з урахуванням дороги до сусідніх аеропортів і назад.',
        spec: ['Час і вартість', 'Сусідні аеропорти', 'Літак, потяг, авто'],
        image: {
          ...IMAGES.routewise,
          alt: 'Різьблена рельєфна мапа Європи з травертину з дугами маршрутів',
        },
        href: URLS.routewiseGithub,
        ariaLabel: 'Routewise на GitHub',
      },
      {
        id: 'moneywave',
        index: '04',
        name: 'MoneyWave',
        status: 'Відкритий код',
        tone: 'source',
        category: 'Особисті фінанси',
        text: 'Зводить виписки з кількох банків і показує, куди йдуть гроші. Дані зберігаються зашифрованими локально на вашому пристрої.',
        spec: ['SQLCipher', 'Звіти витрат', 'MIT'],
        image: {
          ...IMAGES.moneywave,
          alt: 'Ступінчасті чорні, латунні й темно-зелені бруски поруч із металевим циліндром на травертині',
        },
        href: URLS.moneywaveGithub,
        ariaLabel: 'MoneyWave на GitHub',
      },
      {
        id: 'untagged',
        index: '05',
        name: 'Untagged',
        status: 'Ігрове демо',
        tone: 'private',
        category: 'Нуарна стелс-RPG',
        text: 'Ваше імʼя стерли з міського реєстру. Проберіться в систему міського стеження й виведіть її з ладу зсередини.',
        spec: ['Ізометрія 2D', 'Демо в браузері', 'EN / UA'],
        image: {
          ...IMAGES.untagged,
          alt: 'Архітектурний макет Токіо з піднятою латунною естакадою',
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
      {
        name: 'deus-agent-skills',
        note: 'вісім відкритих навичок для ревʼю коду, текстів, смаку в UI та архітектури',
        href: URLS.skills,
      },
    ],
  },
  experience: {
    label: 'Досвід',
    intro: [
      { text: 'Я написав про те, ' },
      {
        text: 'як підходжу до цієї ролі',
        href: '/uk/articles/architecture-beyond-the-diagram/',
      },
      { text: ', від перших вимог до продакшну.' },
    ],
    layersLabel: 'Чотири напрями досвіду',
    layersHeader: ['Напрям', 'На практиці'],
    layers: [
      {
        index: '01',
        title: 'Продуктова й бізнес-архітектура',
        text: 'Робота з продуктом, бізнесом, юристами й безпекою: визначення комерційних правил і перетворення їх на межі систем та моделі даних.',
      },
      {
        index: '02',
        title: 'Корпоративні системи й хмара',
        text: 'Оновлення понад 50 корпоративних застосунків в AWS, Azure та SaaS: міграції без простою, SSO й права доступу, інтеграції, швидкодія та витрати на хмару.',
      },
      {
        index: '03',
        title: 'Команди, контракти й запуски',
        text: 'Координація до восьми команд на складних запусках, узгодження API-контрактів, перевірка архітектурних припущень на реальних системах і менторство інженерів.',
      },
      {
        index: '04',
        title: 'ML, R&D та AI',
        text: 'Прототипи інструментів для розпізнавання документів і оцінка NLP-моделей ще до епохи LLM. Тепер розробка з AI-агентами й автоматизація перевірок архітектурних специфікацій і контрактів.',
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
    line: 'Для консультацій з архітектури або розмови про розробку й AI.',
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
