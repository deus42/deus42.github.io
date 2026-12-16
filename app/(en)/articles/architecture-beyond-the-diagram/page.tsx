import type { Metadata } from 'next';
import { ArchitectureBeyondTheDiagramView } from '../../../articles/architecture-beyond-the-diagram-view';
import { getArticle } from '../../../articles/articles-registry';
import { AlternateLocaleMeta, pageMetadata } from '../../../site-metadata';

const article = getArticle('architecture-beyond-the-diagram');

export const metadata: Metadata = pageMetadata({
  route: article.route,
  lang: 'en',
  title: `${article.title.en} — Oleksii Gapchenko`,
  description: article.description.en,
  author: 'Oleksii Gapchenko',
  type: 'article',
});

export default function ArchitectureBeyondTheDiagramPage() {
  return (
    <>
      <AlternateLocaleMeta lang="en" />
      <ArchitectureBeyondTheDiagramView lang="en" />
    </>
  );
}
