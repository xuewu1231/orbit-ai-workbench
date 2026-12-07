import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseMarkdownDocument } from './markdown.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT_DIR, 'content');

function readJson(relPath, fallback = null) {
  const fullPath = path.join(CONTENT_DIR, relPath);
  if (!fs.existsSync(fullPath)) return fallback;
  return JSON.parse(fs.readFileSync(fullPath, 'utf8'));
}

function collectMarkdownFiles(dirPath, relPrefix = '') {
  if (!fs.existsSync(dirPath)) return [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  const out = [];
  for (const entry of entries) {
    const rel = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectMarkdownFiles(full, rel));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      out.push({ rel, full });
    }
  }
  return out;
}

function loadMarkdownDir(subDir) {
  const dirPath = path.join(CONTENT_DIR, subDir);
  return collectMarkdownFiles(dirPath).map(({ rel, full }) => {
    const raw = fs.readFileSync(full, 'utf8');
    return parseMarkdownDocument(raw, path.basename(rel));
  });
}

function parseSkillFile(raw, filename) {
  const meta = {};
  let body = raw;
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (fmMatch) {
    const fmLines = fmMatch[1].split(/\r?\n/);
    for (const line of fmLines) {
      const idx = line.indexOf(':');
      if (idx === -1) continue;
      const key = line.slice(0, idx).trim();
      let val = line.slice(idx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (val === 'true') meta[key] = true;
      else if (val === 'false') meta[key] = false;
      else meta[key] = val;
    }
    body = fmMatch[2].trim();
  }
  const cleanPlain = body
    .replace(/^#+\s*/gm, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .trim();

  const slug = meta.id || filename.replace(/^\d+-/, '').replace(/\.md$/, '');
  return {
    slug,
    filename,
    name: meta.name || slug,
    trigger: meta.trigger || '',
    version: meta.version || '1.0',
    scope: meta.scope || 'Skill',
    cover: meta.cover || '',
    demo: Boolean(meta.demo),
    rawContent: raw.trim() + '\n',
    bodyMarkdown: body,
    plainPrompt: `技能名称：${meta.name || slug}\n触发场景：${meta.trigger || ''}\n\n${cleanPlain}`,
  };
}

function loadSkillCapsules() {
  const dirPath = path.join(CONTENT_DIR, 'skills');
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((filename) => {
      const raw = fs.readFileSync(path.join(dirPath, filename), 'utf8');
      return parseSkillFile(raw, filename);
    });
}

function stampAdded(articles, addedMap) {
  for (const article of articles) {
    if (!article.added && addedMap[article.slug]) article.added = addedMap[article.slug];
  }
  return articles;
}

function stampVault(ecosystem, addedMap) {
  for (const item of ecosystem.vaultItems || []) {
    if (!item.added && addedMap[item.id]) item.added = addedMap[item.id];
  }
  return ecosystem;
}

export function loadAllSiteData() {
  const site = readJson('site.json');
  const addedMap = readJson('catalog/added.json', {});
  const workbench = readJson('catalog/workbench.json');
  const ecosystem = stampVault(readJson('catalog/ecosystem.json'), readJson('catalog/vault-added.json', {}));
  const originals = loadMarkdownDir('originals');
  const curated = stampAdded(loadMarkdownDir('curated'), addedMap);
  const seen = stampAdded(loadMarkdownDir('seen'), addedMap);
  const podcasts = stampAdded(loadMarkdownDir('podcasts'), addedMap).sort((a, b) => {
    const byOrder = (Number(a.order) || 999) - (Number(b.order) || 999);
    if (byOrder) return byOrder;
    return String(b.added || '').localeCompare(String(a.added || ''));
  });
  const podcastQueue = readJson('podcasts/queue.json', []);
  const skills = loadSkillCapsules();
  const depot = {
    signals: readJson('depot/signals.json', []),
    radar: readJson('depot/radar.json', []),
    teardowns: readJson('depot/teardowns.json', []),
    standards: readJson('depot/standards.json', []),
    creator: readJson('depot/creator.json', {}),
    videoRefs: readJson('depot/video-refs.json', []),
    coverSkills: readJson('depot/cover-skills.json', null),
  };
  const allArticles = [...originals, ...curated, ...seen, ...podcasts];
  const bySlug = new Map(allArticles.map((item) => [item.slug, item]));

  return {
    site,
    workbench,
    ecosystem,
    originals,
    curated,
    seen,
    podcasts,
    podcastQueue,
    skills,
    depot,
    allArticles,
    bySlug,
  };
}
