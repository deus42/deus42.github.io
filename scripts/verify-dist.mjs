#!/usr/bin/env node
// Post-build smoke check for the static site. Usage: node scripts/verify-dist.mjs [dist-dir]
// Checks all twelve content routes (/, /uk/, /articles/, /uk/articles/,
// /articles/architecture-beyond-the-diagram/, /uk/articles/architecture-beyond-the-diagram/,
// /articles/building-allcheck/, /uk/articles/building-allcheck/, /articles/agentic-playbook/,
// /uk/articles/agentic-playbook/, /articles/technical-writing-with-ai/,
// /uk/articles/technical-writing-with-ai/) and the two retired-URL redirect pages (/playbook/, /uk/playbook/):
// fails (exit 1) when an entry point, <html lang>, canonical/hreflang/og:locale metadata, landmarks,
// anchors, local assets, (home routes) email markup or (redirect pages) the forward target are broken,
// when a `<name>.html` file sits next to a `<name>/` directory without index.html (GitHub Pages would
// redirect /name to /name/ and 404), or when anything under the dist directory is a symlink or
// resolves outside it (Pages dereferences links).
import {
  existsSync,
  lstatSync,
  readFileSync,
  readdirSync,
  realpathSync,
  statSync,
} from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(process.argv[2] ?? join(root, 'dist', 'client'));
const failures = [];
const fail = (message) => failures.push(message);
const bail = (message) => {
  console.error(`verify-dist: FAIL ${message}`);
  process.exit(1);
};

if (!existsSync(dist)) bail(`${dist} does not exist`);
if (lstatSync(dist).isSymbolicLink()) bail(`${dist} is a symlink`);
const realDist = realpathSync(dist);
const inside = (path) => path === realDist || path.startsWith(realDist + sep);

// Every entry in the tree must be a real file or directory that stays inside the dist directory,
// and no `<name>.html` may shadow a `<name>/` directory that has no index.html.
let entries = 0;
(function walk(directory) {
  const names = readdirSync(directory);
  for (const name of names) {
    const path = join(directory, name);
    const info = lstatSync(path);
    entries += 1;
    const shown = relative(dist, path);
    if (info.isSymbolicLink()) fail(`symlink in dist: ${shown}`);
    else if (!inside(realpathSync(path)))
      fail(`${shown} resolves outside dist`);
    else if (info.isDirectory()) {
      const dirIndex = join(path, 'index.html');
      if (
        names.includes(`${name}.html`) &&
        !(existsSync(dirIndex) && lstatSync(dirIndex).isFile())
      ) {
        fail(
          `${shown}.html collides with directory ${shown}/ that has no index.html file`,
        );
      }
      walk(path);
    } else if (!info.isFile()) fail(`unsupported file type in dist: ${shown}`);
  }
})(dist);

// Page routes to verify. The site is exported with `trailingSlash: true`, so every route must be a
// real `<route>/index.html` inside dist (root: index.html). `alternate` is the counterpart language route.
const SITE = 'https://deus42.github.io';
const OG_LOCALE = { en: 'en_US', uk: 'uk_UA' };
const pages = [
  { route: '/', lang: 'en', alternate: '/uk', email: true },
  { route: '/uk', lang: 'uk', alternate: '/', email: true },
  { route: '/articles', lang: 'en', alternate: '/uk/articles', email: false },
  { route: '/uk/articles', lang: 'uk', alternate: '/articles', email: false },
  {
    route: '/articles/architecture-beyond-the-diagram',
    lang: 'en',
    alternate: '/uk/articles/architecture-beyond-the-diagram',
    email: false,
  },
  {
    route: '/uk/articles/architecture-beyond-the-diagram',
    lang: 'uk',
    alternate: '/articles/architecture-beyond-the-diagram',
    email: false,
  },
  {
    route: '/articles/building-allcheck',
    lang: 'en',
    alternate: '/uk/articles/building-allcheck',
    email: false,
  },
  {
    route: '/uk/articles/building-allcheck',
    lang: 'uk',
    alternate: '/articles/building-allcheck',
    email: false,
  },
  {
    route: '/articles/agentic-playbook',
    lang: 'en',
    alternate: '/uk/articles/agentic-playbook',
    email: false,
  },
  {
    route: '/uk/articles/agentic-playbook',
    lang: 'uk',
    alternate: '/articles/agentic-playbook',
    email: false,
  },
  {
    route: '/articles/technical-writing-with-ai',
    lang: 'en',
    alternate: '/uk/articles/technical-writing-with-ai',
    email: false,
  },
  {
    route: '/uk/articles/technical-writing-with-ai',
    lang: 'uk',
    alternate: '/articles/technical-writing-with-ai',
    email: false,
  },
];
// Retired URLs kept as static forwards so old links never 404.
const redirects = [
  { route: '/playbook', lang: 'en', target: '/articles/agentic-playbook/' },
  {
    route: '/uk/playbook',
    lang: 'uk',
    target: '/uk/articles/agentic-playbook/',
  },
];
const withSlash = (route) => (route.endsWith('/') ? route : `${route}/`);
const externalSiblingPrefixes = ['/the-getaway/'];
const isExternalSibling = (pathname) =>
  externalSiblingPrefixes.some(
    (prefix) => pathname === prefix.slice(0, -1) || pathname.startsWith(prefix),
  );
const resolvePage = (route) => {
  const base = resolve(
    dist,
    '.' + (route.startsWith('/') ? route : '/' + route),
  );
  if (base !== dist && !base.startsWith(dist + sep)) return undefined;
  const index = join(base, 'index.html');
  return existsSync(index) &&
    lstatSync(index).isFile() &&
    inside(realpathSync(index))
    ? index
    : undefined;
};

// --- Minimal, comment-aware HTML scanning -------------------------------------------------------
const decode = (value) =>
  value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCodePoint(parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const attributePattern =
  /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

const parsedHtmlCache = new Map();
function parseHtml(filePath) {
  const key = realpathSync(filePath);
  const cached = parsedHtmlCache.get(key);
  if (cached) return cached;

  // Drop comments and the raw bodies of <script>/<style> in a single left-to-right pass so
  // comment markers inside a script/style string never swallow markup after </script>.
  const source = readFileSync(filePath, 'utf8').replace(
    /(<(script|style)\b[^>]*>)[\s\S]*?(<\/\2\s*>|$)|<!--[\s\S]*?(?:-->|$)/gi,
    (_, open, _tag, close) => (open ? `${open}${close ?? ''}` : ''),
  );

  const rawTags = [];
  for (const match of source.matchAll(
    /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g,
  )) {
    const attributes = {};
    for (const attribute of match[3].matchAll(attributePattern)) {
      const name = attribute[1].toLowerCase();
      if (!(name in attributes))
        attributes[name] = decode(
          attribute[2] ?? attribute[3] ?? attribute[4] ?? '',
        );
    }
    rawTags.push({
      name: match[2].toLowerCase(),
      closing: match[1] === '/',
      attributes,
      start: match.index,
      end: match.index + match[0].length,
    });
  }
  // Ignore inert markup inside <template>, including arbitrarily nested <template> elements.
  const tags = [];
  let templateDepth = 0;
  for (const tag of rawTags) {
    if (tag.name === 'template') {
      if (!tag.closing) templateDepth += 1;
      else if (templateDepth > 0) templateDepth -= 1;
      continue;
    }
    if (templateDepth === 0) tags.push(tag);
  }
  const elements = tags.filter((tag) => !tag.closing);
  const headOpen = tags.find((tag) => !tag.closing && tag.name === 'head');
  const headClose = headOpen
    ? tags.find(
        (tag) =>
          tag.closing && tag.name === 'head' && tag.start >= headOpen.end,
      )
    : undefined;
  const headElements =
    headOpen && headClose
      ? elements.filter(
          (tag) => tag.start >= headOpen.end && tag.end <= headClose.start,
        )
      : [];
  const ids = new Set(elements.map((tag) => tag.attributes.id).filter(Boolean));
  const parsed = {
    source,
    tags,
    elements,
    headElements,
    hasHead: Boolean(headOpen && headClose),
    ids,
  };
  parsedHtmlCache.set(key, parsed);
  return parsed;
}

let checkedAssets = 0;
const summaries = [];

function verifyPage({ route, lang, alternate, email }) {
  const pagePath = resolvePage(route);
  const label = relative(dist, pagePath ?? join(dist, route, 'index.html'));
  const failPage = (message) => fail(`${label}: ${message}`);
  if (!pagePath || statSync(pagePath).size === 0) {
    failPage(`route ${route} has no non-empty ${label}`);
    return;
  }

  const { source, tags, elements, headElements, hasHead, ids } =
    parseHtml(pagePath);
  const find = (name, predicate = () => true) =>
    elements.filter((tag) => tag.name === name && predicate(tag.attributes));
  const findHead = (name, predicate = () => true) =>
    headElements.filter(
      (tag) => tag.name === name && predicate(tag.attributes),
    );
  const hasClass = (attributes, token) =>
    (attributes.class ?? '').split(/\s+/).includes(token);
  const textAfter = (tag) => {
    const close = tags.find(
      (candidate) =>
        candidate.closing &&
        candidate.name === tag.name &&
        candidate.start >= tag.end,
    );
    return decode(
      source
        .slice(tag.end, close ? close.start : tag.end)
        .replace(/<[^>]*>/g, ''),
    ).trim();
  };

  // Document basics and landmarks.
  if (!/^\s*<!doctype html>/i.test(source)) failPage('no doctype');
  if (!hasHead) failPage('missing <head> element');
  const htmlLang = find('html')[0]?.attributes.lang?.trim();
  if (htmlLang !== lang)
    failPage(`<html lang="${htmlLang ?? ''}"> should be lang="${lang}"`);
  const titleTag = findHead('title')[0];
  const title = titleTag ? textAfter(titleTag) : '';
  if (!title) failPage('missing or empty <title>');
  if (
    !findHead(
      'meta',
      (a) => a.name?.toLowerCase() === 'description' && a.content?.trim(),
    ).length
  )
    failPage('missing meta description');
  if (!findHead('meta', (a) => a.name?.toLowerCase() === 'viewport').length)
    failPage('missing viewport meta');
  if (!find('header').length) failPage('missing <header> landmark');
  if (!find('nav', (a) => a['aria-label']?.trim()).length)
    failPage('missing labelled <nav> landmark');
  if (!find('main', (a) => a.id?.trim()).length)
    failPage('missing <main id> landmark');
  if (!find('footer').length) failPage('missing <footer> landmark');
  if (find('h1').length !== 1) failPage('page must have exactly one <h1>');

  // Language metadata: canonical, hreflang alternates, and Open Graph locales inside <head>.
  const self = `${SITE}${withSlash(route)}`;
  const other = `${SITE}${withSlash(alternate)}`;
  const english = lang === 'en' ? self : other;
  const linkHref = (rel, hreflang) =>
    findHead(
      'link',
      (a) =>
        a.rel === rel && (hreflang === undefined || a.hreflang === hreflang),
    ).map((tag) => tag.attributes.href);
  const expectOne = (what, values, expected) => {
    if (values.length !== 1 || values[0] !== expected)
      failPage(`${what} is [${values.join(', ')}], expected ${expected}`);
  };
  expectOne('canonical', linkHref('canonical'), self);
  expectOne('hreflang="en"', linkHref('alternate', 'en'), english);
  expectOne(
    'hreflang="uk"',
    linkHref('alternate', 'uk'),
    lang === 'uk' ? self : other,
  );
  expectOne(
    'hreflang="x-default"',
    linkHref('alternate', 'x-default'),
    english,
  );
  const metaContent = (property) =>
    findHead('meta', (a) => a.property === property).map(
      (tag) => tag.attributes.content,
    );
  expectOne('og:locale', metaContent('og:locale'), OG_LOCALE[lang]);
  expectOne(
    'og:locale:alternate',
    metaContent('og:locale:alternate'),
    OG_LOCALE[lang === 'en' ? 'uk' : 'en'],
  );
  expectOne('og:url', metaContent('og:url'), self);

  // Every internal #anchor resolves to an id in the same document.
  const anchors = new Set(
    find('a', (a) => a.href?.startsWith('#')).map((tag) =>
      tag.attributes.href.slice(1),
    ),
  );
  for (const anchor of anchors) {
    if (!anchor) failPage('empty href="#" link');
    else if (!ids.has(anchor))
      failPage(`anchor #${anchor} has no element with that id`);
  }

  // Every local href/src/srcset target (resolved against the containing page URL) and every
  // same-site absolute link to a route covered by this export resolves to a real, non-empty file
  // inside dist, and any #fragment resolves to an id in the target HTML file.
  const references = new Set();
  for (const tag of elements) {
    for (const key of ['href', 'src'])
      if (key in tag.attributes) references.add(tag.attributes[key]);
    if (tag.attributes.srcset)
      for (const part of tag.attributes.srcset.split(','))
        references.add(part.trim().split(/\s+/)[0]);
  }
  let pageAssets = 0;
  for (const reference of references) {
    if (!reference.trim()) {
      failPage('empty href/src attribute');
      continue;
    }
    if (reference.startsWith('#')) continue; // same-page anchors already checked above
    if (/^[a-z][a-z0-9+.-]*:/i.test(reference) && !/^https?:/i.test(reference))
      continue; // mailto:, data:, etc.
    const isAbsolute = /^(?:https?:)?\/\//i.test(reference);
    let url;
    try {
      url = new URL(reference, self);
    } catch {
      failPage(`unparseable reference ${reference}`);
      continue;
    }
    if (url.origin !== SITE) continue; // external origin
    let path;
    try {
      path = decodeURIComponent(url.pathname);
    } catch {
      failPage(`undecodable reference ${reference}`);
      continue;
    }
    // Separate GitHub Pages project sites under the same origin (e.g., /the-getaway/) are outside this export.
    if (isAbsolute && isExternalSibling(path)) continue;
    const base = resolve(
      dist,
      '.' + (path.startsWith('/') ? path : '/' + path),
    );
    if (base !== dist && !base.startsWith(dist + sep)) {
      failPage(`${reference} escapes the dist directory`);
      continue;
    }
    const candidates =
      base === dist
        ? [join(dist, 'index.html')]
        : [
            base,
            join(base, 'index.html'),
            `${base.replace(/[\\/]$/, '')}.html`,
          ];
    const file = candidates.find(
      (candidate) => existsSync(candidate) && statSync(candidate).isFile(),
    );
    pageAssets += 1;
    if (!file || statSync(file).size === 0) {
      failPage(
        `local reference ${reference} does not resolve to a non-empty file`,
      );
      continue;
    }
    if (!inside(realpathSync(file))) {
      failPage(`local reference ${reference} resolves outside dist`);
      continue;
    }
    const rawFragment = reference.includes('#')
      ? reference.slice(reference.indexOf('#') + 1)
      : null;
    if (rawFragment !== null) {
      let fragment;
      try {
        fragment = decodeURIComponent(rawFragment);
      } catch {
        failPage(`undecodable fragment in ${reference}`);
        continue;
      }
      if (!fragment) {
        failPage(`local reference ${reference} has an empty fragment`);
      } else if (/\.html?$/i.test(file)) {
        const target = parseHtml(file);
        if (!target.ids.has(fragment)) {
          failPage(
            `local reference ${reference} targets missing id "#${fragment}" in ${relative(dist, file)}`,
          );
        }
      }
    }
  }
  checkedAssets += pageAssets;

  const summary = {
    label,
    lang: htmlLang,
    title,
    anchors: anchors.size,
    localAssets: pageAssets,
  };

  // Email markup (home): valid mailto links with matching text, and a complete copy control.
  if (email) {
    const mailLinks = find('a', (a) => /^mailto:/i.test(a.href ?? ''));
    if (!mailLinks.length) failPage('no mailto link found');
    for (const link of mailLinks) {
      const address = link.attributes.href
        .replace(/^mailto:/i, '')
        .split('?')[0];
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address))
        failPage(`invalid mailto address "${address}"`);
      if (textAfter(link).toLowerCase() !== address.toLowerCase())
        failPage(
          `mailto text for ${address} is empty or does not match the address`,
        );
    }
    const copyBlocks = find('div', (a) => hasClass(a, 'email-contact'));
    if (!copyBlocks.length) failPage('missing email-contact copy block');
    for (const block of copyBlocks) {
      let depth = 1;
      let blockEnd = source.length;
      for (const tag of tags.filter(
        (candidate) => candidate.name === 'div' && candidate.start >= block.end,
      )) {
        depth += tag.closing ? -1 : 1;
        if (depth === 0) {
          blockEnd = tag.start;
          break;
        }
      }
      const inner = elements.filter(
        (tag) => tag.start >= block.end && tag.start < blockEnd,
      );
      const within = (name, predicate = () => true) =>
        inner.filter((tag) => tag.name === name && predicate(tag.attributes));
      if (
        !within(
          'a',
          (a) =>
            hasClass(a, 'email-address') &&
            /^mailto:[^@\s]+@/i.test(a.href ?? ''),
        ).length
      )
        failPage('email-contact has no email-address mailto link');
      if (
        !within(
          'button',
          (a) => hasClass(a, 'copy-button') && a['aria-label']?.trim(),
        ).length
      )
        failPage('copy button is missing or has no aria-label');
      if (!within('output', (a) => a['aria-live'] === 'polite').length)
        failPage('copy status <output aria-live> is missing');
      if (!within('svg').length) failPage('copy button has no icon');
    }
    summary.mailto = mailLinks.length;
    summary.copyBlocks = copyBlocks.length;
  }
  summaries.push(summary);
}

for (const page of pages) verifyPage(page);

// Redirect pages: real, non-empty, not indexed, canonical to the target, with a no-script refresh and
// a visible fallback link to a target that is itself one of the verified content pages.
function verifyRedirect({ route, lang, target }) {
  const pagePath = resolvePage(route);
  const label = relative(dist, pagePath ?? join(dist, route, 'index.html'));
  const failPage = (message) => fail(`${label}: ${message}`);
  if (!pagePath || statSync(pagePath).size === 0) {
    failPage(`redirect ${route} has no non-empty ${label}`);
    return;
  }
  if (!pages.some((page) => withSlash(page.route) === target))
    failPage(`target ${target} is not a verified content route`);
  const { source, elements, headElements, hasHead } = parseHtml(pagePath);
  if (!/^\s*<!doctype html>/i.test(source)) failPage('no doctype');
  if (!hasHead) failPage('missing <head> element');
  const htmlLang = elements
    .find((tag) => tag.name === 'html')
    ?.attributes.lang?.trim();
  if (htmlLang !== lang)
    failPage(`<html lang="${htmlLang ?? ''}"> should be lang="${lang}"`);
  const canonical = headElements
    .filter((tag) => tag.name === 'link' && tag.attributes.rel === 'canonical')
    .map((tag) => tag.attributes.href);
  if (canonical.length !== 1 || canonical[0] !== `${SITE}${target}`)
    failPage(
      `canonical is [${canonical.join(', ')}], expected ${SITE}${target}`,
    );
  if (
    !headElements.some(
      (tag) =>
        tag.name === 'meta' &&
        tag.attributes.name === 'robots' &&
        /noindex/.test(tag.attributes.content ?? ''),
    )
  )
    failPage('missing robots noindex');
  const refresh = elements.filter(
    (tag) =>
      tag.name === 'meta' &&
      tag.attributes['http-equiv']?.toLowerCase() === 'refresh',
  );
  if (
    refresh.length !== 1 ||
    refresh[0].attributes.content !== `0;url=${target}`
  )
    failPage(`refresh meta should be exactly one "0;url=${target}"`);
  if (
    !elements.some((tag) => tag.name === 'a' && tag.attributes.href === target)
  )
    failPage(`no visible fallback link to ${target}`);
  if (!resolvePage(target))
    failPage(`target ${target} does not resolve to a page in dist`);
  summaries.push({
    label,
    lang: htmlLang,
    title: `→ ${target}`,
    anchors: 0,
    localAssets: 0,
  });
}

for (const redirect of redirects) verifyRedirect(redirect);

const notFound = join(dist, '404.html');
if (!existsSync(notFound) || statSync(notFound).size === 0)
  fail('404.html is missing or empty');
else if (!/<html\b[^>]*\blang="[a-z]+"/i.test(readFileSync(notFound, 'utf8')))
  fail('404.html has no <html lang>');

if (failures.length) {
  console.error(`verify-dist: FAIL (${failures.length})`);
  for (const message of failures) console.error(`  - ${message}`);
  process.exit(1);
}
const describe = ({
  label,
  lang,
  title,
  anchors,
  localAssets,
  mailto,
  copyBlocks,
}) =>
  [
    `${label} lang=${lang} title="${title}"`,
    `anchors=${anchors}`,
    `localAssets=${localAssets}`,
    mailto === undefined ? '' : `mailto=${mailto} copyBlocks=${copyBlocks}`,
  ]
    .filter(Boolean)
    .join(' ');
console.log(
  `verify-dist: OK pages=${summaries.length} entries=${entries} localAssets=${checkedAssets}`,
);
for (const summary of summaries) console.log(`  - ${describe(summary)}`);
