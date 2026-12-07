// The published articles, newest first. Adding an article means one entry
// here, its content module, and two route files (EN and UK) that render it.

import { articleRoute, type Lang, type LocalizedRoute } from '../site-metadata';
import { playbook, playbookStats } from './agentic-playbook-content';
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
      en: 'Why most AI-generated work docs get closed on sight, and the workflow that fixes them: structured interviews before drafting, separate model roles, and blind cross-family checks.',
      uk: 'Чому більшість AI-документів у командах закривають за кілька секунд, і який процес це виправляє: глибинне інтервʼю до чернетки, розділені ролі моделей і сліпа перевірка.',
    },
    description: {
      en: 'A practical workflow for AI-assisted work docs and articles: deep interviews before drafting, separate writer, editor, and review model roles, and blind cross-family benchmarks.',
      uk: 'Практичний процес роботи з AI-документами і статтями: глибинне інтервʼю до чернетки, розділені ролі автора, редактора й ревʼюера та сліпе оцінювання кількох родин моделей.',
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
      en: 'What actually changed how I work with coding agents: shared project memory, one skill registry, separate code review, and repeatable checks.',
      uk: 'Що справді змінило роботу з агентами: спільна памʼять проєктів, єдиний реєстр навичок, окреме ревʼю коду й перевірки, які можна повторити.',
    },
    description: {
      en: 'Practical notes on working with coding agents: shared project memory, one skill registry, model roles, independent review, and repeatable checks.',
      uk: 'Практичні нотатки про роботу з AI-агентами: спільна памʼять проєктів, єдиний реєстр навичок, ролі моделей, незалежне ревʼю й повторювані перевірки.',
    },
  },
];

export function getArticle(slug: string): ArticleEntry {
  const article = ARTICLES.find((entry) => entry.slug === slug);
  if (!article) throw new Error(`Unknown article: ${slug}`);
  return article;
}
