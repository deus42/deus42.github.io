import type { Metadata } from 'next';
import { getArticle } from '../../../../articles/articles-registry';
import { AgenticPlaybookView } from '../../../../articles/agentic-playbook-view';
import { AlternateLocaleMeta, pageMetadata } from '../../../../site-metadata';

const article = getArticle('agentic-playbook');

export const metadata: Metadata = pageMetadata({
  route: article.route,
  lang: 'uk',
  title: 'Agentic Playbook — Олексій Гапченко',
  description: article.description.uk,
  author: 'Олексій Гапченко',
  type: 'article',
});

export default function AgenticPlaybookPage() {
  return (
    <>
      <AlternateLocaleMeta lang="uk" />
      <AgenticPlaybookView lang="uk" />
    </>
  );
}
