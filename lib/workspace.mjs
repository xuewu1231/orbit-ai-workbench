import { renderNavSvg } from './icons.mjs';

function dateValue(s) {
  const [y, m, d] = String(s || '').split(/[./T-]/);
  return y && m && d ? `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}` : '';
}

const latest = (items) => [...items].sort((a, b) =>
  (b.added || dateValue(b.date)).localeCompare(a.added || dateValue(a.date)));

function portal(a) {
  if (a.portal === 'ai-coding') return '用 AI 写代码';
  if (a.portal === 'code-video') return '用代码做视频';
  return a.category || '原创';
}

function entry(a, esc) {
  const label = a.kind === 'original' ? portal(a) : a.showName || a.originalAuthor || a.originalOrg || '文章';
  const date = dateValue(a.added || a.date);
  return `<a class="ws-entry" href="/read/${esc(a.slug)}/">
    <span class="ws-byline">${esc(label)}${date ? `<time>${esc(date.replaceAll('-', '.'))}</time>` : ''}</span>
    <strong>${esc(a.title)}</strong></a>`;
}

// Parametric orbital lines keep the illustration crisp at any scale.
function planet() {
  const stripes = Array.from({ length: 44 }, (_, i) => {
    const y = (i - 21.5) * 2;
    const x = Math.sqrt(44 ** 2 - y ** 2);
    return `<path d="M${-x} ${y} Q0 ${y + x * .38} ${x} ${y}" opacity="${(0.12 + i / 90).toFixed(2)}"/>`;
  });
  return `<svg class="ws-planet" viewBox="0 0 360 144" aria-hidden="true" fill="none">
    <defs>
      <radialGradient id="ws-globe" cx=".3" cy=".16" r=".92">
        <stop stop-color="#d9eeff"/><stop offset=".48" stop-color="#78aaff"/>
        <stop offset=".8" stop-color="#306ee9"/><stop offset="1" stop-color="#1236a4"/>
      </radialGradient>
    </defs>
    <g transform="translate(189 75) rotate(-16)">
      <g stroke="currentColor" stroke-width=".8">
        <ellipse rx="167" ry="35" opacity=".18" stroke-dasharray="2 4"/>
        <ellipse rx="137" ry="29" opacity=".36"/><ellipse rx="105" ry="21" opacity=".6"/>
      </g>
      <circle r="44" fill="url(#ws-globe)"/>
      <g stroke="#193faf" stroke-width=".7">${stripes.join('')}</g>
      <path d="M-105 0a105 21 0 0 0 210 0 M-137 0a137 29 0 0 0 274 0" stroke="currentColor"/>
      <path d="M-43 19.2 Q0 23 43 19.2" stroke="#def3ff" stroke-width="1.3"/>
      <circle cx="109" cy="-17.6" r="5.8" fill="currentColor"/>
      <circle cx="-86" cy="12" r="3.7" fill="#eb9155"/>
    </g>
    <path d="M79 26v12m-6-6h12m211 52v8m-4-4h8M117 53v6m-3-3h6" stroke="currentColor"/>
  </svg>`;
}

export function renderDesk(data, esc) {
  const originals = latest(data.originals);
  const reading = latest([...data.curated, ...data.seen]);
  const prompts = data.workbench.prompts;
  const links = [
    ['products', '/products/', '每日待办'], ['workbench', '/mindmap/', '思维导图'],
    ['creator', '/creator/', '创作系统'], ['learning', '/podcasts/', '播客精读'],
    ['vault', '/ecosystem/', '设计收藏'], ['playbook', '/kit/', '技能与模板'],
  ];
  return `<div class="ws-root">
    <div class="ws-grid">
      <section id="capture" class="ws-write">
        <div class="ws-top">
          <span class="ws-kicker"><i></i><time id="ws-date">个人工作台</time></span>
          <div class="ws-drafts">
            <select id="ws-list" aria-label="切换本机草稿" hidden></select>
            <button type="button" id="ws-new" hidden>＋ 新建</button>
          </div>
        </div>
        <h1 id="ws-title">${esc(prompts[0].question)}</h1>
        <div class="ws-pad">
          <div class="ws-tabs" role="group" aria-label="思考类型">
            ${prompts.map((p, i) => `<button type="button" data-question="${esc(p.question)}" data-hint="${esc(p.hint)}" aria-pressed="${i === 0}">${esc(p.name)}</button>`).join('')}
          </div>
          <textarea id="ws-note" aria-label="原创草稿" rows="5" placeholder="${esc(prompts[0].hint)}"></textarea>
          <div class="ws-foot">
            <span id="ws-save" role="status">仅存当前浏览器，不会发布</span>
            <div class="ws-actions">
              <button type="button" id="ws-export" disabled>导出 Markdown</button>
              <button type="button" class="ws-primary" id="ws-copy" disabled>复制给 AI 整理</button>
            </div>
          </div>
        </div>
        <div id="ws-tools" hidden>
          <button type="button" id="ws-backup">导出全部草稿</button>
          <button type="button" id="ws-delete">删除当前草稿</button>
        </div>
        <textarea id="ws-manual" aria-label="手动复制整理指令" rows="5" hidden readonly></textarea>
      </section>
      <aside class="ws-review" aria-label="回看原创">
        <div class="ws-top"><span class="ws-kicker">回看原创</span><button id="ws-next" type="button">换一篇 ↻</button></div>
        ${planet()}
        ${originals.map((a,i) => `<a class="ws-recall" href="/read/${esc(a.slug)}/" ${i ? 'hidden' : ''}>
          <span>${esc(portal(a))} · ${esc(a.date)}</span><strong>${esc(a.title)}</strong>
        </a>`).join('')}
        <button type="button" class="ws-respond" id="ws-respond">今天还认同吗？写下新判断 ↗</button>
      </aside>
    </div>
    <nav class="ws-links" aria-label="常用入口">
      ${links.map(([icon, href, label]) => `<a href="${href}">${renderNavSvg(icon)}${label}</a>`).join('')}
    </nav>
    <div class="ws-shelves">
      <section><div class="ws-top"><h2>我的原创</h2><a href="/originals/">全部 ${originals.length} 篇 →</a></div>
        ${originals.slice(0, 3).map(a => entry(a,esc)).join('')}</section>
      <section><div class="ws-top"><h2>最近收录</h2><a href="/curated/">阅读系统 →</a></div>
        ${reading.slice(0, 3).map(a => entry(a,esc)).join('')}</section>
    </div>
  </div>`;
}

export function renderJournal(data, esc) {
  const originals = latest(data.originals);
  return `<div class="ws-root ws-journal">
    <div class="ws-top"><span class="ws-kicker"><i></i>沉淀系统</span><a href="/#capture" class="ws-primary">＋ 写下想法</a></div>
    <h1>我的原创</h1>
    <div class="ws-index">
      <aside>
        <p>这里收录已发布的文章。未发布的想法保留在首页的本机草稿里。</p>
        <h2>专题阅读</h2>
        ${[['ai-coding','用 AI 写代码'],['code-video','用代码做视频']].map(([id, label]) =>
          `<a href="/originals/${id}/">${label}<span>${originals.filter(a => a.portal === id).length} 篇 →</span></a>`).join('')}
      </aside>
      <section>
        <div class="ws-top"><h2>全部原创 <span id="ws-count" aria-live="polite">${originals.length} 篇</span></h2>
          <input id="ws-filter" type="search" aria-label="搜索原创" placeholder="搜索标题、摘要、标签" /></div>
        ${originals.map(a => `<article class="ws-article" data-tags="${esc([a.category,...a.tags].join(' '))}">
          ${entry(a,esc)}
          <p>${esc(a.summary || a.subtitle)}</p>
        </article>`).join('')}
        <p hidden id="ws-empty">没有匹配的原创，试试其他关键词。</p>
      </section>
    </div>
  </div>`;
}

