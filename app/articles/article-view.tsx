'use client';

/* oxlint-disable nextjs/no-html-link-for-pages -- static export: cross-page links are plain full-document loads */

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { SiteFooter, SiteHeader } from '../site-header';
import { useActiveSection } from '../site-hooks';
import type { Lang } from './agentic-playbook-content';
import { AllcheckFigure, isAllcheckFigureId } from './allcheck-figures';
import {
  ArchitectureFigure,
  isArchitectureFigureId,
} from './architecture-figures';
import {
  articleStats,
  type ArticleBlock,
  type ArticleContent,
} from './article-content-types';
import { headingText } from './article-title';
import type { ArticleEntry } from './articles-registry';
import { BenchmarkFigure } from './benchmark-figures';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

const AI_DISCLOSURE: Record<Lang, string> = {
  en: 'This text was written with the help of AI.',
  uk: 'Цей текст написано за допомогою AI.',
};

/* ---------- Inline markup: **bold**, *italic*, `code`, [label](url) ---------- */

const INLINE =
  /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\((?:https:\/\/[^)\s]+|\/(?!\/)[^)\s]+)\)|\*[^*\s][^*]*\*)/g;

function Inline({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    const token = match[0];
    const at = match.index ?? 0;
    if (at > last) nodes.push(text.slice(last, at));
    const key = `${at}`;
    if (token.startsWith('**')) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('`')) {
      nodes.push(
        <code key={key} className="pb-code">
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('[')) {
      const split = token.indexOf('](');
      const href = token.slice(split + 2, -1);
      const isExternal = href.startsWith('https://');
      nodes.push(
        <a
          key={key}
          className="text-link"
          href={href}
          {...(isExternal ? external : {})}
        >
          {token.slice(1, split)}
        </a>,
      );
    } else {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    }
    last = at + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

/* ---------- Blocks ---------- */

function BlockView({
  block,
  lang,
  retiredAliases,
}: {
  block: ArticleBlock;
  lang: Lang;
  retiredAliases: Record<string, readonly string[]>;
}) {
  switch (block.kind) {
    case 'p':
      return (
        <p className="pb-p">
          <Inline text={block.text} />
        </p>
      );
    case 'ul':
    case 'ol': {
      const List = block.kind;
      return (
        <List className={`pb-list pb-${block.kind}`}>
          {block.items.map((item, idx) => (
            <li key={`${idx}-${item.slice(0, 32)}`}>
              <Inline text={item} />
            </li>
          ))}
        </List>
      );
    }
    case 'table':
      return (
        <section
          className="pb-table-wrap"
          aria-label={block.label}
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollable table frame must be keyboard reachable
          tabIndex={0}
        >
          <table
            className={`pb-table pb-table-${block.head.length}${block.variant === 'compare' ? ' pb-table-compare' : ''}`}
          >
            <thead>
              <tr>
                {block.head.map((cell, cIdx) => (
                  <th key={`${cIdx}-${cell}`} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rIdx) => (
                <tr key={`${rIdx}-${row[0]}`}>
                  {row.map((cell, cIdx) =>
                    cIdx === 0 && block.variant !== 'compare' ? (
                      <th key={`${cIdx}-${cell}`} scope="row">
                        <Inline text={cell} />
                      </th>
                    ) : (
                      <td key={`${cIdx}-${cell}`}>
                        <Inline text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      );
    case 'snapshot':
      return (
        <aside className="pb-snapshot" aria-label={block.title}>
          <p className="pb-snapshot-title">{headingText(block.title)}</p>
          <p className="pb-snapshot-note">{block.note}</p>
          <dl className="pb-snapshot-grid">
            {block.items.map((item, idx) => (
              <div key={`${idx}-${item.role}`}>
                <dt>{item.role}</dt>
                <dd>{item.model}</dd>
              </div>
            ))}
          </dl>
        </aside>
      );
    case 'section':
      return (
        <section
          className="pb-section"
          id={block.id}
          aria-labelledby={`${block.id}-title`}
        >
          {(retiredAliases[block.id] ?? []).map((alias) => (
            <span
              key={alias}
              id={alias}
              className="pb-anchor-alias"
              aria-hidden="true"
            />
          ))}
          <h3 className="pb-h3" id={`${block.id}-title`}>
            {block.index ? (
              <span className="pb-h3-index">{block.index}</span>
            ) : null}
            <span>{headingText(block.title)}</span>
          </h3>
          {block.blocks.map((child, i) => (
            <BlockView
              key={`${block.id}-${i}`}
              block={child}
              lang={lang}
              retiredAliases={retiredAliases}
            />
          ))}
        </section>
      );
    case 'callout':
      return (
        <aside className="pb-callout" aria-label={block.label}>
          <p className="pb-callout-label">{block.label}</p>
          <p className="pb-callout-text">
            <Inline text={block.text} />
          </p>
        </aside>
      );
    case 'figure':
      if (isArchitectureFigureId(block.id)) {
        return <ArchitectureFigure id={block.id} lang={lang} />;
      }
      return isAllcheckFigureId(block.id) ? (
        <AllcheckFigure id={block.id} lang={lang} />
      ) : (
        <BenchmarkFigure id={block.id} lang={lang} />
      );
  }
}

/* ---------- Page ---------- */

export type ArticleViewProps = {
  lang: Lang;
  article: ArticleEntry;
  content: ArticleContent;
  chapterIds: readonly string[];
  retiredAliases?: Record<string, readonly string[]>;
  thirdSpec?: { label: string; value: string };
};

export function ArticleView({
  lang,
  article,
  content,
  chapterIds,
  retiredAliases = {},
  thirdSpec,
}: ArticleViewProps) {
  const stats = articleStats(content);

  // The chapter being read; undefined while the hero is on screen.
  const current = useActiveSection(chapterIds);
  const active = current ?? chapterIds[0];
  const [progress, setProgress] = useState(0);
  const articleRef = useRef<HTMLElement>(null);
  const tocRef = useRef<HTMLOListElement>(null);

  // Reading progress across the article.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const articleEl = articleRef.current;
      if (!articleEl) return;
      const rect = articleEl.getBoundingClientRect();
      const span = rect.height - window.innerHeight * 0.6;
      const read = span > 0 ? -rect.top / span : 1;
      setProgress(Math.round(Math.min(1, Math.max(0, read)) * 100));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  // On the compact strip, keep the active chapter scrolled into view.
  useEffect(() => {
    const list = tocRef.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const link = list.querySelector<HTMLElement>(`[data-chapter="${active}"]`);
    if (!link) return;
    list.scrollTo({
      left: Math.max(0, link.offsetLeft - 16),
      behavior: 'smooth',
    });
  }, [active]);

  const progressStyle = { '--pb-progress': progress / 100 } as CSSProperties;

  return (
    <>
      <a className="skip-link" href="#main">
        {content.skip}
      </a>
      <SiteHeader lang={lang} section="articles" />

      <main id="main">
        <section className="pb-hero frame" id="top" aria-labelledby="pb-title">
          <h1 id="pb-title" lang={article.titleLang}>
            {headingText(content.title)}
          </h1>
          <dl className="spec-strip">
            <div>
              <dt>{content.spec.chapters}</dt>
              <dd>
                {String(stats.chapters).padStart(2, '0')} ·{' '}
                {content.chapters[0]?.index}–{content.chapters.at(-1)?.index}
              </dd>
            </div>
            <div>
              <dt>{content.spec.reading}</dt>
              <dd>
                {stats.minutes} {content.readingUnit}
              </dd>
            </div>
            <div>
              <dt>{thirdSpec ? thirdSpec.label : content.spec.sources}</dt>
              <dd>
                {thirdSpec
                  ? thirdSpec.value
                  : content.sourcesUnit(stats.sources)}
              </dd>
            </div>
            <div>
              <dt>{content.spec.published}</dt>
              <dd>
                <time dateTime={article.published}>{article.date[lang]}</time>
              </dd>
            </div>
          </dl>
        </section>

        <div className="pb-layout frame">
          <aside className="pb-rail" style={progressStyle}>
            <nav aria-label={content.contents} className="pb-toc-nav">
              <p className="pb-toc-label">{content.contents}</p>
              <ol className="pb-toc" ref={tocRef}>
                {content.chapters.map((chapter) => (
                  <li key={chapter.id}>
                    <a
                      href={`#${chapter.id}`}
                      data-chapter={chapter.id}
                      aria-current={active === chapter.id ? 'true' : undefined}
                    >
                      <span className="pb-toc-index">{chapter.index}</span>
                      <span className="pb-toc-text">{chapter.nav}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="pb-progress" aria-hidden="true">
              <span className="pb-progress-track">
                <span className="pb-progress-fill" />
              </span>
              <span className="pb-progress-value">
                {content.progress} {progress}%
              </span>
            </div>
          </aside>

          <article className="pb-article" ref={articleRef}>
            {content.chapters.map((chapter) => (
              <section
                key={chapter.id}
                id={chapter.id}
                className="pb-chapter"
                aria-labelledby={`${chapter.id}-title`}
              >
                {(retiredAliases[chapter.id] ?? []).map((alias) => (
                  <span
                    key={alias}
                    id={alias}
                    className="pb-anchor-alias"
                    aria-hidden="true"
                  />
                ))}
                <h2 className="pb-h2" id={`${chapter.id}-title`}>
                  <span className="pb-h2-index">{chapter.index}</span>
                  <span>{headingText(chapter.title)}</span>
                </h2>
                {chapter.blocks.map((block, i) => (
                  <BlockView
                    key={`${chapter.id}-${i}`}
                    block={block}
                    lang={lang}
                    retiredAliases={retiredAliases}
                  />
                ))}
              </section>
            ))}

            <p className="pb-ai-note">
              <em>{AI_DISCLOSURE[lang]}</em>
            </p>
          </article>
        </div>
      </main>

      <div className="closing-band">
        <SiteFooter lang={lang} route={article.route} />
      </div>
    </>
  );
}
