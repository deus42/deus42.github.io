import type { Metadata } from 'next';
import { ArchitectureBeyondTheDiagramView } from '../../../../articles/architecture-beyond-the-diagram-view';
import { getArticle } from '../../../../articles/articles-registry';
import { AlternateLocaleMeta, pageMetadata } from '../../../../site-metadata';

const article = getArticle('architecture-beyond-the-diagram');

export const metadata: Metadata = pageMetadata({
  route: article.route,
  lang: 'uk',
  title: `${article.title.uk} — Олексій Гапченко`,
  description: article.description.uk,
  author: 'Олексій Гапченко',
  type: 'article',
});

export default function ArchitectureBeyondTheDiagramPage() {
  return (
    <>
      <AlternateLocaleMeta lang="uk" />
      <ArchitectureBeyondTheDiagramView lang="uk" />
    </>
  );
}
