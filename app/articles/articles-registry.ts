// The published articles, newest first. Adding an article means one entry
// here, its content module, and two route files (EN and UK) that render it.

import { articleRoute, type Lang, type LocalizedRoute } from '../site-metadata';
import { playbook, playbookStats } from './agentic-playbook-content';
import { architectureBeyondTheDiagramArticle } from './architecture-beyond-the-diagram-content';
import { articleStats } from './article-content-types';
import { buildingAllcheckArticle } from './building-allcheck-content';
import { technicalWritingWithAiArticle } from './technical-writing-with-ai-content';

export type ArticleEntry = {
  slug: string;
  number: string;
  /** ISO year-month for <time dateTime>. */
  published: string;
  route: LocalizedRoute;
  title: Record<Lang, string>;
  /** Language of the title itself, when it is not translated. */
  titleLang?: Lang;
  date: Record<Lang, string>;
  minutes: Record<Lang, number>;
  excerpt: Record<Lang, string>;
  /** Meta description for the article page. */
  description: Record<Lang, string>;
};

export const ARTICLES: readonly ArticleEntry[] = [
  {
    slug: 'architecture-beyond-the-diagram',
    number: '04',
    published: '2026-12',
    route: articleRoute('architecture-beyond-the-diagram'),
    title: {
      en: 'Architecture Beyond the Diagram',
      uk: 'Архітектура за межами діаграми',
    },
    date: { en: 'December 2026', uk: 'Грудень 2026' },
    minutes: {
      en: articleStats(architectureBeyondTheDiagramArticle.en).minutes,
      uk: articleStats(architectureBeyondTheDiagramArticle.uk).minutes,
    },
    excerpt: {
      en: 'How I work out which team owns a change, when we can drop an integration, and what I need to see before I sign off on a design.',
      uk: 'Як я зʼясовую, яка команда відповідає за зміну, коли від інтеграції можна відмовитися і що мені треба побачити, перш ніж погодити дизайн системи.',
    },
    description: {
      en: 'How I work with product and engineering teams to define business rules, verify what live systems support, and test API contracts before launch.',
      uk: 'Як я разом із продуктовими та інженерними командами визначаю бізнес-правила, перевіряю, що підтримують реальні системи, і тестую API-контракти перед запуском.',
    },
  },
  {
    slug: 'building-allcheck',
    number: '03',
    published: '2026-12',
    route: articleRoute('building-allcheck'),
    title: {
      en: 'Building and Running AllCheck',
      uk: 'Як я будую й тримаю AllCheck',
    },
    date: { en: 'December 2026', uk: 'Грудень 2026' },
    minutes: {
      en: articleStats(buildingAllcheckArticle.en).minutes,
      uk: articleStats(buildingAllcheckArticle.uk).minutes,
    },
    excerpt: {
      en: 'I wanted one library for films, series, books, and games. Seven months in, the people I most want to hear from are the ones who brought their history over and never came back.',
      uk: 'Я хотів одну бібліотеку для фільмів, серіалів, книжок та ігор. Минуло сім місяців, і найбільше мені хочеться почути тих, хто переніс у неї свою історію й більше не повернувся.',
    },
    description: {
      en: 'How I built AllCheck, run its catalog on a small VPS, and use six agents to help with production. What imports and return visits tell me about the open beta.',
      uk: 'Як я зробив AllCheck, як тримаю його каталог на малому VPS і як шість агентів допомагають мені з продом. Що імпорти й повторні візити кажуть мені про відкриту бету.',
    },
  },
  {
    slug: 'technical-writing-with-ai',
    number: '02',
    published: '2026-12',
    route: articleRoute('technical-writing-with-ai'),
    title: {
      en: 'Technical Writing with AI',
      uk: 'Technical Writing with AI',
    },
    titleLang: 'en',
    date: { en: 'December 2026', uk: 'Грудень 2026' },
    minutes: {
      en: playbookStats(technicalWritingWithAiArticle.en).minutes,
      uk: playbookStats(technicalWritingWithAiArticle.uk).minutes,
    },
    excerpt: {
      en: 'Why raw AI work docs get closed within seconds, and the workflow that fixes them: a structured interview before drafting, separate model roles, and cross-family review.',
      uk: 'Чому сирі AI-документи в командах закривають за кілька секунд, і який процес це виправляє: глибоке інтервʼю до чернетки, розділені ролі моделей і перевірка іншою родиною.',
    },
    description: {
      en: 'A practical workflow for AI-assisted technical docs and essays: a deep interview before drafting, separate writer, editor, and reviewer model roles, and blind cross-family benchmark data.',
      uk: 'Практичний процес роботи з AI-документами й есе: глибоке інтервʼю до чернетки, розділені ролі моделей автора, редактора й ревʼюера та дані сліпого бенчмарку.',
    },
  },
  {
    slug: 'agentic-playbook',
    number: '01',
    published: '2026-12',
    route: articleRoute('agentic-playbook'),
    title: { en: 'Agentic Playbook', uk: 'Agentic Playbook' },
    titleLang: 'en',
    date: { en: 'December 2026', uk: 'Грудень 2026' },
    minutes: {
      en: playbookStats(playbook.en).minutes,
      uk: playbookStats(playbook.uk).minutes,
    },
    excerpt: {
      en: 'What makes coding agents reliable in daily work: layered Markdown memory, one skill registry, interviews before code, screenshot UI gates, and cross-family review.',
      uk: 'Що робить AI-агентів для розробки надійними в щоденній роботі: шарова памʼять у Markdown, єдиний реєстр навичок, інтервʼю до коду, контроль UI за скриншотами й ревʼю іншою родиною.',
    },
    description: {
      en: 'Practical notes on the environment around coding agents: layered Markdown memory, a single skill registry, model roles, deep interviews, screenshot UI critique, cross-family review, and context hygiene.',
      uk: 'Практичні нотатки про середовище навколо AI-агентів для розробки: шарова памʼять у Markdown, єдиний реєстр навичок, ролі моделей, глибоке інтервʼю, критика UI за скриншотами, ревʼю іншою родиною й гігієна контексту.',
    },
  },
];

export function getArticle(slug: string): ArticleEntry {
  const article = ARTICLES.find((entry) => entry.slug === slug);
  if (!article) throw new Error(`Unknown article: ${slug}`);
  return article;
}
