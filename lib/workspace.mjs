import { topics, inTopic } from './atlas.mjs';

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

export function renderDrafts(data, esc) {
  const prompts = data.workbench.prompts;
  return `<div class="ws-root ws-draft-page">
    <div class="ws-grid">
      <section id="capture" class="ws-write">
        <div class="ws-top">
          <span class="ws-kicker"><i></i><time id="ws-date">本机草稿</time></span>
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
    </div>
  </div>`;
}

export function renderJournal(data, esc) {
  const originals = latest(data.originals);
  return `<div class="ws-root ws-journal">
    <div class="ws-top"><span class="ws-kicker"><i></i>沉淀系统</span><a href="/">回到知识星图 ↗</a></div>
    <h1>我的原创</h1>
    <div class="ws-index">
      <aside>
        <nav aria-label="按主题浏览" class="topic-nav">
          <a href="/originals/" data-topic="">全部主题<span>${originals.length}</span></a>
          ${topics.map(t=>`<a href="/originals/?topic=${t[0]}" data-topic="${t[0]}">${t[1]}<span>${originals.filter(a=>inTopic(a,t)).length}</span></a>`).join('')}
        </nav>
        <h2>专题阅读</h2>
        ${[['ai-coding','用 AI 写代码'],['code-video','用代码做视频']].map(([id, label]) =>
          `<a href="/originals/${id}/">${label}<span>${originals.filter(a => a.portal === id).length} 篇 →</span></a>`).join('')}
      </aside>
      <section>
        <div class="ws-top"><h2><b id="topic-name">全部原创</b> <span id="ws-count" aria-live="polite">${originals.length} 篇</span></h2>
          <input id="ws-filter" type="search" aria-label="搜索原创" placeholder="搜索标题、摘要、标签" /></div>
        ${originals.map(a => `<article class="ws-article" data-topics="${topics.filter(t=>inTopic(a,t)).map(t=>t[0]).join(' ')}" data-tags="${esc([a.category,...a.tags].join(' '))}">
          ${entry(a,esc)}
          <p>${esc(a.summary || a.subtitle)}</p>
        </article>`).join('')}
        <p hidden id="ws-empty">没有匹配的原创，试试其他关键词。</p>
      </section>
    </div>
  </div>`;
}

