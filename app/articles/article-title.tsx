import type { Lang } from '../site-metadata';
import type { ArticleEntry } from './articles-registry';

// Keep one-letter Ukrainian conjunctions and prepositions with the next word.
export function headingText(text: string) {
  return text.replace(/ ([авзійоу]) /gu, ' $1\u00a0');
}

export function ArticleTitleLink({
  article,
  lang,
}: {
  article: ArticleEntry;
  lang: Lang;
}) {
  const title = headingText(article.title[lang]);
  const lastWord = title.lastIndexOf(' ') + 1;

  return (
    <a href={article.route[lang]}>
      {title.slice(0, lastWord)}
      <span className="ar-title-end">
        {title.slice(lastWord)}
        <span className="ar-arrow" aria-hidden="true">
          →
        </span>
      </span>
    </a>
  );
}
