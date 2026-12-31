import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT_DIR, loadAllSiteData } from '../lib/content-loader.mjs';
import { parseMarkdownDocument } from '../lib/markdown.mjs';
import { siteBase, renderCatalogPage, renderReaderPage } from '../lib/templates.mjs';

const root = path.join(ROOT_DIR, 'dist');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const pages = new Map();
const base = siteBase();
const origin = 'https://orbit.invalid';
const data = loadAllSiteData();
for (const file of fs.readdirSync(root, { recursive: true })) {
  if (!/(?:^|\/)index\.html$/.test(file)) continue;
  const route = '/' + file.replace(/index\.html$/, '');
  const html = read(file);
  pages.set(route, html);
  assert(!/Orbit Pro\b|pro-modal|pro-gate-card|paid-door|founder-pro-toggle|npx orbit-ai\b/.test(html), route);
  const payload = html.match(/window\.__VAULT_MAP__=(.*?);<\/script>/)?.[1];
  const prompts = payload && JSON.parse(payload);
  for (const [, id] of html.matchAll(/data-(?:ai-copy|ai-open|vault-pick)="([^"]+)"/g)) {
    assert(prompts?.[id]?.text, `${route} missing prompt ${id}`);
    assert(prompts[id].sections.every(s => typeof s.body === 'string'), `${route} malformed prompt ${id}`);
  }
}
function checkLink(href) {
  const url = new URL(href, origin);
  assert(url.pathname.startsWith(base + '/'), href);
  const route = url.pathname.slice(base.length).replace(/\/?$/, '/');
  if (route.split('/').at(-2)?.includes('.')) return;
  assert(pages.has(route), href);
  if (url.hash) assert(pages.get(route).includes(`id="${url.hash.slice(1)}"`), href);
}
for (const html of pages.values()) {
  for (const [, href] of html.matchAll(/href="(\/[^/"][^"]*|\/)"/g)) checkLink(href);
}
const search = JSON.parse(read('site-data.js').trim().replace(/^window\.__SEARCH_INDEX__=/, '').replace(/;$/, ''));
for (const item of search) checkLink(item.href);
const vault = JSON.parse(read('vault.json'));
assert.equal(vault.originals.length, data.originals.length);
for (const a of vault.originals) {
  checkLink(a.href);
  assert(pages.get('/originals/').includes(`href="${a.href}"`), a.slug);
}
for (const [, href] of read('llms.txt').matchAll(/\]\((\/[^)]+)\)/g)) {
  if (href.endsWith('/')) checkLink(href);
  else assert(href.startsWith(base + '/') && read(href.slice(base.length)), href);
}
const draft = parseMarkdownDocument('---\nkind: original\nslug: sample-note\ntitle: Sample\n---\nBefore\n\n<!-- PRO_CUT -->\n\nAfter\n', 'sample.md');
assert.equal(draft.portal, 'journal');
const fixture = { ...data, originals: [draft] };
assert(renderCatalogPage(fixture).includes('/read/sample-note/'));
const reader = renderReaderPage(fixture, draft);
assert(reader.includes('Before') && reader.includes('After') && reader.includes('原创沉淀'));
console.log(`Checked ${pages.size} pages, ${search.length} search links and ${vault.originals.length} originals.`);

// Atlas, legacy drafts and public graph links remain valid under a Pages prefix.
const home = pages.get('/');
assert(!home.includes('id="ws-note"'));
assert(pages.get('/drafts/').includes('id="ws-note"'));
assert.equal([...home.matchAll(/data-planet="/g)].length,6);
for (const [, id] of home.matchAll(/data-planet="([^"]+)"/g)) {
  assert(home.includes(`id="panel-${id}"`));
  assert(pages.has(`/${id}/`));
}
const topics = new Set([...pages.get('/originals/').matchAll(/data-topic="([^"]*)"/g)].map(match=>match[1]));
for (const {href} of search) {
  const topic = new URL(href,origin).searchParams.get('topic');
  if (topic) assert(topics.has(topic),href);
}
for (const q of vault.questions) {
  checkLink(q.href);
  for (const slug of q.relatedSlugs) {
    const page = pages.get(`/read/${slug}/`);
    assert(page?.includes(`href="${q.href}"`), `Missing question backlink on ${slug}`);
  }
}
assert(pages.get('/lab/').includes('id="hierarchy"'));
console.log(`Checked 6 systems, ${topics.size-1} topics and ${vault.questions.length} questions.`);
