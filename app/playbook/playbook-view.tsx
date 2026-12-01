'use client';

/* oxlint-disable nextjs/no-html-link-for-pages -- static export: cross-page links are plain full-document loads */

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { SiteHeader } from '../site-header';
import { useActiveSection } from '../site-hooks';
import { LegacyLangRedirect } from '../site-interactions';
import { ROUTES } from '../site-metadata';
import {
  CHAPTER_IDS,
  RETIRED_SECTION_ALIASES,
  playbook,
  playbookStats,
  type Block,
  type Lang,
} from './playbook-content';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

/* ---------- Inline markup: **bold**, *italic*, `code`, [label](url) ---------- */

const INLINE =
  /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https:\/\/[^)\s]+\)|\*[^*\s][^*]*\*)/g;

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
      nodes.push(
        <a
          key={key}
          className="text-link"
          href={token.slice(split + 2, -1)}
          {...external}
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

function BlockView({ block }: { block: Block }) {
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
          {block.items.map((item) => (
            <li key={item}>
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
            className={`pb-table pb-table-${block.head.length}`}
            aria-label={block.label}
          >
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={cell} scope="row">
                        <Inline text={cell} />
                      </th>
                    ) : (
                      <td key={cell}>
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
          <p className="pb-snapshot-tag">{block.tag}</p>
          <p className="pb-snapshot-title">{block.title}</p>
          <p className="pb-snapshot-note">{block.note}</p>
          <dl className="pb-snapshot-grid">
            {block.items.map((item) => (
              <div key={item.model}>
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
          {(RETIRED_SECTION_ALIASES[block.id] ?? []).map((alias) => (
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
            <span>{block.title}</span>
          </h3>
          {block.blocks.map((child, i) => (
            <BlockView key={`${block.id}-${i}`} block={child} />
          ))}
        </section>
      );
  }
}

/* ---------- Page ---------- */

export function PlaybookView({ lang }: { lang: Lang }) {
  const content = playbook[lang];
  const stats = playbookStats(content);

  // The chapter being read; undefined while the hero is on screen.
  const current = useActiveSection(CHAPTER_IDS);
  const active = current ?? CHAPTER_IDS[0];
  const [progress, setProgress] = useState(0);
  const articleRef = useRef<HTMLElement>(null);
  const tocRef = useRef<HTMLOListElement>(null);

  // Reading progress across the article.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const article = articleRef.current;
      if (!article) return;
      const rect = article.getBoundingClientRect();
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
      {lang === 'en' ? (
        <LegacyLangRedirect target={ROUTES.playbook.uk} />
      ) : null}
      <a className="skip-link" href="#main">
        {content.skip}
      </a>
      <SiteHeader lang={lang} page="playbook" activeSection={current} />

      <main id="main">
        <section className="pb-hero frame" id="top" aria-labelledby="pb-title">
          <p className="eyebrow">{content.eyebrow}</p>
          <h1 id="pb-title" lang="en">
            {content.title}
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
              <dt>{content.spec.sources}</dt>
              <dd>{content.sourcesUnit(stats.sources)}</dd>
            </div>
            <div>
              <dt>{content.spec.revision}</dt>
              <dd>{content.revision}</dd>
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
                {(RETIRED_SECTION_ALIASES[chapter.id] ?? []).map((alias) => (
                  <span
                    key={alias}
                    id={alias}
                    className="pb-anchor-alias"
                    aria-hidden="true"
                  />
                ))}
                <h2 className="pb-h2" id={`${chapter.id}-title`}>
                  <span className="pb-h2-index">{chapter.index}</span>
                  <span>{chapter.title}</span>
                </h2>
                {chapter.blocks.map((block, i) => (
                  <BlockView key={`${chapter.id}-${i}`} block={block} />
                ))}
              </section>
            ))}
          </article>
        </div>
      </main>

      <div className="closing-band">
        <footer className="colophon frame">
          <span>{content.footer.owner}</span>
          <a className="text-link" href={ROUTES.home[lang]}>
            {content.footer.home}
          </a>
          <a className="text-link" href="#top">
            {content.footer.top} <span aria-hidden="true">↑</span>
          </a>
        </footer>
      </div>
    </>
  );
}
