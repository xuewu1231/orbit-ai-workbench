import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  renderBrandGyro,
  renderNavSvg,
  renderActionSvg,
  renderDockSvg,
  renderKindSvg,
  renderProductSvg,
  renderMonographSvg,
} from './icons.mjs';
import {
  renderRoleContextTxt,
  renderHomeDepotOverview,
  renderFutureSelfDepotPage,
  renderAiCodingPortalPage,
  renderCodeVideoPortalPage,
  renderOtherKit,
  renderCreatorSystemPage,
  renderShareCardModal,
  buildDepotClientPayload,
} from './depot-views.mjs';
import { renderVocabularyBody } from './vocabulary-view.mjs';
import { renderMindmapBody, renderMindmapSubbarActions } from './mindmap-view.mjs';

export { renderRoleContextTxt };

const mindmapJsPath = join(dirname(fileURLToPath(import.meta.url)), '../public/mindmap.js');
const assetStamp = createHash('sha1')
  .update(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '../public/app.js')))
  .update(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '../public/styles.css')))
  .update(existsSync(mindmapJsPath) ? readFileSync(mindmapJsPath) : '')
  .digest('hex')
  .slice(0, 8);

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function bi(en, zh) {
  return `<span class="i18n-en">${esc(en)}</span><span class="i18n-zh">${esc(zh)}</span>`;
}

export function siteBase() {
  let raw = String(process.env.BASE_PATH || '').trim();
  if (!raw || raw === '/') return '';
  if (!raw.startsWith('/')) raw = `/${raw}`;
  return raw.replace(/\/+$/, '');
}

let siteDataCache = null;
export function renderSiteDataJs(data) {
  if (siteDataCache) return siteDataCache.js;
  const base = siteBase();
  const search = buildSearchIndex(data).map((item) => ({
    ...item,
    href: base && String(item.href || '').startsWith('/') ? base + item.href : item.href,
  }));
  const js = [
    `window.__SEARCH_INDEX__=${JSON.stringify(search)};`,
    `window.__VAULT_MAP__=${JSON.stringify(buildVaultMap(data))};`,
    `window.__TEMPLATES_MAP__=${JSON.stringify(Object.fromEntries((data.ecosystem.templates || []).map((t) => [t.id, t])))};`,
    `window.__DEPOT_DATA__=${JSON.stringify(buildDepotClientPayload(data)).replace(/</g, '\\u003c')};`,
    '',
  ].join('\n');
  siteDataCache = { js, stamp: createHash('sha1').update(js).digest('hex').slice(0, 8) };
  return js;
}

function siteDataStamp(data) {
  renderSiteDataJs(data);
  return siteDataCache.stamp;
}

function prefixRootPaths(html) {
  const base = siteBase();
  if (!base) return html;
  return html
    .replace(/((?:href|src|poster|data-preview-img|data-copy-url)=")\//g, `$1${base}/`)
    .replace(/("href":")\//g, `$1${base}/`);
}

/* ============================================================================
   SHELF & KIND META — 百宝箱分区：设计 / 学习收藏 / 技能工具箱
   设计下面再分一栏：UI 组件、动效、等待动画、个人网站、整站参考、视觉风格
   ============================================================================ */
export const DESIGN_LANES = [
  { id: 'agent-ui', zh: 'AI 与 Agent 界面', en: 'Agent & Chat UI', line: '对话流、思考链、审批卡、双栏画布——专为大模型与智能体打磨的前端界面。' },
  { id: 'ui-lib', zh: '通用与拟物组件', en: 'UI Components', line: '源码归你改的表单、弹窗、工业旋钮与手工精品零件库。' },
  { id: 'motion', zh: '微交互与动效', en: 'Micro-Motion', line: '物理弹簧曲线、灵动岛展开、手势粒子消散与动效分寸感指南。' },
  { id: 'icons', zh: '动态图标与矢量', en: 'Kinetic Icons', line: '告别死板静态图标与廉价 Emoji：点击会自己变形、表意的统一线宽矢量体系。' },
  { id: 'loader', zh: '思考与等待动画', en: 'Thinking & Loaders', line: '当模型正在检索、推理或渲染时，用有呼吸感的状态代替干瘪转圈。' },
  { id: 'webgl-3d', zh: '3D 空间与着色器', en: '3D & Shaders', line: '5KB 点阵地球、光学噪点着色器与交互光影场，一屏点缀一处镇场。' },
  { id: 'landing', zh: '产品官网标杆', en: 'Product Landings', line: '双层卡片、暗色 1px 微边框、键盘沙盒与顶级科技产品的整站叙事节奏。' },
  { id: 'personal', zh: '个人主页与花园', en: 'Personal & Gardens', line: '独立开发者与创作者的数字名片：登机牌旅程、作品墙与可变现指南书。' },
  { id: 'bento-data', zh: 'Bento 与数据看板', en: 'Bento & Data Viz', line: '不对称便当盒网格、清爽无杂讯图表与出版级统计可视化。' },
  { id: 'style', zh: '字体排印与色板', en: 'Type & Color', line: '动手写 CSS 前先锁死：12 级科学灰阶、免费商用字体配对与流体字阶比例尺。' },
  { id: 'gallery', zh: '审美图鉴目录', en: 'Design Galleries', line: '没灵感时逛的顶级买手墙：高清滚屏实录与按定价/空状态切好的零件目录。' },
];

const MARK_SHOW = 3;

/* 每一类先露一张大的，旁边两张对齐。其余收在「再看」里。 */
const MARK_LEAD = {
  'agent-ui': ['v-affect-ui', 'v-agentic-ui', 'v-assistant-ui', 'v-pasta-ui'],
  'ui-lib': ['v-beui-pro', 'v-uiarc', 'v-kobra', 'v-watermelon'],
  motion: ['v-bencho', 'v-motion-primitives', 'v-vibedesign', 'v-dissolve'],
  icons: ['v-morphicons', 'v-kubai-icons', 'v-pqoqubbw-icons', 'v-phosphor-icons'],
  loader: ['v-thinking-orbs', 'v-loader-buttons', 'v-uiball-ldrs', 'v-css-loaders'],
  'webgl-3d': ['v-metalforge', 'v-tryspherium', 'v-paper-shaders', 'v-cobe-globe', 'v-unicorn-studio'],
  landing: ['v-skimbly', 'v-linear', 'v-raycast', 'v-resend'],
  personal: ['v-weilanx', 'v-weilanx-works', 'v-oil-book', 'v-mikes-cv'],
  'bento-data': ['v-boardui', 'v-bentogrids', 'v-tremor', 'v-observable-plot'],
  style: ['v-teenage', 'v-radix-colors', 'v-fontshare', 'v-utopia-fluid'],
  gallery: ['v-designbookmark', 'v-directoryyy', 'v-godly', 'v-calltoinspiration'],
  learning: ['v-usegrokbot', 'v-fmcat-roles', 'v-tiktokenizer', 'v-anthropic-building-agents'],
  toolkit: ['v-skill-clean-ui', 'v-construct-mcp', 'v-excalidraw-flow', 'v-skill-verify-gate'],
};

const MARK_FRAME = {
  'v-uiarc': 'center center',
  'v-tryspherium': 'center center',
  'v-natochi': 'center center',
  'v-teenage': 'center 62%',
  'v-mikes-cv': 'center 46%',
  'v-directoryyy': 'center 28%',
  'v-linear': 'center 40%',
};

export const NOTE_LANES = [
  { id: 'made', zh: '自己做的', en: 'Built', line: '亲手做出来、验证过的东西。产品、工作流、界面，都算。' },
  { id: 'company', zh: '公司里', en: 'Company', line: '公司内部的学习。知识、当时怎么定的、现在进行到哪，都往这一栏放。' },
  { id: 'method', zh: '简便办法', en: 'Shortcuts', line: '短、能照做的办法。不必铺成一篇文章。' },
];

export const COMPANY_MODULES = [
  { id: 'knowledge', zh: '知识', en: 'Knowledge', line: '学到的、用过的、值得留下来的。还没变成方法，也可以先放。' },
  { id: 'decision', zh: '决策', en: 'Decisions', line: '当时有哪些选项，为什么定了这一个。事后看错了也留着。' },
  { id: 'now', zh: '现状', en: 'Now', line: '这件事现在进行到哪。做到一半也可以写。' },
];

export const SHELVES = {
  design: {
    code: '01',
    en: 'Design Taxonomy · 11 Lanes',
    zh: '设计灵感（11 类精分）',
    dot: 'dot-blue',
    icon: '✦',
    desc: '按实战场景细分为 11 个均衡专科：Agent 界面、通用组件、微交互动效、动态图标、等待动画、3D 着色器、产品官网、个人花园、Bento 数据看板、字体色板与审美图鉴。',
  },
  learning: {
    code: '02',
    en: 'Learning Shelf',
    zh: '学习站点',
    dot: 'dot-orange',
    icon: '❖',
    desc: '不看设计，学方法：Prompt / Bot 市场、Token 透视工具与官方实战指南。复制给 AI，帮你提炼可落地的做法。',
  },
  toolkit: {
    code: '03',
    en: 'Skills & Workflows',
    zh: '技能工具箱',
    dot: 'dot-mint',
    icon: '⌘',
    desc: '能直接装进项目里干活的真 Skill、MCP 服务、白板工作流与提效工具。',
  },
};

const KIND_ICON = {
  'agent-ui': { cls: 'tile-blue', sym: '✦' },
  'design-site': { cls: 'tile-blue', sym: '✦' },
  landing: { cls: 'tile-blue', sym: '✦' },
  personal: { cls: 'tile-mint', sym: '⌂' },
  'ui-lib': { cls: 'tile-indigo', sym: '❖' },
  motion: { cls: 'tile-rose', sym: '↻' },
  icons: { cls: 'tile-indigo', sym: '◈' },
  loader: { cls: 'tile-amber', sym: '◌' },
  'webgl-3d': { cls: 'tile-dark', sym: '◎' },
  'bento-data': { cls: 'tile-mint', sym: '▦' },
  style: { cls: 'tile-amber', sym: '◐' },
  gallery: { cls: 'tile-dark', sym: '▣' },
  'prompt-hub': { cls: 'tile-rose', sym: '✎' },
  guide: { cls: 'tile-dark', sym: '☰' },
  skill: { cls: 'tile-mint', sym: '⌘' },
  workflow: { cls: 'tile-dark', sym: '⇄' },
  'ai-tool': { cls: 'tile-blue', sym: '⚡' },
};

/* ============================================================================
   FAVICON — 自动使用原网站图标（Google → DuckDuckGo → 分类符号 三级兜底）
   ============================================================================ */
function hostOf(url = '') {
  try {
    return new URL(url).hostname;
  } catch (e) {
    return '';
  }
}

export function faviconSrc(item) {
  if (item.icon) return item.icon;
  const host = hostOf(item.url);
  return host ? `https://www.google.com/s2/favicons?domain=${host}&sz=128` : '';
}

function favImg(item, cls = 'fav-img') {
  const src = faviconSrc(item);
  if (!src) return '';
  const host = hostOf(item.url);
  const f2 = !item.icon && host ? `https://icons.duckduckgo.com/ip3/${host}.ico` : '';
  return `<img class="${cls}" src="${esc(src)}" ${f2 ? `data-f2="${esc(f2)}"` : ''} alt="" loading="lazy" referrerpolicy="no-referrer" onload="if(this.naturalWidth>1)this.classList.add('is-ok')" onerror="if(this.dataset.f2&&this.src!==this.dataset.f2){this.src=this.dataset.f2}else{this.classList.add('is-broken')}">`;
}

function renderFavTile(item, ic) {
  return `<div class="squircle-icon fav-tile ${ic.cls}"><span class="fav-fallback">${renderKindSvg(item.kind)}</span>${favImg(item)}</div>`;
}

const STAGE_META = {
  live: { cls: 'stage-live', zh: '已上线', en: 'Live' },
  beta: { cls: 'stage-beta', zh: '内测中', en: 'Beta' },
  concept: { cls: 'stage-concept', zh: '构想中', en: 'Concept' },
};

/* ============================================================================
   AI PROMPT BUILDER — 人看是分段卡片，复制出去是干净纯文本（没有 # 号）
   ============================================================================ */
export function buildPromptSections(item) {
  const shelf = item.shelf || 'design';
  const borrowText = (item.borrow || []).map((b, i) => `${i + 1}. ${b}`).join('\n');
  const sections = [];

  if (shelf === 'design') {
    sections.push({ label: '任务', body: `请参考「${item.name}」的设计风格，帮我设计或优化我的页面。` });
    sections.push({ label: '参考对象', body: item.url ? `${item.name}（${item.url}）` : item.name });
    if (item.swatches && item.swatches.length) {
      sections.push({ label: '代表配色', body: item.swatches.join(' / ') });
    }
    sections.push({ label: '它好在哪', body: item.whyGood });
    if (borrowText) sections.push({ label: '重点借鉴', body: borrowText });
    sections.push({ label: '适用场景', body: item.whenToUse });
    sections.push({
      label: '要求',
      body:
        '1. 只借鉴版式结构、配色比例、层次关系和交互手感，不要照抄它的文案、Logo 和品牌元素。\n2. 保持留白克制，不要使用廉价的蓝紫发光渐变。\n3. 动手前先用三句话复述你理解的风格要点，等我确认后再写代码。',
    });
  } else if (shelf === 'learning') {
    sections.push({ label: '任务', body: `请先学习「${item.name}」这份资料，再帮我把它用到我的项目里。` });
    if (item.url) sections.push({ label: '资料地址', body: item.url });
    sections.push({ label: '核心价值', body: item.whyGood });
    if (borrowText) sections.push({ label: '值得借鉴', body: borrowText });
    sections.push({
      label: '请你输出',
      body:
        '1. 用不超过 5 条要点，提炼它最值得借鉴的方法和结构。\n2. 结合我当前的项目，给出 3 条今天就能落地的做法。\n3. 指出哪些部分不适合我们直接照搬，并说明原因。',
    });
  } else {
    sections.push({ label: '任务', body: `我想在当前项目里使用「${item.name}」。` });
    if (item.installCmd) sections.push({ label: '安装 / 调用', body: item.installCmd });
    else if (item.url) sections.push({ label: '地址', body: item.url });
    sections.push({ label: '它能做什么', body: item.whyGood });
    sections.push({ label: '什么时候用', body: item.whenToUse });
    sections.push({
      label: '请你执行',
      body:
        '1. 先检查当前项目结构和已有配置。\n2. 说明你打算怎么接入、会改动哪些文件。\n3. 等我确认后再执行；完成后告诉我怎么验证效果。',
    });
  }
  return sections;
}

export function sectionsToText(sections) {
  return sections
    .map((s) => (s.body.includes('\n') ? `${s.label}：\n${s.body}` : `${s.label}：${s.body}`))
    .join('\n\n');
}

export function buildCuratedPromptSections(article, pairedSkillObj = null) {
  const sections = [
    { label: '任务', body: `请先吸收《${article.title}》的核心方法论，再结合我当前的项目给出可执行的落地建议。` },
    {
      label: '来源与作者',
      body: `${article.originalOrg || 'Orbit 个人沉淀'}${article.originalAuthor ? ' · ' + article.originalAuthor : ''}${article.sourceUrl ? '（' + article.sourceUrl + '）' : ''}`,
    },
    { label: '核心摘要', body: article.summary },
  ];
  if (article.studioNoteBody) {
    sections.push({ label: '我们的实战笔记', body: article.studioNoteBody });
  }
  if (pairedSkillObj && pairedSkillObj.plainPrompt) {
    sections.push({ label: '配套可执行规范', body: pairedSkillObj.plainPrompt });
  } else {
    sections.push({
      label: '请你帮我落地',
      body:
        '1. 对照上面的方法论，诊断我当前项目或工作流里最值得改进的 2 个关键点。\n2. 给出具体可执行的修改方案（先用三句话说明思路与边界，等我确认后再动手改代码或文档）。',
    });
  }
  return sections;
}

export function buildPodcastPromptSections(pod) {
  const sections = [
    { label: '任务', body: `请结合播客《${pod.title}》的核心洞见，帮我转化成可落地的方案或内容选题。` },
    {
      label: '节目信息',
      body: `${pod.showName || '播客精读'}${pod.host ? ' · 主播 ' + pod.host : ''}${pod.guests ? ' · 嘉宾 ' + pod.guests : ''}${pod.duration ? '（原声 ' + pod.duration + '）' : ''}${pod.sourceUrl ? ' · ' + pod.sourceUrl : ''}`,
    },
    { label: '一句话核心结论', body: pod.tldr || pod.summary },
  ];
  if (pod.featuredQuote) {
    sections.push({
      label: '代表原声金句',
      body: `「${pod.featuredQuote}」${pod.featuredQuoteSpeaker ? ' —— ' + pod.featuredQuoteSpeaker : ''}`,
    });
  }
  if (pod.studioNoteBody) {
    sections.push({ label: '我们的收听笔记', body: pod.studioNoteBody });
  }
  sections.push({
    label: '请你帮我落地',
    body:
      '1. 结合我当前正在做的小红书 / 抖音内容与 AI 工作台，提炼这期节目最能立刻复用的 2 个动作。\n2. 如果要围绕这期核心观点输出 1 条原创口播或图文，请先给我 3 个反认知大白话开头候选项。',
  });
  return sections;
}

export function buildPodcastQueuePromptText(item) {
  const lines = [
    '任务：请帮我把这期小宇宙播客整理成 Orbit 阅读系统的「X Articles 风格 · 四层精读文章」。',
    `节目与单集：${item.showName || '小宇宙播客'} · 《${item.title || '待补充标题'}》${item.duration ? `（时长 ${item.duration}）` : ''}`,
    `小宇宙链接：${item.url || ''}`,
  ];
  if (item.whySaved) lines.push(`我关注的角度：${item.whySaved}`);
  if (item.highlights && item.highlights.length) {
    lines.push(`已抓取看点：\n${item.highlights.map((h, i) => `${i + 1}. ${h}`).join('\n')}`);
  }
  lines.push(
    [
      '排版与文风要求（统一遵循 X Articles 风格）：',
      '- 短段落、口语化直白表达，每段 2～4 行，大章节之间用 `---`（居中 `· · ·`）留白。',
      '- 提到的每一个外部网站、工具、开源仓库或原声出处，一律写成可点击链接，核心资源用 `:::link 标题 | https://... | 一句话简介 :::` 卡片呈现。',
      '- 文中可复用的提示词、提问模板或实操框架，必须抽成 ` ```prompt 标题 ` 独立提示词卡片，可替换部分用 `[占位符]` 标出，方便一键复制。',
      '',
      '内容四层结构：',
      '1. 第一层（`:::tldr` 三分钟省流卡）：一句话核心结论 + 3 个最反直觉或高价值洞见。',
      '2. 第二层（可视化框架图）：提炼 1 个最适合画成 SVG 结构图的核心模型。',
      '3. 第三层（逐章精要 + `:::timeline` 时间轴地图）：按节目逻辑拆解核心案例、真实数字与关键时间戳。',
      '4. 第四层（`:::quotes` 原声金句卡 + `:::actions` 行动清单 + 可直接复制的 `prompt` 卡片 + `:::link` 原声直达卡）。',
    ].join('\n')
  );
  return lines.join('\n\n');
}

function buildVaultMap(data) {
  const map = {};
  for (const item of data.ecosystem.vaultItems || []) {
    const sections = buildPromptSections(item);
    map[item.id] = {
      name: item.name,
      url: item.url || '',
      icon: faviconSrc(item),
      shelf: item.shelf || 'design',
      whyGood: item.whyGood,
      borrow: item.borrow || [],
      sections,
      text: sectionsToText(sections),
    };
  }
  for (const art of [...(data.curated || []), ...(data.seen || [])]) {
    const sections = buildCuratedPromptSections(art);
    map[(art.kind === 'seen' ? 'seen-' : 'curated-') + art.slug] = {
      name: art.title,
      url: art.sourceUrl || '',
      icon: faviconSrc({ url: art.sourceUrl }),
      shelf: 'learning',
      whyGood: art.summary,
      borrow: [],
      sections,
      text: sectionsToText(sections),
    };
  }
  const base = siteBase();
  for (const pod of data.podcasts || []) {
    const sections = buildPodcastPromptSections(pod);
    const podIcon = pod.cover ? (base && pod.cover.startsWith('/') ? base + pod.cover : pod.cover) : faviconSrc({ url: pod.sourceUrl });
    map['podcast-' + pod.slug] = {
      name: pod.title,
      url: pod.sourceUrl || '',
      icon: podIcon,
      shelf: 'learning',
      whyGood: pod.tldr || pod.summary,
      borrow: [],
      sections,
      text: sectionsToText(sections),
    };
  }
  const skillBySlug = new Map((data.skills || []).map((s) => [s.slug, s]));
  for (const art of data.originals || []) {
    const sk = art.pairedSkill ? skillBySlug.get(art.pairedSkill) : null;
    const sections = buildCuratedPromptSections(art, sk);
    map['orig-' + art.slug] = {
      name: art.title,
      url: '',
      icon: '',
      shelf: 'toolkit',
      whyGood: art.summary,
      borrow: [],
      sections,
      text: sectionsToText(sections),
    };
  }
  for (const sk of data.skills || []) {
    const sections = [
      { label: '触发时机', text: sk.trigger || '在匹配任务中挂载使用。' },
      { label: '适用范围', text: `${sk.scope || 'Skill'} · v${sk.version || '1.0'}` },
      { label: '完整可执行指令（可直接复制给 AI）', text: sk.plainPrompt },
    ];
    map['skill-' + sk.slug] = {
      name: sk.name,
      url: '',
      icon: '',
      shelf: 'toolkit',
      whyGood: sk.trigger,
      borrow: [],
      sections,
      text: sk.plainPrompt,
    };
  }
  return map;
}

/* ============================================================================
   MACHINE-READABLE EXPORTS — /llms.txt 与 /vault.json（给 Agent 直接读）
   ============================================================================ */
export function renderLlmsTxt(data) {
  const { site, ecosystem, originals } = data;
  const lines = [];
  lines.push(`# ${site.brandName} · ${site.brandSub}`);
  lines.push('');
  lines.push('> 我们团队的 AI 工作台与灵感总站。收录设计参考网站、UI 组件库、学习资料、Skills / 工作流、自研产品与实战文章。每条收藏都附带「好在哪」和「可借鉴点」，可直接作为 AI 写页面、做方案时的参考上下文。');
  lines.push('');
  for (const [key, meta] of Object.entries(SHELVES)) {
    const items = (ecosystem.vaultItems || []).filter((i) => (i.shelf || 'design') === key);
    if (!items.length) continue;
    lines.push(`## ${meta.zh}（${meta.en}）`);
    lines.push('');
    const writeItem = (it) => {
      const link = it.url || it.installCmd || '';
      lines.push(`- ${it.name}${link ? ` <${link}>` : ''}：${it.whyGood}`);
      if (it.borrow && it.borrow.length) lines.push(`  可借鉴：${it.borrow.join('；')}`);
      if (it.swatches && it.swatches.length) lines.push(`  配色：${it.swatches.join(' / ')}`);
      lines.push(`  适用：${it.whenToUse}`);
    };
    if (key === 'design') {
      const used = new Set();
      for (const lane of DESIGN_LANES) {
        const laneItems = items.filter((it) => it.kind === lane.id);
        if (!laneItems.length) continue;
        lines.push(`### ${lane.zh}`);
        lines.push('');
        for (const it of laneItems) {
          used.add(it.id);
          writeItem(it);
        }
      }
      for (const it of items) if (!used.has(it.id)) writeItem(it);
    } else {
      for (const it of items) writeItem(it);
    }
    lines.push('');
  }
  lines.push('## 产品系统与自研构想');
  lines.push('');
  lines.push('- 每日待办 </products>：按日期日历记录、子任务拆解、详细备忘与截图附件的日常推进工作台');
  lines.push('- 思维导图 </mindmap>：基于开源 Mind Elixir 的图形可视化思维导图工作台，支持汇报框架整理、4 种布局切换、Markdown 大纲互转与高清 PNG/SVG 导出');
  for (const p of ecosystem.products || []) {
    const st = STAGE_META[p.stage] || STAGE_META.concept;
    lines.push(`- ${p.name}（${p.formBadge} · ${st.zh}）：${p.summary}`);
  }
  lines.push('');
  if (originals.length) {
    lines.push('## 沉淀系统');
    lines.push('');
    for (const a of originals) {
      lines.push(`- ${a.title} </read/${a.slug}>：${a.summary}`);
    }
    lines.push('');
  }
  const seenAll = seenPieces(data);
  if (seenAll.length) {
    lines.push('## 阅读系统 · 文章与帖子');
    lines.push('');
    for (const a of seenAll) {
      lines.push(`- ${a.title} </read/${a.slug}>：${a.summary}`);
    }
    lines.push('');
  }
  if ((data.podcasts || []).length) {
    lines.push('## 阅读系统 · 播客精读（独立目录 /podcasts）');
    lines.push('');
    for (const pod of data.podcasts) {
      lines.push(`- [${pod.showName || '播客'}] ${pod.title}（${pod.duration || ''}） </read/${pod.slug}>：${pod.tldr || pod.summary}`);
    }
    lines.push('');
  }
  lines.push('## 分场景专属 AI 上下文端点（推荐按任务挂载）');
  lines.push('');
  lines.push('- /context/design.txt ：UI 审美拆解、四色色板与反塑料感六条铁律');
  lines.push('- /context/creator.txt ：自媒体三步白板视频工作流、个人文风 DNA、前 3 秒钩子库与动态视频视觉参考摘要');
  lines.push('- /context/video-refs.txt ：爆款动态视频语言视觉参考库（封面结构、动画转场、特效克制、节奏卡点与可直接调用的 AI 借鉴指令）');
  lines.push('- /context/skills.txt ：可执行 SKILL.md 胶囊源码、MCP 配置标准与装备避坑红黑榜');
  lines.push('');
  if ((data.skills || []).length) {
    lines.push('## 独立可执行 SKILL.md 胶囊（支持 X 版式精读与 .md 原件下载）');
    lines.push('');
    for (const sk of data.skills) {
      lines.push(`- ${sk.name} </read/skill-${sk.slug}> | </skills/${sk.slug}.md>：${sk.trigger}`);
    }
    lines.push('');
  }
  if ((data.vocabulary?.terms || []).length) {
    lines.push('## 收藏系统 · 交互词典标本馆（/vocabulary，错 vs 对活体对比 + Say to AI）');
    lines.push('');
    for (const t of data.vocabulary.terms) {
      lines.push(`- ${t.zh} (${t.en}) </vocabulary?term=${t.id}> [${t.symptomLabel}]：${t.sayToAi}`);
    }
    lines.push('');
  }
  return lines.join('\n');
}

export function buildVaultExport(data) {
  const base = siteBase();
  const withBase = (p) => (p && base && p.startsWith('/') ? `${base}${p}` : p);
  return {
    name: `${data.site.brandName} ${data.site.brandSub}`,
    generatedAt: new Date().toISOString(),
    contextEndpoints: {
      llms: withBase('/llms.txt'),
      design: withBase('/context/design.txt'),
      creator: withBase('/context/creator.txt'),
      videoRefs: withBase('/context/video-refs.txt'),
      skills: withBase('/context/skills.txt'),
    },
    shelves: SHELVES,
    vocabulary: (data.vocabulary?.terms || []).map((t) => ({
      ...t,
      href: withBase(`/vocabulary?term=${t.id}`),
    })),
    vault: (data.ecosystem.vaultItems || []).map((it) => ({
      ...it,
      preview: withBase(it.preview),
      aiPrompt: sectionsToText(buildPromptSections(it)),
    })),
    skills: (data.skills || []).map((sk) => ({
      slug: sk.slug,
      name: sk.name,
      version: sk.version,
      scope: sk.scope,
      trigger: sk.trigger,
      readUrl: withBase(`/read/skill-${sk.slug}`),
      downloadUrl: withBase(`/skills/${sk.slug}.md`),
      plainPrompt: sk.plainPrompt,
    })),
    depot: {
      signals: data.depot?.signals || [],
      radar: data.depot?.radar || [],
      teardowns: data.depot?.teardowns || [],
      standards: data.depot?.standards || [],
      videoRefs: (data.depot?.videoRefs || []).map((vr) => ({
        ...vr,
        cover: withBase(vr.cover),
        keyframes: (vr.keyframes || []).map((kf) => ({ ...kf, src: withBase(kf.src) })),
        relatedHref: vr.relatedArticleSlug ? withBase(`/read/${vr.relatedArticleSlug}`) : '',
      })),
    },
    curated: (data.curated || []).map((art) => ({
      slug: art.slug,
      publisher: art.publisher,
      title: art.title,
      originalAuthor: art.originalAuthor,
      originalOrg: art.originalOrg,
      sourceUrl: art.sourceUrl,
      summary: art.summary,
      studioNoteBody: art.studioNoteBody,
      href: withBase(`/read/${art.slug}`),
      aiPrompt: sectionsToText(buildCuratedPromptSections(art)),
    })),
    seen: (data.seen || []).map((art) => ({
      slug: art.slug,
      title: art.title,
      originalAuthor: art.originalAuthor,
      originalOrg: art.originalOrg,
      sourceUrl: art.sourceUrl,
      summary: art.summary,
      href: withBase(`/read/${art.slug}`),
      aiPrompt: sectionsToText(buildCuratedPromptSections(art)),
    })),
    podcasts: (data.podcasts || []).map((pod) => ({
      slug: pod.slug,
      title: pod.title,
      showName: pod.showName,
      host: pod.host,
      guests: pod.guests,
      duration: pod.duration,
      sourceUrl: pod.sourceUrl,
      tldr: pod.tldr,
      featuredQuote: pod.featuredQuote,
      tags: pod.tags,
      href: withBase(`/read/${pod.slug}`),
      aiPrompt: sectionsToText(buildPodcastPromptSections(pod)),
    })),
    podcastQueue: data.podcastQueue || [],
    products: data.ecosystem.products || [],
    templates: data.ecosystem.templates || [],
  };
}

/* ============================================================================
   SMALL RENDER HELPERS
   ============================================================================ */
function renderOrbitLogo() {
  return renderBrandGyro();
}

function renderAppTileIcon(article) {
  const isCurated = article.kind === 'curated';
  const toneClass = isCurated ? 'tile-indigo' : article.lane === 'company' ? 'tile-mint' : article.access === 'pro' ? 'tile-dark' : 'tile-blue';
  const glyph = isCurated
    ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`
    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2" fill="currentColor" fill-opacity="0.16"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`;
  return `<div class="squircle-icon ${toneClass}" aria-hidden="true">${glyph}</div>`;
}

function buildSearchIndex(data) {
  const items = [];
  for (const a of data.allArticles) {
    items.push({
      type: a.kind === 'podcast' ? '阅读系统 · 播客精读' : a.kind === 'curated' || a.kind === 'seen' ? '阅读系统' : '沉淀系统',
      title: a.title,
      desc: a.tldr || a.summary,
      href: `/read/${a.slug}`,
    });
  }
  for (const skArt of data.skillArticles || []) {
    items.push({
      type: '收藏系统 · Skill 精读',
      title: skArt.title,
      desc: skArt.summary,
      href: `/read/${skArt.slug}`,
    });
  }
  for (const q of data.podcastQueue || []) {
    items.push({
      type: '播客 · 待听/待总结清单',
      title: q.title,
      desc: `${q.showName} · ${q.whySaved || ''}`,
      href: `/podcasts#queue-${q.slug}`,
    });
  }
  for (const p of data.ecosystem.products || []) {
    const st = STAGE_META[p.stage] || STAGE_META.concept;
    items.push({ type: `自研产品 · ${st.zh}`, title: p.name, desc: p.summary, href: `/products#${p.id}` });
  }
  for (const v of data.ecosystem.vaultItems || []) {
    const shelf = SHELVES[v.shelf || 'design'];
    items.push({
      type: `${shelf.zh} · ${v.kindLabel}`,
      title: v.name,
      desc: `${v.whyGood} ${v.whenToUse}`,
      href: v.shelf === 'learning' ? `/learning#${v.id}` : v.shelf === 'toolkit' ? `/kit` : `/ecosystem#${v.id}`,
    });
  }
  for (const t of data.ecosystem.templates || []) {
    items.push({ type: '填空模板', title: t.title, desc: t.desc, href: `/kit#templates` });
  }
  for (const vt of data.vocabulary?.terms || []) {
    items.push({
      type: `交互词典 · ${vt.symptomLabel}`,
      title: `${vt.zh}（${vt.en}）`,
      desc: `${vt.summary} ${vt.sayToAi}`,
      href: `/vocabulary?term=${vt.id}`,
    });
  }
  items.push(
    {
      type: '产品系统 · 每日待办',
      title: '每日待办工作台（按日期日历记录 / 子任务 / 详细备忘与截图 / 新待办置顶）',
      desc: '按天拆解每日待办、月历视图定位任意一天、支持优先级、标签、子任务清单、详细备忘与截图附件',
      href: '/products',
    },
    {
      type: '产品系统 · 思维导图',
      title: '思维导图工作台（汇报框架可视化 / 4 种结构布局 / Markdown 互转 / PNG 与 SVG 导出）',
      desc: '基于开源 Mind Elixir 的图形化思维导图画布，与每日待办平行切换，支持双击编辑、拖拽重组、大括号摘要、关联连线与复制给 AI',
      href: '/mindmap',
    },
    {
      type: '创作系统 · 动态视觉参考库',
      title: '爆款视频视觉参考库（封面结构 / 动画转场 / 特效包装 / 一键喂给 AI）',
      desc: '把平时刷到的爆款视频拆成关键帧与 4 维视听语法，沉淀成任何 AI 都能读取调用的创作资产',
      href: '/creator#video-ref-vault',
    },
    {
      type: '创作系统 · 核心流水线',
      title: '三步白板视频工作台（选题三环 → Excalidraw → 提词器 → 小红书话题）',
      desc: '直接生成 .excalidraw 画布文件、网页滚动提词器与小红书 #话题发布包',
      href: '/creator',
    },
    {
      type: '创作系统 · Step 1',
      title: 'Excalidraw 手绘白板分镜生成器',
      desc: '输入核心命题与三个节点，一键下载真实 .excalidraw 画布文件',
      href: '/creator#step-excalidraw',
    },
    {
      type: '创作系统 · Step 2',
      title: '口播逐字稿与浏览器滚动提词器',
      desc: '支持语速调节、大字号、镜像模式与塑料词自检',
      href: '/creator#step-teleprompter',
    },
    {
      type: '沉淀系统 · 用代码做视频',
      title: '用代码做视频（DESIGN.md / MOTION.md 规范 + 第 01–02 篇体系指南 + 6 组动效）',
      desc: 'MotionHarness 连环画抓拍原理、手电筒单焦点法则、一物贯穿变形巧思与实时动效演练台',
      href: '/originals/code-video',
    },
    {
      type: '沉淀系统 · 用 AI 写代码',
      title: '用 AI 写代码（界面审美去塑料规范 + 需求边界与提示词）',
      desc: '四色比例与双层卡规范、工程协作定义、把模糊感觉词翻译成确定性参数',
      href: '/originals/ai-coding',
    }
  );
  for (const sk of data.skills || []) {
    items.push({
      type: '真 SKILL.md 胶囊',
      title: sk.name,
      desc: sk.trigger,
      href: `/kit#skill-${sk.slug}`,
    });
  }
  for (const vr of data.depot?.videoRefs || []) {
    items.push({
      type: `视频参考 · ${vr.craft || '视觉拆解'}`,
      title: vr.title,
      desc: `${(vr.borrowLabels || []).join(' / ')} · ${vr.oneLiner || ''}`,
      href: `/creator#vref-${vr.id}`,
    });
  }
  return items;
}

function renderDesignLanes(items, { gallery = false } = {}) {
  const lanes = DESIGN_LANES.map((lane) => ({
    ...lane,
    items: items.filter((item) => item.kind === lane.id),
  })).filter((lane) => lane.items.length);
  const rail = `
    <div class="pill-tabs lane-rail" role="group" aria-label="设计细分">
      <button type="button" class="pill-tab is-active" data-lane-filter="all" aria-selected="true">全部设计 <span class="lane-count">${items.length}</span></button>
      ${lanes
        .map(
          (lane) =>
            `<button type="button" class="pill-tab" data-lane-filter="${esc(lane.id)}" aria-selected="false"><i class="lane-tab-ico">${renderKindSvg(lane.id)}</i>${esc(lane.zh)} <span class="lane-count">${lane.items.length}</span></button>`
        )
        .join('')}
    </div>
    <p class="lane-empty" data-lane-empty hidden>这一栏里没有对得上的收藏。</p>`;
  const sections = lanes
    .map(
      (lane) => `
      <section class="design-lane" data-design-lane="${esc(lane.id)}">
        <header class="lane-head">
          <div class="lane-title-wrap">
            <span class="lane-badge-ico">${renderKindSvg(lane.id)}</span>
            <div>
              <span class="lane-kicker">${esc(lane.en)}</span>
              <h3>${esc(lane.zh)} <span class="shelf-count">${lane.items.length}</span></h3>
            </div>
          </div>
          <p>${esc(lane.line)}</p>
        </header>
        ${renderMarkWall(lane.items, lane.id)}
      </section>`
    )
    .join('');
  return rail + sections + `
    <p class="vault-time-note" id="vault-time-note" hidden>按收录时间排，新的在前面。点上面的分类，只看这一类里最近收的。</p>
    <div class="mark-grid vault-time" id="vault-time" hidden></div>
    <p class="lane-empty" id="vault-time-empty" hidden>这一栏里没有对得上的收藏。</p>`;
}

function renderVaultVisualStage(item, ic) {
  const host = hostOf(item.url);
  const pickBtn = `<button type="button" class="vault-pick-btn" data-vault-pick="${esc(item.id)}" title="加入 AI 组合拼装台">${renderActionSvg('stackPlus')}<span class="vp-label">组合</span></button>`;
  if (item.preview) {
    const floatSwatches =
      item.swatches && item.swatches.length
        ? `<div class="vs-swatches">${item.swatches
            .slice(0, 4)
            .map(
              (hex) =>
                `<button type="button" class="swatch-dot" data-copy-hex="${esc(hex)}" style="background:${esc(hex)}" title="复制 ${esc(hex)}" aria-label="复制色号 ${esc(hex)}"></button>`
            )
            .join('')}</div>`
        : '';
    return `
      <div class="vault-shot-stage">
        <div class="vs-chrome">
          <span class="vs-dots"><i></i><i></i><i></i></span>
          <span class="vs-domain">${favImg(item, 'vs-fav')}<span>${esc(host || item.kindLabel)}</span></span>
          ${pickBtn}
        </div>
        <div class="vs-frame">
          <img src="${esc(item.preview)}" alt="${esc(item.name)}" loading="lazy" />
          ${floatSwatches}
        </div>
      </div>
    `;
  }
  return `
    <div class="vault-blueprint-stage ${ic.cls}">
      <div class="vb-top">
        <span class="vb-kicker">${esc(item.kindLabel)} · SPEC</span>
        ${pickBtn}
      </div>
      <div class="vb-center">
        <span class="vb-glyph">${renderKindSvg(item.kind)}</span>
        <div class="vb-meta">
          <strong>${esc(item.tag)}</strong>
          <span>${esc(item.installCmd || 'Ready-to-paste AI Workflow')}</span>
        </div>
      </div>
    </div>
  `;
}

function orderMarks(items, key) {
  const pref = MARK_LEAD[key] || [];
  return [...items].sort((a, b) => {
    const ia = pref.indexOf(a.id);
    const ib = pref.indexOf(b.id);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
}

function renderMarkWall(items, key) {
  const ordered = orderMarks(items, key);
  const shown = ordered.slice(0, MARK_SHOW);
  const extra = ordered.slice(MARK_SHOW);
  if (!shown.length) return '';
  const side = shown.slice(1);
  const sideHtml = side.length
    ? `<div class="mark-side">${side.map((it, i) => renderVaultCard(it, { gallery: true, index: i + 1 })).join('')}</div>`
    : '';
  const deck = extra
    .slice(0, 3)
    .map((it) =>
      it.preview
        ? `<img src="${esc(it.preview)}" alt="" />`
        : `<i>${esc((it.name || '?').slice(0, 1))}</i>`
    )
    .join('');
  const rest = extra.length
    ? `<div class="mark-rest"><div class="mark-rest-inner"><div class="mark-grid">${extra
        .map((it, i) => renderVaultCard(it, { gallery: true, extra: true, index: i }))
        .join('')}</div></div></div>
      <button type="button" class="mark-expand" data-lane-expand aria-expanded="false">
        <span class="mark-deck" aria-hidden="true">${deck}</span>
        <span class="mark-expand-copy">
          <strong class="more">再看 ${extra.length} 个</strong>
          <strong class="less">收起</strong>
          <em>这一类里还收着的</em>
        </span>
      </button>`
    : '';
  return `
    <div class="mark-stage" data-mark-count="${shown.length}">
      ${renderVaultCard(shown[0], { gallery: true, lead: true, index: 0 })}
      ${sideHtml}
    </div>
    ${rest}`;
}

function isDarkHex(hex = '#ffffff') {
  const c = String(hex).replace('#', '');
  if (c.length < 6) return false;
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return r * 0.299 + g * 0.587 + b * 0.114 < 118;
}

function renderSpecimenPoster(item) {
  const sw = item.swatches && item.swatches.length >= 3 ? item.swatches : ['#F6F7F9', '#FFFFFF', '#0F172A', '#2563EB'];
  const bg = sw[0];
  const dark = isDarkHex(bg);
  const fg = dark ? '#F8FAFC' : '#0F172A';
  const sub = dark ? 'rgba(248,250,252,0.68)' : 'rgba(15,23,42,0.62)';
  const cardSurface = dark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.82)';
  const borderCol = dark ? 'rgba(255,255,255,0.13)' : 'rgba(15,23,42,0.1)';
  const accent = sw[3] || sw[2] || '#2563EB';
  const host = hostOf(item.url) || item.kindLabel || 'orbit.spec';
  const chipsHtml = sw
    .slice(0, 4)
    .map((c) => `<i style="background:${esc(c)}"></i>`)
    .join('');

  return `
    <div class="specimen-poster" style="background:${esc(bg)};color:${esc(fg)};--sp-surf:${esc(cardSurface)};--sp-bdr:${esc(borderCol)};--sp-acc:${esc(accent)};--sp-sub:${esc(sub)}">
      <div class="spp-chrome">
        <span class="spp-dots"><b></b><b></b><b></b></span>
        <span class="spp-host">${favImg(item, 'spp-fav')}<span>${esc(host)}</span></span>
        <span class="spp-swatches">${chipsHtml}</span>
      </div>
      <div class="spp-stage">
        <div class="spp-kicker-row">
          <span class="spp-icon">${renderKindSvg(item.kind)}</span>
          <span class="spp-tag">${esc(item.tag || item.kindLabel)}</span>
        </div>
        <strong class="spp-title">${esc(item.name)}</strong>
        <span class="spp-sub">${esc((item.borrow && item.borrow[0]) || item.whenToUse || '')}</span>
      </div>
    </div>
  `;
}

function addedLabel(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const pick = (type) => parts.find((part) => part.type === type)?.value || '';
  return `${pick('year')}.${pick('month')}.${pick('day')}`;
}

function renderMarkCard(item, { lead = false, extra = false, index = 0 } = {}) {
  const shelf = item.shelf || 'design';
  const lane = DESIGN_LANES.find((entry) => entry.id === item.kind);
  const line = item.whenToUse || item.tag || '';
  const frame = MARK_FRAME[item.id] || 'center 16%';
  const previewAttrs = item.url
    ? `data-preview-url="${esc(item.url)}" data-preview-img="${esc(item.preview || '')}" data-preview-icon="${esc(faviconSrc(item))}" data-preview-name="${esc(item.name)}" data-preview-swatches="${esc((item.swatches || []).join(','))}"`
    : '';
  const shot = item.preview
    ? `<img src="${esc(item.preview)}" alt="${esc(item.name)} 的界面" loading="lazy" style="object-position:${esc(frame)}" />`
    : renderSpecimenPoster(item);
  const shotLink = item.url
    ? `<a class="mark-shot-link" href="${esc(item.url)}" target="_blank" rel="noopener">${shot}</a>`
    : shot;
  const borrow =
    item.borrow && item.borrow.length
      ? `<ul class="mark-borrow">${item.borrow
          .slice(0, 2)
          .map((b) => `<li>${esc(b)}</li>`)
          .join('')}</ul>`
      : '';
  const swatches =
    item.swatches && item.swatches.length
      ? `<span class="mark-swatches">${item.swatches
          .slice(0, 4)
          .map(
            (hex) =>
              `<button type="button" class="swatch-dot" data-copy-hex="${esc(hex)}" style="background:${esc(hex)}" title="复制 ${esc(hex)}" aria-label="复制色号 ${esc(hex)}"></button>`
          )
          .join('')}</span>`
      : '';
  return `
    <article id="${esc(item.id)}" class="mark-card spotlight-card${lead ? ' is-lead' : ''}" style="--i:${index}" ${extra ? 'data-mark-extra="true"' : ''} data-added="${esc(item.added || '')}" data-shelf="${esc(shelf)}" data-vault-kind="${esc(item.kind)}" data-vault-search="${esc(
      item.name + ' ' + item.kindLabel + ' ' + item.tag + ' ' + item.whyGood + ' ' + item.whenToUse + ' ' + (item.borrow || []).join(' ')
    )}" ${previewAttrs}>
      <div class="mark-shot">
        ${shotLink}
        ${item.url ? `<a class="mark-open" href="${esc(item.url)}" target="_blank" rel="noopener" title="打开原站">${renderActionSvg('extArrow')}</a>` : ''}
        <div class="mark-more">
          <p>${esc(item.whyGood)}</p>
          ${borrow}
          <div class="mark-actions">
            ${swatches}
            <button type="button" class="icon-ghost-btn" data-ai-open="${esc(item.id)}" title="查看给 AI 的提示词">${renderActionSvg('promptDoc')}</button>
            <button type="button" class="ai-copy-btn" data-ai-copy="${esc(item.id)}">${renderActionSvg('sparkCheck')}<span class="btn-label">复制给 AI</span></button>
            <button type="button" class="vault-pick-btn" data-vault-pick="${esc(item.id)}" title="加入组合">${renderActionSvg('stackPlus')}</button>
          </div>
        </div>
      </div>
      <div class="mark-meta">
        <div class="mark-name">
          ${favImg(item, 'mark-fav')}<span class="mark-fallback-letter" aria-hidden="true">${esc((item.name || '?').slice(0, 1))}</span>
          <h3>${esc(item.name)}</h3>
          <span class="mark-kind">${esc(lane ? lane.zh : item.kindLabel)}</span>
        </div>
        <p class="mark-line">${esc(line)}</p>
        ${item.added ? `<time class="mark-added" datetime="${esc(item.added)}">收录于 ${esc(addedLabel(item.added))}</time>` : ''}
      </div>
    </article>
  `;
}

function renderVaultCard(item, opts = {}) {
  const { gallery = false } = opts;
  if (gallery) return renderMarkCard(item, opts);
  const ic = KIND_ICON[item.kind] || KIND_ICON.skill;
  const shelf = item.shelf || 'design';
  const lane = DESIGN_LANES.find((entry) => entry.id === item.kind);
  const previewAttrs = item.url
    ? `data-preview-url="${esc(item.url)}" data-preview-img="${esc(item.preview || '')}" data-preview-icon="${esc(faviconSrc(item))}" data-preview-name="${esc(item.name)}" data-preview-swatches="${esc((item.swatches || []).join(','))}"`
    : '';

  const swatchesHtml =
    item.swatches && item.swatches.length > 0
      ? `<div class="swatch-strip" aria-label="点击复制色号">
          ${item.swatches
            .map(
              (hex) =>
                `<button type="button" class="swatch-dot" data-copy-hex="${esc(hex)}" style="background:${esc(hex)}" title="复制 ${esc(hex)}" aria-label="复制色号 ${esc(hex)}"></button>`
            )
            .join('')}
        </div>`
      : `<span class="foot-tag">${esc(item.tag)}</span>`;

  const borrowHtml =
    item.borrow && item.borrow.length
      ? `<ul class="borrow-list">${item.borrow
          .slice(0, 3)
          .map((b) => `<li>${esc(b)}</li>`)
          .join('')}</ul>`
      : `<p class="vault-when"><strong>怎么用：</strong>${esc(item.whenToUse)}</p>`;

  const cmdHtml = item.installCmd
    ? `<div class="inline-cmd"><code>${esc(item.installCmd)}</code><button type="button" class="copy-cmd-btn" data-copy="${esc(item.installCmd)}">Copy</button></div>`
    : '';

  return `
    <article id="${esc(item.id)}" class="card-shell spotlight-card vault-card ${gallery ? 'has-visual-stage' : ''} tilt-3d reveal-up" data-shelf="${esc(shelf)}" data-vault-kind="${esc(item.kind)}" data-vault-search="${esc(
      item.name + ' ' + item.kindLabel + ' ' + item.tag + ' ' + item.whyGood + ' ' + item.whenToUse + ' ' + (item.borrow || []).join(' ')
    )}" ${previewAttrs}>
      ${gallery ? renderVaultVisualStage(item, ic) : ''}
      <div class="card-inner">
        <div class="card-head-row">
          ${renderFavTile(item, ic)}
          <div class="card-badges">
            ${lane ? `<span class="lane-pill">${esc(lane.zh)}</span>` : `<span class="cat-label">${esc(item.kindLabel)}</span>`}
            <span class="pill-gray">${esc(item.tag)}</span>
          </div>
        </div>
        <h3>${esc(item.name)}${item.url && !gallery ? '<span class="preview-hint" aria-hidden="true">悬停预览</span>' : ''}</h3>
        <p class="vault-why">${esc(item.whyGood)}</p>
        ${borrowHtml}
        ${cmdHtml}
      </div>
      <div class="card-shell-foot vault-foot">
        ${swatchesHtml}
        <div class="vault-actions">
          <button type="button" class="icon-ghost-btn" data-ai-open="${esc(item.id)}" title="查看给 AI 的提示词">${renderActionSvg('promptDoc')}<span>Prompt</span></button>
          <button type="button" class="ai-copy-btn" data-ai-copy="${esc(item.id)}">${renderActionSvg('sparkCheck')}<span class="btn-label">复制给 AI</span></button>
          ${item.url ? `<a class="icon-ghost-btn ext-icon-btn" href="${esc(item.url)}" target="_blank" rel="noopener" title="打开原站">${renderActionSvg('extArrow')}</a>` : ''}
        </div>
      </div>
    </article>
  `;
}

function renderShelfHead(key, count, { showLink = false } = {}) {
  const meta = SHELVES[key];
  return `
    <div class="shelf-head reveal-up">
      <div class="shelf-head-left">
        <span class="mini-pill-badge"><span class="${meta.dot}"></span> ${meta.code} · ${esc(meta.en)} · ${esc(meta.zh)}</span>
        <h2>${esc(meta.zh)} <span class="shelf-count">${count}</span></h2>
        <p>${esc(meta.desc)}</p>
      </div>
      <div class="shelf-head-actions">
        <button type="button" class="soft-pill-btn sm" data-copy-shelf="${key}">${renderActionSvg('sparkCheck')}<span class="btn-label">整组复制给 AI</span></button>
        ${showLink ? `<a href="/ecosystem?shelf=${key}" class="outlined-pill-btn sm">查看全部 →</a>` : ''}
      </div>
    </div>
  `;
}

function renderProductCard(p, { compact = false } = {}) {
  const st = STAGE_META[p.stage] || STAGE_META.concept;
  const pitch = compact
    ? ''
    : `<div class="pitch-box">
        <div><span>为什么值得做</span><p>${esc(p.why)}</p></div>
        <div><span>MVP 第一步</span><p>${esc(p.mvp)}</p></div>
      </div>`;
  const tryLink = p.labHref ? `<a href="${esc(p.labHref)}" class="arrow-read">试小样 →</a>` : '';
  const readLink = p.relatedArticle
    ? `<a href="/read/${esc(p.relatedArticle)}" class="arrow-read">${esc(p.ctaLabel)}</a>`
    : '';
  const wantOrRead =
    p.stage === 'concept' || p.flagship
      ? `<button type="button" class="want-btn" data-want="${esc(p.id)}">${renderActionSvg('upvoteSpark')}<span>想要</span> <b class="want-count" data-want-count="${esc(p.id)}">0</b></button>`
      : readLink;
  const footRight = `<span class="card-foot-actions">${tryLink}${wantOrRead}</span>`;

  return `
    <article id="${esc(p.id)}" class="card-shell spotlight-card tilt-3d product-card reveal-up ${compact ? 'is-compact' : ''} ${p.flagship ? 'is-flagship-card' : ''}" data-stage="${esc(p.stage)}">
      <div class="card-inner">
        <div class="card-head-row">
          <div class="squircle-icon product-ico ${st.cls}-ico">${renderProductSvg(p.id)}</div>
          <div class="card-badges">
            ${p.flagship ? '<span class="pill-flagship">核心筹备</span>' : ''}
            <span class="pill-gray">${esc(p.formBadge)}</span>
            <span class="stage-pill ${st.cls}">${st.zh}</span>
          </div>
        </div>
        <h3>${esc(p.name)}</h3>
        <p class="strong-sub">${esc(p.tagline)}</p>
        ${compact ? '' : `<p>${esc(p.summary)}</p>`}
        ${pitch}
      </div>
      <div class="card-shell-foot">
        <span class="note-highlight">✓ ${esc(p.metrics)}</span>
        ${footRight}
      </div>
    </article>
  `;
}

function renderLayeredArticleCard(article) {
  const badgeHtml = article.access === 'pro' ? `<span class="pill-pro">Pro</span>` : `<span class="pill-mint">Free</span>`;
  const footLeft =
    article.kind === 'curated'
      ? `<span>Source · ${esc(article.originalOrg)}</span>`
      : `<span>${esc(article.chapter || 'Original')} · ${esc(article.readingTime)}</span>`;
  const footRight = article.kind === 'curated' ? `<span class="note-highlight">✓ 含实战笔记</span>` : `<span class="arrow-read">Read →</span>`;

  return `
    <article class="card-shell spotlight-card reveal-up" data-access="${esc(article.access)}" data-search="${esc(article.title + ' ' + article.summary + ' ' + article.category)}">
      <a href="/read/${esc(article.slug)}" class="card-inner-link">
        <div class="card-inner">
          <div class="card-head-row">
            ${renderAppTileIcon(article)}
            <div class="card-badges">
              <span class="cat-label">${esc(article.category)}</span>
              ${badgeHtml}
            </div>
          </div>
          <h3>${esc(article.title)}</h3>
          <p>${esc(article.summary)}</p>
        </div>
        <div class="card-shell-foot">
          ${footLeft}
          ${footRight}
        </div>
      </a>
    </article>
  `;
}

function renderDeckAiIcons() {
  return `
    <span class="deck-card pos-0" data-chip="Gemini 4 Prism">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M12 1.8C12 7.6 16.4 12 22.2 12C16.4 12 12 16.4 12 22.2C12 16.4 7.6 12 1.8 12C7.6 12 12 7.6 12 1.8Z" fill="url(#deckGem)"/>
        <defs><linearGradient id="deckGem" x1="2" y1="2" x2="22" y2="22"><stop stop-color="#2563EB"/><stop offset="0.52" stop-color="#7C3AED"/><stop offset="1" stop-color="#EC4899"/></linearGradient></defs>
      </svg>
    </span>
    <span class="deck-card pos-1" data-chip="Claude Architect">
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="6" fill="#FFF3ED"/>
        <path d="M12 5v14M5 12h14M7.1 7.1l9.8 9.8M16.9 7.1l-9.8 9.8" stroke="#EA580C" stroke-width="2.3" stroke-linecap="round"/>
      </svg>
    </span>
    <span class="deck-card pos-2" data-chip="Agent CLI >_">
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="6" fill="#0F172A"/>
        <path d="M7.5 9l3.2 3-3.2 3M12.8 15h3.8" stroke="#34D399" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>
    <span class="deck-card pos-3" data-chip="7-Role Swarm">
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="7" r="3.2" fill="#2563EB"/>
        <circle cx="6.8" cy="16" r="3.2" fill="#0EA5E9"/>
        <circle cx="17.2" cy="16" r="3.2" fill="#6366F1"/>
        <path d="M10.2 9.5L8.2 13.2M13.8 9.5l2 3.7M10 16h4" stroke="#93C5FD" stroke-width="1.8"/>
      </svg>
    </span>
  `;
}

function renderDeckCraftIcons() {
  return `
    <span class="deck-card pos-0" data-chip="SPEC-01 Hardware UI">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="6" fill="#18181B"/>
        <circle cx="12" cy="12" r="6.2" stroke="#E4E4E7" stroke-width="1.8"/>
        <line x1="12" y1="12" x2="15.8" y2="8.2" stroke="#FF2E00" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="18.2" cy="5.8" r="1.4" fill="#FF2E00"/>
      </svg>
    </span>
    <span class="deck-card pos-1" data-chip="Spherium 3D Globe">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="6" fill="#0B0D13"/>
        <circle cx="12" cy="12" r="6.8" stroke="#FCD34D" stroke-width="1.5" stroke-dasharray="2 2"/>
        <ellipse cx="12" cy="12" rx="3.2" ry="6.8" stroke="#FFFFFF" stroke-width="1.3"/>
        <line x1="5.2" y1="12" x2="18.8" y2="12" stroke="#FCD34D" stroke-width="1.3"/>
      </svg>
    </span>
    <span class="deck-card pos-2" data-chip="Design & UI Kits">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6z" fill="#F24E1E"/>
        <path d="M12 3h3.5a3 3 0 1 1 0 6H12V3z" fill="#FF7262"/>
        <path d="M12 9h3.5a3 3 0 1 1 0 6H12V9z" fill="#1ABCFE"/>
        <path d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6z" fill="#A259FF"/>
        <path d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" fill="#0ACF83"/>
      </svg>
    </span>
    <span class="deck-card pos-3" data-chip="Shipped Plugins">
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="6" fill="#2563EB"/>
        <path d="M13 5.5L6.8 13.2h4.7L10.8 18.5l6.4-7.7h-4.7L13 5.5z" fill="#FFFFFF"/>
      </svg>
    </span>
  `;
}

function renderHeroFloatingCards() {
  return `
    <div class="hero-side-col side-left" aria-hidden="true">
      <a href="/ecosystem#v-spec-01" class="float-card fc-left-top" data-parallax="-14">
        <div class="fc-user-row">
          <div class="fc-avatar fc-fav">${favImg({ url: 'https://spec-01.vercel.app' })}<span class="fc-mini-badge bg-coral">❖</span></div>
          <div class="fc-user-meta">
            <strong>SPEC-01 / Hardware</strong>
            <span>Design · UI Kit</span>
          </div>
        </div>
        <div class="fc-caption">61 synth-grade controls, knobs &amp; real audio clicks.</div>
        <div class="fc-visual vis-hardware">
          <div class="hw-top-leds">
            <i class="led-red"></i><i class="led-amber"></i><i class="led-green"></i>
            <span>61 MODULES</span>
          </div>
          <div class="hw-dial-row">
            <div class="hw-rotary-knob"><span class="knob-needle"></span></div>
            <div class="hw-lcd">01 · READY<br/><small>@ui-sdk/core</small></div>
          </div>
        </div>
        <div class="fc-foot"><span class="fc-clock">●</span> 复制给 AI · <strong>一键参考</strong></div>
      </a>

      <a href="/ecosystem#v-tryspherium" class="float-card fc-left-bottom" data-parallax="12">
        <div class="fc-user-row">
          <div class="fc-avatar fc-fav">${favImg({ url: 'https://tryspherium.com' })}<span class="fc-mini-badge bg-blue">✦</span></div>
          <div class="fc-user-meta">
            <strong>Spherium 3D Globe</strong>
            <span>Design · WebGL Map</span>
          </div>
        </div>
        <div class="fc-caption">Live WebGL dotted globe, 1-click SVG &amp; GLB.</div>
        <div class="fc-visual vis-globe-stage">
          <canvas id="mini-globe-canvas" width="96" height="96"></canvas>
          <div class="globe-meta-col">
            <span class="globe-pill">BETA 1.2</span>
            <strong>8 Dot Geometries</strong>
            <small>Dark Studio UI</small>
          </div>
        </div>
        <div class="fc-foot"><span class="fc-clock">●</span> Collected · <strong>tryspherium.com</strong></div>
      </a>
    </div>

    <div class="hero-side-col side-right" aria-hidden="true">
      <a href="/llms.txt" target="_blank" class="float-card fc-right-top" data-parallax="15">
        <div class="fc-user-row">
          <div class="fc-avatar av-slate">AI<span class="fc-mini-badge bg-black">⌁</span></div>
          <div class="fc-user-meta">
            <strong>Readable by Agents</strong>
            <span>/llms.txt · /vault.json</span>
          </div>
        </div>
        <div class="fc-caption">The whole vault, served as AI-ready context.</div>
        <div class="fc-visual vis-terminal">
          <div class="term-line"><span class="t-dim">$</span> curl orbit/llms.txt</div>
          <div class="term-line t-green">✓ vault.json ready</div>
          <div class="term-line t-dim">→ design · learning · toolkit</div>
          <div class="term-line">&gt; <span class="t-caret"></span></div>
        </div>
        <div class="fc-foot"><span class="fc-clock">●</span> Next · <strong>Orbit MCP</strong></div>
      </a>

      <a href="/learning#v-usegrokbot" class="float-card fc-right-bottom" data-parallax="-12">
        <div class="fc-user-row">
          <div class="fc-avatar fc-fav">${favImg({ url: 'https://usegrokbot.com/zh-cn' })}<span class="fc-mini-badge bg-red">✎</span></div>
          <div class="fc-user-meta">
            <strong>UseGrokBot Hub</strong>
            <span>Learning · Prompt Market</span>
          </div>
        </div>
        <div class="fc-caption">5,903+ filtered cases &amp; role-first onboarding.</div>
        <div class="fc-visual vis-ice">
          <div class="ice-copy">
            <strong>Pick your role.<br/>Run proven bots.</strong>
            <small>14 Squads · 28 Cases</small>
          </div>
          <div class="ice-badge">5.9k</div>
        </div>
        <div class="fc-foot"><span class="fc-clock">●</span> 学习收藏 · <strong>usegrokbot.com</strong></div>
      </a>
    </div>
  `;
}

function renderBrandIconsStrip() {
  return `
    <div class="ecosystem-icons-row" aria-label="Workbench Stack">
      <span class="eco-icon" title="Gemini">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z" fill="url(#gemGrad2)"/>
          <defs><linearGradient id="gemGrad2" x1="2" y1="2" x2="22" y2="22"><stop stop-color="#3B82F6"/><stop offset="0.5" stop-color="#8B5CF6"/><stop offset="1" stop-color="#EC4899"/></linearGradient></defs>
        </svg>
      </span>
      <span class="eco-icon" title="Claude">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#FFF1EB"/>
          <path d="M12 5v14M5 12h14M7.2 7.2l9.6 9.6M16.8 7.2l-9.6 9.6" stroke="#D97757" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      </span>
      <span class="eco-icon" title="Terminal Agent">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="6" fill="#0A0A0B"/>
          <path d="M8 9l3 3-3 3M13 15h3" stroke="#34D399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <span class="eco-icon" title="React">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="2.2" fill="#0EA5E9"/>
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#0EA5E9" stroke-width="1.6"/>
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" stroke="#0EA5E9" stroke-width="1.6"/>
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" stroke="#0EA5E9" stroke-width="1.6"/>
        </svg>
      </span>
      <span class="eco-icon" title="Figma">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M8.5 2h3.5v7H8.5a3.5 3.5 0 1 1 0-7z" fill="#F24E1E"/>
          <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" fill="#FF7262"/>
          <path d="M12 9h3.5a3.5 3.5 0 1 1 0 7H12V9z" fill="#1ABCFE"/>
          <path d="M8.5 9H12v7H8.5a3.5 3.5 0 1 1 0-7z" fill="#A259FF"/>
          <path d="M8.5 16H12v3.5a3.5 3.5 0 1 1-3.5-3.5z" fill="#0ACF83"/>
        </svg>
      </span>
      <span class="eco-icon" title="UI Kits">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="6" fill="#F3F4F6" stroke="#D1D5DB"/>
          <line x1="16" y1="7" x2="7" y2="16" stroke="#111827" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="17" y1="12" x2="12" y2="17" stroke="#E61E00" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      </span>
      <span class="eco-icon" title="WebGL 3D">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.2" stroke="#111827" stroke-width="1.8"/>
          <ellipse cx="12" cy="12" rx="4.2" ry="9.2" stroke="#2563EB" stroke-width="1.6"/>
          <line x1="3" y1="12" x2="21" y2="12" stroke="#111827" stroke-width="1.5"/>
        </svg>
      </span>
    </div>
  `;
}

function renderSideDock() {
  const items = [
    ['depot-pillars', '沉淀系统'],
    ['products-sec', '产品舞台'],
    ['orbit-console', 'AI 工作台'],
    ['dual-readable', '人 & AI 双读'],
    ['shelf-design', '收藏房间'],
    ['playbook-sec', '阅读系统'],
  ];
  return `
    <nav class="side-dock" id="side-dock" aria-label="页面分区导航">
      ${items
        .map(
          ([id, label]) =>
            `<a href="#${id}" data-dock="${id}" aria-label="${label}"><span class="dock-ico">${renderDockSvg(id)}</span><span class="dock-label">${label}</span></a>`
        )
        .join('')}
      <div class="dock-progress"><i id="dock-progress-fill"></i></div>
    </nav>
  `;
}

/* ============================================================================
   PAGE SHELL
   ============================================================================ */
function renderPartsStage() {
  return `
    <section class="parts-stage" id="parts-live">
      <div class="parts-head">
        <span class="mini-pill-badge"><span class="dot-blue"></span><span class="i18n-en">Live Craft Micro-Controls · Tap to Feel</span><span class="i18n-zh">可触摸的微交互样本 · 点一下试试</span></span>
        <h2><span class="i18n-en">Every icon &amp; control responds to your touch.</span><span class="i18n-zh">好设计不靠空口说，直接长在每一次点击反馈里。</span></h2>
        <p><span class="i18n-en">We turned our favorite motion &amp; agent UI references from the vault into live tactile controls across this site. Click any module below to test its state transition.</span><span class="i18n-zh">我们把百宝箱里收录的图标变形、思考态按钮、Agent 审批卡与呼吸光球做成了真正在站内运行的微控件，点一下就能感受状态切换。</span></p>
      </div>
      <div class="parts-grid">
        <article class="part-card">
          <div class="part-live">
            <button type="button" class="morph-demo-keycap" id="morph-demo-btn" data-state="0" aria-label="点击切换图标形态">
              <span class="md-icon-box">
                <svg class="md-svg" viewBox="0 0 24 24" width="24" height="24" fill="none">
                  <path class="md-line-1" d="M5 7.5H19" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
                  <path class="md-line-2" d="M5 12H19" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
                  <path class="md-line-3" d="M5 16.5H14" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
                  <path class="md-play" d="M8.5 6.8L17.5 12L8.5 17.2V6.8Z" fill="currentColor"/>
                  <path class="md-check" d="M5.5 12.5L10 17L18.8 7.5" stroke="#10B981" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
              <span class="md-meta">
                <strong id="morph-demo-name">01 · Menu 菜单</strong>
                <small>点击连续变形 ↻</small>
              </span>
            </button>
          </div>
          <h3><span class="i18n-en">Vector State Morphing</span><span class="i18n-zh">连续四态矢量变形</span></h3>
          <p><span class="i18n-en">Menu → Close → Run → Verified. One control smoothly transforms its stroke geometry on every click.</span><span class="i18n-zh">菜单 → 关闭 → 运行 → 已验证。每点一下，笔划几何沿着弹簧曲线平滑重排。</span></p>
          <a class="part-entry" href="/ecosystem?shelf=design&lane=motion"><span class="i18n-en">Motion originals →</span><span class="i18n-zh">查看动效原件 →</span></a>
        </article>

        <article class="part-card">
          <div class="part-live">
            <button type="button" class="think-btn" data-think-demo data-idle-zh="点我运行多步思考" data-idle-en="Run multi-step think" data-busy-zh="正在对齐结构与色板…" data-busy-en="Aligning layout & tokens…" data-done-zh="✓ 结构已就绪" data-done-en="✓ Ready to ship">
              <span class="think-wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
              <span class="i18n-zh" data-think-label>点我运行多步思考</span>
              <span class="i18n-en" data-think-label>Run multi-step think</span>
            </button>
          </div>
          <h3><span class="i18n-en">In-Place Thinking Button</span><span class="i18n-zh">原地波形思考按钮</span></h3>
          <p><span class="i18n-en">Replaces dead spinners with live audio-style pulse bars and clear stage copy right inside the button.</span><span class="i18n-zh">告别干瘪的转圈圈：按钮留在原位，用脉冲波形和阶段文案告诉用户此刻进展。</span></p>
          <a class="part-entry" href="/ecosystem?shelf=design&lane=loader"><span class="i18n-en">Loader originals →</span><span class="i18n-zh">查看等待动画原件 →</span></a>
        </article>

        <article class="part-card">
          <div class="part-live">
            <div class="agent-pills" data-agent-status>
              <button type="button" class="is-on" data-status="plan"><span class="i18n-en">Plan</span><span class="i18n-zh">规划</span></button>
              <button type="button" data-status="run"><span class="i18n-en">Running</span><span class="i18n-zh">执行中</span></button>
              <button type="button" data-status="ask"><span class="i18n-en">Approve</span><span class="i18n-zh">待拍板</span></button>
            </div>
            <div class="agent-telemetry">
              <span class="at-dot" id="agent-status-dot"></span>
              <p class="agent-line" data-status-line>
                <span class="i18n-en" data-line-en>3 files scoped · 12% context budget</span>
                <span class="i18n-zh" data-line-zh>已锁定 3 个目标文件 · 占用 12% 上下文</span>
              </p>
            </div>
          </div>
          <h3><span class="i18n-en">Agent Telemetry Pills</span><span class="i18n-zh">Agent 透明状态卡</span></h3>
          <p><span class="i18n-en">Inspired by Pasta UI &amp; assistant-ui: surface plan, running trace, and human approval clearly.</span><span class="i18n-zh">提炼自 Pasta UI：把规划、工具执行与人工拍板拆成一眼看懂的状态信号。</span></p>
          <a class="part-entry" href="/ecosystem?shelf=design&lane=ui-lib"><span class="i18n-en">UI originals →</span><span class="i18n-zh">查看 UI 组件原件 →</span></a>
        </article>

        <article class="part-card">
          <div class="part-live">
            <button type="button" class="orb-mode-stage" id="orb-mode-btn" data-orb-mode="0" title="点击切换光球谐波状态">
              <span class="harmonic-orb" aria-hidden="true">
                <i class="ho-halo"></i>
                <i class="ho-ring"></i>
                <i class="ho-core"></i>
              </span>
              <span class="orb-mode-meta">
                <strong id="orb-mode-label">Breathing · 待命呼吸</strong>
                <small>点击切换状态 ↻</small>
              </span>
            </button>
          </div>
          <h3><span class="i18n-en">Harmonic Status Orb</span><span class="i18n-zh">多模态呼吸光球</span></h3>
          <p><span class="i18n-en">Tap the orb to switch between Idle Breathing, Deep Retrieval, and High-Speed Synthesis modes.</span><span class="i18n-zh">点击光球切换「待命呼吸 / 深度检索 / 高速合成」三种光晕谐波频率。</span></p>
          <a class="part-entry" href="/ecosystem?shelf=design&lane=loader"><span class="i18n-en">More waiting marks →</span><span class="i18n-zh">再看 Thinking Orbs →</span></a>
        </article>
      </div>
    </section>`;
}

function renderPaidDoor() {
  return `
    <aside class="paid-door" id="pro-door">
      <div class="paid-door-live" aria-hidden="true">
        <div class="portal-emblem">
          <svg viewBox="0 0 48 48" width="46" height="46" fill="none">
            <rect x="3" y="3" width="42" height="42" rx="14" fill="var(--bg-shell)" stroke="var(--border-strong)" stroke-width="1.2"/>
            <circle class="pe-orbit" cx="24" cy="24" r="14" stroke="var(--blue)" stroke-width="1.4" stroke-dasharray="3 3"/>
            <path d="M24 13C24 19.1 28.9 24 35 24C28.9 24 24 28.9 24 35C24 28.9 19.1 24 13 24C19.1 24 24 19.1 24 13Z" fill="var(--blue)" fill-opacity="0.18" stroke="var(--blue)" stroke-width="1.5"/>
            <circle cx="24" cy="24" r="3" fill="var(--blue)"/>
          </svg>
        </div>
      </div>
      <div class="paid-door-copy">
        <span class="mini-pill-badge"><span class="dot-blue"></span><span class="i18n-en">The front stays free</span><span class="i18n-zh">前面这些全部免费开放</span></span>
        <h2><span class="i18n-en">Further in, there is an inner studio door.</span><span class="i18n-zh">再往里，留了一扇进阶工坊的门。</span></h2>
        <p><span class="i18n-en">Deeper architecture teardowns, commercial-grade Skills &amp; video templates live behind this door — while everything on the public shelves stays open.</span><span class="i18n-zh">深度架构复盘、商业级成套 Skill 与代码视频母版放在门后；外面的百宝箱与书架始终免费开放。</span></p>
      </div>
      <div class="paid-door-actions">
        <button type="button" class="solid-pill-btn" data-open-modal="pro-modal"><span class="i18n-en">Unlock Orbit Pro →</span><span class="i18n-zh">查看 Pro 权益 →</span></button>
        <a href="/ecosystem?shelf=design" class="soft-pill-btn"><span class="i18n-en">Explore Free Vault</span><span class="i18n-zh">继续逛免费百宝箱</span></a>
      </div>
    </aside>`;
}

function renderShell({ data, pageTitle, activeNav, bodyHtml, extraDataScript = '', headExtra = '', bodyClass = '', showPaidDoor = true }) {
  const { site } = data;

  return prefixRootPaths(`<!DOCTYPE html>
<html lang="zh-CN" data-theme="light" data-lang="zh">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(pageTitle)} · ${esc(site.brandName)} ${esc(site.brandSub)}</title>
  <meta name="description" content="${esc(site.topPillZh)}" />
  <link rel="alternate" type="text/plain" title="LLM-readable vault" href="/llms.txt" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600;700&family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,650&family=Noto+Serif+SC:wght@400;600;700&display=swap" media="print" onload="this.media='all'" />
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600;700&family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,650&family=Noto+Serif+SC:wght@400;600;700&display=swap" /></noscript>
  <script>
    (function() {
      try {
        var saved = localStorage.getItem('studio-theme');
        if (saved === 'dark' || saved === 'light') document.documentElement.setAttribute('data-theme', saved);
        var savedLang = localStorage.getItem('studio-lang');
        if (savedLang === 'zh' || savedLang === 'en') document.documentElement.setAttribute('data-lang', savedLang);
      } catch (e) {}
    })();
  </script>
  <link rel="stylesheet" href="/styles.css?v=${assetStamp}" />
  ${headExtra}
</head>
<body${bodyClass ? ` class="${esc(bodyClass)}"` : ''}>
  <header class="top-navbar">
    <div class="scroll-progress-bar" id="scroll-progress-bar"></div>
    <div class="navbar-inner">
      <a href="/" class="brand-link${activeNav === 'home' ? ' is-current' : ''}" aria-label="${esc(site.brandName)} Home"${activeNav === 'home' ? ' aria-current="page"' : ''}>
        ${renderOrbitLogo()}
        <span class="brand-wordmark">${esc(site.brandName)}</span>
        <span class="brand-sub-tag">${esc(site.brandSub)}</span>
      </a>

      <nav class="nav-links" aria-label="Primary Navigation">
        <a href="/ecosystem" class="${activeNav === 'ecosystem' ? 'is-active' : ''}"${activeNav === 'ecosystem' ? ' aria-current="page"' : ''}>${renderNavSvg('vault')}<span class="i18n-en">Collection</span><span class="i18n-zh">收藏系统</span></a>
        <a href="/curated" class="${activeNav === 'curated' ? 'is-active' : ''}"${activeNav === 'curated' ? ' aria-current="page"' : ''}>${renderNavSvg('curated')}<span class="i18n-en">Reading</span><span class="i18n-zh">阅读系统</span></a>
        <a href="/creator" class="${activeNav === 'creator' ? 'is-active' : ''}"${activeNav === 'creator' ? ' aria-current="page"' : ''}>${renderNavSvg('creator')}<span class="i18n-en">Studio</span><span class="i18n-zh">创作系统</span></a>
        <a href="/originals" class="${activeNav === 'originals' ? 'is-active' : ''}"${activeNav === 'originals' ? ' aria-current="page"' : ''}>${renderNavSvg('playbook')}<span class="i18n-en">Journal</span><span class="i18n-zh">沉淀系统</span></a>
        <a href="/products" class="${activeNav === 'products' ? 'is-active' : ''}"${activeNav === 'products' ? ' aria-current="page"' : ''}>${renderNavSvg('products')}<span class="i18n-en">Products</span><span class="i18n-zh">产品系统</span></a>
      </nav>

      <div class="navbar-right">
        <span class="nav-divider" aria-hidden="true"></span>

        <button type="button" class="cmdk-btn" data-open-modal="search-modal" aria-label="搜索" title="搜索（⌘K）">
          ${renderActionSvg('search')}
          <span class="cmdk-word"><span class="i18n-en">Search</span><span class="i18n-zh">搜索</span></span>
          <kbd>⌘K</kbd>
        </button>
        <button type="button" class="sound-toggle-btn" id="sound-toggle" title="轻触音效开着，点击关掉" aria-label="轻触音效开着，点击关掉" aria-pressed="true">${renderActionSvg('sound')}</button>
        <div class="lang-switch" id="lang-toggle" role="group" aria-label="语言">
          <button type="button" class="lang-opt" data-set-lang="zh" aria-pressed="true">中</button>
          <button type="button" class="lang-opt" data-set-lang="en" aria-pressed="false">EN</button>
        </div>
        <button type="button" class="theme-icon-btn" id="theme-toggle" title="现在是浅色，点击换成深色" aria-label="现在是浅色，点击换成深色">${renderActionSvg('theme')}</button>
      </div>
    </div>
  </header>

  <main class="main-canvas">
    ${bodyHtml}
  </main>

  ${showPaidDoor ? renderPaidDoor() : ''}

  <footer class="clean-footer">
    <div class="footer-inner">
      <div class="footer-brand-col">
        <div class="footer-logo-row">
          <span class="blue-pixel">${renderOrbitLogo()}</span>
          <strong>${esc(site.brandName)} · ${esc(site.brandSub)}</strong>
        </div>
        <p>属于我们自己的 AI 工作台：人能看懂「好在哪、怎么用」，AI 能一键拿到整理好的参考提示词，Agent 能直接读取 /llms.txt。</p>
      </div>
      <div class="footer-cols">
        <div>
          <h4>收藏系统 · 网站</h4>
          <a href="/ecosystem?shelf=design&lane=agent-ui">AI 与 Agent 界面</a>
          <a href="/ecosystem?shelf=design&lane=ui-lib">通用与拟物组件</a>
          <a href="/ecosystem?shelf=design&lane=motion">微交互与动效</a>
          <a href="/ecosystem?shelf=design&lane=icons">动态图标与矢量</a>
          <a href="/ecosystem?shelf=design&lane=loader">思考与等待动画</a>
          <a href="/ecosystem?shelf=design&lane=webgl-3d">3D 空间与着色器</a>
          <a href="/ecosystem?shelf=design&lane=landing">产品官网标杆</a>
          <a href="/ecosystem?shelf=design&lane=personal">个人主页与花园</a>
          <a href="/ecosystem?shelf=design&lane=bento-data">Bento 与数据看板</a>
          <a href="/ecosystem?shelf=design&lane=style">字体排印与色板</a>
          <a href="/ecosystem?shelf=design&lane=gallery">审美图鉴目录</a>
        </div>
        <div>
          <h4>另外四套</h4>
          <a href="/curated">阅读系统 · 文章</a>
          <a href="/podcasts">阅读系统 · 播客精读</a>
          <a href="/curated#learning-sites">学习站点</a>
          <a href="/creator">创作系统</a>
          <a href="/originals">沉淀系统</a>
          <a href="/products">产品系统 · 每日待办</a>
          <a href="/mindmap">产品系统 · 思维导图</a>
          <a href="/kit">收藏系统 · 工具</a>
        </div>
        <div>
          <h4>For AI</h4>
          <a href="/llms.txt" target="_blank">/llms.txt</a>
          <a href="/context/design.txt" target="_blank">/context/design.txt</a>
          <a href="/context/creator.txt" target="_blank">/context/creator.txt</a>
          <a href="/context/video-refs.txt" target="_blank">/context/video-refs.txt</a>
          <a href="/context/skills.txt" target="_blank">/context/skills.txt</a>
          <a href="/vault.json" target="_blank">/vault.json</a>
        </div>
      </div>
    </div>
    <div class="footer-watermark" aria-hidden="true">${esc(site.brandName.toLowerCase())}</div>
  </footer>

  <!-- Floating Website Hover Preview (3D) -->
  <div class="site-preview-pop" id="site-preview-pop" aria-hidden="true">
    <div class="sp-bar"><i></i><i></i><i></i><img id="sp-fav" class="sp-fav" alt="" referrerpolicy="no-referrer" /><span id="sp-url"></span></div>
    <div class="sp-shot">
      <div class="sp-fallback" id="sp-fallback"></div>
      <img id="sp-img" alt="" />
    </div>
    <div class="sp-caption" id="sp-caption"></div>
  </div>

  <div class="orbit-toast" id="orbit-toast" role="status" aria-live="polite" hidden></div>
  <button type="button" class="back-top-fab" id="back-top-fab" aria-label="回到顶部" hidden>↑ Top</button>

  <!-- ⌘K Spotlight Search -->
  <div class="modal-backdrop" id="search-modal" hidden>
    <div class="layered-modal-shell wide" role="dialog" aria-modal="true" aria-label="搜索">
      <div class="layered-modal-inner">
        <div class="search-modal-bar">
          ${renderActionSvg('search')}
          <input type="search" id="global-search-input" placeholder="搜收藏、阅读、创作、沉淀或产品" autocomplete="off" aria-label="搜索" />
          <button type="button" class="modal-close" data-close-modal aria-label="关闭搜索">Esc</button>
        </div>
        <p class="search-hint"><span class="i18n-en">↑↓ to move, Enter to open, Esc to close</span><span class="i18n-zh">↑↓ 选择，回车打开，Esc 关闭</span></p>
        <div class="search-results-list" id="global-search-results"></div>
      </div>
    </div>
  </div>

  <!-- Prompt for AI Modal: human-readable sections, copies as clean plain text -->
  <div class="modal-backdrop" id="prompt-modal" hidden>
    <div class="layered-modal-shell wide" role="dialog" aria-modal="true" aria-labelledby="prompt-modal-title">
      <div class="layered-modal-inner">
        <div class="modal-top">
          <span class="mini-pill-badge"><span class="dot-blue"></span> Prompt for AI · 复制给 AI</span>
          <button type="button" class="modal-close" data-close-modal aria-label="Close">✕</button>
        </div>
        <h2 id="prompt-modal-title-wrap" class="prompt-title-row"><span class="prompt-fav-tile"><img id="prompt-fav" alt="" referrerpolicy="no-referrer" /></span><span id="prompt-modal-title">Prompt</span></h2>
        <p class="modal-lead">这里分段显示方便你看；复制出去是干净的纯文本（没有 # 号），直接粘贴给 Claude、Gemini 或 Cursor 就行。</p>
        <div class="prompt-sheet" id="prompt-sheet"></div>
        <textarea id="prompt-edit-area" class="prompt-edit-area" rows="10" hidden></textarea>
        <div class="modal-btn-row">
          <button type="button" class="soft-pill-btn" id="prompt-edit-toggle">✎ 改一改再复制</button>
          <button type="button" class="solid-pill-btn grow" id="prompt-copy-btn">✦ 复制给 AI</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Fill-in Template Modal -->
  <div class="modal-backdrop" id="template-modal" hidden>
    <div class="layered-modal-shell wide" role="dialog" aria-modal="true" aria-labelledby="tpl-modal-title">
      <div class="layered-modal-inner">
        <div class="modal-top">
          <span class="mini-pill-badge"><span class="dot-mint"></span> 填空模板 · 填完复制给 AI</span>
          <button type="button" class="modal-close" data-close-modal aria-label="Close">✕</button>
        </div>
        <h2 id="tpl-modal-title">Template</h2>
        <p class="modal-lead" id="tpl-modal-desc"></p>
        <div class="tpl-intro"><span>会自动附带给 AI 的说明</span><p id="tpl-intro-text"></p></div>
        <form id="tpl-fill-form" class="tpl-fields"></form>
        <div class="modal-btn-row">
          <button type="button" class="soft-pill-btn" id="tpl-clear-btn">清空</button>
          <button type="button" class="solid-pill-btn grow" id="tpl-modal-copy">✦ 填好了，复制给 AI</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Add to Vault Modal -->
  <div class="modal-backdrop" id="add-vault-modal" hidden>
    <div class="layered-modal-shell" role="dialog" aria-modal="true" aria-labelledby="add-vault-title">
      <div class="layered-modal-inner">
        <div class="modal-top">
          <span class="mini-pill-badge"><span class="dot-mint"></span> Add to Orbit Vault</span>
          <button type="button" class="modal-close" data-close-modal aria-label="Close">✕</button>
        </div>
        <h2 id="add-vault-title">收录一条新参考</h2>
        <p class="modal-lead">保存后写入本地 <code>ecosystem.json</code>，自动生成「复制给 AI」提示词，并同步到 <code>/llms.txt</code>。</p>
        <form id="add-vault-form" class="clean-form">
          <div class="fb-submit-row">
            <select name="kind" class="clean-select" required>
              <optgroup label="设计（11 类精分）">
                <option value="agent-ui">AI 与 Agent 界面</option>
                <option value="ui-lib">通用与拟物组件</option>
                <option value="motion">微交互与动效</option>
                <option value="icons">动态图标与矢量</option>
                <option value="loader">思考与等待动画</option>
                <option value="webgl-3d">3D 空间与着色器</option>
                <option value="landing">产品官网标杆</option>
                <option value="personal">个人主页与花园</option>
                <option value="bento-data">Bento 与数据看板</option>
                <option value="style">字体排印与色板</option>
                <option value="gallery">审美图鉴目录</option>
              </optgroup>
              <optgroup label="学习收藏">
                <option value="prompt-hub">Prompt / Bot 市场</option>
                <option value="guide">学习指南</option>
              </optgroup>
            </select>
            <input type="text" name="tag" required placeholder="短标签，如：WebGL 3D 地图" />
          </div>
          <input type="text" name="name" required placeholder="名称，如：Spherium" />
          <input type="text" name="urlOrCmd" placeholder="网址 https://... 或安装命令 npx ...（填网址会自动抓取原站图标）" />
          <input type="text" name="icon" placeholder="自定义图标地址（可选，留空则自动用原站图标）" />
          <input type="text" name="swatches" placeholder="代表色值（可选，逗号分隔：#0E0E0E,#FCD34D）" />
          <textarea name="whyGood" rows="2" required placeholder="好在哪：两三句话"></textarea>
          <textarea name="borrow" rows="2" placeholder="可借鉴点（每行一条，会写进给 AI 的提示词）"></textarea>
          <textarea name="whenToUse" rows="2" required placeholder="怎么用：以后做什么项目时参考"></textarea>
          <button type="submit" class="solid-pill-btn full-w">保存并同步</button>
        </form>
      </div>
    </div>
  </div>

  <!-- Pro Modal -->
  <div class="modal-backdrop" id="pro-modal" hidden>
    <div class="layered-modal-shell" role="dialog" aria-modal="true" aria-labelledby="pro-modal-title">
      <div class="layered-modal-inner">
        <div class="modal-top">
          <span class="mini-pill-badge"><span class="dot-blue"></span> Orbit Pro Access</span>
          <button type="button" class="modal-close" data-close-modal aria-label="Close">✕</button>
        </div>
        <h2 id="pro-modal-title">${esc(site.proPlan.nameZh)}</h2>
        <p class="modal-lead"><span class="i18n-en">The pages in front stay free. This door opens the deeper writeups, commercial workflows, and skills.</span><span class="i18n-zh">前面这些免费看。这扇门后面是深度复盘、商业版工作流和技能。</span></p>
        <div class="price-box">
          <div>
            <span class="price-big">${esc(site.proPlan.earlyBirdPrice)}</span>
            <span class="price-badge">${esc(site.proPlan.earlyBirdLabel)}</span>
          </div>
          <span class="price-future">后续恢复 ${esc(site.proPlan.futurePrice)}</span>
        </div>
        <ul class="check-list">
          ${site.proPlan.perks.map((p) => `<li><span class="blue-check">✓</span> ${esc(p)}</li>`).join('')}
        </ul>
        <p class="pay-note">${esc(site.proPlan.countdownNote)}</p>
        <button type="button" class="solid-pill-btn full-w" id="simulate-pro-unlock">一键开启 Pro 全文预览（演示模式）</button>
      </div>
    </div>
  </div>

  ${renderShareCardModal()}

  <!-- Full-Resolution Figure Lightbox -->
  <div class="img-lightbox" id="img-lightbox" hidden role="dialog" aria-modal="true" aria-label="原图高清预览">
    <div class="ilb-topbar">
      <span class="ilb-counter" id="ilb-counter">1 / 1</span>
      <div class="ilb-actions">
        <a class="ilb-open-orig" id="ilb-open-orig" href="#" target="_blank" rel="noopener">新窗口打开原图 ↗</a>
        <button type="button" class="ilb-close" id="ilb-close" aria-label="关闭原图预览">✕ ESC</button>
      </div>
    </div>
    <button type="button" class="ilb-nav is-prev" id="ilb-prev" aria-label="上一张配图">‹</button>
    <div class="ilb-stage" id="ilb-stage">
      <img id="ilb-img" alt="" />
    </div>
    <button type="button" class="ilb-nav is-next" id="ilb-next" aria-label="下一张配图">›</button>
    <div class="ilb-caption" id="ilb-caption"></div>
  </div>

  <script>window.__BASE_PATH__ = ${JSON.stringify(siteBase())};</script>
  <script src="/site-data.js?v=${siteDataStamp(data)}" defer></script>
  ${extraDataScript}
  <script src="/app.js?v=${assetStamp}" defer></script>
</body>
</html>`);
}

/* ============================================================================
   HOME
   ============================================================================ */
function renderHomeAtelier(products) {
  const rank = (p) => (p.flagship ? -1 : ({ live: 0, beta: 1, concept: 2 }[p.stage] ?? 9));
  const list = [...products].filter((p) => !p.hideHome).sort((a, b) => rank(a) - rank(b));
  const tabs = list
    .map((p, i) => {
      const st = STAGE_META[p.stage] || STAGE_META.concept;
      const short = p.name.split('·')[0].trim();
      return `<button type="button" class="atelier-tab${i === 0 ? ' is-on' : ''}" data-product-tab="${esc(p.id)}" aria-selected="${i === 0 ? 'true' : 'false'}">
        <span class="atelier-tab-ico">${renderProductSvg(p.id)}</span>
        <span><strong>${esc(short)}</strong><small>${p.flagship ? '核心筹备 · ' : esc(st.zh) + ' · '}${esc(p.formBadge)}</small></span>
      </button>`;
    })
    .join('');
  const panels = list
    .map((p, i) => {
      const st = STAGE_META[p.stage] || STAGE_META.concept;
      return `<article class="atelier-panel${i === 0 ? ' is-on' : ''}" data-product-panel="${esc(p.id)}" data-stage="${esc(p.stage)}">
        <div class="atelier-kicker">${p.flagship ? '<span class="pill-flagship">Flagship · 核心筹备</span>' : ''}<span class="stage-pill ${st.cls}">${st.zh}</span><span>${esc(p.formBadge)}</span></div>
        <h3>${esc(p.name)}</h3>
        <p class="atelier-tag">${esc(p.tagline)}</p>
        <p>${esc(p.summary)}</p>
        <div class="atelier-metric">${esc(p.metrics)}</div>
        <div class="atelier-actions">
          <a class="solid-pill-btn" href="/products#${esc(p.id)}">${p.flagship ? '进入代码视频预览台 →' : '看完整方案 →'}</a>
          ${p.relatedArticle ? `<a class="soft-pill-btn" href="/read/${esc(p.relatedArticle)}">${esc(p.ctaLabel)}</a>` : ''}
        </div>
        <span class="atelier-mark" aria-hidden="true">${renderProductSvg(p.id)}</span>
      </article>`;
    })
    .join('');
  return `
    <section class="atelier wide-sec" id="products-sec">
      <div class="atelier-head">
        <span class="mini-pill-badge"><span class="dot-blue"></span> Product Lab · 产品舞台</span>
        <h2>先看见做出来的东西。</h2>
        <p>已上线的放在台上，构想在旁边排队。点左边，舞台换一场。 <a href="/products">进入每日待办工作台 →</a></p>
      </div>
      <div class="atelier-stage" id="product-stage">
        <div class="atelier-list" role="tablist" aria-label="产品">${tabs}</div>
        <div class="atelier-frame">
          <div class="atelier-bar" aria-hidden="true"><i></i></div>
          ${panels}
        </div>
      </div>
    </section>`;
}

function renderHomeRooms(designItems) {
  const lanes = DESIGN_LANES.map((lane) => ({
    ...lane,
    items: designItems.filter((item) => item.kind === lane.id),
  })).filter((lane) => lane.items.length);
  return `
    <section class="content-section wide-sec" id="shelf-design">
      <div class="atelier-head">
        <span class="mini-pill-badge"><span class="dot-blue"></span> Vault · 11 间设计专科展厅</span>
        <h2>进来先挑一间。</h2>
        <p>按实战场景拆成 11 个精细房间——从 Agent 对话界面、微交互、动态图标、等待球、3D 着色器，到产品官网、Bento 数据看板与字体色阶，每间都保持 4～5 个精选标杆。</p>
      </div>
      <div class="room-grid">
        ${lanes
          .map((lane) => {
            const lead = lane.items.find((item) => item.preview) || lane.items[0];
            const names = lane.items
              .slice(0, 3)
              .map((item) => item.name.split('·')[0].trim())
              .join('  ·  ');
            const bgMedia = lead.preview
              ? `<img src="${esc(lead.preview)}" alt="" />`
              : `<span class="room-bento-art" aria-hidden="true">${renderKindSvg(lane.id)}</span>`;
            return `<a class="room-card" href="/ecosystem?shelf=design&lane=${esc(lane.id)}">
              ${bgMedia}
              <span class="room-shade"></span>
              <span class="room-copy">
                <small>${esc(lane.en)}</small>
                <strong>${esc(lane.zh)}</strong>
                <em>${esc(names)}</em>
                <b>${lane.items.length}</b>
              </span>
            </a>`;
          })
          .join('')}
      </div>
      <div class="room-more">
        <a id="shelf-toolkit" href="/kit">MCP 与 Skill →</a>
        <a href="/ecosystem">全部网站 →</a>
      </div>
    </section>`;
}

export function renderHomePage(data) {
  const { site, workbench, ecosystem, originals, curated } = data;
  const firstItem = workbench.tracks[0].items[0];
  const vaultItems = ecosystem.vaultItems || [];
  const byShelf = (k) => vaultItems.filter((i) => (i.shelf || 'design') === k);
  const designItems = byShelf('design');
  const learningItems = byShelf('learning');
  const toolkitItems = byShelf('toolkit');
  const products = ecosystem.products || [];

  const logoItems = vaultItems.filter((i) => i.url);
  const logoChip = (it) => `
    <a class="logo-chip" href="${it.shelf === 'learning' ? '/learning' : '/ecosystem'}#${esc(it.id)}">
      <span class="logo-chip-ico">${favImg(it)}<b>${esc(it.name.slice(0, 1))}</b></span>
      <span class="logo-chip-name">${esc(it.name)}</span>
      <small>${esc(it.tag || it.kindLabel)}</small>
    </a>`;
  const fill = (arr) => {
    let out = [...arr];
    while (out.length && out.length < 10) out = out.concat(arr);
    return out;
  };
  const logoRowA = fill(logoItems).map(logoChip).join('');
  const logoRowB = fill([...logoItems].reverse()).map(logoChip).join('');

  const wbNavHtml = workbench.tracks
    .map(
      (track, tIdx) => `
      <div class="wb-group">
        <div class="wb-group-label">${esc(track.code)} · ${esc(track.name)}</div>
        <div class="wb-btn-list">
          ${track.items
            .map(
              (item, iIdx) => `
              <button type="button" class="wb-select-btn ${tIdx === 0 && iIdx === 0 ? 'is-selected' : ''}" data-wb-id="${esc(item.id)}">
                <span class="wb-color-dot" style="background:${esc(item.color)}"></span>
                <span class="wb-btn-title">${esc(item.name)}</span>
                <span class="wb-btn-sub">${esc(item.tier)}</span>
              </button>
            `
            )
            .join('')}
        </div>
      </div>
    `
    )
    .join('');

  const scoresHtml = (firstItem.scores || [])
    .map(
      (sc) => `
      <div class="score-meter">
        <div class="score-label-row"><span>${esc(sc.label)}</span><strong>${sc.val}%</strong></div>
        <div class="score-track"><div class="score-fill" style="width:${sc.val}%"></div></div>
      </div>
    `
    )
    .join('');

  const stats = [
    [designItems.length, '设计收藏', 'Design'],
    [learningItems.length, '学习收藏', 'Learning'],
    [toolkitItems.length, 'Skills & 工作流', 'Toolkit'],
    [products.length, '产品与构想', 'Products'],
    [originals.length + curated.length, '实战文章', 'Playbooks'],
  ];

  const bodyHtml = `
    ${renderSideDock()}

    <section class="hero-stage-wide" id="hero-stage">
      <canvas class="hero-dots-canvas" id="hero-dots" aria-hidden="true"></canvas>
      <div class="hero-aurora" aria-hidden="true"><i class="au-a"></i><i class="au-b"></i><i class="au-c"></i></div>
      <svg class="orbit-compass" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" stroke-width="0.35" />
        <circle cx="100" cy="100" r="78" fill="none" stroke="currentColor" stroke-width="0.35" stroke-dasharray="1.5 5" />
        <g class="orbit-arm"><circle cx="100" cy="5" r="2.4" fill="#2563eb" /></g>
      </svg>
      ${renderHeroFloatingCards()}

      <div class="hero-center-core">
        <div class="top-pill-badge">
          <span class="live-pulse-dot"></span>
          <span class="i18n-en">${esc(site.topPillEn)}</span>
          <span class="i18n-zh">${esc(site.topPillZh)}</span>
        </div>

        <h1 class="display-headline">
          <span class="i18n-en">
            <span class="hl-line">Our AI Workbench</span>
            <span class="hl-line">where
              <span class="tile-deck" data-deck="ai" aria-label="AI Engines">
                <span class="deck-tooltip">Gemini 4 Prism</span>
                ${renderDeckAiIcons()}
              </span>
              sharp ideas</span>
            <span class="hl-line">turn into
              <span class="tile-deck" data-deck="craft" aria-label="Craft & Products">
                <span class="deck-tooltip">SPEC-01 Hardware UI</span>
                ${renderDeckCraftIcons()}
              </span>
              real craft.</span>
          </span>
          <span class="i18n-zh">
            <span class="hl-line">属于我们的 AI 工作台</span>
            <span class="hl-line">把
              <span class="tile-deck" data-deck="ai-zh">
                <span class="deck-tooltip">主力模型与工作流</span>
                ${renderDeckAiIcons()}
              </span>
              顶尖认知与流，</span>
            <span class="hl-line">锻造成
              <span class="tile-deck" data-deck="craft-zh">
                <span class="deck-tooltip">组件与自研产品</span>
                ${renderDeckCraftIcons()}
              </span>
              产品与作品。</span>
          </span>
        </h1>

        <p class="hero-subcopy">
          <span class="i18n-en">A workspace readable by both humans and AI: every saved site, UI kit and skill tells you why it's great, and comes with a ready-to-paste prompt for your AI.</span>
          <span class="i18n-zh">一个人和 AI 都能读懂的工作台：每条收藏都写清「好在哪、怎么用」，还附带一段整理好的提示词，一键复制就能交给 AI 照着做。</span>
        </p>

        <div class="hero-cta-row">
          <a href="#shelf-design" class="solid-pill-btn lg magnetic-btn">
            <span class="i18n-en">Browse Design Inspiration ↓</span>
            <span class="i18n-zh">按类逛设计 ↓</span>
          </a>
          <a href="#orbit-console" class="soft-pill-btn lg magnetic-btn">
            <span class="i18n-en">Open AI Workbench</span>
            <span class="i18n-zh">进入 AI 工作台</span>
          </a>
        </div>

        ${renderBrandIconsStrip()}
      </div>

      <div class="hero-floor">
        ${stats
          .map(
            ([n, zh, en]) => `
            <div class="hero-stat">
              <strong data-count="${n}">0</strong>
              <span>${esc(zh)}</span>
              <small>${esc(en)}</small>
            </div>`
          )
          .join('')}
        <a class="hero-cue" href="#products-sec">往下看舞台</a>
      </div>
    </section>

    <section class="logo-wall" aria-label="已收录的网站">
      <div class="logo-wall-label"><span class="live-pulse-dot"></span> 已收录 · ${logoItems.length} 个网站正在百宝箱里</div>
      <div class="marquee-band">
        <div class="marquee-track">${logoRowA}${logoRowA}</div>
      </div>
      <div class="marquee-band is-reverse">
        <div class="marquee-track">${logoRowB}${logoRowB}</div>
      </div>
    </section>

    ${renderHomeDepotOverview(data)}

    ${renderPartsStage()}

    ${renderHomeAtelier(products)}

    <section class="stage-wrap" id="orbit-console">
      <div class="cobalt-stage-frame">
        <button type="button" class="stage-play-fab" id="stage-autoplay-btn" title="自动巡航 / 手动锁定" aria-label="Toggle auto tour">
          <span id="stage-play-icon">❚❚</span>
        </button>
        <div class="stage-inner-window">
          <div class="console-progress-track"><div class="console-progress-fill" id="console-tour-bar"></div></div>
          <div class="stage-mini-cards">
            <a href="#orbit-console" class="stage-mini-card">
              <span class="blue-app-badge">${renderDockSvg('orbit-console')}</span>
              <div><strong>Orbit Dispatch · 派工台</strong><small>总师规划、视觉工坊、并发执行</small></div>
              <span class="pill-blue">6 Engines</span>
            </a>
            <a href="#shelf-design" class="stage-mini-card">
              <span class="blue-app-badge">${renderDockSvg('shelf-design')}</span>
              <div><strong>Design Vault · 设计</strong><small>组件、动效、个人站、整站</small></div>
              <span class="pill-mint">${designItems.length} 条</span>
            </a>
            <a href="#products-sec" class="stage-mini-card">
              <span class="blue-app-badge">${renderDockSvg('products-sec')}</span>
              <div><strong>Product Lab · 产品孵化</strong><small>代码视频、已上线与新构想</small></div>
              <span class="pill-mint">${products.length} 个</span>
            </a>
          </div>

          <div class="workbench-split" id="workbench-console-area">
            <div class="wb-sidebar">${wbNavHtml}</div>
            <div class="wb-detail-card" id="wb-dossier">
              <div>
                <div class="wb-detail-top">
                  <span class="pill-blue" id="wb-tier">${esc(firstItem.tier)}</span>
                  <span class="wb-muted-badge" id="wb-badge">${esc(firstItem.badge)}</span>
                  <span class="pause-hint">鼠标移入自动暂停</span>
                </div>
                <h2 id="wb-name">${esc(firstItem.name)}</h2>
                <p class="wb-lead" id="wb-summary">${esc(firstItem.summary)}</p>
                <div class="wb-scores-row" id="wb-scores">${scoresHtml}</div>
                <div class="wb-info-grid">
                  <div class="wb-sub-card">
                    <h4>✓ 为什么它是主力配置</h4>
                    <ul id="wb-strengths">${firstItem.strengths.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
                  </div>
                  <div class="wb-sub-card">
                    <h4>! 边界与避坑</h4>
                    <p id="wb-boundaries">${esc(firstItem.boundaries)}</p>
                  </div>
                </div>
              </div>
              <div class="wb-foot-bar">
                <div class="wb-cmd-pill">
                  <code id="wb-skill">${esc(firstItem.pairedSkill)}</code>
                  <button type="button" class="copy-cmd-btn" id="wb-copy-btn" data-copy="${esc(firstItem.pairedSkill)}">Copy</button>
                </div>
                <a id="wb-article-link" ${firstItem.relatedSlug ? `href="/read/${esc(firstItem.relatedSlug)}"` : 'hidden'}>${firstItem.relatedSlug ? `${esc(firstItem.relatedTitle)} →` : ''}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Built for Humans & AI -->
    <section class="content-section wide-sec" id="dual-readable">
      <div class="sec-head-centered reveal-up">
        <span class="mini-pill-badge"><span class="dot-blue"></span> Built for Humans &amp; AI · 人和 AI 都能读</span>
        <h2>Not just a bookmark folder — a context library for AI.</h2>
        <p>人记不住每次该写什么 prompt。所以每条收藏都提前整理好了「给 AI 的那段话」，用的时候复制粘贴就行。</p>
      </div>
      <div class="dual-grid">
        <div class="dual-card tilt-3d reveal-up">
          <span class="dual-kicker">For Humans · 人看</span>
          <h3>一眼看懂好在哪</h3>
          <p>每条收藏都写清「好在哪 / 可借鉴点 / 什么时候用」；悬停卡片能看到网站预览图，点色块能直接复制色号。</p>
          <div class="dual-mini human-mini">
            <div class="hm-shot"><img src="/previews/skimbly.png" alt="" loading="lazy" /></div>
            <div class="hm-dots"><i style="background:#FFFFFF"></i><i style="background:#F6F7F9"></i><i style="background:#2563EB"></i><i style="background:#0A0A0B"></i></div>
          </div>
        </div>
        <div class="dual-card tilt-3d reveal-up is-featured">
          <span class="dual-kicker">For AI · 复制给 AI</span>
          <h3>一键复制整理好的提示词</h3>
          <p>点「✦ 复制给 AI」，拿到的是干净的纯文本：任务、参考对象、配色、重点借鉴、要求，一段都不少，也没有 # 号。</p>
          <div class="dual-mini prompt-mini">
            <div class="pm-row"><span>任务</span>请参考「Skimbly」的设计风格…</div>
            <div class="pm-row"><span>代表配色</span>#FFFFFF / #2563EB / #0A0A0B</div>
            <div class="pm-row"><span>重点借鉴</span>1. 外灰内白的双层卡片…</div>
            <button type="button" class="ai-copy-btn" data-ai-copy="v-skimbly">${renderActionSvg('sparkCheck')}<span class="btn-label">试试复制给 AI</span></button>
          </div>
        </div>
        <div class="dual-card tilt-3d reveal-up">
          <span class="dual-kicker">For Agents · 机器接口</span>
          <h3>Agent 可以直接来读</h3>
          <p>整个百宝箱同时输出成 <code>/llms.txt</code> 和 <code>/vault.json</code>，下一步接入 Orbit MCP，让 Claude Code 写页面时主动来查参考。</p>
          <div class="dual-mini term-mini">
            <div class="term-line"><span class="t-dim">$</span> curl localhost:4321/llms.txt</div>
            <div class="term-line t-green" id="term-type-line"></div>
            <div class="term-actions">
              <a href="/llms.txt" target="_blank" class="soft-pill-btn sm">打开 /llms.txt ↗</a>
              <a href="/vault.json" target="_blank" class="soft-pill-btn sm">vault.json ↗</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    ${renderHomeRooms(designItems)}

    <section class="content-section wide-sec" id="shelf-learning">
      <div class="atelier-head">
        <span class="mini-pill-badge"><span class="dot-orange"></span> Learning · 学习站点</span>
        <h2>方法、指南、练习站。</h2>
        <p>方法、指南和练习站，收在阅读系统里。别人做好的网站和工具在收藏系统。</p>
      </div>
      <div class="room-more">
        <a href="/curated#learning-sites">在阅读系统里看这 ${learningItems.length} 个学习站点 →</a>
      </div>
    </section>

    <!-- Playbook -->
    <section class="content-section wide-sec" id="playbook-sec">
      ${
        originals.length
          ? `<div class="sec-head-centered reveal-up">
        <span class="mini-pill-badge"><span class="dot-orange"></span> Journal · 沉淀系统</span>
        <h2>写给自己的思考。</h2>
        <p>规范、复盘、还没想完的话，按「用代码做视频」和「用 AI 写代码」两栏放着。</p>
      </div>
      <div class="cards-grid-2">${originals.filter((d) => d.portal === 'code-video').slice(0, 2).map(renderLayeredArticleCard).join('')}</div>
      <div class="sec-bottom-cta"><a href="/originals" class="outlined-pill-btn">打开沉淀系统，看全部 ${originals.length} 篇 →</a></div>`
          : ''
      }
      ${renderLibraryTeaser(data)}
    </section>
  `;

  const flatItems = {};
  for (const t of workbench.tracks) for (const item of t.items) flatItems[item.id] = item;

  return renderShell({
    data,
    pageTitle: 'AI Workbench, Design Vault & Product Lab',
    activeNav: 'home',
    bodyHtml,
    extraDataScript: `<script>window.__WORKBENCH_ITEMS__ = ${JSON.stringify(flatItems)};</script>`,
  });
}

/* ============================================================================
   VAULT PAGE — 画廊式审美陈列馆 + AI 多选组合拼装台
   ============================================================================ */
function renderCompoundSwitch(active, data = null) {
  const siteCount = (data?.ecosystem?.vaultItems || []).filter((it) => (it.shelf || 'design') === 'design' && it.url).length;
  const vocabCount = (data?.vocabulary?.terms || []).length;
  const skillCount = (data?.skills || []).length;
  const item = (id, href, label, badge) =>
    `<a class="pill-tab${active === id ? ' is-active' : ''}" href="${href}" aria-current="${active === id ? 'page' : 'false'}">${label}${badge ? ` <span class="lane-count">${badge}</span>` : ''}</a>`;
  return `
    <div class="pill-tabs" role="navigation" aria-label="收藏系统分目录">
      ${item('sites', '/ecosystem', '网站与设计', siteCount ? String(siteCount) : '')}
      ${item('vocabulary', '/vocabulary', '交互词典 · 标本馆', vocabCount ? `${vocabCount} 活体` : '')}
      ${item('tools', '/kit', 'MCP 与 Skill', skillCount ? String(skillCount) : '')}
    </div>`;
}

function renderReadingSwitch(active, data) {
  const articleCount = seenPieces(data).length;
  const podCount = (data.podcasts || []).length;
  const queueCount = (data.podcastQueue || []).length;
  const learnCount = (data.ecosystem?.vaultItems || []).filter((it) => it.shelf === 'learning' && it.url).length;
  const item = (id, href, label, badge) =>
    `<a class="pill-tab${active === id ? ' is-active' : ''}" href="${href}" aria-current="${active === id ? 'page' : 'false'}">${label}${badge ? ` <span class="lane-count">${badge}</span>` : ''}</a>`;
  return `
    <div class="pill-tabs reading-switch" role="navigation" aria-label="阅读系统分目录">
      ${item('articles', '/curated', '文章与帖子', String(articleCount))}
      ${item('podcasts', '/podcasts', '播客精读', queueCount ? `${podCount} · ${queueCount}待听` : String(podCount))}
      ${item('learning', '/learning', '学习站点', String(learnCount))}
    </div>`;
}

function renderProductSwitch(active) {
  const todoIco = `<svg class="ps-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4" width="17" height="17" rx="3"/><path d="M8 2.5v3M16 2.5v3M3.5 9.5h17"/><path d="m8.8 14.8 2.1 2.1 4.4-4.4"/></svg>`;
  const mapIco = `<svg class="ps-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="9" width="6.5" height="6" rx="1.8"/><rect x="15" y="3.5" width="6.5" height="5" rx="1.5"/><rect x="15" y="15.5" width="6.5" height="5" rx="1.5"/><path d="M9 12h3c1.2 0 1.2-6 3-6M9 12h3c1.2 0 1.2 6 3 6"/></svg>`;
  const item = (id, href, icon, label) =>
    `<a class="pill-tab${active === id ? ' is-active' : ''}" href="${href}" aria-current="${active === id ? 'page' : 'false'}">${icon}<span>${label}</span></a>`;
  return `
    <div class="pill-tabs product-switch" role="navigation" aria-label="产品系统页面切换">
      ${item('todo', '/products', todoIco, '每日待办')}
      ${item('mindmap', '/mindmap', mapIco, '思维导图')}
    </div>`;
}

function renderProductSubbar({ active, desc = '', actionsHtml = '' }) {
  return `
    <header class="ps-subbar" aria-label="产品系统工作台栏">
      <div class="ps-subbar-inner">
        <div class="ps-sub-left">
          ${renderProductSwitch(active)}
          <span class="ps-sub-sep" aria-hidden="true"></span>
          <p class="ps-sub-desc">${esc(desc)}</p>
        </div>
        <div class="ps-sub-actions">
          ${actionsHtml}
        </div>
      </div>
    </header>`;
}

export function renderVocabularyPage(data) {
  const bodyHtml = renderVocabularyBody(data, {
    compoundSwitchHtml: renderCompoundSwitch('vocabulary', data),
  });
  return renderShell({
    data,
    pageTitle: '交互词典 · 标本馆 · 收藏系统',
    activeNav: 'ecosystem',
    bodyHtml,
  });
}

export function renderKitPage(data) {
  const bodyHtml = `
    <div class="inner-wrap">
      <section class="inner-page-hero">
        <div class="breadcrumb-muted"><a href="/">Workbench</a> <span>›</span> <a href="/ecosystem">收藏系统</a> <span>›</span> <span>工具</span></div>
        <h1>收藏系统</h1>
        <p>别人做好的工具。MCP、Skill、工作流和填空模板，交给 Claude、Cursor 或 Codex。写给自己的话在沉淀系统。</p>
        ${renderCompoundSwitch('tools', data)}
      </section>
      ${renderOtherKit(data)}
    </div>`;
  return renderShell({ data, pageTitle: '收藏系统 · 工具', activeNav: 'ecosystem', bodyHtml });
}

export function renderLearningPage(data) {
  const items = (data.ecosystem.vaultItems || []).filter((item) => item.shelf === 'learning' && item.url);
  const bodyHtml = `
    <div class="inner-wrap vault-gallery-root" id="vault-gallery-root" data-view="gallery">
      <section class="inner-page-hero">
        <div class="breadcrumb-muted"><a href="/">Workbench</a> <span>›</span> <a href="/curated">阅读系统</a> <span>›</span> <span>学习站点</span></div>
        <h1>学习站点</h1>
        <p>方法、指南和练习站，一共 ${items.length} 个，归在阅读系统的独立子目录里。别人做好的网站和工具在收藏系统。</p>
        ${renderReadingSwitch('learning', data)}
        <div class="room-more">
          <button type="button" class="soft-pill-btn sm" data-copy-shelf="learning">${renderActionSvg('sparkCheck')}<span class="btn-label">整组复制给 AI</span></button>
        </div>
      </section>
      <section class="vault-group" data-shelf-group="learning" id="shelf-learning">
        ${renderMarkWall(items, 'learning')}
      </section>
    </div>`;
  return renderShell({
    data,
    pageTitle: '学习站点 · 阅读系统',
    activeNav: 'curated',
    bodyHtml,
  });
}

export function renderEcosystemPage(data) {
  const vaultItems = data.ecosystem.vaultItems || [];
  const designItems = vaultItems.filter((item) => (item.shelf || 'design') === 'design' && item.url);

  const groupsHtml = `
        <section class="vault-group" data-shelf-group="design" id="shelf-design">
          ${renderDesignLanes(designItems, { gallery: true })}
        </section>`;

  const bodyHtml = `
    <div class="inner-wrap vault-gallery-root" id="vault-gallery-root" data-view="gallery">
      <section class="inner-page-hero">
        <div class="breadcrumb-muted"><a href="/">Workbench</a> <span>›</span> <span>收藏系统</span></div>
        <h1>收藏系统</h1>
        <p>别人做好的网站和设计。按模块翻，也可以按收录时间看最近收进来的。勾 2～4 件，底部可以拼成一条提示词交给 AI。</p>
        ${renderCompoundSwitch('sites', data)}
        <div class="vh-controls-bar">
          <div class="view-mode-switch" role="group" aria-label="排序">
            <button type="button" class="vm-btn is-on" data-vault-order="module" aria-pressed="true">按模块</button>
            <button type="button" class="vm-btn" data-vault-order="added" aria-pressed="false">按收录</button>
          </div>
          <div class="view-mode-switch" role="group" aria-label="视图切换">
            <button type="button" class="vm-btn is-on" data-vault-view="gallery" title="带实拍预览图的画廊视图">画廊视图</button>
            <button type="button" class="vm-btn" data-vault-view="compact" title="纯规格高密度清单视图">紧凑规格</button>
          </div>
          <input type="search" id="vault-search" class="clean-search" placeholder="搜名称、风格、可借鉴点..." />
          <button type="button" class="soft-pill-btn sm" id="preset-combo-btn">${renderActionSvg('sparkCheck')}<span class="btn-label">推荐三件套</span></button>
          <button type="button" class="soft-pill-btn sm" data-open-modal="add-vault-modal">收录一条</button>
          <a href="/vocabulary" class="outlined-pill-btn sm">交互词典 · ${(data.vocabulary?.terms || []).length} 活体标本</a>
        </div>
      </section>

      ${groupsHtml}
    </div>

    <!-- Floating Multi-Select AI Context Composer Tray -->
    <div class="composer-tray" id="vault-composer-tray" hidden>
      <div class="ct-left">
        <span class="ct-count-badge" id="ct-count">0</span>
        <div class="ct-chips" id="ct-chips"></div>
      </div>
      <div class="ct-right">
        <select id="ct-scene-select" class="ct-scene-select" aria-label="目标场景">
          <option value="新做一个高质感产品官网 / 落地页">用于：新做产品官网</option>
          <option value="重构升级现有 Web 应用界面与交互">用于：升级现有界面</option>
          <option value="搭建 AI Agent 工作台或对话交互界面">用于：搭建 Agent 界面</option>
        </select>
        <button type="button" class="soft-pill-btn sm" id="ct-clear-btn">清空</button>
        <button type="button" class="ai-copy-btn lg-copy" id="ct-copy-combo-btn">${renderActionSvg('sparkCheck')}<span class="btn-label">合并复制给 AI</span></button>
      </div>
    </div>
  `;

  return renderShell({
    data,
    pageTitle: '收藏系统 · 网站',
    activeNav: 'ecosystem',
    bodyHtml,
  });
}

/* ============================================================================
   PRODUCTS PAGE — 工业研发实验室 + FrameScript 代码视频工坊预览台
   ============================================================================ */
function renderFrameScriptSpotlight(p) {
  if (!p) return '';
  return `
    <section class="fs-spotlight" id="framescript">
      <div class="fs-left">
        <div class="fs-kicker-row">
          <span class="pill-flagship">FLAGSHIP SLOT · 核心筹备位</span>
          <span class="pill-gray">${esc(p.formBadge)}</span>
        </div>
        <h2>${esc(p.name)}</h2>
        <p class="fs-lead">${esc(p.tagline)}</p>
        <p class="fs-desc">${esc(p.summary)}</p>

        <div class="fs-scene-tabs" role="tablist" aria-label="切换代码视频分镜预览">
          <button type="button" class="fs-scene-btn is-on" data-fs-scene="hook">
            <span>01</span>
            <div><strong>开场痛点卡点</strong><small>大字重排版 + 节拍高亮</small></div>
          </button>
          <button type="button" class="fs-scene-btn" data-fs-scene="ui">
            <span>02</span>
            <div><strong>真实组件镜头</strong><small>100% 还原前端真实交互</small></div>
          </button>
          <button type="button" class="fs-scene-btn" data-fs-scene="chart">
            <span>03</span>
            <div><strong>数据增长叙事</strong><small>弹簧曲线 + 指标跳变</small></div>
          </button>
        </div>

        <pre class="fs-code-box"><code id="fs-code-view">&lt;Sequence from={0} durationInFrames={90} spring="snappy"&gt;
  &lt;KineticHeadline accent="#3B82F6" beatSync /&gt;
  &lt;CaptionTrack voice="zh-studio" text="改一行文案，整支 60fps 成片即刻重渲" /&gt;
&lt;/Sequence&gt;</code></pre>

        <div class="fs-bottom-actions">
          <button type="button" class="want-btn lg-want" data-want="framescript">${renderActionSvg('upvoteSpark')}<span>想要优先内测</span> <b class="want-count" data-want-count="framescript">0</b></button>
          ${p.relatedArticle ? `<a href="/read/${esc(p.relatedArticle)}" class="soft-pill-btn">${esc(p.ctaLabel)}</a>` : ''}
        </div>
      </div>

      <div class="fs-right">
        <div class="fs-studio-monitor" id="fs-monitor" data-ratio="16:9" data-scene="hook">
          <div class="fsm-topbar">
            <span class="fsm-rec"><i class="rec-dot"></i> RENDER PREVIEW · 60 FPS</span>
            <div class="fsm-ratio-btns" role="group" aria-label="画幅比例切换">
              <button type="button" class="is-on" data-fs-ratio="16:9">16:9 横屏</button>
              <button type="button" class="is-on-alt" data-fs-ratio="9:16">9:16 竖屏</button>
            </div>
          </div>

          <div class="fsm-viewport-wrap">
            <div class="fsm-viewport" id="fsm-viewport">
              <div class="fsm-stage-scene is-on" data-fs-panel="hook">
                <span class="fsv-chip">SCENE 01 · HOOK</span>
                <h4>别再抽盲盒式生成视频。<br/><em>用代码精准控住每一帧。</em></h4>
                <div class="fsv-beat-pills"><span>00.0s 痛点</span><span>01.2s 转折</span><span>02.4s 定调</span></div>
              </div>
              <div class="fsm-stage-scene" data-fs-panel="ui">
                <span class="fsv-chip">SCENE 02 · LIVE UI</span>
                <div class="fsv-mock-ui">
                  <div class="fmu-bar"><i></i><i></i><span>orbit.studio/vault</span></div>
                  <div class="fmu-body">
                    <strong>真实 React 组件直接入镜</strong>
                    <span>字体、圆角、阴影零失真 · 自动推拉特写镜头</span>
                  </div>
                </div>
              </div>
              <div class="fsm-stage-scene" data-fs-panel="chart">
                <span class="fsv-chip">SCENE 03 · DATA STORY</span>
                <div class="fsv-bars">
                  <div><i style="height:34%"></i><small>手剪</small></div>
                  <div><i style="height:52%"></i><small>黑盒生成</small></div>
                  <div class="is-hi"><i style="height:92%"></i><small>FrameScript</small></div>
                </div>
                <strong class="fsv-metric">成片迭代提速 8.5× · 改字零废片</strong>
              </div>
            </div>
          </div>

          <div class="fsm-timeline">
            <button type="button" class="fsm-play-btn" id="fs-play-toggle" aria-label="播放或暂停时间轴">❚❚</button>
            <div class="fsm-tracks">
              <div class="fsm-playhead" id="fs-playhead"></div>
              <div class="fsm-track t-video"><span>Scene_01.tsx</span><span>UI_Zoom.tsx</span><span>Metric_End.tsx</span></div>
              <div class="fsm-track t-audio"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
            </div>
            <code class="fsm-timecode" id="fs-timecode">00:01:24</code>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderLabBench() {
  return `
    <section class="lab-bench" id="lab-bench">
      <div class="lab-bench-head">
        <span class="mini-pill-badge"><span class="dot-blue"></span> 小工具</span>
        <h2>现在就能用的几件。</h2>
        <p>点左边换一件，当场出结果。都在这台浏览器里，不用另开环境。</p>
      </div>
      <div class="lab-stage">
        <div class="lab-rail" role="tablist" aria-label="小工具">
          <button type="button" class="lab-tab is-on" data-lab-tool="grain" role="tab" aria-selected="true"><b>${renderProductSvg('motion-spec')}</b><span><strong>散开</strong><small>划过，再聚回来</small></span></button>
          <button type="button" class="lab-tab" data-lab-tool="slip" role="tab" aria-selected="false"><b>${renderProductSvg('handoff-keeper')}</b><span><strong>交接单</strong><small>五格，交给下一窗</small></span></button>
          <button type="button" class="lab-tab" data-lab-tool="swatch" role="tab" aria-selected="false"><b>${renderProductSvg('style-dna')}</b><span><strong>四色玻璃</strong><small>从一张图里取四色</small></span></button>
          <button type="button" class="lab-tab" data-lab-tool="folio" role="tab" aria-selected="false"><b>${renderProductSvg('folio-press')}</b><span><strong>长图目录</strong><small>正文切成可跳的节</small></span></button>
          <button type="button" class="lab-tab" data-lab-tool="plastic" role="tab" aria-selected="false"><b>${renderProductSvg('deplastic')}</b><span><strong>去塑料</strong><small>拣出空转的词</small></span></button>
          <button type="button" class="lab-tab" data-lab-tool="night" role="tab" aria-selected="false"><b>${renderProductSvg('night-slip')}</b><span><strong>夜间纸条</strong><small>三行，带到明天</small></span></button>
        </div>
      <div class="lab-panes">
        <article class="lab-pane is-on" id="tool-grain" data-lab-pane="grain">
          <header>
            <h3>散开</h3>
            <p>这是台上的一件小工具。划过这四个字，点会让开；离开后再聚回来。点一下，再散一次。</p>
          </header>
          <div class="grain-stage" data-word="散开再聚">
            <canvas id="grain-stage" aria-hidden="true"></canvas>
          </div>
        </article>
        <article class="lab-pane" id="tool-slip" data-lab-pane="slip">
            <header><h3>交接单</h3><p>对话快满的时候，留下下一窗能接上的五格。</p></header>
            <div class="lab-grid">
              <label>目标<input id="slip-goal" value="让收藏从网页进到百宝箱" /></label>
              <label>已验证<textarea id="slip-done" rows="2">截图和四色能在这一页取出来</textarea></label>
              <label>排除过的方向<textarea id="slip-out" rows="2">先不做账号系统</textarea></label>
              <label>关键文件<input id="slip-files" value="content/catalog/ecosystem.json" /></label>
              <label>下一步<input id="slip-next" value="插件按钮只做截图、四色、一句好在哪" /></label>
            </div>
            <pre class="lab-out" id="slip-out-view"></pre>
            <button type="button" class="solid-pill-btn" id="slip-copy">复制交接单</button>
          </article>
          <article class="lab-pane" id="tool-swatch" data-lab-pane="swatch">
            <header><h3>四色玻璃</h3><p>底、面、字、一个强调。多出来的颜色先拿掉。</p></header>
            <div class="swatch-presets" id="swatch-presets">
              <button type="button" data-swatch="paper">纸色工作台</button>
              <button type="button" data-swatch="cloth">认知布</button>
              <button type="button" data-swatch="ink">墨</button>
            </div>
            <label class="swatch-file">或放一张图<input id="swatch-file" type="file" accept="image/*" /></label>
            <div class="swatch-row" id="swatch-row"></div>
            <p class="lab-prompt" id="swatch-prompt"></p>
            <button type="button" class="solid-pill-btn" id="swatch-copy">复制这四色</button>
          </article>
          <article class="lab-pane" id="tool-folio" data-lab-pane="folio">
            <header><h3>长图目录</h3><p>按空行分节。短段当成标题，长段留在正文里。</p></header>
            <textarea id="folio-src" rows="7">一个人打开太长的对话，往往不是因为问题大，而是因为上一窗没留下能接上的句子。

交接单只要五格。目标、已验证、排除过的方向、关键文件、下一步。下一步只写一个动作。

色不是感觉。四色就够：底、面、字、一个强调。多出来的颜色先拿掉。

长文要能跳。目录是给人回查的，不是给作者展示结构的。</textarea>
            <div class="folio-read">
              <ol class="folio-toc" id="folio-toc"></ol>
              <div class="folio-prose" id="folio-prose"></div>
            </div>
          </article>
          <article class="lab-pane" id="tool-plastic" data-lab-pane="plastic">
            <header><h3>去塑料</h3><p>贴上一句介绍。空转的词会被点出来。</p></header>
            <textarea id="plastic-src" rows="4">我们致力于赋能每一位创作者，打造一站式智能驱动的闭环体验，重新定义效率。</textarea>
            <div class="plastic-read" id="plastic-read"></div>
            <p class="lab-prompt" id="plastic-note"></p>
          </article>
          <article class="lab-pane" id="tool-night" data-lab-pane="night">
            <header><h3>夜间纸条</h3><p>做成了，卡住了，明天第一件。三行就收工。</p></header>
            <div class="lab-grid">
              <label>做成了<textarea id="night-done" rows="2">产品页台上放了五件能直接用的小样</textarea></label>
              <label>卡住了<textarea id="night-stuck" rows="2">长图里的字还要人来贴，图片自己还读不了</textarea></label>
              <label>明天第一件<input id="night-next" value="只把交接单五格用在一个真实任务上" /></label>
            </div>
            <pre class="lab-out" id="night-out"></pre>
            <button type="button" class="solid-pill-btn" id="night-copy">复制今晚的纸条</button>
          </article>
        </div>
      </div>
    </section>`;
}

export function renderProductsPage(data) {
  const ico = {
    today: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2 12h2.2M19.8 12H22M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>`,
    tomorrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v3M5.6 5.6l2.1 2.1M18.4 5.6l-2.1 2.1M3 13h18M7 17h10M9 21h6"/></svg>`,
    week: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 10h18M8 14h3M13 14h3M8 18h3"/></svg>`,
    all: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h11"/></svg>`,
    inbox: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7"/><path d="M4 13h4.5l1.8 2.5h3.4l1.8-2.5H20v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5Z"/></svg>`,
    cal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>`,
    chevL: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,
    chevR: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
    chevD: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>`,
    upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m0 0-4 4m4-4 4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>`,
    note: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>`,
  };

  const todoActionsHtml = `
    <button type="button" class="ps-act-btn" id="td-copy-md" title="把当前日期视图的待办复制为 Markdown 清单">${ico.copy}<span>复制清单</span></button>
    <button type="button" class="ps-act-btn" id="td-export-json" title="导出全部待办与每日小结为 JSON 备份">${ico.download}<span>导出备份</span></button>
    <button type="button" class="ps-act-btn" id="td-import-json" title="从 JSON 备份恢复待办">${ico.upload}<span>导入</span></button>
    <input type="file" id="td-import-file" accept="application/json" hidden />
  `;

  const bodyHtml = `
    <div class="ps-shell td-studio" id="todo-workbench">
      ${renderProductSubbar({
        active: 'todo',
        desc: '按日期记录与推进每日事项，支持子任务、备忘与截图',
        actionsHtml: todoActionsHtml,
      })}

      <div class="td-scroll-stage">
        <div class="td-page-wrap">
          <div class="td-workspace">
        <!-- 左侧：智能视图 + 月视图小日历 + 有记录的日期轴 -->
        <aside class="td-rail" aria-label="按日期筛选待办">
          <nav class="td-nav-card" role="tablist" aria-label="待办视图">
            <button type="button" class="td-nav-btn is-on" data-td-view="today" role="tab" aria-selected="true">
              <span class="td-nav-ico">${ico.today}</span>
              <span class="td-nav-txt">今天</span>
              <em class="td-nav-cnt" id="td-cnt-today">0</em>
            </button>
            <button type="button" class="td-nav-btn" data-td-view="tomorrow" role="tab" aria-selected="false">
              <span class="td-nav-ico">${ico.tomorrow}</span>
              <span class="td-nav-txt">明天</span>
              <em class="td-nav-cnt" id="td-cnt-tomorrow">0</em>
            </button>
            <button type="button" class="td-nav-btn" data-td-view="week" role="tab" aria-selected="false">
              <span class="td-nav-ico">${ico.week}</span>
              <span class="td-nav-txt">近 7 天</span>
              <em class="td-nav-cnt" id="td-cnt-week">0</em>
            </button>
            <button type="button" class="td-nav-btn" data-td-view="all" role="tab" aria-selected="false">
              <span class="td-nav-ico">${ico.all}</span>
              <span class="td-nav-txt">全部日期</span>
              <em class="td-nav-cnt" id="td-cnt-all">0</em>
            </button>
            <button type="button" class="td-nav-btn" data-td-view="inbox" role="tab" aria-selected="false">
              <span class="td-nav-ico">${ico.inbox}</span>
              <span class="td-nav-txt">未排期</span>
              <em class="td-nav-cnt" id="td-cnt-inbox">0</em>
            </button>
          </nav>

          <section class="td-cal-card" aria-label="日历选天">
            <div class="td-cal-head">
              <strong class="td-cal-month" id="td-cal-title"></strong>
              <div class="td-cal-ops">
                <button type="button" class="td-icon-btn" id="td-cal-prev" aria-label="上个月">${ico.chevL}</button>
                <button type="button" class="td-cal-today-btn" id="td-cal-today">今</button>
                <button type="button" class="td-icon-btn" id="td-cal-next" aria-label="下个月">${ico.chevR}</button>
              </div>
            </div>
            <div class="td-cal-weekdays" aria-hidden="true">
              <span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span>
            </div>
            <div class="td-cal-grid" id="td-cal-grid" role="grid" aria-label="选择某一天查看待办"></div>
          </section>

          <section class="td-days-card" aria-label="有记录的日期">
            <div class="td-days-head">
              <span>有记录的日期</span>
              <span class="td-days-total" id="td-days-total">0 天</span>
            </div>
            <div class="td-days-list" id="td-days-list"></div>
          </section>
        </aside>

        <!-- 右侧主工作台（外灰内白双层卡） -->
        <section class="td-stage-shell" aria-label="待办清单主区">
          <div class="td-stage-surface">
            <!-- 当日抬头与进度条 -->
            <div class="td-stage-head">
              <div class="td-stage-title-col">
                <div class="td-stage-title-row">
                  <h2 id="td-stage-title">今天</h2>
                  <span class="td-stage-badge" id="td-stage-badge"></span>
                  <div class="td-day-stepper" id="td-day-stepper">
                    <button type="button" class="td-icon-btn" id="td-prev-day" title="前一天" aria-label="切换到前一天">${ico.chevL}</button>
                    <button type="button" class="td-icon-btn" id="td-next-day" title="后一天" aria-label="切换到后一天">${ico.chevR}</button>
                  </div>
                </div>
                <p class="td-stage-stats" id="td-stage-stats"></p>
              </div>
              <div class="td-progress-box" aria-label="当日完成进度">
                <div class="td-progress-meta">
                  <span>完成进度</span>
                  <strong id="td-progress-pct">0%</strong>
                </div>
                <div class="td-progress-track"><i id="td-progress-fill" style="width:0%"></i></div>
              </div>
            </div>

            <!-- 逾期未完成顺延条（仅今天视图且有历史未完成时出现） -->
            <div class="td-overdue-bar" id="td-overdue-bar" hidden>
              <span class="td-overdue-msg" id="td-overdue-msg"></span>
              <div class="td-overdue-ops">
                <button type="button" class="td-overdue-btn is-primary" id="td-rollover-btn">一键顺延到今天</button>
                <button type="button" class="td-overdue-btn" id="td-overdue-view-btn">去查看</button>
              </div>
            </div>

            <!-- 顶部新待办录入区（新事项始终在最上方输入，并置顶插入第一条） -->
            <form class="td-composer" id="td-composer">
              <div class="td-comp-main">
                <span class="td-comp-plus">${ico.plus}</span>
                <input type="text" id="td-comp-input" maxlength="200" placeholder="写一件新待办，回车直接加到最上面…" aria-label="添加一条新待办" autocomplete="off" />
                <button type="submit" class="td-comp-submit" id="td-comp-submit">添加到顶部</button>
              </div>
              <div class="td-comp-bar">
                <div class="td-comp-group">
                  <label class="td-comp-date-pill" title="设置这条待办的归属日期">
                    ${ico.cal}
                    <span id="td-comp-day-label">今天</span>
                    <input type="date" id="td-comp-day" aria-label="选择新待办日期" />
                  </label>
                  <button type="button" class="td-comp-clear-day" id="td-comp-nodate" title="不设日期（放进未排期）">未排期</button>
                </div>

                <div class="td-comp-sep" aria-hidden="true"></div>

                <div class="td-comp-pri-group" role="group" aria-label="预设优先级">
                  <button type="button" class="td-mini-pill is-on" data-comp-pri="0">普通</button>
                  <button type="button" class="td-mini-pill" data-comp-pri="1">低</button>
                  <button type="button" class="td-mini-pill" data-comp-pri="2">中</button>
                  <button type="button" class="td-mini-pill is-high" data-comp-pri="3">高优</button>
                </div>

                <div class="td-comp-sep" aria-hidden="true"></div>

                <select class="td-comp-select" id="td-comp-slot" aria-label="时间段">
                  <option value="">全天</option>
                  <option value="morning">上午</option>
                  <option value="afternoon">下午</option>
                  <option value="evening">晚上</option>
                </select>

                <div class="td-comp-tags" role="group" aria-label="选择分类标签">
                  <button type="button" class="td-tag-opt" data-comp-tag="产品">产品</button>
                  <button type="button" class="td-tag-opt" data-comp-tag="开发">开发</button>
                  <button type="button" class="td-tag-opt" data-comp-tag="内容">内容</button>
                  <button type="button" class="td-tag-opt" data-comp-tag="会议">会议</button>
                  <button type="button" class="td-tag-opt" data-comp-tag="日常">日常</button>
                </div>

                <button type="button" class="td-comp-more-btn" id="td-comp-more-btn" aria-expanded="false">
                  ${ico.sliders}<span>补充详情</span>
                </button>
              </div>

              <div class="td-comp-extra" id="td-comp-extra" hidden>
                <textarea id="td-comp-note" rows="3" maxlength="6000" placeholder="补充任务背景、验收标准或当时想到的细节…（⌘/Ctrl + Enter 直接添加到顶部）" aria-label="新待办详细备注"></textarea>
                <div class="td-comp-extra-grid">
                  <input type="text" id="td-comp-subtasks" placeholder="快速拆子任务：用分号 ; 隔开（如：定方案; 写接口; 自测上线）" aria-label="快速拆分子任务" />
                  <input type="url" id="td-comp-link" placeholder="参考链接（可选 https://...）" aria-label="参考链接" />
                </div>
              </div>
            </form>

            <!-- 筛选、搜索与排序栏 -->
            <div class="td-controls">
              <div class="td-filters" id="td-filters" role="group" aria-label="筛选待办"></div>
              <div class="td-controls-right">
                <label class="td-search-box">
                  ${ico.search}
                  <input type="search" id="td-search" placeholder="搜索待办、备注、子任务…" aria-label="搜索待办" />
                </label>
                <select class="td-sort-select" id="td-sort" aria-label="排序方式">
                  <option value="newest">最新在最上</option>
                  <option value="priority">按优先级</option>
                  <option value="manual">手动顺序</option>
                </select>
              </div>
            </div>

            <!-- 进行中待办列表容器（最新添加的始终出现在最顶部） -->
            <div class="td-list-stage" id="td-open-container"></div>

            <!-- 已完成折叠区 -->
            <div class="td-done-wrap" id="td-done-wrap" hidden>
              <button type="button" class="td-done-toggle" id="td-done-toggle" aria-expanded="false">
                <span class="td-done-chev">${ico.chevD}</span>
                <span id="td-done-label">已完成 0</span>
              </button>
              <div class="td-done-panel" id="td-done-panel" hidden>
                <ul class="td-list is-done-list" id="td-done-list"></ul>
                <div class="td-done-foot">
                  <button type="button" class="td-clear-done" id="td-clear-done">清理当前已完成</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
        </div>
      </div>

      <input type="file" id="td-image-file" accept="image/*" multiple hidden />
      <div class="td-undo-bar" id="td-undo-bar" hidden role="status" aria-live="polite">
        <span id="td-undo-msg">已删除一条待办</span>
        <button type="button" id="td-undo-btn">撤销</button>
      </div>
    </div>
  `;

  return renderShell({
    data,
    pageTitle: '每日待办 · 产品系统',
    activeNav: 'products',
    bodyHtml,
    bodyClass: 'is-products-todo-page',
    showPaidDoor: false,
  });
}

export function renderMindmapPage(data) {
  const bodyHtml = renderMindmapBody({
    subbarHtml: renderProductSubbar({
      active: 'mindmap',
      desc: '图形化拆解思路与汇报框架，支持 4 种结构、大纲互转与高清导出',
      actionsHtml: renderMindmapSubbarActions(),
    }),
  });
  return renderShell({
    data,
    pageTitle: '思维导图 · 产品系统',
    activeNav: 'products',
    bodyHtml,
    headExtra: `<link rel="stylesheet" href="/vendor/mind-elixir/MindElixir.css?v=${assetStamp}" />`,
    extraDataScript: `<script type="module" src="/mindmap.js?v=${assetStamp}"></script>`,
    bodyClass: 'is-products-mindmap-page',
    showPaidDoor: false,
  });
}

/* ============================================================================
   CATALOG & READER
   ============================================================================ */
const PRESSES = [
  { id: 'cognition', name: '认知', en: 'Cognition', line: '泡泡oc 的四层认知长文：从一元、二元、多元走到十楼看二楼的系统视角。' },
  { id: 'product', name: '产品', en: 'Product', line: '奔跑的大毛腿双篇：AI 怎么跟完一个需求全程，以及五层技术栈到底要懂到哪一层。' },
  { id: 'practice', name: '做法', en: 'Practice', line: 'Anthropic 各团队怎么用 Claude Code、Addy Osmani 怎么验收、Karpathy 的日常四支柱。' },
  { id: 'creators', name: '做成', en: 'Making', line: 'Tobi 怎么让 Claude 像真工作室一样做设计、Dan Koe 的一人创意团队、甲维斯机的代码爆炸大片。' },
  { id: 'other', name: '其他', en: 'Other', line: '' },
];
const PRESS_BY_ID = Object.fromEntries(PRESSES.map((p) => [p.id, p]));

function bookFaceTitle(article) {
  return article.title || article.coverTitle || '';
}

function bookTitleHtml(article) {
  return bookFaceTitle(article)
    .split('|')
    .map((part) => esc(part.trim()))
    .filter(Boolean)
    .join('<br>');
}

function renderBook(article, index) {
  const press = PRESS_BY_ID[article.publisher] || PRESS_BY_ID.other;
  const num = String(index + 1).padStart(2, '0');
  const isSource = article.layout === 'source';
  const note = String(article.studioNoteBody || article.summary || '').replace(/\s+/g, ' ');
  const imprint = article.originalAuthor || press.name;
  const faces = ['poster', 'band', 'index', 'ticket', 'low'];
  const face = faces.includes(article.coverFace) ? article.coverFace : faces[index % faces.length];
  const sections = (article.toc || []).length;
  const faceChars = [...bookFaceTitle(article)].filter((ch) => ch.trim() && !'一—-：:'.includes(ch));
  const glyph = faceChars[0] || '';
  const dek = String(article.summary || article.subtitle || note).replace(/\s+/g, ' ');
  return `
    <a class="book press-${esc(press.id)} face-${esc(face)}" href="/read/${esc(article.slug)}" data-publisher="${esc(press.id)}" data-search="${esc(
      [article.title, article.summary, article.category, article.originalAuthor, article.originalOrg, note].filter(Boolean).join(' ')
    )}" style="--i:${index}">
      <span class="book-3d">
        <span class="book-spine" aria-hidden="true"><b>${num}</b></span>
        <span class="book-board">
          <span class="book-face" data-glyph="${esc(glyph)}">
            <span class="book-press-row">${article.sourceUrl ? favImg({ url: article.sourceUrl }, 'book-fav') : ''}<span class="book-press">${esc(press.name)}</span><span class="book-chip">${sections ? `${sections} 节` : '全文'}</span></span>
            <span class="book-title">${bookTitleHtml(article)}</span>
            <span class="book-dek">${esc(dek)}</span>
            <span class="book-foot">
              <span class="book-author">${esc(imprint)}</span>
              <span role="button" tabindex="0" class="book-copy-ai" data-ai-copy="curated-${esc(article.slug)}" title="复制这篇的提示词给 AI">复制</span>
            </span>
          </span>
        </span>
      </span>
    </a>
  `;
}

const SEEN_TAG_ORDER = [
  'Agent',
  'AI编程',
  '提示词',
  '设计审美',
  '视频创作',
  '视觉生图',
  '自媒体',
  '产品思维',
  '认知判断',
  '表达写作',
  '学习成长',
  '创业出海',
];
const SEEN_TAG_COLORS = {
  Agent: '#2563eb',
  AI编程: '#4f46e5',
  提示词: '#0891b2',
  设计审美: '#7c3aed',
  视频创作: '#db2777',
  视觉生图: '#c026d3',
  自媒体: '#e11d48',
  产品思维: '#0d9488',
  认知判断: '#ea580c',
  表达写作: '#d97706',
  学习成长: '#059669',
  创业出海: '#65a30d',
};

function seenTagColor(tag) {
  if (SEEN_TAG_COLORS[tag]) return SEEN_TAG_COLORS[tag];
  let hue = 0;
  for (const ch of String(tag)) hue = (hue * 33 + ch.codePointAt(0)) % 360;
  const s = 0.62;
  const l = 0.42;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => {
    const k = (n + hue / 30) % 12;
    const c = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * c)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

function seenTagChip(tag) {
  const color = seenTagColor(tag);
  return `<span class="post-tag" data-tag="${esc(tag)}" style="--tag:${color}"><label class="tag-swatch"><input type="color" value="${color}" data-color-for="${esc(tag)}" aria-label="改${esc(tag)}的颜色" /></label><button type="button" class="tag-name">${esc(tag)}</button><button type="button" class="tag-x" aria-label="从这篇拿掉${esc(tag)}">×</button></span>`;
}

function seenSearchText(article) {
  return [article.title, article.subtitle, article.summary, ...(article.tags || []), article.originalAuthor, article.originalOrg, article.studioNoteBody]
    .filter(Boolean)
    .join(' ');
}

function renderSeenRow(article, { hit = true } = {}) {
  const who = [article.originalAuthor, article.originalOrg].filter(Boolean).join(' · ');
  const tags = article.tags || [];
  return `
    <a class="post-row${hit ? ' seen-hit' : ''}" href="/read/${esc(article.slug)}" data-slug="${esc(article.slug)}" data-tags="${esc(tags.join(','))}" data-search="${esc(seenSearchText(article))}">
      ${article.cover ? `<img class="post-cover" src="${esc(article.cover)}" alt="" />` : '<span class="post-cover is-empty" aria-hidden="true"></span>'}
      <span class="post-main">
        <span class="post-title">${esc(article.title)}</span>
        <span class="post-keep">${esc(article.summary || '')}</span>
        <span class="post-foot">
          <span class="rs-row-badge" data-rs-row-badge hidden></span>
          ${who ? `<span class="post-by">${esc(who)}</span>` : ''}
          ${tags.map((tag) => `<span class="post-tag is-quiet" style="--tag:${seenTagColor(tag)}">${esc(tag)}</span>`).join('')}
        </span>
      </span>
    </a>`;
}

const COVER_FULL = new Set([
  'ai-agent-book-3',
  'anthropic-teams-claude-code',
  'claude-code-verification',
  'how-to-articulate',
  'one-hour-lifes-work',
  'ai-pm-jobs-2026',
  'jensen-2011-perspective',
  'learn-to-earn',
  'dan-koe-ai-business-2027',
  'iso-explode-film',
  'karpathy-nozelcode-ai-system',
  'lauren-tan-grok-garden',
  'martell-five-shifts',
  'pm-ai-full-cycle',
  'pm-tech-stack',
  'same-landing-page',
  'tobi-claude-studio-design',
  'xhs-tool-chain',
  'anthropic-fde-course',
  'ai-frontend-design-rules',
  'cognition-booklist-24',
  'ai-jobs-sixteen',
  'geo-five-jobs',
  'a2ui-1',
  'neon-agent-team',
  'post-ai-decade',
  'orchestrator-core',
  'antigravity-code-video',
  'codefilm-studio',
  'dangerously-good-ai-agents',
  'douyin-open-cli',
  'trading-system-six-steps',
  'ai-code-animation-guide',
  'ai-industry-full-map',
  'video-remake-mcp',
  'geo-user-intent',
  'ai-video-100-prompts',
  'practice-output-small-things',
  'get-smart-with-money',
  'jacky-skill-year',
  'oil-ui-035',
  'vibe-coding-addiction',
  'gemini-flow-tvc',
  'editorial-cover-skill',
  'apple-product-visuals',
  'eric-phd-dropout-ai-sidehustle',
  'ai-creator-zero-to-one',
  'tudoujie-prompts-core',
  'gemini-neon-apple-motion',
  'agent-roadmap-interview',
  'smart-win-next-decade-zh',
  'ai-edit-30w-workflow',
  'antigravity-chatcut-daily-video',
  '10-ai-3d-web-design-sites',
  'nano-banana-3-full-guide',
  'writing-metacognition-training',
  'nano-banana-3-review-khazix',
]);

function coverFit(article) {
  if (COVER_FULL.has(article.slug)) return 'full';
  const dims = coverDims(article.cover);
  if (dims && dims.w > 0 && dims.h > 0 && dims.w / dims.h >= 1.2) return 'full';
  return 'slice';
}

const coverDimCache = new Map();
function readImageSize(buf) {
  if (buf.length > 24 && buf[0] === 0x89 && buf[1] === 0x50) {
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  }
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length - 8) {
      if (buf[i] !== 0xff) {
        i += 1;
        continue;
      }
      const marker = buf[i + 1];
      if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
        return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
      }
      if (marker === 0xd8 || marker === 0x01) {
        i += 2;
        continue;
      }
      const len = buf.readUInt16BE(i + 2);
      if (!len) break;
      i += 2 + len;
    }
  }
  return null;
}

function coverDims(src) {
  if (!src || coverDimCache.has(src)) return coverDimCache.get(src) || null;
  const file = join(dirname(fileURLToPath(import.meta.url)), '../public', String(src).replace(/^\//, ''));
  let dims = null;
  try {
    if (existsSync(file)) dims = readImageSize(readFileSync(file));
  } catch {
    dims = null;
  }
  coverDimCache.set(src, dims);
  return dims;
}

function coverImg(article, { doc = false, lazy = false } = {}) {
  const fit = coverFit(article);
  const dims = coverDims(article.cover);
  const wh = dims ? ` width="${dims.w}" height="${dims.h}"` : '';
  const cls = doc ? `doc-cover is-${fit}` : `post-cover is-${fit}`;
  const load = doc ? ' fetchpriority="high"' : lazy ? ' loading="lazy"' : '';
  const img = `<img class="${cls}" src="${esc(article.cover)}" alt=""${wh} decoding="async"${load} />`;
  if (doc && fit === 'slice') {
    return `<span class="doc-cover-frame">${img}<span class="doc-cover-fade" aria-hidden="true"></span></span>`;
  }
  return img;
}

function renderSeenCard(article, index = 0) {
  const who = [article.originalAuthor, article.originalOrg].filter(Boolean).join(' · ');
  const tags = article.tags || [];
  const tint = seenTagColor(tags[0] || '');
  return `
    <article class="post-card seen-hit" data-slug="${esc(article.slug)}" data-read-status="unread" data-added="${esc(article.added || '')}" data-tags="${esc(tags.join(','))}" data-search="${esc(seenSearchText(article))}">
      <a class="post-card-link" href="/read/${esc(article.slug)}">
        ${article.cover ? coverImg(article, { lazy: index > 3 }) : `<span class="post-cover is-empty" style="--tag:${tint}" aria-hidden="true"></span>`}
        <span class="post-main">
          <span class="post-title">${esc(article.title)}</span>
          <span class="post-keep">${esc(article.summary || '')}</span>
          ${who ? `<span class="post-by">${esc(who)}</span>` : ''}
        </span>
      </a>
      <div class="post-status-row" data-rs-card-bar="${esc(article.slug)}">
        <span class="rs-badge is-unread" data-rs-badge><i class="rs-dot" aria-hidden="true"></i><span class="rs-label">未读</span></span>
        <div class="rs-quick-group" role="group" aria-label="快捷标记阅读状态">
          <button type="button" class="rs-quick-btn" data-rs-set="must" data-rs-slug="${esc(article.slug)}" title="标为「必精读」（再点取消）" aria-pressed="false"><span class="rs-ico" aria-hidden="true">★</span><span>必精读</span></button>
          <button type="button" class="rs-quick-btn" data-rs-set="read" data-rs-slug="${esc(article.slug)}" title="标为「已读」（再点取消）" aria-pressed="false"><span class="rs-ico" aria-hidden="true">✓</span><span>已读</span></button>
          <button type="button" class="rs-quick-btn" data-rs-set="reread" data-rs-slug="${esc(article.slug)}" title="标为「待二刷」（读完想深入再读，再点取消）" aria-pressed="false"><span class="rs-ico" aria-hidden="true">↻</span><span>待二刷</span></button>
        </div>
      </div>
      <div class="post-tags">
        ${tags.map((tag) => seenTagChip(tag)).join('')}
        <form class="tag-add">
          <input type="text" maxlength="16" placeholder="新标签" aria-label="给这篇加一个标签" list="seen-tag-list" />
        </form>
      </div>
      <div class="tag-suggest"></div>
    </article>`;
}

function seenPieces(data) {
  const sorted = [...(data.curated || []), ...(data.seen || [])].sort((a, b) => {
    const byOrder = (Number(a.order) || 999) - (Number(b.order) || 999);
    if (byOrder) return byOrder;
    return String(a.slug || '').localeCompare(String(b.slug || ''));
  });
  const seenUrl = new Set();
  return sorted.filter((article) => {
    const url = String(article.sourceUrl || '').trim();
    if (!url || !seenUrl.has(url)) {
      if (url) seenUrl.add(url);
      return true;
    }
    return false;
  });
}

function seenTagRail(pieces) {
  const counts = new Map();
  for (const article of pieces) {
    for (const tag of article.tags || []) counts.set(tag, (counts.get(tag) || 0) + 1);
  }
  const extras = [...counts.keys()].filter((tag) => !SEEN_TAG_ORDER.includes(tag)).sort((a, b) => a.localeCompare(b, 'zh'));
  const tags = [...SEEN_TAG_ORDER.filter((tag) => counts.has(tag)), ...extras];
  return `
    <div class="seen-status-rail" id="seen-status-rail" role="group" aria-label="按阅读状态筛选">
      <div class="rs-filter-pills">
        <button type="button" class="rs-filter-btn is-all is-active" data-seen-status="all" aria-pressed="true">全部 <span class="rs-fcount" data-rs-count="all">${pieces.length}</span></button>
        <button type="button" class="rs-filter-btn is-unread" data-seen-status="unread" aria-pressed="false"><i class="rs-dot" aria-hidden="true"></i>未读 <span class="rs-fcount" data-rs-count="unread">${pieces.length}</span></button>
        <button type="button" class="rs-filter-btn is-must" data-seen-status="must" aria-pressed="false"><span class="rs-ico" aria-hidden="true">★</span>必精读 <span class="rs-fcount" data-rs-count="must">0</span></button>
        <button type="button" class="rs-filter-btn is-reread" data-seen-status="reread" aria-pressed="false"><span class="rs-ico" aria-hidden="true">↻</span>待二刷 <span class="rs-fcount" data-rs-count="reread">0</span></button>
        <button type="button" class="rs-filter-btn is-read" data-seen-status="read" aria-pressed="false"><span class="rs-ico" aria-hidden="true">✓</span>已读 <span class="rs-fcount" data-rs-count="read">0</span></button>
      </div>
      <div class="rs-rail-right">
        <span class="rs-progress-note" id="rs-progress-note">已标记 0 / ${pieces.length}</span>
        <button type="button" class="rs-io-btn" id="rs-export-btn" title="导出本地阅读状态标记（JSON 备份）">导出标记</button>
        <button type="button" class="rs-io-btn" id="rs-import-btn" title="导入阅读状态 JSON 备份">导入</button>
        <input type="file" id="rs-import-file" accept="application/json,.json" hidden />
      </div>
    </div>
    <div class="seen-tools">
      <div class="seen-tags" id="seen-tags" role="group" aria-label="按标签看">
        <span class="seen-tag is-all is-active" data-seen-tag="all" aria-selected="true"><button type="button" class="seen-tag-name">全部</button> <span class="lane-count">${pieces.length}</span></span>
        ${tags
          .map((tag) => {
            const color = seenTagColor(tag);
            return `<span class="seen-tag" data-seen-tag="${esc(tag)}" data-tag="${esc(tag)}" style="--tag:${color}" aria-selected="false"><i class="tag-dot" aria-hidden="true"></i><button type="button" class="seen-tag-name">${esc(tag)}</button> <span class="lane-count">${counts.get(tag)}</span></span>`;
          })
          .join('')}
      </div>
      <div class="seen-edit-actions">
        <div class="seen-sort" role="group" aria-label="排序">
          <button type="button" data-seen-sort="added" class="is-on" aria-pressed="true">按收录</button>
          <button type="button" data-seen-sort="shelf" aria-pressed="false">原来的顺序</button>
        </div>
        <button type="button" class="seen-edit" id="seen-edit">管理标签</button>
        <button type="button" class="seen-reset" id="seen-reset" hidden>还原</button>
      </div>
    </div>
    <datalist id="seen-tag-list"></datalist>
    <p class="seen-edit-hint" id="seen-edit-hint">现在可以改。每篇上的叉从这篇拿掉，顶上的叉会删掉整个标签。输入框打新标签，回车加上。色点改颜色。改完点完成。</p>`;
}

function seenDefaultsJson(pieces) {
  const colors = {};
  const piecesMap = {};
  for (const article of pieces) {
    piecesMap[article.slug] = article.tags || [];
    for (const tag of article.tags || []) colors[tag] = seenTagColor(tag);
  }
  return JSON.stringify({ colors, pieces: piecesMap }).replace(/</g, '\\u003c');
}

const POD_STATUS_META = {
  'to-summarize': { label: '待总结', cls: 'st-blue' },
  'to-listen': { label: '待听', cls: 'st-amber' },
  'listened-pending': { label: '已听待整理', cls: 'st-slate' },
  listening: { label: '在听', cls: 'st-mint' },
  digested: { label: '已消化', cls: 'st-done' },
};

function renderPodcastDigestCard(pod, index = 0) {
  const tags = pod.tags || [];
  const metaParts = [pod.showName || '播客', pod.duration || '', pod.date || ''].filter(Boolean);
  const cast = [pod.host ? `主播 ${pod.host}` : '', pod.guests ? `嘉宾 ${pod.guests}` : ''].filter(Boolean).join(' · ');
  const searchBlob = [pod.title, pod.subtitle, pod.showName, pod.host, pod.guests, pod.tldr, pod.featuredQuote, ...tags]
    .filter(Boolean)
    .join(' ');

  return `
    <article class="pod-card" data-pod-card data-pod-slug="${esc(pod.slug)}" data-tags="${esc(tags.join(','))}" data-search="${esc(searchBlob)}" style="--i:${index}">
      <a class="pod-card-head" href="/read/${esc(pod.slug)}">
        <div class="pod-cover-wrap">
          ${pod.cover ? `<img class="pod-cover" src="${esc(pod.cover)}" alt="${esc(pod.title)}" loading="${index > 2 ? 'lazy' : 'eager'}" decoding="async" />` : `<span class="pod-cover is-empty" aria-hidden="true">♪</span>`}
          ${pod.duration ? `<span class="pod-dur-pill">${esc(pod.duration)}</span>` : ''}
        </div>
        <div class="pod-head-meta">
          <div class="pod-show-row">
            <span class="pod-meta-line">${esc(metaParts.join(' · '))}</span>
            <span class="pod-note-badge" data-pod-note-count="${esc(pod.slug)}" hidden></span>
          </div>
          <h3 class="pod-title">${esc(pod.title)}</h3>
          ${cast ? `<p class="pod-cast">${esc(cast)}</p>` : ''}
        </div>
      </a>
      <div class="pod-card-body">
        <p class="pod-tldr">${esc(pod.tldr || pod.summary || '')}</p>
        ${
          pod.featuredQuote
            ? `<div class="pod-mini-quote"><p>「${esc(pod.featuredQuote)}」</p></div>`
            : ''
        }
      </div>
      <footer class="pod-card-foot">
        <div class="pod-card-tags">
          ${tags.map((tag) => `<button type="button" class="post-tag is-quiet" data-pod-tag-jump="${esc(tag)}" style="--tag:${seenTagColor(tag)}">${esc(tag)}</button>`).join('')}
        </div>
        <div class="pod-card-actions">
          ${pod.sourceUrl ? `<a class="pod-ext-link" href="${esc(pod.sourceUrl)}" target="_blank" rel="noopener" title="去小宇宙听原声">小宇宙 ↗</a>` : ''}
          <a class="pod-read-link" href="/read/${esc(pod.slug)}">查看笔记 →</a>
        </div>
      </footer>
    </article>`;
}

function renderPodcastShelfTeaser(data) {
  const podcasts = data.podcasts || [];
  const queue = data.podcastQueue || [];
  if (!podcasts.length && !queue.length) return '';
  const shown = podcasts.slice(0, 3);
  return `
    <section class="seen-podcasts-teaser" id="podcasts-shelf">
      <header class="lane-head">
        <div>
          <span class="lane-kicker">Podcasts · 独立分目录 content/podcasts</span>
          <h2>播客精读 <span class="shelf-count">${podcasts.length} 精读 · ${queue.length} 待听</span></h2>
        </div>
        <p>小宇宙里的长短好播客，数据独立存放。每期按「省流卡 → 可视化结构图 → 逐章时间轴 → 金句与行动」四层沉淀，并附待听 / 待总结清单。<a href="/podcasts" class="inline-arrow-link">进入播客精读 →</a></p>
      </header>
      <div class="pod-teaser-grid">
        ${shown
          .map(
            (pod) => `
          <a class="pod-teaser-card" href="/read/${esc(pod.slug)}">
            <div class="ptc-top">
              <div class="ptc-cover-wrap">
                ${pod.cover ? `<img src="${esc(pod.cover)}" alt="" loading="lazy" />` : `<span class="ptc-empty">♪</span>`}
                ${pod.duration ? `<span class="pod-dur-pill sm">${esc(pod.duration)}</span>` : ''}
              </div>
              <div class="ptc-meta">
                <span class="ptc-show">${esc(pod.showName || '小宇宙播客')}</span>
                <h3>${esc(pod.title)}</h3>
              </div>
            </div>
            <p class="ptc-tldr">${esc(pod.tldr || pod.summary || '')}</p>
            ${pod.featuredQuote ? `<p class="ptc-quote"><span>「${esc(pod.featuredQuote)}」</span></p>` : ''}
          </a>`
          )
          .join('')}
      </div>
      <div class="pod-teaser-bar">
        <span>待听 / 待总结清单里还有 <strong>${queue.length} 期</strong>小宇宙节目（支持改状态、贴链接入队与一键复制 AI 总结指令）</span>
        <a href="/podcasts#pod-queue-section" class="soft-pill-btn sm">查看全部精读与待听清单 →</a>
      </div>
    </section>`;
}

function renderPodcastQueueCard(item) {
  const st = POD_STATUS_META[item.status] || POD_STATUS_META['to-listen'];
  const promptText = buildPodcastQueuePromptText(item);
  const highlights = item.highlights || [];
  const timeline = item.timeline || [];
  const hasPreview = highlights.length > 0 || timeline.length > 0;
  return `
    <article class="pq-card" id="queue-${esc(item.slug)}" data-pq-id="${esc(item.id || item.slug)}" data-pq-status="${esc(item.status || 'to-listen')}">
      <div class="pq-top">
        <div class="pq-cover-wrap">
          ${item.cover ? `<img class="pq-cover" src="${esc(item.cover)}" alt="" decoding="async" />` : `<span class="pq-cover is-empty" aria-hidden="true">♪</span>`}
          ${item.duration ? `<span class="pod-dur-pill sm">${esc(item.duration)}</span>` : ''}
        </div>
        <div class="pq-meta">
          <div class="pq-head-line">
            <span class="pq-show">${esc(item.showName || '小宇宙')}</span>
            <select class="pq-status-select ${st.cls}" data-pq-select aria-label="切换这期播客的状态">
              <option value="to-summarize"${item.status === 'to-summarize' ? ' selected' : ''}>待总结</option>
              <option value="to-listen"${item.status === 'to-listen' ? ' selected' : ''}>待听</option>
              <option value="listening"${item.status === 'listening' ? ' selected' : ''}>在听</option>
              <option value="listened-pending"${item.status === 'listened-pending' ? ' selected' : ''}>已听待整理</option>
              <option value="digested"${item.status === 'digested' ? ' selected' : ''}>已消化</option>
            </select>
          </div>
          <h3 class="pq-title">${esc(item.title)}</h3>
          ${item.statusNote ? `<p class="pq-note">${esc(item.statusNote)}</p>` : ''}
        </div>
      </div>
      ${item.whySaved ? `<p class="pq-why">${esc(item.whySaved)}</p>` : ''}
      ${
        hasPreview
          ? `<details class="pq-details">
              <summary>展开看点与时间轴预览${timeline.length ? `（${timeline.length} 个节点）` : ''}</summary>
              <div class="pq-details-body">
                ${highlights.length ? `<ul class="pq-hl-list">${highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
                ${
                  timeline.length
                    ? `<ol class="pq-tl-list">${timeline
                        .map((t) => `<li><code>${esc(t.time)}</code><span>${esc(t.text)}</span></li>`)
                        .join('')}</ol>`
                    : ''
                }
              </div>
            </details>`
          : ''
      }
      <footer class="pq-foot">
        <div class="pq-tags">
          ${(item.tags || []).map((tag) => `<span class="post-tag is-quiet" style="--tag:${seenTagColor(tag)}">${esc(tag)}</span>`).join('')}
        </div>
        <div class="pq-actions">
          <button type="button" class="ai-copy-btn sm" data-copy-queue-prompt="${esc(promptText)}">${renderActionSvg('sparkCheck')}<span class="btn-label">复制给 AI 总结</span></button>
          ${item.url ? `<a class="pq-ext" href="${esc(item.url)}" target="_blank" rel="noopener">去小宇宙听 ↗</a>` : ''}
        </div>
      </footer>
    </article>`;
}

export function renderPodcastsPage(data) {
  const podcasts = data.podcasts || [];
  const queue = data.podcastQueue || [];
  const totalMins = podcasts.reduce((sum, p) => sum + (Number(p.durationMin) || 0), 0);
  const totalHoursLabel = totalMins >= 60 ? `约 ${(totalMins / 60).toFixed(1)} 小时` : `${totalMins} 分钟`;

  // Collect interleaved golden quotes across all podcasts (single source of truth from :::quotes blocks)
  const quoteBuckets = podcasts.map((pod) =>
    (pod.quotes || []).map((q) => ({
      ...q,
      slug: pod.slug,
      episodeTitle: pod.title,
      showName: pod.showName || '播客精读',
    }))
  );
  const allQuotes = [];
  const maxQ = Math.max(0, ...quoteBuckets.map((b) => b.length));
  for (let i = 0; i < maxQ; i += 1) {
    for (const bucket of quoteBuckets) {
      if (bucket[i]) allQuotes.push(bucket[i]);
    }
  }

  // Topic tags across podcasts
  const tagCounts = new Map();
  for (const pod of podcasts) {
    for (const tag of pod.tags || []) tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
  }
  const tagList = [...tagCounts.entries()].sort((a, b) => b[1] - a[1]);

  const queueDefaultsJson = JSON.stringify(queue).replace(/</g, '\\u003c');
  const episodesIndexJson = JSON.stringify(
    Object.fromEntries(
      podcasts.map((p) => [
        p.slug,
        { title: p.title, showName: p.showName || '播客精读', sourceUrl: p.sourceUrl || '' },
      ])
    )
  ).replace(/</g, '\\u003c');

  const bodyHtml = `
    <div class="inner-wrap pod-room" id="pod-room">
      <section class="inner-page-hero pod-hero">
        <div class="breadcrumb-muted"><a href="/">Workbench</a> <span>›</span> <a href="/curated">阅读系统</a> <span>›</span> <span>播客精读</span></div>
        <h1>播客精读</h1>
        <p>数据独立存放在 <code>content/podcasts/</code>，专门收纳小宇宙里值得反复回看的对谈与单口。点开单期可直接划重点、补记听完后的想法，底部同步维护待听 / 待总结清单。</p>
        ${renderReadingSwitch('podcasts', data)}

        <div class="pod-telemetry-strip" aria-label="播客库统计">
          <div class="pod-stat"><strong>${podcasts.length}</strong><span>期精读笔记</span></div>
          <div class="pod-stat"><strong>${totalHoursLabel}</strong><span>原声浓缩</span></div>
          <div class="pod-stat"><strong>${allQuotes.length}</strong><span>句原声金句</span></div>
          <div class="pod-stat"><strong id="pod-queue-total-stat">${queue.length}</strong><span>期待听 / 总结</span></div>
        </div>

        <div class="pod-controls-bar">
          <input type="search" id="pod-search" class="clean-search pod-search" placeholder="搜节目名、嘉宾、观点或金句..." aria-label="在播客精读里搜索" />
          <div class="pod-jump-links">
            <a href="#pod-digest-section">精读笔记</a>
            <a href="#pod-quotes-section">金句墙</a>
            <a href="#pod-queue-section">待听清单</a>
          </div>
        </div>

        <div class="seen-tags pod-tags-rail" id="pod-tags" role="group" aria-label="按主题筛选播客">
          <span class="seen-tag is-all is-active" data-pod-tag="all" aria-selected="true"><button type="button" class="seen-tag-name">全部精读</button> <span class="lane-count">${podcasts.length}</span></span>
          ${tagList
            .map(([tag, count]) => {
              const color = seenTagColor(tag);
              return `<span class="seen-tag" data-pod-tag="${esc(tag)}" style="--tag:${color}" aria-selected="false"><i class="tag-dot" aria-hidden="true"></i><button type="button" class="seen-tag-name">${esc(tag)}</button> <span class="lane-count">${count}</span></span>`;
            })
            .join('')}
        </div>
      </section>

      <!-- 跨期我的重点与备注总览（本地有保存记录时自动浮现） -->
      <section class="pod-my-notes-bar" id="pod-my-notes-bar" hidden>
        <div class="pmn-head">
          <div class="pmn-title-group">
            <span class="pod-kicker-tag">我的笔记</span>
            <strong id="pmn-summary-text">已保存 0 条重点与听后备注</strong>
          </div>
          <div class="pmn-actions">
            <button type="button" class="pnb-ghost-btn" id="pmn-toggle-btn" aria-expanded="false">展开查看</button>
            <button type="button" class="pnb-ghost-btn" id="pmn-export-all-btn">导出全部 Markdown</button>
          </div>
        </div>
        <div class="pmn-body" id="pmn-body" hidden></div>
      </section>

      <!-- Section 1: 深度精读归档 -->
      <section class="pod-section" id="pod-digest-section">
        <header class="lane-head">
          <div>
            <span class="lane-kicker">DIGESTS · 播客笔记归档</span>
            <h2>已完成精读 <span class="shelf-count">${podcasts.length}</span></h2>
          </div>
          <p>按每期播客本身的逻辑脉络整理，方便随时回头速查核心用法；点进正文支持划词高亮与文末补记听后想法。</p>
        </header>
        <div class="pod-digest-grid" id="pod-digest-grid">
          ${podcasts.map((pod, idx) => renderPodcastDigestCard(pod, idx)).join('')}
        </div>
        <p class="seen-empty" id="pod-empty" hidden>当前筛选下没有匹配的精读播客。</p>
      </section>

      <!-- Section 2: 金句拾穗墙 -->
      ${
        allQuotes.length
          ? `<section class="pod-section" id="pod-quotes-section">
              <header class="lane-head">
                <div>
                  <span class="lane-kicker">GOLDEN QUOTES · 跨期金句拾穗墙</span>
                  <h2>原声金句墙 <span class="shelf-count">${allQuotes.length}</span></h2>
                </div>
                <p>从每期音频里逐句捞出的高密度原话。支持一键复制引用，或做成清爽的分享卡片。</p>
              </header>
              <div class="pod-wall-grid" id="pod-wall-grid">
                ${allQuotes
                  .map((q, idx) => {
                    const shareKicker = [q.showName, q.speaker, q.time].filter(Boolean).join(' · ');
                    const copyPayload = `「${q.text}」—— ${q.speaker || q.showName}${q.time ? `（${q.time}）` : ''}`;
                    return `<article class="pod-quote-card is-wall${idx >= 6 ? ' is-extra-quote' : ''}"${idx >= 6 ? ' hidden' : ''}>
                      <blockquote class="pqc-text">${esc(q.text)}</blockquote>
                      ${q.note ? `<p class="pqc-note">${esc(q.note)}</p>` : ''}
                      <footer class="pqc-foot">
                        <div class="pqc-meta">
                          <a class="pqc-ep-link" href="/read/${esc(q.slug)}">${esc(q.showName)}</a>
                          ${q.speaker ? `<span class="pqc-speaker">${esc(q.speaker)}</span>` : ''}
                          ${q.time ? `<span class="pqc-time">${esc(q.time)}</span>` : ''}
                        </div>
                        <div class="pqc-actions">
                          <button type="button" class="pqc-btn" data-copy-quote="${esc(copyPayload)}">复制</button>
                          <button type="button" class="pqc-btn" data-open-share-card data-share-kicker="${esc(shareKicker)}" data-share-title="${esc(q.text)}" data-share-body="${esc(q.note || q.episodeTitle)}" data-share-tags="#播客精读 #小宇宙">卡片</button>
                        </div>
                      </footer>
                    </article>`;
                  })
                  .join('')}
              </div>
              ${
                allQuotes.length > 6
                  ? `<div class="pod-wall-more-wrap"><button type="button" class="soft-pill-btn sm" id="pod-quotes-toggle" data-expanded="false">展开全部 ${allQuotes.length} 句原声金句 ↓</button></div>`
                  : ''
              }
            </section>`
          : ''
      }

      <!-- Section 3: 待听 / 待总结清单 -->
      <section class="pod-section" id="pod-queue-section">
        <header class="lane-head">
          <div>
            <span class="lane-kicker">LISTENING QUEUE · 待听与待总结清单</span>
            <h2>待听 / 待总结清单 <span class="shelf-count" id="pod-queue-heading-count">${queue.length}</span></h2>
          </div>
          <p>遇到太长一时听不完、或者刚听完还没整理的播客，先收进这里。状态改动会自动存在浏览器里；点「复制给 AI 总结」就能一键生成发给 AI 的整理指令。</p>
        </header>

        <div class="pq-toolbar">
          <div class="pill-tabs pq-status-tabs" id="pq-status-tabs" role="tablist" aria-label="按状态筛选待听清单">
            <button type="button" class="pill-tab is-active" data-pq-filter="all" aria-selected="true">全部 <span class="lane-count" data-pq-count="all">${queue.length}</span></button>
            <button type="button" class="pill-tab" data-pq-filter="to-summarize" aria-selected="false">待总结 <span class="lane-count" data-pq-count="to-summarize">0</span></button>
            <button type="button" class="pill-tab" data-pq-filter="to-listen" aria-selected="false">待听 <span class="lane-count" data-pq-count="to-listen">0</span></button>
            <button type="button" class="pill-tab" data-pq-filter="listened-pending" aria-selected="false">已听待整理 <span class="lane-count" data-pq-count="listened-pending">0</span></button>
            <button type="button" class="pill-tab" data-pq-filter="digested" aria-selected="false">已消化 <span class="lane-count" data-pq-count="digested">0</span></button>
          </div>
          <button type="button" class="seen-reset" id="pq-reset-btn" hidden>还原默认清单</button>
        </div>

        <form class="pq-add-form" id="pq-add-form">
          <input type="text" id="pq-add-url" required placeholder="粘贴小宇宙单集链接或整段分享文案（https://www.xiaoyuzhoufm.com/episode/...）" aria-label="小宇宙单集链接" />
          <input type="text" id="pq-add-title" placeholder="标题或关键词（留空则自动从分享文案提取）" aria-label="单集标题" />
          <select id="pq-add-status" aria-label="初始状态">
            <option value="to-summarize">待总结</option>
            <option value="to-listen">待听</option>
            <option value="listened-pending">已听待整理</option>
          </select>
          <button type="submit" class="solid-pill-btn sm">+ 加入清单</button>
        </form>

        <div class="pod-queue-grid" id="pod-queue-list">
          ${queue.map((item) => renderPodcastQueueCard(item)).join('')}
        </div>
        <p class="seen-empty" id="pq-empty" hidden>这个状态下暂时没有排队的播客。</p>
      </section>

      <script type="application/json" id="podcast-queue-defaults">${queueDefaultsJson}</script>
      <script type="application/json" id="podcast-episodes-index">${episodesIndexJson}</script>
    </div>`;

  return renderShell({ data, pageTitle: '播客精读 · 阅读系统', activeNav: 'curated', bodyHtml });
}

function renderLibraryTeaser(data) {
  const featured = seenPieces(data).slice(0, 4);
  if (!featured.length) return '';
  const podCount = (data.podcasts || []).length;
  return `
    <div class="library-teaser reveal-up">
      <div class="library-teaser-copy">
        <p class="press-kicker">阅读系统 · ${seenPieces(data).length} 篇${podCount ? ` · ${podCount} 期播客精读` : ''}</p>
        <h3>看到与听到的好东西</h3>
        <p>阅读系统里分目录放着文章帖子、小宇宙播客精读（含金句墙与待听清单）和学习站点。</p>
        <div class="teaser-cta-row">
          <a href="/curated" class="solid-pill-btn">打开阅读系统 →</a>
          ${podCount ? `<a href="/podcasts" class="soft-pill-btn">播客精读 (${podCount})</a>` : ''}
        </div>
      </div>
      <div class="post-list is-teaser" aria-label="阅读系统预览">
        ${featured.map((article) => renderSeenRow(article, { hit: false })).join('')}
      </div>
    </div>
  `;
}

function renderCuratedLibrary(data) {
  const pieces = seenPieces(data);
  const learningItems = (data.ecosystem?.vaultItems || []).filter((item) => item.shelf === 'learning' && item.url);

  const bodyHtml = `
    <div class="inner-wrap seen-room">
      <section class="inner-page-hero seen-hero">
        <div class="breadcrumb-muted"><a href="/">Workbench</a> <span>›</span> <span>阅读系统</span></div>
        <h1>阅读系统</h1>
        <p>值得反复读的文章、帖子、小宇宙播客精读与学习站点，各自独立目录存放。这里先看文章与帖子，也可以直接切换到「播客精读」独立书架。</p>
        ${renderReadingSwitch('articles', data)}
        <input type="search" id="catalog-search" class="clean-search seen-search" placeholder="在这一页里找" aria-label="在阅读系统里搜索" />
        ${seenTagRail(pieces)}
      </section>

      <div class="post-list" id="seen-list">
        ${pieces.map((article, index) => renderSeenCard(article, index)).join('')}
      </div>
      <p class="seen-empty" id="seen-empty" hidden>这一页里没有对得上的。</p>

      ${renderPodcastShelfTeaser(data)}

      <section class="seen-learning" id="learning-sites">
        <header class="lane-head">
          <div>
            <span class="lane-kicker">Learning</span>
            <h2>学习站点 <span class="shelf-count">${learningItems.length}</span></h2>
          </div>
          <p>方法、指南和练习站。跟上面的文章放在同一栏。别人做好的网站和工具在收藏系统。</p>
        </header>
        ${renderMarkWall(learningItems, 'learning')}
      </section>
      <script type="application/json" id="seen-defaults">${seenDefaultsJson(pieces)}</script>
    </div>
  `;

  return renderShell({ data, pageTitle: '阅读系统', activeNav: 'curated', bodyHtml });
}

function homeNotes(originals) {
  const company = originals.filter((item) => item.lane === 'company');
  const made = originals.filter((item) => (item.lane || 'made') === 'made');
  return [...company.slice(0, 1), ...made.slice(0, 1)];
}

function renderMonographIssueCard(article, idx) {
  const num = String(idx + 1).padStart(2, '0');
  const badgeHtml = article.access === 'pro' ? `<span class="pill-pro">Pro</span>` : `<span class="pill-mint">Free</span>`;
  return `
    <article class="card-shell monograph-card spotlight-card reveal-up" data-access="${esc(article.access)}" data-search="${esc(article.title + ' ' + article.summary + ' ' + article.category)}">
      <a href="/read/${esc(article.slug)}" class="monograph-inner">
        <div class="mono-left">
          <div class="mono-issue-row">
            <span class="mono-issue-num">ISSUE ${num}</span>
            <span class="cat-label">${esc(article.category)}</span>
            ${badgeHtml}
          </div>
          <h2>${esc(article.title)}</h2>
          <p class="mono-sub">${esc(article.subtitle || article.summary)}</p>
          <div class="mono-meta-foot">
            <span>${esc(article.date)} · ${esc(article.readingTime)}</span>
            ${article.pairedSkill ? `<code class="mono-skill">⌘ ${esc(article.pairedSkill)}</code>` : ''}
            <span class="arrow-read">展开全文 →</span>
          </div>
        </div>
        <div class="mono-right">
          ${renderMonographSvg(idx)}
        </div>
      </a>
    </article>
  `;
}

function renderNoteLaneSection(lane, items) {
  const isMade = lane.id === 'made';
  const cards = isMade ? items.map((it, idx) => renderMonographIssueCard(it, idx)).join('') : items.map(renderLayeredArticleCard).join('');
  const empty =
    lane.id === 'method'
      ? '短办法还没写进来。一条能照着做的步骤，就够放在这一格。'
      : '这一格还空着。';
  return `
    <section class="note-section" data-note-section="${esc(lane.id)}">
      <header class="lane-head">
        <div>
          <span class="lane-kicker">${esc(lane.en)}</span>
          <h3>${bi(lane.en, lane.zh)} <span class="shelf-count">${items.length}</span></h3>
        </div>
        <p>${bi(lane.en === 'Built' ? 'Things we actually made and checked.' : lane.en === 'Company' ? 'Internal learning: knowledge, the call we made, and where it stands.' : 'Short enough to follow. It does not need to become an essay.', lane.line)}</p>
      </header>
      ${cards ? `<div class="${isMade ? 'monograph-stack' : 'cards-grid-2'}">${cards}</div>` : ''}
      <p class="note-empty" data-note-empty ${cards ? 'hidden' : ''}>${esc(empty)}</p>
    </section>`;
}

function renderCompanySection(items) {
  const blocks = COMPANY_MODULES.map((mod) => {
    const mine = items.filter((item) => item.module === mod.id);
    const cards = mine.map(renderLayeredArticleCard).join('');
    return `
      <div class="note-module" data-note-module-block="${esc(mod.id)}">
        <h4>${bi(mod.en, mod.zh)} <span class="shelf-count">${mine.length}</span></h4>
        <p>${bi(
          mod.id === 'knowledge'
            ? 'What we learned, whether we used it, and when to use it again.'
            : mod.id === 'decision'
              ? 'The options at the time, and why this one. A wrong call stays written as a wrong call.'
              : 'Where it stands now. A half-finished note is allowed.',
          mod.line
        )}</p>
        ${cards ? `<div class="cards-grid-2">${cards}</div>` : `<p class="note-empty" data-note-empty>这一格还空着。</p>`}
      </div>`;
  }).join('');
  const loose = items.filter((item) => !COMPANY_MODULES.some((mod) => mod.id === item.module));
  const looseHtml = loose.length ? `<div class="cards-grid-2">${loose.map(renderLayeredArticleCard).join('')}</div>` : '';
  return `
    <section class="note-section" data-note-section="company">
      <header class="lane-head">
        <div>
          <span class="lane-kicker">Company</span>
          <h3>${bi('Company', '公司里')} <span class="shelf-count">${items.length}</span></h3>
        </div>
        <p>${bi('Internal learning. Knowledge, the decision, and the current state each get a drawer.', '公司内部的学习。知识、当时怎么定的、现在进行到哪，各放一格。')}</p>
      </header>
      <div class="pill-tabs note-modules" role="group" aria-label="公司里的分格">
        <button type="button" class="pill-tab is-active" data-note-module="all" aria-selected="true">${bi('All three', '三格都看')} <span class="lane-count">${items.length}</span></button>
        ${COMPANY_MODULES.map(
          (mod) =>
            `<button type="button" class="pill-tab" data-note-module="${esc(mod.id)}" aria-selected="false">${bi(mod.en, mod.zh)} <span class="lane-count">${items.filter((item) => item.module === mod.id).length}</span></button>`
        ).join('')}
      </div>
      ${blocks}
      ${looseHtml}
    </section>`;
}

export function renderCreatorPage(data) {
  return renderCreatorSystemPage(data, { renderShell });
}

export function renderAiCodingPage(data) {
  return renderAiCodingPortalPage(data, { renderShell });
}

export function renderCodeVideoPage(data) {
  return renderCodeVideoPortalPage(data, { renderShell });
}

export function renderCatalogPage(data, mode = 'originals') {
  if (mode === 'curated') return renderCuratedLibrary(data);
  return renderFutureSelfDepotPage(data, { renderShell });
}

export function renderReaderPage(data, article) {
  const { site, bySlug } = data;
  const isSkill = article.kind === 'skill';
  const isPodcast = article.kind === 'podcast';
  const onSeenShelf = article.kind === 'curated' || article.kind === 'seen';
  const inReadingSystem = onSeenShelf || isPodcast;
  const isVideoPortal = article.portal === 'code-video';
  const origPortalHref = isVideoPortal ? '/originals/code-video' : '/originals/ai-coding';
  const origPortalLabel = isVideoPortal ? '用代码做视频' : '用 AI 写代码';
  const backHref = isSkill ? '/kit' : isPodcast ? '/podcasts' : onSeenShelf ? '/curated' : origPortalHref;
  const backLabel = isSkill ? '收藏系统 · 工具' : isPodcast ? '播客精读' : onSeenShelf ? '阅读系统' : origPortalLabel;

  const peerList = isSkill
    ? data.skillArticles || []
    : isPodcast
      ? data.podcasts || []
      : onSeenShelf
        ? seenPieces(data)
        : (data.originals || []).filter((a) => (a.portal || 'ai-coding') === (article.portal || 'ai-coding'));
  const peerIdx = peerList.findIndex((a) => a.slug === article.slug);
  const prevPeer = peerIdx > 0 ? peerList[peerIdx - 1] : null;
  const nextPeer = peerIdx >= 0 && peerIdx < peerList.length - 1 ? peerList[peerIdx + 1] : null;

  const minsMatch = String(article.readingTime || '').match(/(\d+)/);
  const estMins = minsMatch ? Math.max(2, Number(minsMatch[1])) : 8;

  const hasToc = article.toc && article.toc.length > 0;
  const baseTocItemsHtml = hasToc
    ? article.toc
        .map(
          (item) =>
            `<li><a href="#${esc(item.id)}"><span class="toc-num">${esc(item.num)}</span><span class="toc-label">${esc(item.title)}</span></a></li>`
        )
        .join('')
    : `<li><a href="#reader-sheet" class="is-current"><span class="toc-num">01</span><span class="toc-label">全文阅读</span></a></li>`;
  const tocItemsHtml = isPodcast
    ? `${baseTocItemsHtml}<li class="toc-notes-entry"><a href="#pod-notes-workbench"><span class="toc-num">✎</span><span class="toc-label">听后重点与想法</span></a></li>`
    : baseTocItemsHtml;

  const studioNoteHtml = article.studioNoteBody
    ? `<aside class="reader-preface-note">
        <div class="rpn-head">
          <span class="rpn-kicker">导读</span>
          <strong>${esc(article.studioNoteTitle || (isSkill ? '如何挂载这套 Skill' : isPodcast ? '为什么收进播客精读' : '这篇怎么读'))}</strong>
        </div>
        <p>${esc(article.studioNoteBody)}</p>
      </aside>`
    : '';

  const proPaywallHtml =
    article.access === 'pro' && article.hasProCut
      ? `
      <div class="pro-gate-wrapper" id="pro-gate-card">
        <div class="pro-fade-mask"></div>
        <div class="card-shell pro-lock-shell">
          <div class="card-inner centered-lock">
            <span class="mini-pill-badge"><span class="dot-blue"></span> Pro Chapter</span>
            <h3>开通 ${esc(site.proPlan.nameZh)} 继续阅读下半部分</h3>
            <p class="pro-card-desc">后半部分包含完整配置细节与可复用模板。也可以点上方「预览状态」直接查看解锁后的页面。</p>
            <div class="pro-card-actions">
              <button type="button" class="solid-pill-btn" data-open-modal="pro-modal">开通 Pro · ${esc(site.proPlan.earlyBirdPrice)} ${esc(site.proPlan.earlyBirdLabel)}</button>
              <button type="button" class="soft-pill-btn" id="inline-pro-preview-btn">演示：直接展开全文</button>
            </div>
            <p class="pro-reassure">${esc(site.proPlan.countdownNote)}</p>
          </div>
        </div>
      </div>
      <div class="pro-rest-content" id="pro-rest-content" hidden>
        <div class="pro-unlocked-ribbon">✓ Pro Unlocked Preview Active</div>
        ${article.proRestHtml}
      </div>`
      : article.proRestHtml;

  const explicitRelated = article.relatedSlugs.map((slug) => bySlug.get(slug)).filter(Boolean);
  const fallbackRelated = peerList
    .filter((item) => item.slug !== article.slug && item.slug !== prevPeer?.slug && item.slug !== nextPeer?.slug)
    .slice(0, 3);
  const relatedArticles = explicitRelated.length
    ? explicitRelated
    : fallbackRelated.length
      ? fallbackRelated
      : peerList.filter((item) => item.slug !== article.slug).slice(0, 3);
  const relatedAreSeen =
    relatedArticles.length > 0 &&
    relatedArticles.every((item) => item.kind === 'curated' || item.kind === 'seen' || item.kind === 'podcast');
  const relatedCards = relatedAreSeen
    ? `<div class="post-list is-related">${relatedArticles.map((item) => renderSeenRow(item, { hit: false })).join('')}</div>`
    : `<div class="cards-grid-2">${relatedArticles.map(renderLayeredArticleCard).join('')}</div>`;

  const aiMapKey = isSkill
    ? article.slug
    : `${isPodcast ? 'podcast' : article.kind === 'seen' ? 'seen' : article.kind === 'curated' ? 'curated' : 'orig'}-${article.slug}`;
  const hasPairedSkill = (data.skills || []).some((s) => s.slug === article.pairedSkill);
  const shareKicker =
    (article.showName || article.originalAuthor || article.originalOrg || 'Orbit') +
    (isSkill ? ' · SKILL.md 胶囊' : isPodcast ? ' · 播客精读' : onSeenShelf ? ' · 阅读系统' : ' · 沉淀系统');
  const shareTags = isSkill ? '#AI工作流 #Skill胶囊' : isPodcast ? '#播客精读 #小宇宙' : onSeenShelf ? '#阅读系统 #深度阅读' : '#沉淀系统 #AI工作台';

  const authorPrimary = isSkill
    ? article.originalAuthor || '收藏系统 · Skill'
    : isPodcast
      ? article.showName || '小宇宙播客'
      : onSeenShelf
        ? article.originalAuthor || article.originalOrg || site.brandName
        : origPortalLabel;
  const authorSecondary = isSkill
    ? article.originalOrg || 'SKILL.md 可执行胶囊'
    : isPodcast
      ? [article.host ? `主播 ${article.host}` : '', article.guests ? `嘉宾 ${article.guests}` : ''].filter(Boolean).join(' · ')
      : onSeenShelf
        ? article.originalOrg && article.originalOrg !== article.originalAuthor
          ? article.originalOrg
          : article.category || '精选收录'
        : article.category || 'Orbit 原创沉淀';

  const bottomSeqHtml =
    prevPeer || nextPeer
      ? `
      <nav class="reader-seq-nav" aria-label="同栏上下篇切换">
        ${
          prevPeer
            ? `<a href="/read/${esc(prevPeer.slug)}" class="reader-seq-card is-prev"><small>← ${isPodcast ? '上一期' : isSkill ? '上一个 Skill' : '上一篇'}</small><strong>${esc(prevPeer.title)}</strong></a>`
            : `<span class="reader-seq-spacer"></span>`
        }
        ${
          nextPeer
            ? `<a href="/read/${esc(nextPeer.slug)}" class="reader-seq-card is-next"><small>${isPodcast ? '下一期' : isSkill ? '下一个 Skill' : '下一篇'} →</small><strong>${esc(nextPeer.title)}</strong></a>`
            : `<span class="reader-seq-spacer"></span>`
        }
      </nav>`
      : '';

  const podcastHeroHtml = `
    <header class="reader-hero is-podcast-hero">
      <div class="pod-masthead">
        ${
          article.cover
            ? `<div class="pm-cover-wrap"><img class="pm-cover" src="${esc(article.cover)}" alt="${esc(article.title)}" fetchpriority="high" />${article.duration ? `<span class="pod-dur-pill">${esc(article.duration)}</span>` : ''}</div>`
            : ''
        }
        <div class="pm-copy">
          <div class="reader-eyebrow">
            <span class="re-accent">${esc(article.platform || '小宇宙')}</span>
            <span class="re-sep" aria-hidden="true">·</span>
            <span>${esc(article.showName || '播客精读')}</span>
            ${article.date ? `<span class="re-sep" aria-hidden="true">·</span><span>${esc(article.date)}</span>` : ''}
            <span class="re-sep" aria-hidden="true">·</span>
            <span>${esc(article.readingTime)}</span>
          </div>
          <h1>${esc(article.title)}</h1>
          ${article.subtitle ? `<p class="reader-lead">${esc(article.subtitle)}</p>` : ''}
        </div>
      </div>
      <div class="reader-byline-bar">
        <div class="rbb-left">
          <div class="rbb-meta">
            ${article.host ? `<span><strong>主播</strong> ${esc(article.host)}</span>` : ''}
            ${article.guests ? `<span><strong>嘉宾</strong> ${esc(article.guests)}</span>` : ''}
          </div>
        </div>
        <div class="rbb-right">
          ${article.sourceUrl ? `<a href="${esc(article.sourceUrl)}" target="_blank" rel="noopener" class="rbb-ext-link">去小宇宙听原声 ↗</a>` : ''}
        </div>
      </div>
      <div class="reader-status-strip" data-rs-reader-bar="${esc(article.slug)}" role="group" aria-label="本文阅读标记">
        <span class="rss-label">阅读标记</span>
        <div class="rss-pills">
          <button type="button" class="rss-btn is-unread is-active" data-rs-set="unread" data-rs-slug="${esc(article.slug)}" aria-pressed="true"><i class="rs-dot" aria-hidden="true"></i>未读</button>
          <button type="button" class="rss-btn is-must" data-rs-set="must" data-rs-slug="${esc(article.slug)}" aria-pressed="false">★ 必精读</button>
          <button type="button" class="rss-btn is-read" data-rs-set="read" data-rs-slug="${esc(article.slug)}" aria-pressed="false">✓ 已读</button>
          <button type="button" class="rss-btn is-reread" data-rs-set="reread" data-rs-slug="${esc(article.slug)}" aria-pressed="false">↻ 待二刷</button>
        </div>
        <span class="rss-meta" data-rs-meta></span>
      </div>
    </header>`;

  const defaultHeroHtml = `
    <header class="reader-hero">
      <div class="reader-eyebrow">
        <span class="re-accent">${esc(onSeenShelf || isSkill ? article.category || '精选收录' : article.category || origPortalLabel)}</span>
        ${article.access === 'pro' ? '<span class="re-sep" aria-hidden="true">·</span><span class="re-pro-tag">深度</span>' : ''}
        ${article.date ? `<span class="re-sep" aria-hidden="true">·</span><span>${esc(article.date)}</span>` : ''}
        <span class="re-sep" aria-hidden="true">·</span>
        <span>${esc(article.readingTime)}</span>
      </div>
      <h1>${esc(article.title)}</h1>
      ${article.subtitle ? `<p class="reader-lead">${esc(article.subtitle)}</p>` : ''}
      <div class="reader-byline-bar">
        <div class="rbb-left">
          ${
            article.sourceUrl
              ? favImg({ url: article.sourceUrl }, 'reader-fav')
              : `<span class="rbb-origin-dot" aria-hidden="true"></span>`
          }
          <div class="rbb-author">
            <strong>${esc(authorPrimary)}</strong>
            ${authorSecondary && authorSecondary !== authorPrimary ? `<span>${esc(authorSecondary)}</span>` : ''}
          </div>
        </div>
        <div class="rbb-right">
          ${article.sourceUrl ? `<a href="${esc(article.sourceUrl)}" target="_blank" rel="noopener" class="rbb-ext-link">原文出处 ↗</a>` : ''}
          ${isSkill ? `<a href="/skills/${esc(article.skillSlug)}.md" download="${esc(article.skillFilename)}" class="rbb-ext-link">下载 .md 源码 ↓</a>` : ''}
          ${isSkill ? `<button type="button" class="rbb-ext-link is-mint" data-copy-skill="${esc(article.skillSlug)}"><span class="btn-label">复制给 AI ✦</span></button>` : ''}
          ${hasPairedSkill ? `<a href="/read/skill-${esc(article.pairedSkill)}" class="rbb-ext-link is-mint">配套 Skill →</a>` : ''}
        </div>
      </div>
      <div class="reader-status-strip" data-rs-reader-bar="${esc(article.slug)}" role="group" aria-label="本文阅读标记">
        <span class="rss-label">阅读标记</span>
        <div class="rss-pills">
          <button type="button" class="rss-btn is-unread is-active" data-rs-set="unread" data-rs-slug="${esc(article.slug)}" aria-pressed="true"><i class="rs-dot" aria-hidden="true"></i>未读</button>
          <button type="button" class="rss-btn is-must" data-rs-set="must" data-rs-slug="${esc(article.slug)}" aria-pressed="false">★ 必精读</button>
          <button type="button" class="rss-btn is-read" data-rs-set="read" data-rs-slug="${esc(article.slug)}" aria-pressed="false">✓ 已读</button>
          <button type="button" class="rss-btn is-reread" data-rs-set="reread" data-rs-slug="${esc(article.slug)}" aria-pressed="false">↻ 待二刷</button>
        </div>
        <span class="rss-meta" data-rs-meta></span>
      </div>
      ${(onSeenShelf || isSkill) && article.cover ? `<div class="reader-hero-cover">${coverImg(article, { doc: true })}</div>` : ''}
    </header>`;

  const colophonTagsHtml = isPodcast
    ? (article.tags || []).length
      ? `<div class="reader-colophon-tags">${(article.tags || [])
          .map((tag) => `<a class="post-tag is-quiet" href="/podcasts?tag=${encodeURIComponent(tag)}" style="--tag:${seenTagColor(tag)}">${esc(tag)}</a>`)
          .join('')}</div>`
      : ''
    : onSeenShelf
      ? `<div class="reader-piece reader-colophon-tags" data-piece data-slug="${esc(article.slug)}" data-tags="${esc((article.tags || []).join(','))}">
          <div class="post-tags">
            ${(article.tags || []).map((tag) => seenTagChip(tag)).join('')}
            <form class="tag-add"><input type="text" maxlength="16" placeholder="新标签" aria-label="给这篇加一个标签" list="seen-tag-list" /></form>
          </div>
          <div class="tag-suggest"></div>
          <div class="seen-edit-actions">
            <button type="button" class="seen-edit" id="reader-tag-edit">管理这篇标签</button>
            <button type="button" class="seen-reset" id="reader-tag-reset" hidden>还原</button>
          </div>
        </div>
        <script type="application/json" id="seen-defaults">${seenDefaultsJson([article])}</script>`
      : '';

  const tocIconSvg = `<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"><line x1="3" y1="5" x2="15" y2="5"/><line x1="3" y1="9" x2="12" y2="9"/><line x1="3" y1="13" x2="9.5" y2="13"/></svg>`;
  const noteIconSvg = `<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12.6 2.9l2.5 2.5-8.4 8.4-3.3.8.8-3.3 8.4-8.4z"/><line x1="10.4" y1="5.1" x2="12.9" y2="7.6"/></svg>`;
  const focusIconSvg = `<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.5V4a1 1 0 0 1 1-1h2.5M15 6.5V4a1 1 0 0 0-1-1h-2.5M3 11.5V14a1 1 0 0 0 1 1h2.5M15 11.5V14a1 1 0 0 1-1 1h-2.5"/></svg>`;
  const linkIconSvg = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M8.5 11.5l3-3"/><path d="M6.5 13.5l-1.3 1.3a3 3 0 0 1-4.2-4.2l2.2-2.2a3 3 0 0 1 4.2 0"/><path d="M13.5 6.5l1.3-1.3a3 3 0 0 1 4.2 4.2l-2.2 2.2a3 3 0 0 1-4.2 0"/></svg>`;

  const bodyHtml = `
    <div class="reader-progress-line" aria-hidden="true"><i id="tri-hairline-fill"></i></div>

    <!-- 专注模式专属悬浮微顶栏（鼠标移到顶部边缘或轻向上滚时浮现，平时隐身） -->
    <div class="reader-focus-bar" id="reader-focus-bar" aria-label="专注阅读控制栏">
      <div class="rfb-left">
        <a href="${backHref}" class="rfb-back" title="返回${esc(backLabel)}">← ${esc(backLabel)}</a>
        <span class="rfb-sep" aria-hidden="true">/</span>
        <span class="rfb-title">${esc(article.coverTitle || article.title)}</span>
        <span class="rfb-pct" id="focus-bar-pct">0%</span>
      </div>
      <div class="rfb-right">
        <button type="button" class="rfb-btn" data-reader-toc-toggle title="打开章节目录 (快捷键 [)">${tocIconSvg}<span>目录</span></button>
        <button type="button" class="rfb-btn" data-reader-notes-toggle title="打开本文划线与备注 (快捷键 N)">${noteIconSvg}<span>笔记</span><em class="reader-notes-count" data-notes-count hidden>0</em></button>
        <button type="button" class="rfb-btn" data-reader-typo-toggle aria-expanded="false" aria-controls="reader-typo-popover" title="阅读排版设置"><span>Aa</span></button>
        <button type="button" class="rfb-btn is-icon-only" data-reader-theme-toggle title="切换深浅色">${renderActionSvg('theme')}</button>
        <button type="button" class="rfb-btn is-exit" data-tri-focus title="退出专注模式 (Esc 或 \\)"><span>退出专注</span><kbd>Esc</kbd></button>
      </div>
    </div>

    <!-- 轻量化排版设置浮层（点 Aa 时弹出，平时完全隐身不占版面） -->
    <div class="reader-typo-popover" id="reader-typo-popover" role="dialog" aria-label="阅读排版设置" hidden>
      <div class="rtp-head">
        <span>阅读排版</span>
        <button type="button" class="tri-reset-btn" id="tri-reset-display" hidden>恢复默认</button>
      </div>
      <div class="tri-ctrl-stack">
        <div class="tri-ctrl-row">
          <span class="tri-ctrl-lbl">字体</span>
          <div class="tri-seg-track" role="group" aria-label="正文字体">
            <button type="button" class="seg-btn is-active" data-font="sans">黑体</button>
            <button type="button" class="seg-btn" data-font="serif">书宋</button>
          </div>
        </div>
        <div class="tri-ctrl-row">
          <span class="tri-ctrl-lbl">字号</span>
          <div class="tri-seg-track" role="group" aria-label="正文字号">
            <button type="button" class="seg-btn" data-size="sm">小</button>
            <button type="button" class="seg-btn is-active" data-size="md">适中</button>
            <button type="button" class="seg-btn" data-size="lg">大</button>
          </div>
        </div>
        <div class="tri-ctrl-row">
          <span class="tri-ctrl-lbl">行距</span>
          <div class="tri-seg-track" role="group" aria-label="正文行距">
            <button type="button" class="seg-btn" data-leading="snug">紧凑</button>
            <button type="button" class="seg-btn is-active" data-leading="normal">舒适</button>
            <button type="button" class="seg-btn" data-leading="loose">疏朗</button>
          </div>
        </div>
        <div class="tri-ctrl-row">
          <span class="tri-ctrl-lbl">版心</span>
          <div class="tri-seg-track" role="group" aria-label="正文宽度">
            <button type="button" class="seg-btn is-active" data-measure="normal">标准</button>
            <button type="button" class="seg-btn" data-measure="wide">舒展</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 划词标注浮条（在正文中选中任意文字时弹出：3 色划重点 + 写想法） -->
    <div class="reader-hl-toolbar" id="reader-hl-toolbar" role="toolbar" aria-label="划重点与想法批注" hidden>
      <button type="button" class="rht-swatch is-amber" data-hl-color="amber" title="暖琥珀划重点" aria-label="暖琥珀划重点"><i></i></button>
      <button type="button" class="rht-swatch is-blue" data-hl-color="blue" title="清海蓝划重点" aria-label="清海蓝划重点"><i></i></button>
      <button type="button" class="rht-swatch is-mint" data-hl-color="mint" title="苔青绿划重点" aria-label="苔青绿划重点"><i></i></button>
      <span class="rht-div" aria-hidden="true"></span>
      <button type="button" class="rht-note-btn" data-hl-with-note>${noteIconSvg}<span>写想法</span></button>
    </div>

    <!-- 点击已划线文字或点「写想法」弹出的轻量批注气泡 -->
    <div class="reader-note-popover" id="reader-note-popover" role="dialog" aria-label="编辑划线批注" hidden>
      <div class="rnp-head">
        <div class="rnp-colors" role="group" aria-label="切换高亮颜色">
          <button type="button" class="rnp-dot is-amber" data-rnp-color="amber" aria-label="暖琥珀"></button>
          <button type="button" class="rnp-dot is-blue" data-rnp-color="blue" aria-label="清海蓝"></button>
          <button type="button" class="rnp-dot is-mint" data-rnp-color="mint" aria-label="苔青绿"></button>
        </div>
        <span class="rnp-time" id="rnp-time"></span>
      </div>
      <blockquote class="rnp-quote" id="rnp-quote"></blockquote>
      <textarea class="rnp-input" id="rnp-input" rows="3" placeholder="写下你读到这里的想法、启发或待办…（⌘/Ctrl + Enter 保存）"></textarea>
      <div class="rnp-foot">
        <button type="button" class="rnp-del-btn" id="rnp-delete">删除划线</button>
        <div class="rnp-foot-right">
          <button type="button" class="rnp-cancel-btn" id="rnp-cancel">取消</button>
          <button type="button" class="rnp-save-btn" id="rnp-save">保存想法</button>
        </div>
      </div>
    </div>

    <!-- 右侧滑入式「本文笔记与划线」抽屉（平时完全隐身，不侵占正文视野） -->
    <div class="reader-notes-backdrop" id="reader-notes-backdrop" hidden></div>
    <aside class="reader-notes-drawer" id="reader-notes-drawer" aria-label="本文划线与备注" aria-hidden="true">
      <div class="rnd-head">
        <div>
          <span class="rnd-kicker">NOTES &amp; HIGHLIGHTS</span>
          <h3>本文划线与备注</h3>
        </div>
        <button type="button" class="rtr-close-btn is-always" data-reader-notes-close aria-label="收起笔记抽屉">✕</button>
      </div>

      <div class="rnd-body">
        <section class="rnd-memo-sec">
          <div class="rnd-sec-row">
            <label for="reader-article-memo">整篇备注 / 读后感</label>
            <span class="rnd-save-state" id="reader-memo-status">本地自动保存</span>
          </div>
          <textarea id="reader-article-memo" class="rnd-memo-input" rows="4" placeholder="记下你读这篇时的整体判断、联想到的问题，或准备怎么用到项目里…"></textarea>
        </section>

        <section class="rnd-hl-sec">
          <div class="rnd-sec-row">
            <span>划重点与句间批注</span>
            <span class="rnd-hl-total" id="rnd-hl-total">0 条</span>
          </div>
          <p class="rnd-empty" id="rnd-hl-empty">在正文里用鼠标选中任意一段话，就会弹出划重点与写想法的浮条。</p>
          <div class="rnd-hl-list" id="rnd-hl-list"></div>
        </section>
      </div>

      <footer class="rnd-foot">
        <button type="button" class="ai-copy-btn rnd-copy-btn" id="rnd-copy-all">${renderActionSvg('sparkCheck')}<span class="btn-label">复制全部笔记</span></button>
        <div class="rnd-foot-sub">
          <button type="button" class="rnd-sub-btn" id="rnd-export-json" title="导出全站所有文章的划线与备注为 JSON 文件">导出备份</button>
          <button type="button" class="rnd-sub-btn" id="rnd-import-json" title="从 JSON 备份文件恢复划线与备注">导入备份</button>
          <input type="file" id="rnd-import-file" accept="application/json" hidden />
        </div>
      </footer>
    </aside>

    <div class="reader-toc-backdrop" id="reader-toc-backdrop" hidden></div>

    <div class="reader-room${isPodcast ? ' is-podcast-reader' : ''}" id="tri-reader-root" data-toc="open" data-focus="off" data-toc-drawer="closed" data-notes-drawer="closed" data-article-slug="${esc(article.slug)}" data-article-title="${esc(article.title)}" data-article-source="${esc(article.sourceUrl || '')}">
      <div class="reader-stage-layout">
        <!-- 左侧静默边缘目录（非专注态轻悬左翼，专注态/窄屏切换为抽屉，绝不抢正文注意力） -->
        <aside class="reader-toc-rail" id="reader-toc-rail" aria-label="章节目录">
          <div class="rtr-inner">
            <div class="rtr-head">
              <span class="rtr-kicker">目录</span>
              <div class="rtr-head-right">
                <strong class="rtr-pct" id="rail-progress-pct">0%</strong>
                <button type="button" class="rtr-close-btn" data-reader-toc-close aria-label="收起目录" title="收起目录 (快捷键 [)">✕</button>
              </div>
            </div>
            <div class="rtr-prog-track"><i id="rail-progress-fill"></i></div>
            <div class="rtr-meta">
              <span id="rail-remain-time" data-total-mins="${estMins}">全文约 ${estMins} 分钟</span>
              <span>${article.toc.length || 1} 节</span>
            </div>
            <ol class="doc-toc reader-toc-list">${tocItemsHtml}</ol>
          </div>
        </aside>

        <!-- 中央出版级阅读书页（光学正居中，严格锁死黄金阅读行宽） -->
        <article class="reader-sheet" id="reader-sheet" data-reader-slug="${esc(article.slug)}" data-font="sans" data-size="md" data-leading="normal" data-measure="normal">
          <div class="reader-sheet-inner">
            <!-- 极简顶部控制行（取代旧版臃肿的二级灰条） -->
            <div class="reader-util-strip">
              <div class="rus-left">
                <a href="${backHref}" class="reader-back-link">← ${esc(backLabel)}</a>
                ${article.access === 'pro' ? `<button type="button" class="preview-switch-pill" id="founder-pro-toggle">预览：<strong id="pro-mode-state">访客试读锁</strong></button>` : ''}
              </div>
              <div class="rus-right" role="group" aria-label="阅读视图控制">
                <button type="button" class="reader-ghost-btn is-on" data-reader-toc-toggle title="展开或收起目录 (快捷键 [)">${tocIconSvg}<span>目录</span></button>
                <button type="button" class="reader-ghost-btn" data-reader-notes-toggle title="打开本文划线与备注 (快捷键 N)">${noteIconSvg}<span>笔记</span><em class="reader-notes-count" data-notes-count hidden>0</em></button>
                <button type="button" class="reader-ghost-btn" data-reader-typo-toggle aria-expanded="false" aria-controls="reader-typo-popover" title="调整字体、字号与行距"><span>Aa</span></button>
                <button type="button" class="reader-ghost-btn is-focus-trigger" data-tri-focus title="进入或退出专注阅读模式 (快捷键 \\)">${focusIconSvg}<span data-tri-focus-label>专注模式</span></button>
              </div>
            </div>

            ${isPodcast ? podcastHeroHtml : defaultHeroHtml}

            ${studioNoteHtml}

            <div class="chapter-prose reader-prose">
              ${article.previewHtml}
              ${proPaywallHtml}
            </div>

            <!-- 文末「我的划线与备注」静默汇总卡（仅有标注时自动出现，无标注时不占版面） -->
            <section class="reader-inline-notes" id="reader-inline-notes" hidden aria-label="我的划线与备注">
              <div class="rin-head">
                <div class="rin-title-wrap">
                  <span class="rin-kicker">MY NOTES · 我的标注</span>
                  <h4 id="rin-summary-title">这篇留下的划线与想法</h4>
                </div>
                <div class="rin-actions">
                  <button type="button" class="rin-btn" data-reader-notes-toggle>展开编辑</button>
                  <button type="button" class="rin-btn is-accent" data-copy-all-notes>复制笔记</button>
                </div>
              </div>
              <div class="rin-content" id="rin-content"></div>
            </section>

            ${
              isPodcast
                ? (() => {
                    const tocAnchors = (article.toc || []).map((t) => t.title).filter(Boolean);
                    const tlAnchors = (article.timelineItems || [])
                      .map((r) => [r.time, r.title].filter(Boolean).join(' · '))
                      .filter(Boolean);
                    const podMetaJson = JSON.stringify({
                      slug: article.slug,
                      title: article.title,
                      showName: article.showName || '播客精读',
                      sourceUrl: article.sourceUrl || '',
                      tldr: article.tldr || article.summary || '',
                    }).replace(/</g, '\\u003c');
                    return `
            <section class="pod-notes-workbench" id="pod-notes-workbench" data-pod-slug="${esc(article.slug)}" aria-label="听后重点与想法清单">
              <header class="pnb-head">
                <div class="pnb-title-wrap">
                  <span class="pod-kicker-tag">听后复盘</span>
                  <h2>我的听后重点与备注 <span class="pnb-count" id="pnb-count" data-pod-live-count>0</span></h2>
                  <p class="pnb-sub">听播客时冒出来、没来得及记的想法，可按时间点或类型补记在这里；正文任意句子直接划选即可 3 色高亮，金句与时间轴也可一键收入此清单。</p>
                </div>
                <div class="pnb-head-actions">
                  <button type="button" class="pnb-ghost-btn" id="pnb-export-md">复制 Markdown</button>
                  <button type="button" class="pnb-ghost-btn is-accent" id="pnb-ask-ai">✦ 带想法问 AI</button>
                </div>
              </header>

              <form class="pnb-form" id="pnb-form">
                <div class="pnb-form-top">
                  <div class="pnb-type-group" id="pnb-type-group" role="radiogroup" aria-label="记录类型">
                    <button type="button" class="pnb-type-btn is-active" data-pnb-type="idea" aria-pressed="true">听后想法</button>
                    <button type="button" class="pnb-type-btn" data-pnb-type="highlight" aria-pressed="false">核心重点</button>
                    <button type="button" class="pnb-type-btn" data-pnb-type="try" aria-pressed="false">准备去试</button>
                    <button type="button" class="pnb-type-btn" data-pnb-type="question" aria-pressed="false">待深挖</button>
                  </div>
                  <select id="pnb-anchor" class="pnb-anchor-select" aria-label="关联章节或时间点">
                    <option value="整期通用">关联：整期通用</option>
                    ${
                      tlAnchors.length
                        ? `<optgroup label="按节目时间点">${tlAnchors
                            .map((a) => `<option value="${esc(a)}">${esc(a)}</option>`)
                            .join('')}</optgroup>`
                        : ''
                    }
                    ${
                      tocAnchors.length
                        ? `<optgroup label="按笔记章节">${tocAnchors
                            .map((a) => `<option value="${esc(a)}">${esc(a)}</option>`)
                            .join('')}</optgroup>`
                        : ''
                    }
                  </select>
                </div>

                <div class="pnb-input-row">
                  <textarea id="pnb-input" rows="2" placeholder="记下听这期时冒出来的想法、触发的联想，或下一步打算怎么用...（⌘ / Ctrl + Enter 快速保存）" aria-label="输入备注或想法"></textarea>
                  <button type="submit" class="solid-pill-btn sm pnb-submit-btn">记下来</button>
                </div>
              </form>

              <div class="pnb-filters" id="pnb-filters" role="tablist" aria-label="筛选我的记录">
                <button type="button" class="pnb-filter-btn is-active" data-pnb-filter="all" aria-selected="true">全部 <span data-pnb-fcount="all">0</span></button>
                <button type="button" class="pnb-filter-btn" data-pnb-filter="highlight" aria-selected="false">划重点 <span data-pnb-fcount="highlight">0</span></button>
                <button type="button" class="pnb-filter-btn" data-pnb-filter="idea" aria-selected="false">听后想法 <span data-pnb-fcount="idea">0</span></button>
                <button type="button" class="pnb-filter-btn" data-pnb-filter="try" aria-selected="false">准备去试 <span data-pnb-fcount="try">0</span></button>
                <button type="button" class="pnb-filter-btn" data-pnb-filter="question" aria-selected="false">待深挖 <span data-pnb-fcount="question">0</span></button>
              </div>

              <ol class="pnb-list" id="pnb-list"></ol>
              <p class="pnb-empty" id="pnb-empty">还没有补记听后想法。点上方时间轴右侧「+ 记想法」、金句卡「划重点」，或直接在下方输入即可。</p>

              <script type="application/json" id="pod-reader-meta">${podMetaJson}</script>
            </section>`;
                  })()
                : ''
            }

            <!-- 文末阅读打卡与二刷标记卡 -->
            <section class="reader-read-checkin" data-rs-checkin="${esc(article.slug)}" aria-label="读完标记">
              <div class="rrc-copy">
                <strong class="rrc-title" data-rs-checkin-title>读完这篇了？顺手做个标记</strong>
                <span class="rrc-sub" data-rs-checkin-sub>自动保存在本地浏览器，回到阅读系统一眼分清未读、必精读、已读与待二刷。</span>
              </div>
              <div class="rrc-actions" role="group" aria-label="选择阅读状态">
                <button type="button" class="rrc-btn is-must" data-rs-set="must" data-rs-slug="${esc(article.slug)}" aria-pressed="false">★ 留着必精读</button>
                <button type="button" class="rrc-btn is-read" data-rs-set="read" data-rs-slug="${esc(article.slug)}" aria-pressed="false">✓ 标为已读</button>
                <button type="button" class="rrc-btn is-reread" data-rs-set="reread" data-rs-slug="${esc(article.slug)}" aria-pressed="false">↻ 值得深入二刷</button>
                <button type="button" class="rrc-btn is-reset" data-rs-set="unread" data-rs-slug="${esc(article.slug)}" hidden>恢复未读</button>
              </div>
            </section>

            <!-- 文末极简版权/出处与标签收尾 -->
            <footer class="reader-colophon">
              <div class="rc-meta-row">
                <span class="rc-origin">${esc(authorPrimary)}${authorSecondary && authorSecondary !== authorPrimary ? ` · ${esc(authorSecondary)}` : ''}</span>
                <div class="rc-links">
                  ${article.sourceUrl ? `<a href="${esc(article.sourceUrl)}" target="_blank" rel="noopener">${isPodcast ? '去小宇宙听原声 ↗' : '查看原文出处 ↗'}</a>` : ''}
                  ${isSkill ? `<a href="/skills/${esc(article.skillSlug)}.md" download="${esc(article.skillFilename)}">下载 ${esc(article.skillFilename)} ↓</a>` : ''}
                  ${hasPairedSkill ? `<a href="/read/skill-${esc(article.pairedSkill)}">配套 SKILL.md →</a>` : ''}
                </div>
              </div>
              ${colophonTagsHtml}
            </footer>

            ${bottomSeqHtml}
          </div>
        </article>

        <!-- 右侧对称留白轨道（保持文章光学居中，彻底移除旧版杂乱工具栏） -->
        <div class="reader-balance-spacer" aria-hidden="true"></div>
      </div>

      <!-- 统一底部模块：顺着往下看 + 收纳在底栏的提炼与阅读工具 -->
      <section class="reader-aftermath" aria-label="顺着往下看与本文工具">
        ${
          relatedArticles.length
            ? `<div class="ra-next-block">
                <div class="ra-head">
                  <div>
                    <span class="ra-kicker">CONTINUE READING</span>
                    <h3 class="ra-heading">顺着往下看</h3>
                  </div>
                  <a href="${backHref}" class="ra-back-all">返回「${esc(backLabel)}」→</a>
                </div>
                ${relatedCards}
              </div>`
            : ''
        }

        <div class="reader-bottom-tools" aria-label="本文提炼与阅读工具">
          <div class="rbt-head">
            <span class="rbt-label">本文工具与提炼</span>
            <span class="rbt-hint">选中正文可随时划重点 · 快捷键 N 打开笔记</span>
          </div>
          <div class="rbt-actions">
            <button type="button" class="ai-copy-btn rbt-primary" data-ai-copy="${esc(aiMapKey)}">${renderActionSvg('sparkCheck')}<span class="btn-label">${isSkill ? '一键复制整套 Skill 给 AI' : '复制核心方法给 AI'}</span></button>
            <button type="button" class="rbt-btn" data-reader-notes-toggle>${noteIconSvg}<span>划线笔记</span><em class="reader-notes-count" data-notes-count hidden>0</em></button>
            <button type="button" class="rbt-btn" data-ai-open="${esc(aiMapKey)}">${renderActionSvg('promptDoc')}<span>查看 Prompt</span></button>
            <button type="button" class="rbt-btn" data-open-share-card data-share-kicker="${esc(shareKicker)}" data-share-title="${esc(article.featuredQuote || article.title)}" data-share-body="${esc(article.tldr || article.studioNoteBody || article.summary || '')}" data-share-tags="${esc(shareTags)}">${renderActionSvg('shareCard')}<span>分享卡</span></button>
            <button type="button" class="rbt-btn" id="audio-companion-btn">${renderActionSvg('sound')}<span>语音伴读</span></button>
            <button type="button" class="rbt-btn" data-copy-page-url>${linkIconSvg}<span>复制链接</span></button>
            ${article.sourceUrl ? `<a href="${esc(article.sourceUrl)}" target="_blank" rel="noopener" class="rbt-btn">${isPodcast ? '原声 ↗' : '原文 ↗'}</a>` : ''}
            ${isSkill ? `<a href="/skills/${esc(article.skillSlug)}.md" download="${esc(article.skillFilename)}" class="rbt-btn">下载 .md ↓</a>` : ''}
          </div>
        </div>
      </section>
    </div>

    <!-- 语音伴读悬浮条（底部居中弹出，随开随停） -->
    <div class="audio-player-bar is-floating" id="audio-player-bar" hidden>
      <span>♪ 语音伴读播放中 · ${esc(article.audioDuration || article.readingTime)}</span>
      <button type="button" class="text-action-btn" id="audio-stop-btn">停止并收起</button>
    </div>
  `;

  const headExtra = (inReadingSystem || isSkill) && article.cover ? `<link rel="preload" as="image" href="${esc(article.cover)}" />` : '';
  return renderShell({
    data,
    pageTitle: article.title,
    activeNav: isSkill ? 'ecosystem' : inReadingSystem ? 'curated' : 'originals',
    bodyHtml,
    headExtra,
    bodyClass: 'is-reader-page',
    showPaidDoor: false,
  });
}
