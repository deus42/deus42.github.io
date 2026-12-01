'use client';

/* oxlint-disable nextjs/no-html-link-for-pages -- static export: cross-page links are plain full-document loads */

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  CHAPTER_IDS,
  playbook,
  playbookStats,
  type Block,
  type Lang,
} from './playbook-content';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

/* ---------- Language store: the URL (?lang=uk) is the single source ---------- */

const LANG_EVENT = 'playbook:lang';

function subscribeLang(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  window.addEventListener(LANG_EVENT, onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    window.removeEventListener(LANG_EVENT, onChange);
  };
}

function readLang(): Lang {
  return new URLSearchParams(window.location.search).get('lang') === 'uk'
    ? 'uk'
    : 'en';
}

// Server and hydration render always use English, so markup never mismatches.
function serverLang(): Lang {
  return 'en';
}

function writeLang(next: Lang) {
  const url = new URL(window.location.href);
  if (next === 'uk') url.searchParams.set('lang', 'uk');
  else url.searchParams.delete('lang');
  window.history.replaceState(window.history.state, '', url);
  window.dispatchEvent(new Event(LANG_EVENT));
}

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
    case 'h4':
      return <h4 className="pb-h4">{block.text}</h4>;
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

export function PlaybookView() {
  const lang = useSyncExternalStore(subscribeLang, readLang, serverLang);
  const content = playbook[lang];
  const stats = playbookStats(content);

  const [active, setActive] = useState<string>(CHAPTER_IDS[0]);
  const [progress, setProgress] = useState(0);
  const articleRef = useRef<HTMLElement>(null);
  const tocRef = useRef<HTMLOListElement>(null);

  // Active chapter: the one crossing a reading band near the top of the viewport.
  useEffect(() => {
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          visible.set(entry.target.id, entry.isIntersecting);
        const current = CHAPTER_IDS.find((id) => visible.get(id));
        if (current) setActive(current);
      },
      { rootMargin: '-22% 0px -68% 0px' },
    );
    for (const id of CHAPTER_IDS) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  // Reading progress across the article, re-measured when the language changes.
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
  }, [lang]);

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
  }, [active, lang]);

  const progressStyle = { '--pb-progress': progress / 100 } as CSSProperties;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="frame header-inner pb-header-inner">
          <a className="wordmark" href="/">
            Oleksii Gapchenko
          </a>
          <nav aria-label="Main navigation" className="pb-header-nav">
            <a href="/#products">Products</a>
            <a href="/#experience">Experience</a>
            <a href="/playbook" aria-current="page">
              Playbook
            </a>
            <a href="/#contact">Contact</a>
          </nav>
          <fieldset className="lang-toggle">
            <legend className="visually-hidden">{content.languageLabel}</legend>
            <button
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => writeLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              aria-pressed={lang === 'uk'}
              onClick={() => writeLang('uk')}
            >
              UA
            </button>
          </fieldset>
        </div>
      </header>

      <main id="main" lang={lang}>
        <section className="pb-hero frame" id="top" aria-labelledby="pb-title">
          <p className="eyebrow">{content.eyebrow}</p>
          <h1 id="pb-title">{content.title}</h1>
          <p className="pb-lead">{content.lead}</p>
          <dl className="spec-strip">
            <div>
              <dt>{content.spec.chapters}</dt>
              <dd>
                {String(stats.chapters).padStart(2, '0')} · 00–
                {content.chapters.at(-1)?.index}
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
        <section
          className="chapter frame pb-closing"
          aria-labelledby="pb-closing-title"
          lang={lang}
        >
          <div className="chapter-rail">
            <h2 className="chapter-index" id="pb-closing-title">
              {content.closingLabel}
            </h2>
          </div>
          <div className="chapter-body">
            <p className="pb-closing-text">{content.closing}</p>
            <a className="text-link pb-home" href="/">
              <span aria-hidden="true">←</span> {content.home}
            </a>
          </div>
        </section>

        <footer className="colophon frame">
          <span>© 2026 Oleksii Gapchenko</span>
          <span>Croatia, EU</span>
          <a className="text-link" href="#top">
            Top <span aria-hidden="true">↑</span>
          </a>
        </footer>
      </div>
    </>
  );
}
