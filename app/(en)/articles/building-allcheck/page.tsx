import type { Metadata } from 'next';
import { getArticle } from '../../../articles/articles-registry';
import { BuildingAllcheckView } from '../../../articles/building-allcheck-view';
import { AlternateLocaleMeta, pageMetadata } from '../../../site-metadata';

const article = getArticle('building-allcheck');

export const metadata: Metadata = pageMetadata({
  route: article.route,
  lang: 'en',
  title: `${article.title.en} — Oleksii Gapchenko`,
  description: article.description.en,
  author: 'Oleksii Gapchenko',
  type: 'article',
});

export default function BuildingAllcheckPage() {
  return (
    <>
      <AlternateLocaleMeta lang="en" />
      <BuildingAllcheckView lang="en" />
    </>
  );
}
