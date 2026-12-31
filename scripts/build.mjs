import fs from 'node:fs';
import path from 'node:path';
import { ROOT_DIR, loadAllSiteData } from '../lib/content-loader.mjs';
import {
  renderHomePage,
  renderQuestionsPage,
  renderLabPage,
  renderDraftsPage,
  renderCatalogPage,
  renderPodcastsPage,
  renderAiCodingPage,
  renderCodeVideoPage,
  renderCreatorPage,
  renderProductsPage,
  renderMindmapPage,
  renderEcosystemPage,
  renderVocabularyPage,
  renderKitPage,
  renderLearningPage,
  renderReaderPage,
  renderSiteDataJs,
  renderLlmsTxt,
  renderRoleContextTxt,
  buildVaultExport,
} from '../lib/templates.mjs';

const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const routes = new Set();
function writeRoute(routePath, html) {
  if (routes.has(routePath)) throw new Error(`Duplicate route: ${routePath}`);
  routes.add(routePath);
  const targetFile = routePath === '/' ? path.join(DIST_DIR, 'index.html') : path.join(DIST_DIR, routePath.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(targetFile), { recursive: true });
  fs.writeFileSync(targetFile, html, 'utf8');
}

fs.rmSync(DIST_DIR, { recursive: true, force: true });
fs.mkdirSync(DIST_DIR, { recursive: true });
fs.cpSync(PUBLIC_DIR, DIST_DIR, { recursive: true });

const data = loadAllSiteData();
writeRoute('/', renderHomePage(data));
writeRoute('/questions', renderQuestionsPage(data));
writeRoute('/lab', renderLabPage(data));
writeRoute('/drafts', renderDraftsPage(data));
writeRoute('/originals', renderCatalogPage(data, 'originals'));
writeRoute('/originals/ai-coding', renderAiCodingPage(data));
writeRoute('/originals/code-video', renderCodeVideoPage(data));
writeRoute('/originals/motion-harness', renderCodeVideoPage(data));
writeRoute('/creator', renderCreatorPage(data));
writeRoute('/curated', renderCatalogPage(data, 'curated'));
writeRoute('/podcasts', renderPodcastsPage(data));
writeRoute('/products', renderProductsPage(data));
writeRoute('/mindmap', renderMindmapPage(data));
writeRoute('/ecosystem', renderEcosystemPage(data));
writeRoute('/vocabulary', renderVocabularyPage(data));
writeRoute('/kit', renderKitPage(data));
writeRoute('/learning', renderLearningPage(data));
for (const article of data.allArticles) writeRoute(`/read/${article.slug}`, renderReaderPage(data, article));
for (const skArt of data.skillArticles || []) writeRoute(`/read/${skArt.slug}`, renderReaderPage(data, skArt));

const specDoc = data.bySlug.get('spec-code-video-standard');
const guideDoc = data.bySlug.get('ai-code-video-handbook');
const skinDoc = data.bySlug.get('cv-design-md-and-skins');
const fxDoc = data.bySlug.get('cv-live-fx-atlas');
const pipeDoc = data.bySlug.get('cv-springs-and-pipeline');
if (guideDoc) writeRoute('/read/mh-zero-to-one-guide', renderReaderPage(data, guideDoc));
if (skinDoc || specDoc) writeRoute('/read/spec-video-design-md', renderReaderPage(data, skinDoc || specDoc));
if (fxDoc || specDoc) writeRoute('/read/spec-video-motion-md', renderReaderPage(data, fxDoc || specDoc));
if (pipeDoc || specDoc) writeRoute('/read/spec-video-pipeline-sop', renderReaderPage(data, pipeDoc || specDoc));

fs.writeFileSync(path.join(DIST_DIR, 'site-data.js'), renderSiteDataJs(data), 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'llms.txt'), renderLlmsTxt(data), 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'vault.json'), JSON.stringify(buildVaultExport(data), null, 2), 'utf8');

const CONTEXT_DIR = path.join(DIST_DIR, 'context');
fs.mkdirSync(CONTEXT_DIR, { recursive: true });
fs.writeFileSync(path.join(CONTEXT_DIR, 'design.txt'), renderRoleContextTxt(data, 'design'), 'utf8');
fs.writeFileSync(path.join(CONTEXT_DIR, 'creator.txt'), renderRoleContextTxt(data, 'creator'), 'utf8');
fs.writeFileSync(path.join(CONTEXT_DIR, 'video-refs.txt'), renderRoleContextTxt(data, 'video-refs'), 'utf8');
fs.writeFileSync(path.join(CONTEXT_DIR, 'skills.txt'), renderRoleContextTxt(data, 'skills'), 'utf8');

const SKILLS_OUT_DIR = path.join(DIST_DIR, 'skills');
fs.mkdirSync(SKILLS_OUT_DIR, { recursive: true });
for (const sk of data.skills || []) {
  fs.writeFileSync(path.join(SKILLS_OUT_DIR, `${sk.slug}.md`), sk.rawContent, 'utf8');
}

fs.writeFileSync(path.join(DIST_DIR, '.nojekyll'), '', 'utf8');

const base = (process.env.BASE_PATH || '').replace(/\/+$/, '');
const home = base ? `${base}/` : '/';
fs.writeFileSync(
  path.join(DIST_DIR, '404.html'),
  `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><title>页面不存在</title><meta http-equiv="refresh" content="0;url=${home}"></head><body><p><a href="${home}">返回知识星图</a></p></body></html>`,
  'utf8',
);

console.log(
  `Built ${routes.size} pages + llms.txt + context/{design,creator,video-refs,skills}.txt + ${(data.skills || []).length} skills + vault.json into ${DIST_DIR}`
);
