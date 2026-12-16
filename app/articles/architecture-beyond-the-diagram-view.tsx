'use client';

import type { Lang } from './agentic-playbook-content';
import {
  ARCHITECTURE_CHAPTER_IDS,
  ARCHITECTURE_THIRD_SPEC,
  architectureBeyondTheDiagramArticle,
} from './architecture-beyond-the-diagram-content';
import { ArticleView } from './article-view';
import { getArticle } from './articles-registry';

const ARTICLE = getArticle('architecture-beyond-the-diagram');

export function ArchitectureBeyondTheDiagramView({ lang }: { lang: Lang }) {
  return (
    <ArticleView
      lang={lang}
      article={ARTICLE}
      content={architectureBeyondTheDiagramArticle[lang]}
      chapterIds={ARCHITECTURE_CHAPTER_IDS}
      thirdSpec={ARCHITECTURE_THIRD_SPEC[lang]}
    />
  );
}
