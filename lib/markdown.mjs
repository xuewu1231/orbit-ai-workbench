import { renderArticleDiagram } from './article-diagrams.mjs';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatEmphasis(str) {
  let out = str.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[\s(（【「“])\*([^\s*](?:[^*\n]*?[^\s*])?)\*(?=$|[\s.,!?;:，。！？；：)）】」”])/g, '$1<em>$2</em>');
  return out;
}

function getLinkHost(href = '') {
  try {
    return new URL(href).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

function formatInline(text) {
  let html = escapeHtml(text);
  const codeTokens = [];
  const linkTokens = [];

  html = html.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code class="inline-code">${code}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });

  html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, rawLabel, href) => {
    const labelHtml = formatEmphasis(rawLabel);
    const idx = linkTokens.length;
    if (href.startsWith('/') || href.startsWith('#')) {
      linkTokens.push(`<a class="doc-int-link" href="${href}">${labelHtml}</a>`);
    } else {
      const host = getLinkHost(href);
      const hostAttr = host ? ` data-host="${escapeHtml(host)}"` : '';
      linkTokens.push(
        `<a class="doc-ext-link" href="${href}"${hostAttr} target="_blank" rel="noopener">${labelHtml}<span class="doc-ext-arrow" aria-hidden="true">↗</span></a>`
      );
    }
    return `\u0000LINK${idx}\u0000`;
  });

  html = html.replace(/(https?:\/\/[^\s<>"'，。；、）)】」》]+)/g, (rawUrl) => {
    let url = rawUrl;
    let trail = '';
    while (/[.,!?;:)\]]$/.test(url)) {
      trail = url.slice(-1) + trail;
      url = url.slice(0, -1);
    }
    const host = getLinkHost(url);
    const shortDisplay = url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
    const label = shortDisplay.length > 52 ? `${shortDisplay.slice(0, 49)}…` : shortDisplay;
    const idx = linkTokens.length;
    linkTokens.push(
      `<a class="doc-ext-link is-bare-url" href="${url}"${host ? ` data-host="${escapeHtml(host)}"` : ''} target="_blank" rel="noopener">${label}<span class="doc-ext-arrow" aria-hidden="true">↗</span></a>`
    );
    return `\u0000LINK${idx}\u0000${trail}`;
  });

  html = formatEmphasis(html);
  html = html.replace(/\u0000LINK(\d+)\u0000/g, (_, i) => linkTokens[Number(i)] || '');
  html = html.replace(/\u0000CODE(\d+)\u0000/g, (_, i) => codeTokens[Number(i)] || '');
  return html;
}

function highlightPromptVars(escapedCode) {
  return escapedCode.replace(/(\[[^\]\n]{1,42}\]|【[^】\n]{1,42}】|\{\{[^}\n]{1,42}\}\})/g, '<span class="prompt-var">$1</span>');
}

function renderLinkCard(rawBody) {
  const parts = rawBody.split('|').map((s) => s.trim());
  const title = parts[0] || parts[1] || '外部链接';
  const href = parts[1] || '';
  const desc = parts[2] || '';
  if (!/^https?:\/\//.test(href)) return '';
  const host = getLinkHost(href);
  const favUrl = host ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64` : '';
  return `<a class="doc-link-card" href="${escapeHtml(href)}" target="_blank" rel="noopener">
    <div class="dlc-main">
      <div class="dlc-site">
        ${favUrl ? `<img class="dlc-fav" src="${escapeHtml(favUrl)}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'" />` : ''}
        <span>${escapeHtml(host || href)}</span>
      </div>
      <strong class="dlc-title">${escapeHtml(title)}</strong>
      ${desc ? `<p class="dlc-desc">${escapeHtml(desc)}</p>` : ''}
    </div>
    <span class="dlc-arrow" aria-hidden="true">↗</span>
  </a>`;
}

function renderVideoBlock(rawBody) {
  const parts = rawBody.split('|').map((s) => s.trim());
  const src = parts[0] || '';
  const poster = parts[1] || '';
  const caption = parts[2] || '';
  if (!/^(https?:\/\/|\/)/.test(src)) return '';
  const posterAttr = poster && /^(https?:\/\/|\/)/.test(poster) ? ` poster="${escapeHtml(poster)}"` : '';
  return `<figure class="doc-figure doc-video-figure">
    <div class="doc-video-wrap">
      <video class="doc-video" controls playsinline preload="metadata"${posterAttr}>
        <source src="${escapeHtml(src)}" type="video/mp4" />
        您的浏览器暂不支持内嵌视频播放，可点击文末原帖查看。
      </video>
    </div>
    ${caption ? `<figcaption>${formatInline(caption)}</figcaption>` : ''}
  </figure>`;
}

function renderCustomBlock(token) {
  if (token.startsWith(':::link ') && token.endsWith(':::')) {
    return renderLinkCard(token.slice(8, -3).trim());
  }
  if (token.startsWith(':::video ') && token.endsWith(':::')) {
    return renderVideoBlock(token.slice(9, -3).trim());
  }
  if (token === ':::diagram-ai-native-contrast:::') {
    return `
      <figure class="editorial-diagram">
        <svg viewBox="0 0 760 226" role="img" aria-label="普通工具用法与 AI Native 系统化用法对比">
          <rect x="4" y="4" width="752" height="218" rx="20" fill="var(--bg-shell)" stroke="var(--border-subtle)"/>
          <rect x="22" y="22" width="346" height="182" rx="14" fill="var(--bg-card)" stroke="var(--border-subtle)"/>
          <text x="44" y="52" fill="var(--ink-muted)" font-size="11" font-weight="700">旧习惯 · 临时聊天工具人</text>
          <text x="44" y="82" fill="var(--ink-primary)" font-size="16" font-weight="700">人在流程中间手动搬砖</text>
          <text x="44" y="112" fill="var(--ink-secondary)" font-size="12.5">· 每次重新交代背景，聊完即忘</text>
          <text x="44" y="136" fill="var(--ink-secondary)" font-size="12.5">· 单窗口串行等待，人肉复制粘贴</text>
          <rect x="44" y="158" width="118" height="28" rx="14" fill="var(--bg-shell)"/>
          <text x="60" y="177" fill="var(--ink-secondary)" font-size="12" font-weight="700">线性提效 · 1.3x</text>

          <rect x="392" y="22" width="346" height="182" rx="14" fill="var(--bg-card)" stroke="var(--blue)" stroke-width="1.5"/>
          <text x="414" y="52" fill="var(--blue)" font-size="11" font-weight="700">新物种 · AI Native 系统化打法</text>
          <text x="414" y="82" fill="var(--ink-primary)" font-size="16" font-weight="700">人抓首尾标准，中间交给自治系统</text>
          <text x="414" y="112" fill="var(--ink-secondary)" font-size="12.5">· 经验沉淀为 Context + Workflow + Skill</text>
          <text x="414" y="136" fill="var(--ink-secondary)" font-size="12.5">· 多 Agent 并发执行 + 自动自检兜底</text>
          <rect x="414" y="158" width="136" height="28" rx="14" fill="var(--blue-soft)"/>
          <text x="430" y="177" fill="var(--blue)" font-size="12" font-weight="700">指数级杠杆 · 50x</text>
        </svg>
        <figcaption>从“把 AI 当搜索框”切换到“把经验封装成可并发复用的系统”</figcaption>
      </figure>
    `;
  }

  if (token === ':::diagram-dual-write:::') {
    return `
      <figure class="editorial-diagram">
        <svg viewBox="0 0 760 256" role="img" aria-label="一次实战沉淀为四份资产的循环图">
          <rect x="4" y="4" width="752" height="248" rx="20" fill="var(--bg-shell)" stroke="var(--border-subtle)"/>
          <rect x="24" y="34" width="196" height="188" rx="14" fill="var(--bg-card)" stroke="var(--border-subtle)"/>
          <text x="44" y="66" fill="var(--ink-primary)" font-size="14" font-weight="700">1. 日常探索与输入</text>
          <text x="44" y="96" fill="var(--ink-secondary)" font-size="12">· 跑通新产品功能</text>
          <text x="44" y="122" fill="var(--ink-secondary)" font-size="12">· 看懂顶级英文长文</text>
          <text x="44" y="148" fill="var(--ink-secondary)" font-size="12">· 试出好用的 AI 工具组合</text>
          <text x="44" y="192" fill="var(--ink-muted)" font-size="11">不再散落在聊天记录里</text>

          <path d="M228 128 L278 128" stroke="var(--blue)" stroke-width="2" stroke-dasharray="4 3"/>
          <polygon points="278,123 288,128 278,133" fill="var(--blue)"/>

          <rect x="296" y="34" width="182" height="188" rx="14" fill="var(--bg-card)" stroke="var(--blue)" stroke-width="1.5"/>
          <text x="316" y="66" fill="var(--blue)" font-size="14" font-weight="700">2. 理解透后存入总站</text>
          <text x="316" y="98" fill="var(--ink-primary)" font-size="12" font-weight="600">对内：给自己人随时查</text>
          <text x="316" y="118" fill="var(--ink-secondary)" font-size="11">也直接喂给团队 Agent 复用</text>
          <line x1="316" y1="138" x2="458" y2="138" stroke="var(--border-subtle)"/>
          <text x="316" y="164" fill="var(--ink-primary)" font-size="12" font-weight="600">对外：展示品味与实力</text>
          <text x="316" y="184" fill="var(--ink-secondary)" font-size="11">吸引同频客户与优秀伙伴</text>

          <rect x="524" y="34" width="210" height="40" rx="10" fill="var(--bg-card)" stroke="var(--border-subtle)"/>
          <text x="542" y="59" fill="var(--ink-primary)" font-size="12" font-weight="600">① 实战原创与高认知卡片</text>

          <rect x="524" y="84" width="210" height="40" rx="10" fill="var(--bg-card)" stroke="var(--border-subtle)"/>
          <text x="542" y="109" fill="var(--ink-primary)" font-size="12" font-weight="600">② 精选好文 + 我们的批注</text>

          <rect x="524" y="134" width="210" height="40" rx="10" fill="var(--bg-card)" stroke="var(--border-subtle)"/>
          <text x="542" y="159" fill="var(--ink-primary)" font-size="12" font-weight="600">③ Workflow / Skill / 模板</text>

          <rect x="524" y="184" width="210" height="40" rx="10" fill="var(--blue-soft)"/>
          <text x="542" y="209" fill="var(--blue)" font-size="12" font-weight="700">④ 自研产品与好工具清单</text>
        </svg>
        <figcaption>一件事做透之后顺手归档，自然长成一套越用越厚的团队资产库</figcaption>
      </figure>
    `;
  }

  if (token === ':::diagram-agent-evolution:::') {
    return `
      <figure class="editorial-diagram">
        <svg viewBox="0 0 760 216" role="img" aria-label="AI Agent 四阶段演进对比">
          <rect x="4" y="4" width="752" height="208" rx="20" fill="var(--bg-shell)" stroke="var(--border-subtle)"/>
          <rect x="22" y="26" width="168" height="164" rx="14" fill="var(--bg-card)" stroke="var(--border-subtle)"/>
          <text x="38" y="54" fill="var(--ink-muted)" font-size="11" font-weight="700">01 · 纯写提示词</text>
          <text x="38" y="80" fill="var(--ink-primary)" font-size="13.5" font-weight="700">对话框问答</text>
          <text x="38" y="106" fill="var(--ink-secondary)" font-size="11.5">摸不到本地文件</text>
          <text x="38" y="128" fill="var(--ink-secondary)" font-size="11.5">全靠人工来回粘贴</text>

          <rect x="202" y="26" width="168" height="164" rx="14" fill="var(--bg-card)" stroke="var(--border-subtle)"/>
          <text x="218" y="54" fill="var(--ink-muted)" font-size="11" font-weight="700">02 · 固定连线流</text>
          <text x="218" y="80" fill="var(--ink-primary)" font-size="13.5" font-weight="700">死板流程图</text>
          <text x="218" y="106" fill="var(--ink-secondary)" font-size="11.5">遇到意外报错即卡死</text>
          <text x="218" y="128" fill="var(--ink-secondary)" font-size="11.5">灵活性极差</text>

          <rect x="382" y="26" width="168" height="164" rx="14" fill="var(--bg-card)" stroke="var(--border-subtle)"/>
          <text x="398" y="54" fill="var(--ink-muted)" font-size="11" font-weight="700">03 · 插件塞太满</text>
          <text x="398" y="80" fill="var(--ink-primary)" font-size="13.5" font-weight="700">几十个重型工具</text>
          <text x="398" y="106" fill="var(--ink-secondary)" font-size="11.5">占满上下文窗口</text>
          <text x="398" y="128" fill="var(--ink-secondary)" font-size="11.5">模型反而容易选错</text>

          <rect x="562" y="26" width="176" height="164" rx="14" fill="var(--bg-card)" stroke="var(--blue)" stroke-width="1.5"/>
          <text x="578" y="54" fill="var(--blue)" font-size="11" font-weight="700">04 · 当前最顺手方案</text>
          <text x="578" y="80" fill="var(--ink-primary)" font-size="13.5" font-weight="700">命令行 + 按需 Skill</text>
          <text x="578" y="106" fill="var(--ink-secondary)" font-size="11.5">平时轻装上阵</text>
          <text x="578" y="128" fill="var(--ink-secondary)" font-size="11.5">用到哪块再读对应 Skill</text>
          <text x="578" y="164" fill="var(--mint)" font-size="11.5" font-weight="700">✓ 省 Token · 稳 · 好维护</text>
        </svg>
        <figcaption>工具不在多，关键是基础读写能力干净 + 专业经验按需加载</figcaption>
      </figure>
    `;
  }

  if (token === ':::diagram-tool-subtraction:::') {
    return `
      <figure class="editorial-diagram">
        <svg viewBox="0 0 760 198" role="img" aria-label="精简工具前后效果对比">
          <rect x="4" y="4" width="752" height="190" rx="20" fill="var(--bg-shell)" stroke="var(--border-subtle)"/>
          <rect x="24" y="24" width="340" height="150" rx="14" fill="var(--bg-card)" stroke="var(--border-subtle)"/>
          <text x="46" y="56" fill="var(--ink-muted)" font-size="12" font-weight="700">精简前：挂载 20+ 个专用查询插件</text>
          <text x="46" y="92" fill="var(--ink-secondary)" font-size="13.5">平均耗时：<tspan font-weight="700" fill="var(--ink-primary)">77.4 秒</tspan></text>
          <text x="46" y="120" fill="var(--ink-secondary)" font-size="13.5">一次答对率：<tspan font-weight="700" fill="var(--ink-primary)">80%</tspan></text>
          <text x="46" y="148" fill="var(--ink-muted)" font-size="11.5">每次改表结构都要同步改一堆插件说明</text>

          <rect x="396" y="24" width="340" height="150" rx="14" fill="var(--bg-card)" stroke="var(--mint)" stroke-width="1.5"/>
          <text x="418" y="56" fill="var(--mint)" font-size="12" font-weight="700">精简后：清晰文件目录 + 基础终端命令</text>
          <text x="418" y="92" fill="var(--ink-secondary)" font-size="13.5">平均耗时：<tspan font-weight="700" fill="var(--mint)">28.1 秒（快近 3 倍）</tspan></text>
          <text x="418" y="120" fill="var(--ink-secondary)" font-size="13.5">一次答对率：<tspan font-weight="700" fill="var(--mint)">98.2%</tspan></text>
          <text x="418" y="148" fill="var(--ink-secondary)" font-size="11.5">直接发挥模型原生的搜索与推理能力</text>
        </svg>
        <figcaption>把背景文档整理干净，比写一堆碎插件管用得多</figcaption>
      </figure>
    `;
  }

  if (token === ':::sandbox-flywheel:::') {
    return `
      <div class="interactive-sandbox" data-sandbox="flywheel">
        <div class="sandbox-header">
          <span class="sandbox-badge">交互演示 · 看看一件事怎么顺手存成 4 份资产</span>
        </div>
        <div class="sandbox-tabs" role="tablist">
          <button type="button" class="sandbox-tab is-active" data-scenario="research">刚调研完一批竞品</button>
          <button type="button" class="sandbox-tab" data-scenario="workflow">刚跑通一套 AI 工作流</button>
          <button type="button" class="sandbox-tab" data-scenario="ui">刚调好一套干净的界面规范</button>
        </div>
        <div class="sandbox-grid" id="flywheel-output">
          <div class="sandbox-card">
            <span class="sc-step">01 · 给自己查</span>
            <h4>竞品核心优缺点对比表 (.md)</h4>
            <p>存进仓库，下次做新功能直接丢给 AI 当背景参考。</p>
          </div>
          <div class="sandbox-card">
            <span class="sc-step">02 · 精选好文/原创</span>
            <h4>《这几款产品做对了什么》</h4>
            <p>加上我们的判断发在总站，展示团队看问题的深度。</p>
          </div>
          <div class="sandbox-card">
            <span class="sc-step">03 · 存入武器库</span>
            <h4>竞品深度拆解 Workflow</h4>
            <p>把调研步骤固化下来，以后分析新方向半小时搞定。</p>
          </div>
          <div class="sandbox-card">
            <span class="sc-step">04 · 好用工具推荐</span>
            <h4>更新实测工具红黑榜</h4>
            <p>顺手记下哪款真好用、哪款是噱头，全员少踩坑。</p>
          </div>
        </div>
      </div>
    `;
  }

  if (token === ':::sandbox-palette:::') {
    return `
      <div class="interactive-sandbox" data-sandbox="palette">
        <div class="sandbox-header">
          <span class="sandbox-badge">直观对比 · 点一下看看两种界面气质的差别</span>
        </div>
        <div class="sandbox-tabs">
          <button type="button" class="palette-btn is-active" data-style-mode="editorial">✓ 克制耐看的极简科技风（本站采用）</button>
          <button type="button" class="palette-btn" data-style-mode="cliche">✕ 泛滥的 AI 蓝紫发光模板（反面例子）</button>
        </div>
        <div class="palette-preview mode-editorial" id="palette-preview-card">
          <div class="pp-kicker">CLEAN PRODUCT DESIGN</div>
          <div class="pp-title">留白干净、重点突出，看多久都不累</div>
          <p class="pp-desc">用纯白内卡片嵌在浅灰外框里（Card-in-Card），只保留纯黑主按钮和一抹克制的科技蓝，低调但很有质感。</p>
          <div class="pp-meta"><span>清晰层级</span> · <span>柔和圆角</span> · <span>零视觉噪音</span></div>
        </div>
      </div>
    `;
  }

  if (token === ':::diagram-neon-team:::') {
    return `
      <figure class="editorial-diagram">
        <svg viewBox="0 0 820 250" role="img" aria-label="带队、做事、检查、记下，四个人怎么把一轮做完">
          <rect x="4" y="4" width="812" height="242" rx="20" fill="var(--bg-shell)" stroke="var(--border-subtle)"/>
          <rect x="24" y="58" width="150" height="78" rx="14" fill="var(--bg-card)" stroke="var(--blue)" stroke-width="1.5"/>
          <text x="99" y="88" text-anchor="middle" fill="var(--blue)" font-size="12" font-weight="700">Neon · 带队</text>
          <text x="99" y="112" text-anchor="middle" fill="var(--ink-secondary)" font-size="12">拆开，分下去</text>
          <rect x="230" y="28" width="160" height="64" rx="14" fill="var(--bg-card)" stroke="var(--border-strong)"/>
          <text x="310" y="54" text-anchor="middle" fill="var(--ink-primary)" font-size="12" font-weight="700">Hydrogen · 做事</text>
          <text x="310" y="74" text-anchor="middle" fill="var(--ink-secondary)" font-size="12">一块一块做完</text>
          <rect x="230" y="112" width="160" height="64" rx="14" fill="var(--bg-card)" stroke="var(--border-strong)"/>
          <text x="310" y="138" text-anchor="middle" fill="var(--ink-primary)" font-size="12" font-weight="700">另一块同时做</text>
          <text x="310" y="158" text-anchor="middle" fill="var(--ink-secondary)" font-size="12">不用等上一块</text>
          <rect x="446" y="58" width="150" height="78" rx="14" fill="var(--bg-card)" stroke="var(--border-strong)"/>
          <text x="521" y="88" text-anchor="middle" fill="var(--ink-primary)" font-size="12" font-weight="700">检查</text>
          <text x="521" y="112" text-anchor="middle" fill="var(--ink-secondary)" font-size="12">过，或退回去</text>
          <rect x="646" y="58" width="150" height="78" rx="14" fill="var(--bg-card)" stroke="var(--blue)" stroke-width="1.5"/>
          <text x="721" y="88" text-anchor="middle" fill="var(--blue)" font-size="12" font-weight="700">记下</text>
          <text x="721" y="112" text-anchor="middle" fill="var(--ink-secondary)" font-size="12">写成下一条规则</text>
          <path d="M174 90 H230" stroke="var(--ink-muted)" stroke-width="1.4"/>
          <path d="M174 122 H230" stroke="var(--ink-muted)" stroke-width="1.4"/>
          <path d="M390 60 H446" stroke="var(--ink-muted)" stroke-width="1.4"/>
          <path d="M390 144 H418 V97 H446" stroke="var(--ink-muted)" stroke-width="1.4" fill="none"/>
          <path d="M596 97 H646" stroke="var(--ink-muted)" stroke-width="1.4"/>
          <path d="M521 136 V188 H99 V136" stroke="var(--blue)" stroke-width="1.4" fill="none"/>
          <text x="310" y="208" text-anchor="middle" fill="var(--blue)" font-size="12" font-weight="700">没过就退回带队，写明缺哪一条。有回合上限。</text>
        </svg>
        <figcaption>带队的不分身去做，检查的不给自己打分。过了的和被退回的，都要留下一句话。</figcaption>
      </figure>
    `;
  }

  return renderArticleDiagram(token);
}

function renderBlocks(markdownText, sectionCounterRef, metaCtx = {}) {
  const lines = markdownText.replace(/\r\n/g, '\n').split('\n');
  const htmlParts = [];
  const toc = [];
  const extractedQuotes = [];
  const extractedTimeline = [];
  let paragraphBuf = [];
  let quoteParagraphs = [];
  let quoteBuf = [];
  let listType = null;
  let listItems = [];
  let inCodeBlock = false;
  let codeLang = '';
  let codeLines = [];
  let tableRows = [];
  let inGallery = false;
  let galleryCols = 'cols-2';
  let galleryFigures = [];
  let inGuide = false;
  let guideTitle = '';
  let guideLines = [];
  let inPodBlock = null;
  let podBlockTitle = '';
  let podBlockLines = [];

  const renderFigureHtml = (src, alt, extraCls = '') => {
    const cls = ['doc-figure', 'is-zoomable', extraCls].filter(Boolean).join(' ');
    return `<figure class="${cls}"><div class="doc-fig-frame"><img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" decoding="async" data-zoom-img /><span class="doc-zoom-pill" aria-hidden="true">⤢ 点击放大</span></div>${alt ? `<figcaption>${formatInline(alt)}</figcaption>` : ''}</figure>`;
  };

  const flushParagraph = () => {
    if (paragraphBuf.length > 0) {
      htmlParts.push(`<p>${formatInline(paragraphBuf.join(' '))}</p>`);
      paragraphBuf = [];
    }
  };

  const flushQuote = () => {
    if (quoteBuf.length > 0) {
      quoteParagraphs.push(quoteBuf.join(' '));
      quoteBuf = [];
    }
    if (quoteParagraphs.length > 0) {
      const inner = quoteParagraphs.map((p) => `<p>${formatInline(p)}</p>`).join('');
      htmlParts.push(`<blockquote class="doc-quote">${inner}</blockquote>`);
      quoteParagraphs = [];
    }
  };

  const flushList = () => {
    if (listType && listItems.length > 0) {
      const itemsHtml = listItems.map((item) => `<li>${formatInline(item)}</li>`).join('');
      htmlParts.push(`<${listType} class="editorial-list">${itemsHtml}</${listType}>`);
      listType = null;
      listItems = [];
    }
  };

  const flushTable = () => {
    if (!tableRows.length) return;
    const parsed = tableRows.map((row) =>
      row
        .replace(/^\||\|$/g, '')
        .split('|')
        .map((c) => c.trim())
    );
    tableRows = [];
    if (!parsed.length) return;
    const head = parsed[0];
    const hasSep = parsed[1] && parsed[1].every((c) => /^:?-+:?$/.test(c));
    const bodyRows = hasSep ? parsed.slice(2) : parsed.slice(1);
    const theadHtml = `<thead><tr>${head.map((c) => `<th>${formatInline(c)}</th>`).join('')}</tr></thead>`;
    const tbodyHtml = bodyRows.length
      ? `<tbody>${bodyRows.map((r) => `<tr>${r.map((c) => `<td>${formatInline(c)}</td>`).join('')}</tr>`).join('')}</tbody>`
      : '';
    htmlParts.push(`<div class="doc-table-wrap"><table class="doc-table">${theadHtml}${tbodyHtml}</table></div>`);
  };

  const flushAllText = () => {
    flushParagraph();
    flushQuote();
    flushList();
    flushTable();
  };

  for (const rawLine of lines) {
    const trimmedFence = rawLine.trim();
    if (trimmedFence.startsWith('```') && !inGallery && !inGuide && !inPodBlock) {
      flushAllText();
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeLang = trimmedFence.slice(3).trim() || 'code';
        codeLines = [];
      } else {
        const rawCode = codeLines.join('\n');
        const langParts = codeLang.split(/\s+/);
        const baseLang = (langParts[0] || 'code').toLowerCase();
        const rawCustomTitle = langParts.slice(1).join(' ').trim();
        const titleAttrMatch = rawCustomTitle.match(/^title=(?:"([^"]+)"|'([^']+)'|(\S+))$/i);
        const customTitle = titleAttrMatch
          ? (titleAttrMatch[1] || titleAttrMatch[2] || titleAttrMatch[3] || '').trim()
          : rawCustomTitle;
        const isPrompt = baseLang === 'text' || baseLang === 'prompt';
        const barTag = isPrompt ? 'PROMPT' : baseLang.toUpperCase();
        const barTitle = customTitle || (isPrompt ? '可直接复制的提示词' : '');
        const btnLabel = isPrompt ? '复制提示词' : '复制代码';
        const copyIcon = `<svg class="dcb-copy-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.6"/><path d="M10.5 5.5V3.9A1.4 1.4 0 0 0 9.1 2.5H3.9A1.4 1.4 0 0 0 2.5 3.9v5.2a1.4 1.4 0 0 0 1.4 1.4h1.6"/></svg>`;
        const renderedCode = isPrompt ? highlightPromptVars(escapeHtml(rawCode)) : escapeHtml(rawCode);
        htmlParts.push(
          `<div class="doc-codeblock${isPrompt ? ' is-prompt-block' : ''}"><div class="dcb-bar"><div class="dcb-meta"><span class="dcb-tag">${escapeHtml(barTag)}</span>${barTitle ? `<span class="dcb-title">${escapeHtml(barTitle)}</span>` : ''}</div><button type="button" class="copy-cmd-btn" data-copy="${escapeHtml(rawCode)}">${copyIcon}<span class="dcb-btn-label">${btnLabel}</span></button></div><pre><code>${renderedCode}</code></pre></div>`
        );
        inCodeBlock = false;
        codeLang = '';
        codeLines = [];
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(rawLine);
      continue;
    }

    const line = rawLine.trim();

    if (inGallery) {
      if (line === ':::') {
        if (galleryFigures.length > 0) {
          htmlParts.push(
            `<div class="doc-gallery ${escapeHtml(galleryCols)}" data-count="${galleryFigures.length}">${galleryFigures.join('')}</div>`
          );
        }
        inGallery = false;
        galleryFigures = [];
        continue;
      }
      const gImg = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
      if (gImg) {
        const alt = gImg[1].trim();
        const src = gImg[2].trim();
        if (/^(https?:\/\/|\/)/.test(src)) {
          galleryFigures.push(renderFigureHtml(src, alt, 'is-gallery-card'));
        }
      }
      continue;
    }

    if (inGuide) {
      if (line === ':::') {
        const innerParsed = renderBlocks(guideLines.join('\n'), { count: 0 }, metaCtx);
        htmlParts.push(
          `<aside class="doc-guide-callout"><div class="dgc-head"><span class="dgc-badge">✦ 助读导览</span><strong>${formatInline(guideTitle || '结构梳理与理解辅助')}</strong></div><div class="dgc-body">${innerParsed.html}</div></aside>`
        );
        inGuide = false;
        guideTitle = '';
        guideLines = [];
        continue;
      }
      guideLines.push(rawLine);
      continue;
    }

    if (inPodBlock) {
      if (line === ':::') {
        if (inPodBlock === 'tldr') {
          const innerParsed = renderBlocks(podBlockLines.join('\n'), { count: 0 }, metaCtx);
          htmlParts.push(
            `<section class="pod-tldr-box"><div class="pod-box-head"><span class="pod-kicker-tag">速览</span><strong>${formatInline(podBlockTitle || '这期讲了什么')}</strong></div><div class="pod-tldr-body">${innerParsed.html}</div></section>`
          );
        } else if (inPodBlock === 'quotes') {
          const items = podBlockLines
            .map((l) => l.trim().replace(/^[-*>\s]+/, ''))
            .filter(Boolean)
            .map((entry) => {
              const parts = entry.split('|').map((p) => p.trim());
              const text = (parts[0] || '').replace(/^[“"「]|[”"」]$/g, '');
              const speaker = parts[1] || metaCtx.showName || '';
              const time = parts[2] || '';
              const note = parts[3] || '';
              return { text, speaker, time, note };
            })
            .filter((q) => q.text);
          for (const q of items) extractedQuotes.push(q);
          const cardsHtml = items
            .map((q) => {
              const shareKicker = [metaCtx.showName || '播客精读', q.speaker, q.time].filter(Boolean).join(' · ');
              const copyPayload = `「${q.text}」—— ${q.speaker || metaCtx.showName || ''}${q.time ? `（${q.time}）` : ''}`;
              const anchor = [q.time, q.speaker].filter(Boolean).join(' · ');
              return `<article class="pod-quote-card">
                <blockquote class="pqc-text">${formatInline(q.text)}</blockquote>
                ${q.note ? `<p class="pqc-note">${formatInline(q.note)}</p>` : ''}
                <footer class="pqc-foot">
                  <div class="pqc-meta">
                    ${q.speaker ? `<span class="pqc-speaker">${escapeHtml(q.speaker)}</span>` : ''}
                    ${q.time ? `<span class="pqc-time">${escapeHtml(q.time)}</span>` : ''}
                  </div>
                  <div class="pqc-actions">
                    <button type="button" class="pqc-btn" data-star-quote="${escapeHtml(q.text)}" data-star-anchor="${escapeHtml(anchor)}" title="加入文末我的重点清单">划重点</button>
                    <button type="button" class="pqc-btn" data-copy-quote="${escapeHtml(copyPayload)}" title="复制这句金句">复制</button>
                    <button type="button" class="pqc-btn" data-open-share-card data-share-kicker="${escapeHtml(shareKicker)}" data-share-title="${escapeHtml(q.text)}" data-share-body="${escapeHtml(q.note || metaCtx.title || '')}" data-share-tags="#播客精读 #小宇宙">卡片</button>
                  </div>
                </footer>
              </article>`;
            })
            .join('');
          htmlParts.push(
            `<section class="pod-quotes-section"><div class="pod-box-head"><span class="pod-kicker-tag">原声金句</span><strong>${formatInline(podBlockTitle || '值得反复回味的原话')}</strong><span class="pod-count-note">${items.length} 句</span></div><div class="pod-quotes-grid">${cardsHtml}</div></section>`
          );
        } else if (inPodBlock === 'timeline') {
          const stripInline = (s = '') => s.replace(/`([^`]+)`/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1');
          const rows = podBlockLines
            .map((l) => l.trim().replace(/^[-*\s]+/, ''))
            .filter(Boolean)
            .map((entry) => {
              const parts = entry.split('|').map((p) => p.trim());
              return { time: parts[0] || '', title: parts[1] || '', desc: parts[2] || '' };
            })
            .filter((r) => r.time || r.title);
          for (const r of rows) {
            extractedTimeline.push({ time: r.time, title: stripInline(r.title), desc: stripInline(r.desc) });
          }
          const rowsHtml = rows
            .map((r) => {
              const anchorVal = [r.time, stripInline(r.title)].filter(Boolean).join(' · ');
              return `<li class="ptl-item">
                <span class="ptl-time">${escapeHtml(r.time)}</span>
                <div class="ptl-copy">
                  <strong>${formatInline(r.title)}</strong>
                  ${r.desc ? `<p>${formatInline(r.desc)}</p>` : ''}
                </div>
                <button type="button" class="ptl-note-btn" data-note-anchor="${escapeHtml(anchorVal)}" title="针对这个时间点记一条想法或备注">+ 记想法</button>
              </li>`;
            })
            .join('');
          htmlParts.push(
            `<section class="pod-timeline-box"><div class="pod-box-head"><span class="pod-kicker-tag">时间轴</span><strong>${formatInline(podBlockTitle || '关键节点速查（回小宇宙按时间直达）')}</strong></div><ol class="pod-timeline-list">${rowsHtml}</ol></section>`
          );
        } else if (inPodBlock === 'actions') {
          const items = podBlockLines
            .map((l) => l.trim().replace(/^(?:[-*]|\d+\.)\s+/, ''))
            .filter(Boolean);
          const slugAttr = escapeHtml(metaCtx.slug || 'podcast');
          const itemsHtml = items
            .map(
              (item, idx) => `<li class="pac-item">
                <label class="pac-label">
                  <input type="checkbox" class="pac-check" data-pod-action="${slugAttr}:${idx}" />
                  <span class="pac-box" aria-hidden="true"></span>
                  <span class="pac-text">${formatInline(item)}</span>
                </label>
              </li>`
            )
            .join('');
          htmlParts.push(
            `<section class="pod-actions-box" data-pod-actions-slug="${slugAttr}"><div class="pod-box-head"><span class="pod-kicker-tag">可试动作</span><strong>${formatInline(podBlockTitle || '听完就能做的几件事')}</strong><span class="pod-count-note" data-pod-actions-stat>0 / ${items.length} 已完成</span></div><ul class="pod-actions-list">${itemsHtml}</ul></section>`
          );
        }
        inPodBlock = null;
        podBlockTitle = '';
        podBlockLines = [];
        continue;
      }
      podBlockLines.push(rawLine);
      continue;
    }

    if (!line) {
      flushAllText();
      continue;
    }

    if (/^:::gallery(?:\s+(cols-[234]))?$/.test(line)) {
      flushAllText();
      const m = line.match(/^:::gallery(?:\s+(cols-[234]))?$/);
      inGallery = true;
      galleryCols = (m && m[1]) || 'cols-2';
      galleryFigures = [];
      continue;
    }

    if (line.startsWith(':::guide') && !line.endsWith(':::')) {
      flushAllText();
      inGuide = true;
      guideTitle = line.replace(/^:::guide\s*/, '').trim();
      guideLines = [];
      continue;
    }

    const podOpen = line.match(/^:::(tldr|quotes|timeline|actions)(?:\s+(.*))?$/);
    if (podOpen && !line.endsWith(':::')) {
      flushAllText();
      inPodBlock = podOpen[1];
      podBlockTitle = (podOpen[2] || '').trim();
      podBlockLines = [];
      continue;
    }

    if (line.startsWith('|') && line.endsWith('|') && line.includes('|', 1)) {
      flushParagraph();
      flushQuote();
      flushList();
      tableRows.push(line);
      continue;
    }
    flushTable();

    if (line === '---' || line === '***') {
      flushAllText();
      htmlParts.push('<hr class="doc-hr" />');
      continue;
    }

    if (line.startsWith(':::') && line.endsWith(':::') && line.length > 6) {
      flushAllText();
      htmlParts.push(renderCustomBlock(line));
      continue;
    }

    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      flushAllText();
      sectionCounterRef.count += 1;
      const secNum = String(sectionCounterRef.count).padStart(2, '0');
      const secId = `section-${sectionCounterRef.count}`;
      const headingTitle = h2Match[1].trim();
      toc.push({ id: secId, num: secNum, title: headingTitle });
      htmlParts.push(
        `<h2 id="${secId}" class="chapter-h2"><span class="sec-marker">${secNum}</span><span class="sec-title-text">${formatInline(headingTitle)}</span><button type="button" class="sec-anchor-btn" data-copy-anchor="#${secId}" title="复制本节链接" aria-label="复制本节链接">#</button></h2>`
      );
      continue;
    }

    const h3Match = line.match(/^###\s+(.+)$/);
    if (h3Match) {
      flushAllText();
      htmlParts.push(`<h3 class="chapter-h3">${formatInline(h3Match[1].trim())}</h3>`);
      continue;
    }

    const h4Match = line.match(/^####\s+(.+)$/);
    if (h4Match) {
      flushAllText();
      htmlParts.push(`<h4 class="chapter-h4">${formatInline(h4Match[1].trim())}</h4>`);
      continue;
    }

    const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (imgMatch) {
      flushAllText();
      const alt = imgMatch[1].trim();
      const src = imgMatch[2].trim();
      if (/^(https?:\/\/|\/)/.test(src)) {
        htmlParts.push(renderFigureHtml(src, alt));
      }
      continue;
    }

    if (line === '>' || line.startsWith('> ')) {
      flushParagraph();
      flushList();
      const qText = line === '>' ? '' : line.slice(2).trim();
      if (!qText) {
        if (quoteBuf.length > 0) {
          quoteParagraphs.push(quoteBuf.join(' '));
          quoteBuf = [];
        }
      } else {
        quoteBuf.push(qText);
      }
      continue;
    }
    flushQuote();

    const olMatch = line.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      flushParagraph();
      if (listType && listType !== 'ol') flushList();
      listType = 'ol';
      listItems.push(olMatch[1]);
      continue;
    }

    const ulMatch = line.match(/^-\s+(.+)$/);
    if (ulMatch) {
      flushParagraph();
      if (listType && listType !== 'ul') flushList();
      listType = 'ul';
      listItems.push(ulMatch[1]);
      continue;
    }

    flushList();
    paragraphBuf.push(line);
  }

  flushAllText();

  return { html: htmlParts.join('\n'), toc, quotes: extractedQuotes, timeline: extractedTimeline };
}

export function parseMarkdownDocument(rawContent, filename = '') {
  const normalized = rawContent.replace(/\r\n/g, '\n');
  let meta = {};
  let body = normalized;

  if (normalized.startsWith('---\n')) {
    const endIdx = normalized.indexOf('\n---\n', 4);
    if (endIdx !== -1) {
      const frontmatterRaw = normalized.slice(4, endIdx);
      body = normalized.slice(endIdx + 5);
      for (const line of frontmatterRaw.split('\n')) {
        const colonIdx = line.indexOf(':');
        if (colonIdx === -1) continue;
        const key = line.slice(0, colonIdx).trim();
        let val = line.slice(colonIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        meta[key] = val;
      }
    }
  }

  const resolvedSlug = meta.slug || filename.replace(/\.md$/, '');
  const metaCtx = {
    slug: resolvedSlug,
    title: meta.title || '未命名文章',
    showName: meta.showName || meta.originalOrg || '',
  };
  const counter = { count: 0 };
  const parts = body.split('<!-- PRO_CUT -->');
  const previewParsed = renderBlocks(parts[0], counter, metaCtx);
  const proRestParsed = parts[1] ? renderBlocks(parts[1], counter, metaCtx) : { html: '', toc: [], quotes: [], timeline: [] };

  const relatedSlugs = meta.relatedSlugs
    ? meta.relatedSlugs
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const quotes = [...(previewParsed.quotes || []), ...(proRestParsed.quotes || [])];
  const timelineItems = [...(previewParsed.timeline || []), ...(proRestParsed.timeline || [])];

  return {
    filename,
    slug: resolvedSlug,
    layout: meta.layout || '',
    kind: meta.kind || 'original',
    publisher: meta.publisher || '',
    coverTitle: meta.coverTitle || '',
    coverFace: meta.coverFace || '',
    series: meta.series || '',
    portal: meta.portal || 'ai-coding',
    layer: Number(meta.layer || 1) || 1,
    section: meta.section || 'practice',
    lane: meta.lane || (meta.kind === 'curated' || meta.kind === 'seen' || meta.kind === 'podcast' ? '' : 'made'),
    module: meta.module || '',
    category: meta.category || meta.showName || meta.series || (meta.kind === 'seen' ? '帖子' : meta.kind === 'podcast' ? '播客精读' : '实战沉淀'),
    chapter: meta.chapter || '',
    title: meta.title || '未命名文章',
    subtitle: meta.subtitle || '',
    access: meta.access || 'free',
    date: meta.date || '',
    readingTime: meta.readingTime || '约 10 分钟阅读',
    audioDuration: meta.audioDuration || meta.duration || '10:00',
    originalAuthor: meta.originalAuthor || meta.host || '',
    originalOrg: meta.originalOrg || meta.showName || '',
    sourceUrl: meta.sourceUrl || '',
    cover: meta.cover || '',
    showName: meta.showName || '',
    host: meta.host || '',
    guests: meta.guests || '',
    duration: meta.duration || '',
    durationMin: Number(meta.durationMin || 0) || 0,
    platform: meta.platform || (meta.kind === 'podcast' ? '小宇宙' : ''),
    episodeId: meta.episodeId || '',
    listenStatus: meta.listenStatus || (meta.kind === 'podcast' ? 'done' : ''),
    tldr: meta.tldr || '',
    featuredQuote: meta.featuredQuote || (quotes[0] ? quotes[0].text : ''),
    featuredQuoteSpeaker: meta.featuredQuoteSpeaker || (quotes[0] ? quotes[0].speaker : ''),
    featuredQuoteTime: meta.featuredQuoteTime || (quotes[0] ? quotes[0].time : ''),
    quotes,
    timelineItems,
    tags: meta.tags
      ? meta.tags
          .split(/[,，]/)
          .map((s) => s.trim())
          .filter(Boolean)
      : [],
    order: Number(meta.order || 0) || 0,
    added: meta.added || '',
    studioNoteTitle: meta.studioNoteTitle || '',
    studioNoteBody: meta.studioNoteBody || '',
    coverAccent: meta.coverAccent || 'blue',
    coverSymbol: meta.coverSymbol || 'rings',
    pairedSkill: meta.pairedSkill || '',
    summary: meta.summary || '',
    relatedSlugs,
    previewHtml: previewParsed.html,
    proRestHtml: proRestParsed.html,
    hasProCut: Boolean(parts[1]),
    toc: [...previewParsed.toc, ...proRestParsed.toc],
  };
}
