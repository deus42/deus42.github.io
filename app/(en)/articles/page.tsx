import type { Metadata } from 'next';
import { ArticlesIndexView } from '../../articles/articles-index-view';
import { AlternateLocaleMeta, pageMetadata, ROUTES } from '../../site-metadata';

export const metadata: Metadata = pageMetadata({
  route: ROUTES.articles,
  lang: 'en',
  title: 'Articles — Oleksii Gapchenko',
  description:
    'Essays by Oleksii Gapchenko on software architecture and agentic engineering, written from daily practice.',
  author: 'Oleksii Gapchenko',
  type: 'website',
});

export default function ArticlesPage() {
  return (
    <>
      <AlternateLocaleMeta lang="en" />
      <ArticlesIndexView lang="en" />
    </>
  );
}
