import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderFeatured, features } from './studies.mjs';
import { renderTrail, topicSwitch } from './question-orbits.mjs';
import { renderSky, sketch } from './sky.mjs';
import { renderNavSvg } from './icons.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const QUESTIONS_PATH = path.resolve(__dirname, '../content/depot/questions.json');

function loadDefaultQuestions() {
  try {
    return JSON.parse(fs.readFileSync(QUESTIONS_PATH, 'utf8'));
  } catch {
    return [];
  }
}

// Editorial questions decoupled into content/depot/questions.json so daily additions need no code PR.
export const questions = loadDefaultQuestions();
export function getQuestions(data) {
  const list = data?.depot?.questions;
  return Array.isArray(list) && list.length ? list : questions;
}

export const topics = [
  [
    'thinking',
    '认知与思维',
    ['thinking-prompt-precision', 'code-video-which-shot-first', 'code-video-one-reply'],
  ],
  ['product', '产品与商业', ['spec-coding-definition', 'code-video-one-reply']],
  [
    'engineering',
    'AI 与工程',
    ['@ai-coding', 'ai-code-video-handbook', 'cv-springs-and-pipeline', 'spec-code-video-standard'],
  ],
  ['film', '视频与影像', ['@code-video']],
  [
    'design',
    '设计与审美',
    [
      'spec-ui-aesthetic',
      'thinking-prompt-precision',
      'cv-design-md-and-skins',
      'cv-live-fx-atlas',
      'code-video-which-shot-first',
    ],
  ],
  [
    'story',
    '表达与传播',
    ['cv-attention-and-ingenuity', 'code-video-one-reply', 'thinking-prompt-precision'],
  ],
];

export function inTopic(article, [id, name, slugs]) {
  return (
    slugs.includes(article.slug) ||
    slugs.includes('@' + article.portal) ||
    article.tags.includes(name) ||
    article.tags.includes(id) ||
    article.category === name
  );
}

const experiments = [
  ['focus', '转场时，视线跟得上吗？', '转场对照'],
  ['time', '用 AI 到底省了多少时间？', '复核时间'],
  ['hierarchy', '哪些细节改变了阅读顺序？', '视觉层次'],
  ...features.map((f) => [f.id, f.title, f.question]),
];
export const navigation = [
  ['originals', '沉淀系统', 'playbook'],
  ['curated', '阅读系统', 'curated'],
  ['creator', '创作系统', 'creator'],
  ['ecosystem', '收藏系统', 'vault'],
  ['questions', '问题库', 'questions'],
  ['lab', '个人实验室', 'flask'],
];
const chevron = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="m7 4.5 5.5 5.5L7 15.5"/></svg>`;
const arrow = `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h14m-6-6 6 6-6 6"/></svg>`;

function escHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function atlasSearch(data) {
  const qs = getQuestions(data);
  return [
    { title: '知识星图', type: 'Orbit', href: '/', desc: '全部系统与主题' },
    ...navigation.map(([id, title]) => ({ title, type: '系统', href: '/' + id + '/', desc: '' })),
    ...topics.map(([id, title]) => ({
      title,
      type: '沉淀主题',
      href: '/originals/?topic=' + id,
      desc: '原创与方法',
    })),
    { title: '问题星轨', type: '问题库', desc: '表面问 A → 其实是 B · 五系统线索', href: '/questions/' },
    ...qs.map((q) => ({
      title: q.title,
      type: '问题库',
      desc: q.refraction?.realB ? `${q.topic} · ${q.refraction.realB}` : q.topic,
      href: '/questions/#' + q.id,
    })),
    ...experiments.map(([id, title, desc]) => ({ title, type: '个人实验室', desc, href: '/lab/#' + id })),
    { title: '麦田数据管理系统', type: '创作系统', desc: '五平台作品回流、合集横向复盘与制作管线看板', href: '/creator/#maitian-hub' },
    { title: '个人品牌视觉资产库', type: '创作系统', desc: '16 枚官方字标 SVG、流动刊头底板与透明合集角标生成器', href: '/creator/#brand-assets' },
    { title: '产品板书与事件表达组件', type: '创作系统', desc: '原话核验、算总时间复核分界点与 19 枚透明手绘板书零件', href: '/creator/#expression-lab' },
    { title: '43 套可复用口播动效工坊', type: '创作系统', desc: '在线改字改色预览并导出独立 HTML 与 14 类口播选镜规范', href: '/creator/#motion-components' },
    { title: '本机草稿', type: '工具', desc: '查看和导出当前浏览器的旧草稿', href: '/drafts/' },
  ];
}

function sections(data) {
  const qs = getQuestions(data);
  const originals = data.originals;
  const count = (id) =>
    originals.filter((a) =>
      inTopic(
        a,
        topics.find((t) => t[0] === id),
      ),
    ).length;
  const learning = data.ecosystem.vaultItems.filter((v) => v.shelf === 'learning').length;
  const hubWorks = data.depot?.creatorHub?.totals?.works || 167;
  const confirmedAssets = data.depot?.visualAssets?.confirmedCount || 26;
  const groups = [
    [
      `${originals.length} 篇原创`,
      '记录自己想明白的事。从真实经历中提炼判断，留下可以复用的方法。',
      [
        ['视频与影像', count('film') + ' 篇', '/originals/?topic=film'],
        ['设计与审美', count('design') + ' 篇', '/originals/?topic=design'],
        ['AI 与工程', count('engineering') + ' 篇', '/originals/?topic=engineering'],
      ],
    ],
    [
      `${data.curated.length + data.seen.length + data.podcasts.length} 条阅读`,
      '读长文、帖子和播客精读。保留原始出处，随时回到值得反复看的段落。',
      [
        ['文章与帖子', data.curated.length + data.seen.length + ' 篇', '/curated/'],
        ['播客精读', data.podcasts.length + ' 期', '/podcasts/'],
        ['学习资料', learning + ' 个站点', '/learning/'],
      ],
    ],
    [
      `${hubWorks} 条作品与资产`,
      '接入真实运行的麦田五平台内容数据中台、定版个人品牌视觉库、实时交互板书组件与 43 套可复用口播动效工坊。',
      [
        ['麦田五平台数据中台', hubWorks + ' 条作品', '/creator/#maitian-hub'],
        ['个人品牌视觉资产库', confirmedAssets + ' 项定版资产', '/creator/#brand-assets'],
        ['板书与 43 套实时动效', (data.depot?.visualAssets?.motionComponentsCount || 43) + ' 套组件', '/creator/#motion-components'],
      ],
    ],
    [
      `${data.ecosystem.vaultItems.length} 项收藏`,
      '收集好用的工具和有启发的设计。用交互词典说清楚，究竟喜欢它的哪一点。',
      [
        [
          '设计灵感',
          data.ecosystem.vaultItems.filter((v) => v.shelf === 'design').length + ' 个',
          '/ecosystem/',
        ],
        ['交互词典', data.vocabulary.terms.length + ' 个词条', '/vocabulary/'],
        ['技能与模板', data.skills.filter((a) => !a.demo).length + ' 个技能', '/kit/'],
      ],
    ],
    [
      `${qs.length} 组折射追问`,
      '拆开我们平时脱口而出的「表层问题 A」，定位真正卡住判断的「底层问题 B」，并顺着关联链继续追问。',
      qs.slice(0, 3).map((q) => [q.name, q.topic, '/questions/#' + q.id]),
    ],
    [
      `${experiments.length} 个实验`,
      '动手改变一个条件，观察结果怎样变化。把抽象的判断放进可以反复尝试的小实验里。',
      [...features.map((f) => [f.title, '试一试', '/lab/#' + f.id]), ['更多小实验', '3 个', '/lab/#focus']],
    ],
  ];
  const startingPoints = {
    originals: ['试读', '用 AI 做视频，第一镜该试哪一镜？', '/read/code-video-which-shot-first/'],
    curated: ['精读', '企业在招哪些 AI 产品经理？', '/read/ai-pm-jobs-2026/'],
    creator: ['麦田与视觉库', '五平台数据中台、品牌资产与 43 套实时动效组件', '/creator/#maitian-hub'],
    ecosystem: ['对照', '一个页面，应该有几个视觉焦点？', '/vocabulary/?term=visual-hierarchy'],
    questions: ['问 A 其实是 B', 'AI 答对九成、句句属实，敢直接上线吗？', '/questions/#eval'],
    lab: ['动手', '笔尖和墨迹，真的同步了吗？', '/lab/#first-shot'],
  };
  return navigation.map(([id, name, icon], i) => {
    const [stat, description, links] = groups[i];
    return { id, name, icon, stat, description, links, start: startingPoints[id] };
  });
}

function questionTiles(qs) {
  const featured = qs.filter((q) => q.featured).slice(0, 3);
  const cards = featured.length === 3 ? featured : qs.slice(0, 3);
  const cardIds = new Set(cards.map((q) => q.id));
  const rest = qs.filter((q) => !cardIds.has(q.id));
  return `<section class="inquiries" aria-labelledby="inq-title">
    <div class="atlas-section-head"><h2 id="inq-title">值得追问 · 问 A 其实是 B</h2><a href="/questions/">全部 ${qs.length} 条问题星轨 ${arrow}</a></div>
    <div class="q-cards">${cards
      .map(
        (q) => `<a class="q-tile tint-${escHtml(q.id)}" href="/questions/#${escHtml(q.id)}">
      <div><small>${escHtml(q.topic)} · ${escHtml(q.name)}</small><h3>${q.homeTitle || escHtml(q.title)}</h3>${
        q.refraction?.realB ? `<p class="q-tile-sub">其实是：${escHtml(q.refraction.realB)}</p>` : ''
      }</div>${sketch(q.sketch || q.id)}</a>`,
      )
      .join('')}</div>
    ${
      rest.length
        ? `<div class="q-more-strip" aria-label="更多关联问题">${rest
            .map(
              (q) =>
                `<a class="q-more-pill tint-${escHtml(q.id)}" href="/questions/#${escHtml(q.id)}"><span>${escHtml(q.name)}</span><b>${escHtml(q.title)}</b>${chevron}</a>`,
            )
            .join('')}</div>`
        : ''
    }
  </section>`;
}

export function renderAtlas(data) {
  const modules = sections(data);
  const qs = getQuestions(data);
  return `<div class="atlas-root home-atlas">
    <div class="atlas-hero">
      <section class="atlas-map">
        <h1>${renderNavSvg('workbench')}知识星图</h1>
        <p class="sky-hint">选择星球，探索对应的内容</p>
        ${renderSky(modules)}
      </section>
      <aside class="atlas-guide" aria-label="系统导览">
        <div class="guide-bar">
          <div class="guide-step"><b id="planet-index">01</b> / 0${modules.length}</div>
          <button type="button" data-step="-1" aria-label="上一个系统">${chevron}</button>
          <button type="button" data-step="1" aria-label="下一个系统">${chevron}</button>
        </div>
        <div aria-live="polite" aria-atomic="true">${modules
          .map(
            (m, i) => `<section class="module-pane" id="panel-${m.id}" ${i ? 'hidden' : ''}>
          <div class="module-title"><h2>${m.name}</h2><small>${m.stat}</small></div>
          <p>${m.description}</p>
          <a class="guide-feature" href="${m.start[2]}"><small>${m.start[0]}</small><strong>${m.start[1]}</strong>${arrow}</a>
          <div class="module-links">${m.links.map(([name, value, href]) => `<a href="${href}"><b>${name}</b><span>${value}</span>${chevron}</a>`).join('')}</div>
          <a class="module-open" href="/${m.id}/">进入${m.name} ${arrow}</a>
        </section>`,
          )
          .join('')}</div>
      </aside>
    </div>
    ${questionTiles(qs)}
    <section class="home-studies">
     <div class="atlas-section-head"><h2>动手试一试</h2><a href="/lab/">个人实验室 ${arrow}</a></div>
     <div>${features
       .map(
         (f, i) => `<a class="home-sample" href="/lab/#${f.id}">
     <span class="sample-thumb ${i ? 'sample-ink' : 'sample-ab'}" aria-hidden="true">${i ? '<svg viewBox="0 0 110 70"><path d="M11 58Q33 7 51 33T37 48Q28 34 77 35Q93 35 100 11" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" pathLength="1"/></svg>' : '<i></i><i></i>'}</span>
      <span><small>${f.title}</small><strong>${f.question}</strong></span>${arrow}</a>`,
       )
       .join('')}</div>
    </section>
  </div>`;
}

export function renderQuestions(data, esc) {
  const qs = getQuestions(data);
  const byId = new Map(qs.map((q) => [q.id, q]));
  return `<div class="atlas-root study-shell" data-study-tabs>
   <div class="study-bar"><h1>问题星轨</h1>${topicSwitch(qs)}<a href="/">知识星图 ↗</a></div>
   ${qs
     .map((q, i) => {
       const relatedList = (q.related || [])
         .map((rel) => ({ ...rel, target: byId.get(rel.id) }))
         .filter((rel) => rel.target);
       const labEntry = experiments.find(([id]) => id === q.lab) || experiments[0];
       return `<section class="study-view tint-${esc(q.id)}" id="${esc(q.id)}" ${i ? 'hidden' : ''}>
   ${renderTrail(q)}
   <div class="question-row tint-${esc(q.id)}">
     <div class="question-copy">
       <small>${esc(q.topic)} · 追问脉络</small>
       <h3>接着想</h3>
       <p>${esc(q.prompt)}</p>
       <p>${esc(q.next)}</p>
       ${
         relatedList.length
           ? `<div class="q-chain" aria-label="相关联的问题">
               <h4>相关问题 · 顺着这道题往下追</h4>
               <div class="q-chain-list">
                 ${relatedList
                   .map(
                     (rel) => `<a class="q-chain-card" href="#${esc(rel.target.id)}">
                   <div class="q-chain-top"><span>${esc(rel.relation)}</span><small>${esc(rel.target.topic)} · ${esc(rel.target.name)}</small></div>
                   <strong>${esc(rel.target.title)}</strong>
                   <p>${esc(rel.note)}</p>
                 </a>`,
                   )
                   .join('')}
               </div>
             </div>`
           : ''
       }
     </div>
     <div class="question-path">
       <h3>站内文章与实验线索</h3>
       ${(q.slugs || [])
         .map((slug) => data.bySlug.get(slug))
         .filter(Boolean)
         .map(
           (a) =>
             `<a href="/read/${esc(a.slug)}/"><span>${a.kind === 'original' ? '原创' : a.kind === 'podcast' ? '播客' : '阅读'}</span><b>${esc(a.title)}</b>${chevron}</a>`,
         )
         .join('')}
       <a href="/lab/#${esc(labEntry[0])}"><span>实验</span><b>${esc(labEntry[1])}</b>${chevron}</a>
     </div>
   </div></section>`;
     })
     .join('')}
  </div>`;
}

export function relatedQuestions(slug, data) {
  const qs = getQuestions(data);
  const related = qs.filter((q) => (q.slugs || []).includes(slug));
  if (!related.length) return '';
  return `<section class="article-questions"><h3>继续追问 · 问 A 其实是 B</h3>${related
    .map(
      (q) => `<a href="/questions/#${escHtml(q.id)}">
      <span class="aq-body">
        <strong>${escHtml(q.title)}</strong>
        ${q.refraction?.realB ? `<small>其实是：${escHtml(q.refraction.realB)}</small>` : ''}
      </span>
      ${arrow}
    </a>`,
    )
    .join('')}</section>`;
}

export function renderLab() {
  return `<div class="atlas-root atlas-sub">
    ${renderFeatured()}
    <section id="focus" class="trial">
      <div><small>01　视频与影像</small><h2>${experiments[0][1]}</h2>
        <p>盯住蓝点，记下转场后出现的字。用同样的速度试两次，比较哪一次更容易读到它。</p>
        <a href="/read/code-video-one-reply/">读原文 · 讲清一个判断 ${arrow}</a>
        <a href="/questions/#cut">回到转场问题 ${arrow}</a></div>
      <div class="rig"><div class="target-field" aria-label="视线落点测试区"><b id="gaze-dot"></b></div>
        <div class="run-controls"><button data-play="hold">保持位置</button><button data-play="jump">改变位置</button></div>
        <p role="status" id="gaze-status">选择一种转场开始。每次随机显示一个字。</p>
      </div>
    </section>
    <section id="time" class="trial">
      <div><small>02　产品与商业</small><h2>${experiments[1][1]}</h2>
        <p>假设同一件事手动要 6 分钟，AI 先用 2 分钟，再由人复核。两步依次完成，交付标准相同。复核多久时，两种做法刚好一样快？</p>
        <a href="/read/code-video-which-shot-first/">读原文 · 第一镜该试哪一镜 ${arrow}</a>
        <a href="/questions/#accounting">回到算账与排错问题 ${arrow}</a></div>
      <div class="rig"><div class="duration-line">手动完成　6 分钟</div><div class="duration-track"><i></i></div>
        <div class="duration-line">AI 处理 2 分钟 ＋ 人工复核 <output for="review" id="minutes">3</output> 分钟</div>
        <div class="duration-track"><i></i><i id="review-bar"></i></div>
        <label for="review">复核用时</label><input id="review" type="range" min="0" max="8" step="1" value="3"/>
        <p role="status" id="saving">共 5 分钟，节省 1 分钟。</p></div>
    </section>
    <section id="hierarchy" class="trial">
      <div><small>03　设计与审美</small><h2>${experiments[2][1]}</h2>
        <p>让标题、引文和出处保持不变，分别改变字号、留白和明暗。每次切换后，留意第一眼先看到了哪句话。</p>
        <a href="/read/spec-ui-aesthetic/">读原文 · 界面与审美规范 ${arrow}</a>
        <a href="/questions/#taste">回到追问与审美问题 ${arrow}</a></div>
      <div class="rig">
        <div id="specimen" class="type-example weight space contrast">
          <span>视频与影像　/　选镜</span>
          <strong>第一镜该试哪一镜？</strong>
          <span>如果只能先看几秒，我想看到那个一旦做错，全片都得跟着改的地方。</span>
        </div>
        <div class="type-options" role="group" aria-label="排版变量">
          <label><input type="checkbox" checked data-type="weight">标题字号</label>
          <label><input type="checkbox" checked data-type="space">段落留白</label>
          <label><input type="checkbox" checked data-type="contrast">明暗对比</label>
        </div>
      </div>
    </section>
  </div>`;
}
