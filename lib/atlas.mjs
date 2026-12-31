import { renderFeatured, features } from './studies.mjs';
import { renderTrail, topicSwitch } from './question-orbits.mjs';
import { renderSky, sketch } from './sky.mjs';
import { renderNavSvg } from './icons.mjs';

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

// Editorial questions derived from public material. No private notes are used at build time.
export const questions = [
  {
    id: 'cut',
    topic: '视频与影像',
    name: '转场与注意力',
    title: '一个转场，什么时候反而让人更难看懂？',
    prompt:
      '如果上一镜正在比较两句话，下一镜先让观众看见什么？把同一段口播剪成两版，比较观众能否复述出改变结论的那个词。',
    next: '镜头保留同一处视觉焦点，能否让第一次看的观众更快找到变化？',
    slugs: ['code-video-one-reply', 'code-video-which-shot-first', 'cv-attention-and-ingenuity'],
    lab: 'focus',
  },
  {
    id: 'product',
    topic: '产品与商业',
    name: '真正的产品能力',
    title: '如何判断一个人真正具有产品能力？',
    prompt:
      '同一个 AI 工具，演示里出稿快了四分钟，交付却多花了五分钟复核。看一个人怎么定义交付、核对成本，往往比听他介绍功能更有意思。',
    next: '当演示效果和实际交付互相矛盾，什么证据足以让人改变产品方案？',
    slugs: ['spec-coding-definition', 'pm-ai-full-cycle', 'ai-pm-jobs-2026'],
    lab: 'time',
  },
  {
    id: 'taste',
    topic: '设计与审美',
    name: '视觉分寸',
    title: '我们说的「高级感」，究竟来自哪里？',
    prompt:
      '选一张熟悉的页面，保持内容相同，分别只改字距、留白和色彩对比。再把同一套视觉关系搬进视频，观察哪些细节在运动中仍然成立。',
    next: '去掉装饰之后，画面的主次还能被一眼看出来吗？',
    slugs: ['spec-ui-aesthetic', 'cv-design-md-and-skins', 'extract-taste-ui-skill'],
    lab: 'hierarchy',
  },
];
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
export function atlasSearch() {
  return [
    { title: '知识星图', type: 'Orbit', href: '/', desc: '全部系统与主题' },
    ...navigation.map(([id, title]) => ({ title, type: '系统', href: '/' + id + '/', desc: '' })),
    ...topics.map(([id, title]) => ({
      title,
      type: '沉淀主题',
      href: '/originals/?topic=' + id,
      desc: '原创与方法',
    })),
    { title: '问题星轨', type: '问题库', desc: '按问题查看五个系统里的线索', href: '/questions/' },
    ...questions.map((q) => ({ title: q.title, type: '问题库', desc: q.topic, href: '/questions/#' + q.id })),
    ...experiments.map(([id, title, desc]) => ({ title, type: '个人实验室', desc, href: '/lab/#' + id })),
    { title: '本机草稿', type: '工具', desc: '查看和导出当前浏览器的旧草稿', href: '/drafts/' },
  ];
}

function sections(data) {
  const originals = data.originals;
  const count = (id) =>
    originals.filter((a) =>
      inTopic(
        a,
        topics.find((t) => t[0] === id),
      ),
    ).length;
  const learning = data.ecosystem.vaultItems.filter((v) => v.shelf === 'learning').length;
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
      `${data.depot.videoRefs.length} 套视频拆解`,
      '从一个选题到一段成片。回看分镜、声音和视觉参考，找到适合这一期的讲法。',
      [
        ['视觉参考库', '关键帧', '/creator/#video-ref-vault'],
        ['创作方法', '从选镜到成片', '/originals/?topic=film'],
        ['制作工具', '选题与分镜', '/creator/#production'],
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
      `${questions.length} 个开放问题`,
      '沿着一个问题，找到相关的文章和实验，看看还有什么值得继续研究。',
      questions.map((q) => [q.name, q.topic, '/questions/#' + q.id]),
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
    creator: ['拆解', '一句话换了位置，眼睛要多走多远？', '/lab/#cinema'],
    ecosystem: ['对照', '一个页面，应该有几个视觉焦点？', '/vocabulary/?term=visual-hierarchy'],
    questions: ['追问', '我们说的「高级感」，究竟来自哪里？', '/questions/#taste'],
    lab: ['动手', '笔尖和墨迹，真的同步了吗？', '/lab/#first-shot'],
  };
  return navigation.map(([id, name, icon], i) => {
    const [stat, description, links] = groups[i];
    return { id, name, icon, stat, description, links, start: startingPoints[id] };
  });
}

function questionTiles() {
  return `<section class="inquiries" aria-labelledby="inq-title">
    <div class="atlas-section-head"><h2 id="inq-title">值得追问</h2><a href="/questions/">探索问题星轨 ${arrow}</a></div>
    <div class="q-cards">${questions
      .map(
        (q) => `<a class="q-tile tint-${q.id}" href="/questions/#${q.id}">
      <div><small>${q.topic}</small><h3>${q.id === 'product' ? '如何判断一个人<br>真正具有产品能力？' : q.title}</h3></div>${sketch(q.id)}</a>`,
      )
      .join('')}</div>
  </section>`;
}

export function renderAtlas(data) {
  const modules = sections(data);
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
    ${questionTiles()}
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
  return `<div class="atlas-root study-shell" data-study-tabs>
   <div class="study-bar"><h1>问题星轨</h1>${topicSwitch(questions)}<a href="/">知识星图 ↗</a></div>
   ${questions
     .map(
       (q, i) => `<section class="study-view tint-${q.id}" id="${q.id}" ${i ? 'hidden' : ''}>
   ${renderTrail(q)}
   <div class="question-row tint-${q.id}"><div class="question-copy"><small>${q.topic}</small><h3>接着想</h3><p>${q.prompt}</p><p>${q.next}</p></div>
   <div class="question-path"><h3>相关线索</h3>
     ${q.slugs
       .map((slug) => data.bySlug.get(slug))
       .filter(Boolean)
       .map(
         (a) =>
           `<a href="/read/${esc(a.slug)}/"><span>${a.kind === 'original' ? '原创' : '阅读'}</span><b>${esc(a.title)}</b>${chevron}</a>`,
       )
       .join('')}
     <a href="/lab/#${q.lab}"><span>实验</span><b>${experiments.find(([id]) => id === q.lab)[1]}</b>${chevron}</a>
   </div></div></section>`,
     )
     .join('')}
  </div>`;
}
export function relatedQuestions(slug) {
  const related = questions.filter((q) => q.slugs.includes(slug));
  if (!related.length) return '';
  return `<section class="article-questions"><h3>继续追问</h3>${related.map((q) => `<a href="/questions/#${q.id}">${q.title} ${arrow}</a>`).join('')}</section>`;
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
        <a href="/questions/#product">回到产品问题 ${arrow}</a></div>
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
        <a href="/questions/#taste">回到审美问题 ${arrow}</a></div>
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
