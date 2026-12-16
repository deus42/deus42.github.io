// Shared article content shape. It widens the Playbook block union so a
// figure slot can point at any article's plates, while every existing
// PlaybookContent stays assignable to ArticleContent unchanged.

import {
  playbookStats,
  type Block,
  type Chapter,
  type PlaybookContent,
} from './agentic-playbook-content';
import type { AllcheckFigureId } from './allcheck-figures';
import type { ArchitectureFigureId } from './architecture-figures';
import type { BenchmarkFigureId } from './benchmark-figures';

export type ArticleFigureId =
  | BenchmarkFigureId
  | AllcheckFigureId
  | ArchitectureFigureId;

export type ArticleBlock =
  | Exclude<Block, { kind: 'figure' } | { kind: 'section' }>
  | { kind: 'figure'; id: ArticleFigureId }
  | {
      kind: 'section';
      id: string;
      index?: string;
      title: string;
      blocks: ArticleBlock[];
    };

export type ArticleChapter = Omit<Chapter, 'blocks'> & {
  blocks: ArticleBlock[];
};

export type ArticleContent = Omit<PlaybookContent, 'chapters'> & {
  chapters: ArticleChapter[];
};

// Figures render no countable text, so dropping them keeps the word count
// identical while narrowing the blocks back to the Playbook union.
function withoutFigures(blocks: ArticleBlock[]): Block[] {
  return blocks.flatMap((block): Block[] => {
    if (block.kind === 'figure') return [];
    if (block.kind === 'section') {
      return [{ ...block, blocks: withoutFigures(block.blocks) }];
    }
    return [block];
  });
}

/** Chapter count, reading minutes and external sources for any article. */
export function articleStats(content: ArticleContent) {
  return playbookStats({
    ...content,
    chapters: content.chapters.map((chapter) => ({
      ...chapter,
      blocks: withoutFigures(chapter.blocks),
    })),
  });
}
