import type { Metadata } from 'next';
import { getArticle } from '../../../articles/articles-registry';
import { TechnicalWritingWithAiView } from '../../../articles/technical-writing-with-ai-view';
import { AlternateLocaleMeta, pageMetadata } from '../../../site-metadata';

const article = getArticle('technical-writing-with-ai');

export const metadata: Metadata = pageMetadata({
  route: article.route,
  lang: 'en',
  title: `${article.title.en} — Oleksii Gapchenko`,
  description: article.description.en,
  author: 'Oleksii Gapchenko',
  type: 'article',
});

export default function TechnicalWritingWithAiPage() {
  return (
    <>
      <AlternateLocaleMeta lang="en" />
      <TechnicalWritingWithAiView lang="en" />
    </>
  );
}
