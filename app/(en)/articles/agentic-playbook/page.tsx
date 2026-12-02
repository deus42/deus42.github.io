import type { Metadata } from 'next';
import { getArticle } from '../../../articles/articles-registry';
import { AgenticPlaybookView } from '../../../articles/agentic-playbook-view';
import { AlternateLocaleMeta, pageMetadata } from '../../../site-metadata';

const article = getArticle('agentic-playbook');

export const metadata: Metadata = pageMetadata({
  route: article.route,
  lang: 'en',
  title: 'Agentic Playbook — Oleksii Gapchenko',
  description: article.description.en,
  author: 'Oleksii Gapchenko',
  type: 'article',
});

export default function AgenticPlaybookPage() {
  return (
    <>
      <AlternateLocaleMeta lang="en" />
      <AgenticPlaybookView lang="en" />
    </>
  );
}
