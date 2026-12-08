import type { Metadata } from 'next';
import { getArticle } from '../../../../articles/articles-registry';
import { BuildingAllcheckView } from '../../../../articles/building-allcheck-view';
import { AlternateLocaleMeta, pageMetadata } from '../../../../site-metadata';

const article = getArticle('building-allcheck');

export const metadata: Metadata = pageMetadata({
  route: article.route,
  lang: 'uk',
  title: `${article.title.uk} — Олексій Гапченко`,
  description: article.description.uk,
  author: 'Олексій Гапченко',
  type: 'article',
});

export default function BuildingAllcheckPage() {
  return (
    <>
      <AlternateLocaleMeta lang="uk" />
      <BuildingAllcheckView lang="uk" />
    </>
  );
}
