'use client';

import {
  CHAPTER_IDS,
  RETIRED_SECTION_ALIASES,
  playbook,
  type Lang,
} from './agentic-playbook-content';
import { ArticleView } from './article-view';
import { getArticle } from './articles-registry';

const ARTICLE = getArticle('agentic-playbook');

export function AgenticPlaybookView({ lang }: { lang: Lang }) {
  return (
    <ArticleView
      lang={lang}
      article={ARTICLE}
      content={playbook[lang]}
      chapterIds={CHAPTER_IDS}
      retiredAliases={RETIRED_SECTION_ALIASES}
    />
  );
}
