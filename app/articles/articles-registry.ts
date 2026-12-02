// The published articles, newest first. Adding an article means one entry
// here, its content module, and two route files (EN and UK) that render it.

import { articleRoute, type Lang, type LocalizedRoute } from '../site-metadata';
import { playbook, playbookStats } from './agentic-playbook-content';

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
      en: 'Why my best weeks with agents came from the environment around the model rather than new releases: shared memory, one skill registry, model roles, verification, and the habits I still have to police.',
      uk: 'Чому мої найкращі тижні з агентами давали не нові релізи, а середовище навколо моделі: спільна памʼять, єдиний реєстр навичок, ролі моделей, перевірка й звички, які доводиться тримати на контролі.',
    },
    description: {
      en: 'An essay on agentic engineering from daily practice: the environment around the model, a shared second brain and skill registry, model roles, how work runs, context discipline, and personal habits.',
      uk: 'Есе про агентну інженерію з щоденної практики: середовище навколо моделі, спільний «другий мозок» і реєстр навичок, ролі моделей, як іде робота, дисципліна контексту й особисті звички.',
    },
  },
];

export function getArticle(slug: string): ArticleEntry {
  const article = ARTICLES.find((entry) => entry.slug === slug);
  if (!article) throw new Error(`Unknown article: ${slug}`);
  return article;
}
