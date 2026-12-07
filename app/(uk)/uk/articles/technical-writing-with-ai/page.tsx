import type { Metadata } from 'next';
import { getArticle } from '../../../../articles/articles-registry';
import { TechnicalWritingWithAiView } from '../../../../articles/technical-writing-with-ai-view';
import { AlternateLocaleMeta, pageMetadata } from '../../../../site-metadata';

const article = getArticle('technical-writing-with-ai');

export const metadata: Metadata = pageMetadata({
  route: article.route,
  lang: 'uk',
  title: `${article.title.uk} — Олексій Гапченко`,
  description: article.description.uk,
  author: 'Олексій Гапченко',
  type: 'article',
});

export default function TechnicalWritingWithAiPage() {
  return (
    <>
      <AlternateLocaleMeta lang="uk" />
      <TechnicalWritingWithAiView lang="uk" />
    </>
  );
}
