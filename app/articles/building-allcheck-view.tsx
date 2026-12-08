'use client';

import type { Lang } from './agentic-playbook-content';
import { ArticleView } from './article-view';
import { getArticle } from './articles-registry';
import {
  ALLCHECK_CHAPTER_IDS,
  ALLCHECK_THIRD_SPEC,
  buildingAllcheckArticle,
} from './building-allcheck-content';

const ARTICLE = getArticle('building-allcheck');

export function BuildingAllcheckView({ lang }: { lang: Lang }) {
  return (
    <ArticleView
      lang={lang}
      article={ARTICLE}
      content={buildingAllcheckArticle[lang]}
      chapterIds={ALLCHECK_CHAPTER_IDS}
      thirdSpec={ALLCHECK_THIRD_SPEC[lang]}
    />
  );
}
