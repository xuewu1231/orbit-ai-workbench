/**
 * Orbit Collection System — Interactive UI & Motion Vocabulary Specimen Renderer.
 * Zero third-party dependencies. Each specimen renders a live interactive or animated
 * Bad-vs-Good comparison with a formula readout and a one-click "Copy for AI" prompt.
 */

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatInlineCode(value) {
  return esc(value).replace(/`([^`]+)`/g, '<code class="vocab-inline-code">$1</code>');
}

const LANE_LABELS = {
  'agent-ui': 'AI 与 Agent 界面',
  'ui-lib': '通用与拟物组件',
  motion: '微交互与动效',
  icons: '动态图标与矢量',
  loader: '思考与等待动画',
  'webgl-3d': '3D 空间与着色器',
  landing: '产品官网标杆',
  personal: '个人主页与花园',
  'bento-data': 'Bento 与数据看板',
  style: '字体排印与色板',
  gallery: '审美图鉴目录',
};

function renderSpecimenDemo(id) {
  switch (id) {
    case 'anti-neon-glow':
      return `
        <div class="vsp-demo vsp-anti-neon">
          <div class="vsp-an-card">
            <div class="vsp-an-head">
              <span class="vsp-an-badge"><span class="vsp-an-emoji" aria-hidden="true">🚀✨</span>Orbit Pro</span>
              <span class="vsp-an-price">¥199</span>
            </div>
            <div class="vsp-an-title">团队 AI 工作台 · 买断版</div>
            <p class="vsp-an-desc">解锁全站深度拆解、商业级 Agent Skill 与每周实战更新。</p>
            <div class="vsp-an-foot">
              <span class="vsp-an-chip">无自动续费</span>
              <button type="button" class="vsp-an-cta">立即解锁</button>
            </div>
          </div>
        </div>`;

    case 'true-dark-surface':
      return `
        <div class="vsp-demo vsp-true-dark">
          <div class="vsp-td-canvas">
            <div class="vsp-td-shell">
              <div class="vsp-td-bar"><span>Orbit Vault</span><span>OLED Layering</span></div>
              <div class="vsp-td-grid">
                <div class="vsp-td-card">
                  <small>画布底色</small>
                  <strong class="vsp-td-code-bad">#1E293B</strong>
                  <strong class="vsp-td-code-good">#000000</strong>
                </div>
                <div class="vsp-td-card is-elevated">
                  <small>卡片表面</small>
                  <strong class="vsp-td-code-bad">#273449</strong>
                  <strong class="vsp-td-code-good">#131316</strong>
                </div>
              </div>
            </div>
          </div>
        </div>`;

    case 'concentric-radius':
      return `
        <div class="vsp-demo vsp-concentric">
          <div class="vsp-cr-outer">
            <div class="vsp-cr-inner">
              <span class="vsp-cr-kicker">ISSUE 09 · ORBIT SYSTEMS</span>
              <strong>克制的圆角几何</strong>
            </div>
            <div class="vsp-cr-meta">
              <span>outer 20px · pad 10px</span>
              <span class="vsp-cr-val-bad">inner 20px ✕</span>
              <span class="vsp-cr-val-good">inner 10px ✓</span>
            </div>
          </div>
        </div>`;

    case 'nested-cards':
      return `
        <div class="vsp-demo vsp-nested">
          <div class="vsp-nc-tray">
            <div class="vsp-nc-head">今日收藏入库</div>
            <div class="vsp-nc-list">
              <div class="vsp-nc-item"><span>Linear Design</span><small>极简暗色标杆</small></div>
              <div class="vsp-nc-item"><span>Topinspo</span><small>活体交互词典</small></div>
            </div>
          </div>
        </div>`;

    case 'visual-hierarchy':
      return `
        <div class="vsp-demo vsp-hierarchy">
          <div class="vsp-vh-card">
            <div class="vsp-vh-label">本周节省重复描述时间</div>
            <div class="vsp-vh-metric">4.6 小时</div>
            <div class="vsp-vh-sub">较上周 +32% · 来自 18 次一键复制给 AI</div>
            <div class="vsp-vh-actions">
              <button type="button" class="vsp-vh-sec">查看明细</button>
              <button type="button" class="vsp-vh-pri">导出本周报告</button>
            </div>
          </div>
        </div>`;

    case 'optical-alignment':
      return `
        <div class="vsp-demo vsp-optical">
          <div class="vsp-oa-stage">
            <div class="vsp-oa-circle">
              <span class="vsp-oa-cross-x" aria-hidden="true"></span>
              <span class="vsp-oa-cross-y" aria-hidden="true"></span>
              <svg class="vsp-oa-tri" viewBox="0 0 24 24" width="32" height="32" fill="currentColor" aria-hidden="true">
                <polygon points="6,4 20,12 6,20"></polygon>
              </svg>
            </div>
            <div class="vsp-oa-note">
              <span class="vsp-oa-bad-txt">几何居中：视觉偏左（重心失衡）</span>
              <span class="vsp-oa-good-txt">向右补偿 +2.5px：视觉重心稳居圆心</span>
            </div>
          </div>
        </div>`;

    case 'destructive-action':
      return `
        <div class="vsp-demo vsp-destructive">
          <div class="vsp-da-dialog">
            <strong>移除这条收藏记录？</strong>
            <p>移除后可以从「最近归档」里恢复，不会删除本地笔记。</p>
            <div class="vsp-da-actions">
              <button type="button" class="vsp-da-cancel">保留记录</button>
              <button type="button" class="vsp-da-del">删除收藏</button>
            </div>
          </div>
        </div>`;

    case 'cjk-rhythm':
      return `
        <div class="vsp-demo vsp-cjk">
          <article class="vsp-cjk-card">
            <h4>为什么把收藏夹改成AI能读的弹药库</h4>
            <p class="vsp-cjk-p-bad">很多人收藏了几百个网站却从来不看,写Next.js或者CSS页面时依然靠AI盲猜风格,把收藏拆成4色+Prompt后效率提升3倍。</p>
            <p class="vsp-cjk-p-good">很多人收藏了几百个网站却从来不看，写 Next.js 或 CSS 页面时依然靠 AI 盲猜风格。把每条收藏拆成四色与 Prompt 后，复用效率提升 3 倍。</p>
          </article>
        </div>`;

    case 'directional-motion':
      return `
        <div class="vsp-demo vsp-directional">
          <div class="vsp-dm-phone" data-dm-view="root">
            <div class="vsp-dm-screen vsp-dm-root">
              <div class="vsp-dm-bar"><span>工作台偏好</span></div>
              <button type="button" class="vsp-dm-row" data-dm-go="detail">
                <span>AI 上下文输出</span><small>llms.txt ›</small>
              </button>
              <button type="button" class="vsp-dm-row" data-dm-go="detail">
                <span>通知与更新提醒</span><small>已开启 ›</small>
              </button>
              <button type="button" class="vsp-dm-row" data-dm-go="detail">
                <span>暗黑模式策略</span><small>纯黑 OLED ›</small>
              </button>
            </div>
            <div class="vsp-dm-screen vsp-dm-detail">
              <div class="vsp-dm-bar">
                <button type="button" class="vsp-dm-back" data-dm-go="root">‹ 返回</button>
                <span>AI 上下文输出</span>
                <span style="width:36px"></span>
              </div>
              <div class="vsp-dm-dbody">
                <div class="vsp-dm-ditem"><strong>自动同步 /llms.txt</strong><small>新增收藏后立即更新</small></div>
                <div class="vsp-dm-ditem"><strong>附带四色色板</strong><small>写 UI 时直接锁死配色</small></div>
              </div>
            </div>
          </div>
          <div class="vsp-interactive-hint">点任意一行或「返回」体验层级推拉</div>
        </div>`;

    case 'spring-physics':
      return `
        <div class="vsp-demo vsp-spring">
          <div class="vsp-sp-track">
            <div class="vsp-sp-card" data-sp-card>
              <span class="vsp-sp-dot"></span>
              <div><strong>已复制给 AI</strong><small>SPEC-01 四色与排版规范</small></div>
            </div>
          </div>
          <button type="button" class="vsp-replay-btn" data-sp-replay>↻ 触发入场对比</button>
        </div>`;

    case 'press-state':
      return `
        <div class="vsp-demo vsp-press">
          <div class="vsp-pr-row">
            <button type="button" class="vsp-pr-btn">✦ 复制给 AI</button>
            <button type="button" class="vsp-pr-btn is-sec">收藏一条</button>
          </div>
          <div class="vsp-interactive-hint">长按或连点上方按钮，感受指尖按压确认感</div>
        </div>`;

    case 'stagger-list':
      return `
        <div class="vsp-demo vsp-stagger">
          <div class="vsp-st-list is-in" data-st-list>
            <div class="vsp-st-row" style="--st-i:0"><span>01</span><strong>AI 与 Agent 界面</strong><small>12 项</small></div>
            <div class="vsp-st-row" style="--st-i:1"><span>02</span><strong>微交互与动效</strong><small>8 项</small></div>
            <div class="vsp-st-row" style="--st-i:2"><span>03</span><strong>思考与等待动画</strong><small>6 项</small></div>
            <div class="vsp-st-row" style="--st-i:3"><span>04</span><strong>字体排印与色板</strong><small>7 项</small></div>
          </div>
          <button type="button" class="vsp-replay-btn" data-st-replay>↻ 重播入场节奏</button>
        </div>`;

    case 'tabular-numbers':
      return `
        <div class="vsp-demo vsp-tabular">
          <div class="vsp-tb-card">
            <div class="vsp-tb-head"><span>本月模型调用 · 实时</span><span class="vsp-tb-live">● LIVE</span></div>
            <div class="vsp-tb-row"><span>Claude Opus</span><strong data-tb-num="0">$12.11</strong></div>
            <div class="vsp-tb-row"><span>Gemini Carbon</span><strong data-tb-num="1">$28.80</strong></div>
            <div class="vsp-tb-row"><span>DeepSeek Pipe</span><strong data-tb-num="2">$1.14</strong></div>
            <div class="vsp-tb-row is-total"><span>合计估算</span><strong data-tb-num="3">$42.05</strong></div>
          </div>
        </div>`;

    case 'loading-button':
      return `
        <div class="vsp-demo vsp-loading-btn">
          <div class="vsp-lb-card">
            <div class="vsp-lb-info">
              <strong>同步到 Orbit 百宝箱</strong>
              <small>保存截图、四色与 AI 提示词</small>
            </div>
            <div class="vsp-lb-actions">
              <button type="button" class="vsp-lb-cancel">取消</button>
              <button type="button" class="vsp-lb-submit" data-lb-trigger>
                <span class="vsp-lb-text">确认收录</span>
                <span class="vsp-lb-spin" aria-hidden="true"></span>
              </button>
            </div>
          </div>
          <div class="vsp-interactive-hint">点「确认收录」看左侧「取消」按钮是否被拽动</div>
        </div>`;

    case 'slash-command':
      return `
        <div class="vsp-demo vsp-slash">
          <div class="vsp-sl-editor">
            <div class="vsp-sl-menubar">
              <span>文件</span><span>编辑</span>
              <span class="vsp-sl-menu-hi">插入 ▾</span>
              <span>格式</span>
              <div class="vsp-sl-dropdown">
                <div>表格</div>
                <div class="is-sub">工具 ▸</div>
                <div class="is-sub2">AI 助手 ▸ 润色</div>
              </div>
            </div>
            <div class="vsp-sl-body">
              <p>周会纪要：本周完成收藏系统交互词典第一批 16 个活体标本。</p>
              <div class="vsp-sl-line">
                <span class="vsp-sl-typed">/总结</span><span class="vsp-sl-caret"></span>
                <div class="vsp-sl-popover">
                  <div class="is-sel"><strong>/总结</strong><small>提炼 3 条核心结论</small></div>
                  <div><strong>/润色</strong><small>去除 AI 腔，改成人话</small></div>
                  <div><strong>/翻译</strong><small>转为地道英文表达</small></div>
                </div>
              </div>
            </div>
          </div>
        </div>`;

    case 'thinking-state':
      return `
        <div class="vsp-demo vsp-thinking">
          <div class="vsp-th-card">
            <div class="vsp-th-bad">
              <span class="vsp-th-rawspin" aria-hidden="true"></span>
              <span>AI 正在生成中，请稍候…</span>
            </div>
            <div class="vsp-th-good">
              <div class="vsp-th-head">
                <span class="vsp-th-orb" aria-hidden="true"></span>
                <span class="vsp-th-shimmer" data-th-step>正在检索 Orbit 百宝箱 · SPEC-01 配色…</span>
              </div>
              <div class="vsp-th-steps">
                <span class="is-done">✓ 读取需求</span>
                <span class="is-now">● 对齐四色</span>
                <span>○ 生成组件</span>
              </div>
            </div>
          </div>
        </div>`;

    default:
      return `<div class="vsp-demo"><p>Specimen: ${esc(id)}</p></div>`;
  }
}

export function renderVocabularyBody(data, { compoundSwitchHtml = '' } = {}) {
  const vocab = data.vocabulary || { symptoms: [], terms: [] };
  const symptoms = vocab.symptoms || [];
  const terms = vocab.terms || [];
  const first = terms[0] || null;

  const symptomPills = symptoms
    .map(
      (s, idx) =>
        `<button type="button" class="vocab-symptom-pill${idx === 0 ? ' is-on' : ''}" data-vocab-symptom="${esc(s.id)}" data-jump-term="${esc(s.jumpTo || '')}">${esc(s.zh)}</button>`,
    )
    .join('');

  const termListItems = terms
    .map(
      (term, idx) => `
        <button
          type="button"
          class="vocab-term-item${idx === 0 ? ' is-active' : ''}"
          data-vocab-select="${esc(term.id)}"
          data-symptom="${esc(term.symptom)}"
          data-search="${esc(`${term.zh} ${term.en} ${term.symptomLabel} ${term.summary} ${term.formula}`.toLowerCase())}"
        >
          <span class="vti-main">
            <strong>${esc(term.zh)}</strong>
            <small>${esc(term.en)}</small>
          </span>
          <span class="vti-tag">${esc(term.symptomLabel)}</span>
        </button>`,
    )
    .join('');

  const specimenPanels = terms
    .map((term, idx) => {
      const laneName = LANE_LABELS[term.relatedLane] || '设计灵感';
      return `
        <article
          class="vocab-specimen${idx === 0 ? ' is-active' : ''}"
          data-vocab-panel="${esc(term.id)}"
          data-state="good"
          ${idx === 0 ? '' : 'hidden'}
        >
          <div class="vocab-stage">
            <div class="vocab-stage-top">
              <span class="vocab-stage-kicker">${esc(term.symptomLabel)} · ${esc(term.en)}</span>
              <div class="vocab-compare-toggle" role="group" aria-label="对比翻车版与精修版">
                <button type="button" class="vct-btn" data-vocab-mode="bad" aria-pressed="false">${esc(term.badLabel)}</button>
                <button type="button" class="vct-btn is-on" data-vocab-mode="good" aria-pressed="true">${esc(term.goodLabel)}</button>
              </div>
            </div>
            <div class="vocab-stage-canvas">
              ${renderSpecimenDemo(term.id)}
            </div>
            <div class="vocab-formula-bar">
              <code>${esc(term.formula)}</code>
            </div>
          </div>

          <div class="vocab-info">
            <div class="vocab-info-head">
              <div>
                <h2>${esc(term.zh)} <span>${esc(term.en)}</span></h2>
                <p class="vocab-def">${formatInlineCode(term.summary)}</p>
              </div>
              <a class="vocab-lane-link" href="/ecosystem?shelf=design&lane=${esc(term.relatedLane || 'motion')}">去逛「${esc(laneName)}」参考网站 →</a>
            </div>

            <div class="vocab-ai-box">
              <div class="vocab-ai-head">
                <span>✦ 直接发给 AI 修复（Say to AI）</span>
                <button type="button" class="ai-copy-btn" data-copy-text="${esc(term.sayToAi)}">
                  <span class="btn-label">复制给 AI</span>
                </button>
              </div>
              <p class="vocab-ai-prompt">${esc(term.sayToAi)}</p>
            </div>
          </div>
        </article>`;
    })
    .join('');

  const allPromptBundle = [
    '以下是我们在写前端界面时必须遵守的 16 条视觉与交互精修规范（来自 Orbit 收藏系统 · 交互词典）：',
    '',
    ...terms.map((t, i) => `${i + 1}. 【${t.zh} / ${t.en}】(${t.formula})：${t.sayToAi}`),
  ].join('\n');

  return `
    <div class="inner-wrap vocab-page-root" id="vocab-page-root">
      <section class="inner-page-hero">
        <div class="breadcrumb-muted"><a href="/">Workbench</a> <span>›</span> <a href="/ecosystem">收藏系统</a> <span>›</span> <span>交互词典 · 标本馆</span></div>
        <h1>收藏系统</h1>
        <p>觉得 AI 写出来的页面「说不上哪不对劲」？按界面病症直接翻这 <strong>${terms.length}</strong> 个活体标本——当场切换「翻车版 vs 精修版」看清差距，再一键把精准修复词发给 AI。</p>
        ${compoundSwitchHtml}
        <div class="vocab-toolbar">
          <div class="vocab-jump-row" role="tablist" aria-label="按界面病症快速跳转">
            <span class="vocab-jump-lbl">哪里不对劲</span>
            ${symptomPills}
          </div>
          <div class="vocab-tools-right">
            <input type="search" id="vocab-search" class="clean-search vocab-search-input" placeholder="搜术语、病症或 CSS…  (/)" />
            <button type="button" class="soft-pill-btn sm" data-copy-text="${esc(allPromptBundle)}">
              <span class="btn-label">✦ 整套 16 条复制给 AI</span>
            </button>
          </div>
        </div>
      </section>

      <section class="vocab-workbench" aria-label="活体设计词典标本馆">
        <aside class="vocab-list-col" aria-label="术语目录">
          <div class="vocab-list-meta">
            <span id="vocab-count-label">${terms.length} 个活体标本</span>
            <span class="vocab-kbd-hint">↑↓ 切换</span>
          </div>
          <div class="vocab-term-list" id="vocab-term-list">
            ${termListItems}
          </div>
          <div class="vocab-empty" id="vocab-empty" hidden>没找到匹配术语，试试搜「圆角」「数字」「弹簧」或「塑料」。</div>
        </aside>

        <div class="vocab-stage-col" id="vocab-stage-col">
          ${specimenPanels || (first ? '' : '<p>暂无词条</p>')}
        </div>
      </section>
    </div>`;
}
