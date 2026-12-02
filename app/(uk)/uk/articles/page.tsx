import type { Metadata } from 'next';
import { ArticlesIndexView } from '../../../articles/articles-index-view';
import {
  AlternateLocaleMeta,
  pageMetadata,
  ROUTES,
} from '../../../site-metadata';

export const metadata: Metadata = pageMetadata({
  route: ROUTES.articles,
  lang: 'uk',
  title: 'Статті — Олексій Гапченко',
  description:
    'Есеї Олексія Гапченка про архітектуру ПЗ та агентну інженерію — з щоденної практики.',
  author: 'Олексій Гапченко',
  type: 'website',
});

export default function ArticlesPage() {
  return (
    <>
      <AlternateLocaleMeta lang="uk" />
      <ArticlesIndexView lang="uk" />
    </>
  );
}
