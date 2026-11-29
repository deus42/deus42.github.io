#!/usr/bin/env node
// Post-build smoke check for the static site. Usage: node scripts/verify-dist.mjs [dist-dir]
// Fails (exit 1) when the built entry point, landmarks, anchors, local assets or email markup are broken,
// or when anything under the dist directory is a symlink or resolves outside it (Pages dereferences links).
import { existsSync, lstatSync, readFileSync, readdirSync, realpathSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(process.argv[2] ?? join(root, 'dist', 'client'));
const failures = [];
const fail = message => failures.push(message);
const bail = message => {
  console.error(`verify-dist: FAIL ${message}`);
  process.exit(1);
};

if (!existsSync(dist)) bail(`${dist} does not exist`);
if (lstatSync(dist).isSymbolicLink()) bail(`${dist} is a symlink`);
const realDist = realpathSync(dist);
const inside = path => path === realDist || path.startsWith(realDist + sep);

// Every entry in the tree must be a real file or directory that stays inside the dist directory.
let entries = 0;
(function walk(directory) {
  for (const name of readdirSync(directory)) {
    const path = join(directory, name);
    const info = lstatSync(path);
    entries += 1;
    const shown = relative(dist, path);
    if (info.isSymbolicLink()) fail(`symlink in dist: ${shown}`);
    else if (!inside(realpathSync(path))) fail(`${shown} resolves outside dist`);
    else if (info.isDirectory()) walk(path);
    else if (!info.isFile()) fail(`unsupported file type in dist: ${shown}`);
  }
})(dist);

const indexPath = join(dist, 'index.html');
if (!existsSync(indexPath) || !lstatSync(indexPath).isFile() || statSync(indexPath).size === 0) {
  fail(`${indexPath} is missing or empty`);
  bail(failures.join('; '));
}

// --- Minimal, comment-aware HTML scanning -------------------------------------------------------
const decode = value => value
  .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
  .replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

// Drop comments and the raw bodies of <script>/<style> in a single left-to-right pass so
// comment markers inside a script/style string never swallow markup after </script>.
const source = readFileSync(indexPath, 'utf8').replace(
  /(<(script|style)\b[^>]*>)[\s\S]*?(<\/\2\s*>|$)|<!--[\s\S]*?(?:-->|$)/gi,
  (_, open, _tag, close) => (open ? `${open}${close ?? ''}` : ''),
);

const attributePattern = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
const tags = [];
for (const match of source.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g)) {
  const attributes = {};
  for (const attribute of match[3].matchAll(attributePattern)) {
    const name = attribute[1].toLowerCase();
    if (!(name in attributes)) attributes[name] = decode(attribute[2] ?? attribute[3] ?? attribute[4] ?? '');
  }
  tags.push({ name: match[2].toLowerCase(), closing: match[1] === '/', attributes, start: match.index, end: match.index + match[0].length });
}
const elements = tags.filter(tag => !tag.closing);
const find = (name, predicate = () => true) => elements.filter(tag => tag.name === name && predicate(tag.attributes));
const hasClass = (attributes, token) => (attributes.class ?? '').split(/\s+/).includes(token);
const textAfter = tag => {
  const close = tags.find(candidate => candidate.closing && candidate.name === tag.name && candidate.start >= tag.end);
  return decode(source.slice(tag.end, close ? close.start : tag.end).replace(/<[^>]*>/g, '')).trim();
};

// Document basics and landmarks.
if (!/^\s*<!doctype html>/i.test(source)) fail('index.html has no doctype');
if (!find('html', a => a.lang?.trim()).length) fail('<html> has no lang attribute');
const titleTag = find('title')[0];
const title = titleTag ? textAfter(titleTag) : '';
if (!title) fail('missing or empty <title>');
if (!find('meta', a => a.name?.toLowerCase() === 'description' && a.content?.trim()).length) fail('missing meta description');
if (!find('meta', a => a.name?.toLowerCase() === 'viewport').length) fail('missing viewport meta');
if (!find('header').length) fail('missing <header> landmark');
if (!find('nav', a => a['aria-label']?.trim()).length) fail('missing labelled <nav> landmark');
if (!find('main', a => a.id?.trim()).length) fail('missing <main id> landmark');
if (!find('footer').length) fail('missing <footer> landmark');
if (find('h1').length !== 1) fail('page must have exactly one <h1>');

// Every internal #anchor resolves to an id in the same document.
const ids = new Set(elements.map(tag => tag.attributes.id).filter(Boolean));
const anchors = new Set(find('a', a => a.href?.startsWith('#')).map(tag => tag.attributes.href.slice(1)));
for (const anchor of anchors) {
  if (!anchor) fail('empty href="#" link');
  else if (!ids.has(anchor)) fail(`anchor #${anchor} has no element with that id`);
}

// Every local href/src/srcset target resolves to a real, non-empty file inside the dist directory.
const references = new Set();
for (const tag of elements) {
  for (const key of ['href', 'src']) if (key in tag.attributes) references.add(tag.attributes[key]);
  if (tag.attributes.srcset) for (const part of tag.attributes.srcset.split(',')) references.add(part.trim().split(/\s+/)[0]);
}
let checkedAssets = 0;
for (const reference of references) {
  if (!reference.trim()) { fail('empty href/src attribute'); continue; }
  if (/^(?:#|[a-z][a-z0-9+.-]*:|\/\/)/i.test(reference)) continue; // anchors, mailto:, https:, data:, protocol-relative
  let path;
  try { path = decodeURIComponent(reference.split(/[?#]/)[0]); } catch { fail(`undecodable reference ${reference}`); continue; }
  const base = resolve(dist, '.' + (path.startsWith('/') ? path : '/' + path));
  if (base !== dist && !base.startsWith(dist + sep)) { fail(`${reference} escapes the dist directory`); continue; }
  const candidates = [base, join(base, 'index.html'), `${base}.html`];
  const file = candidates.find(candidate => existsSync(candidate) && statSync(candidate).isFile());
  checkedAssets += 1;
  if (!file || statSync(file).size === 0) fail(`local reference ${reference} does not resolve to a non-empty file`);
  else if (!inside(realpathSync(file))) fail(`local reference ${reference} resolves outside dist`);
}

// Email markup: valid mailto links with matching text, and a complete copy control.
const mailLinks = find('a', a => /^mailto:/i.test(a.href ?? ''));
if (!mailLinks.length) fail('no mailto link found');
for (const link of mailLinks) {
  const address = link.attributes.href.replace(/^mailto:/i, '').split('?')[0];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) fail(`invalid mailto address "${address}"`);
  if (textAfter(link).toLowerCase() !== address.toLowerCase()) fail(`mailto text for ${address} is empty or does not match the address`);
}
const copyBlocks = find('div', a => hasClass(a, 'email-contact'));
if (!copyBlocks.length) fail('missing email-contact copy block');
for (const block of copyBlocks) {
  let depth = 1;
  let blockEnd = source.length;
  for (const tag of tags.filter(candidate => candidate.name === 'div' && candidate.start >= block.end)) {
    depth += tag.closing ? -1 : 1;
    if (depth === 0) { blockEnd = tag.start; break; }
  }
  const inner = elements.filter(tag => tag.start >= block.end && tag.start < blockEnd);
  const within = (name, predicate = () => true) => inner.filter(tag => tag.name === name && predicate(tag.attributes));
  if (!within('a', a => hasClass(a, 'email-address') && /^mailto:[^@\s]+@/i.test(a.href ?? '')).length) fail('email-contact has no email-address mailto link');
  if (!within('button', a => hasClass(a, 'copy-button') && a['aria-label']?.trim()).length) fail('copy button is missing or has no aria-label');
  if (!within('output', a => a['aria-live'] === 'polite').length) fail('copy status <output aria-live> is missing');
  if (!within('svg').length) fail('copy button has no icon');
}

if (!existsSync(join(dist, '404.html'))) fail('404.html is missing');

if (failures.length) {
  console.error(`verify-dist: FAIL (${failures.length})`);
  for (const message of failures) console.error(`  - ${message}`);
  process.exit(1);
}
console.log(`verify-dist: OK title="${title}" entries=${entries} anchors=${anchors.size} localAssets=${checkedAssets} mailto=${mailLinks.length} copyBlocks=${copyBlocks.length}`);
