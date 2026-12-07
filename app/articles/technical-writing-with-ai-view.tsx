'use client';

import type { Lang } from './agentic-playbook-content';
import { ArticleView } from './article-view';
import { getArticle } from './articles-registry';
import {
  WRITING_CHAPTER_IDS,
  WRITING_THIRD_SPEC,
  technicalWritingWithAiArticle,
} from './technical-writing-with-ai-content';

const ARTICLE = getArticle('technical-writing-with-ai');

export function TechnicalWritingWithAiView({ lang }: { lang: Lang }) {
  return (
    <ArticleView
      lang={lang}
      article={ARTICLE}
      content={technicalWritingWithAiArticle[lang]}
      chapterIds={WRITING_CHAPTER_IDS}
      thirdSpec={WRITING_THIRD_SPEC[lang]}
    />
  );
}
