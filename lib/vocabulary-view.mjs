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

    case 'glass-restraint':
      return `
        <div class="vsp-demo vsp-glass">
          <div class="vsp-gl-backdrop">
            <div class="vsp-gl-orb1" aria-hidden="true"></div>
            <div class="vsp-gl-orb2" aria-hidden="true"></div>
            <div class="vsp-gl-bgtext" aria-hidden="true">ORBIT · DESIGN TOKENS · 2026</div>
            <div class="vsp-gl-panel">
              <div class="vsp-gl-top"><strong>快速切换主题</strong><span>⌘ K</span></div>
              <p>毛玻璃既保留层次透视，又必须保证前景中文清晰锐利。</p>
            </div>
          </div>
        </div>`;

    case 'shadow-elevation':
      return `
        <div class="vsp-demo vsp-shadow">
          <div class="vsp-sh-card">
            <div class="vsp-sh-badge">ELEVATION · L2</div>
            <strong>双层物理悬浮卡片</strong>
            <p>近距 1px 接触影锁住边缘，远距负扩散环境影托出空间感。</p>
          </div>
        </div>`;

    case 'card-density':
      return `
        <div class="vsp-demo vsp-density">
          <div class="vsp-dn-card">
            <div class="vsp-dn-group-head">
              <strong>FrameScript · 代码视频工坊</strong>
              <small>用声明式代码与真实组件拍 60fps 产品片</small>
            </div>
            <div class="vsp-dn-group-meta">
              <span>改一句话 18ms 热重渲</span>
              <span>16:9 + 9:16 双比例同出</span>
            </div>
            <div class="vsp-dn-group-foot">
              <button type="button" class="vsp-dn-btn">进入预览台 →</button>
            </div>
          </div>
        </div>`;

    case 'text-truncation':
      return `
        <div class="vsp-demo vsp-trunc">
          <div class="vsp-tr-list">
            <div class="vsp-tr-row">
              <div class="vsp-tr-title">Anthropic 团队如何用 Claude Code 自动做端到端交互验收与回归测试完整复盘笔记</div>
              <span class="vsp-tr-pill">精选长文</span>
            </div>
            <div class="vsp-tr-row">
              <div class="vsp-tr-title">Topinspo · 105 个活体交互标本与 AI 修复词典</div>
              <span class="vsp-tr-pill">设计灵感</span>
            </div>
          </div>
        </div>`;

    case 'origin-aware-motion':
      return `
        <div class="vsp-demo vsp-origin">
          <div class="vsp-og-bar">
            <span class="vsp-og-title">Orbit Vault · SPEC-01</span>
            <div class="vsp-og-anchor">
              <button type="button" class="vsp-og-trigger" data-og-toggle>更多操作 ▾</button>
              <div class="vsp-og-menu is-open" data-og-menu>
                <div class="vsp-og-item">✦ 复制给 AI</div>
                <div class="vsp-og-item">复制四色色板</div>
                <div class="vsp-og-item is-danger">移出收藏</div>
              </div>
            </div>
          </div>
          <div class="vsp-interactive-hint">反复点右上角「更多操作 ▾」，对比菜单从哪里长出来</div>
        </div>`;

    case 'hover-reveal':
      return `
        <div class="vsp-demo vsp-hover-rev">
          <div class="vsp-hr-list">
            <div class="vsp-hr-row">
              <div class="vsp-hr-info"><strong>Linear · 产品官网标杆</strong><small>暗色 1px 微边框</small></div>
              <div class="vsp-hr-acts"><span>复制</span><span>编辑</span><span>删除</span></div>
            </div>
            <div class="vsp-hr-row">
              <div class="vsp-hr-info"><strong>Motion Primitives</strong><small>物理弹簧动效库</small></div>
              <div class="vsp-hr-acts"><span>复制</span><span>编辑</span><span>删除</span></div>
            </div>
            <div class="vsp-hr-row">
              <div class="vsp-hr-info"><strong>Radix Colors</strong><small>12 级科学色阶</small></div>
              <div class="vsp-hr-acts"><span>复制</span><span>编辑</span><span>删除</span></div>
            </div>
          </div>
          <div class="vsp-interactive-hint">把鼠标滑过上面任意一行，感受清爽扫描 vs 满屏按钮噪音</div>
        </div>`;

    case 'skeleton-shimmer':
      return `
        <div class="vsp-demo vsp-skel">
          <div class="vsp-sk-box" data-sk-box data-sk-loading="true">
            <div class="vsp-sk-bad-spin">
              <span class="vsp-th-rawspin" aria-hidden="true"></span>
              <span>加载中…</span>
            </div>
            <div class="vsp-sk-good-skel">
              <div class="vsp-sk-av"></div>
              <div class="vsp-sk-lines">
                <span class="vsp-sk-l1"></span>
                <span class="vsp-sk-l2"></span>
              </div>
            </div>
            <div class="vsp-sk-real">
              <div class="vsp-sk-real-av">O</div>
              <div class="vsp-sk-real-txt">
                <strong>Orbit · AI Workbench</strong>
                <small>已同步 75 条设计参考与 32 个活体交互标本</small>
              </div>
            </div>
          </div>
          <div class="vsp-sk-below">下方固定模块（注意切换时它有没有往下猛跳）</div>
          <button type="button" class="vsp-replay-btn" data-sk-replay>↻ 模拟一次加载切换</button>
        </div>`;

    case 'sticky-column':
      return `
        <div class="vsp-demo vsp-sticky">
          <div class="vsp-stbl-wrap">
            <table class="vsp-stbl">
              <thead>
                <tr>
                  <th class="vsp-stbl-fix">模型引擎</th>
                  <th>推理深度</th>
                  <th>上下文</th>
                  <th>首字延迟</th>
                  <th>成本档位</th>
                </tr>
              </thead>
              <tbody>
                <tr><td class="vsp-stbl-fix">Claude Opus</td><td>98</td><td>200K</td><td>1.1s</td><td>旗舰</td></tr>
                <tr><td class="vsp-stbl-fix">Gemini Carbon</td><td>96</td><td>2M</td><td>0.8s</td><td>均衡</td></tr>
                <tr><td class="vsp-stbl-fix">DeepSeek Pipe</td><td>93</td><td>128K</td><td>0.4s</td><td>极省</td></tr>
              </tbody>
            </table>
          </div>
          <div class="vsp-interactive-hint">左右拖动上方表格，对比首列是否稳稳钉住</div>
        </div>`;

    case 'empty-state':
      return `
        <div class="vsp-demo vsp-empty">
          <div class="vsp-em-card">
            <div class="vsp-em-bad">暂无数据</div>
            <div class="vsp-em-good">
              <div class="vsp-em-ico" aria-hidden="true">✦</div>
              <strong>还没有「3D 着色器」收藏</strong>
              <p>逛到喜欢的 WebGL 站点时，贴个网址就能自动提取四色和 AI 提示词。</p>
              <button type="button" class="vsp-em-btn">＋ 收录第一条灵感</button>
            </div>
          </div>
        </div>`;

    case 'streaming-cursor':
      return `
        <div class="vsp-demo vsp-stream">
          <div class="vsp-sr-card">
            <div class="vsp-sr-head"><span>Orbit Assistant</span><span class="vsp-sr-stop">■ 停止生成</span></div>
            <div class="vsp-sr-body">
              <span data-sr-text>建议先去掉外层蓝紫阴影，保留 1px 微边框与单一主色…</span><span class="vsp-sr-caret"></span>
            </div>
          </div>
        </div>`;

    case 'citation-pills':
      return `
        <div class="vsp-demo vsp-cite">
          <div class="vsp-ct-card">
            <p class="vsp-ct-bad">建议参考 https://www.topinspo.design/vocabulary?term=concentric-radius 和 https://xuewu1231.github.io/orbit-ai-workbench/context/design.txt 来统一内圆角计算公式与暗黑模式色阶。</p>
            <p class="vsp-ct-good">
              嵌套卡片的内圆角应等于外圆角减去内边距
              <span class="vsp-ct-pill" tabindex="0">1 · Topinspo<span class="vsp-ct-pop"><strong>Topinspo · Concentric Radius</strong><small>inner = outer − padding，消除四角尖耳违和感</small></span></span>
              ，暗黑画布底色则压到纯黑并按 4%–6% 抬升表面
              <span class="vsp-ct-pill" tabindex="0">2 · Orbit 规范<span class="vsp-ct-pop"><strong>Orbit /context/design.txt</strong><small>纯黑 OLED 阶梯 + 1px 微边框反塑料铁律</small></span></span>。
            </p>
          </div>
          <div class="vsp-interactive-hint">精修版下把鼠标悬停在蓝色引用胶囊上，可预览出处</div>
        </div>`;

    case 'diff-approval':
      return `
        <div class="vsp-demo vsp-diff">
          <div class="vsp-df-card">
            <div class="vsp-df-bad">
              <strong>AI 回复</strong>
              <p>我帮你把卡片的圆角和边框样式都优化了一下，现在看起来更好看了，直接应用吗？</p>
            </div>
            <div class="vsp-df-good">
              <div class="vsp-df-head"><code>public/styles.css</code><span data-df-status>等待确认</span></div>
              <div class="vsp-df-code">
                <div class="is-del">- border-radius: 20px; box-shadow: 0 0 28px #8b5cf6;</div>
                <div class="is-add">+ border-radius: 10px; border: 1px solid var(--border);</div>
              </div>
              <div class="vsp-df-acts">
                <button type="button" class="vsp-df-rej" data-df-act="已拒绝">拒绝</button>
                <button type="button" class="vsp-df-ok" data-df-act="✓ 已应用改动">批准应用</button>
              </div>
            </div>
          </div>
        </div>`;

    case 'proportional-inputs':
      return `
        <div class="vsp-demo vsp-prop-in">
          <div class="vsp-pi-form">
            <label class="vsp-pi-field is-full">
              <span>参考站点 URL</span>
              <input type="text" value="https://linear.app" readonly />
            </label>
            <div class="vsp-pi-row">
              <label class="vsp-pi-field is-code">
                <span>6 位验证码</span>
                <input type="text" value="482 910" readonly />
              </label>
              <label class="vsp-pi-field is-port">
                <span>端口</span>
                <input type="text" value="4321" readonly />
              </label>
            </div>
          </div>
        </div>`;

    case 'inline-validation':
      return `
        <div class="vsp-demo vsp-val">
          <div class="vsp-vl-card">
            <div class="vsp-vl-alert">✕ 提交失败：参数格式非法 (ERR_400)</div>
            <label class="vsp-vl-field">
              <span>收录网址</span>
              <input type="text" class="vsp-vl-input" data-vl-input value="topinspo.design" placeholder="输入 https://..." />
              <small class="vsp-vl-msg" data-vl-msg>请补充协议头，例如以 https:// 开头</small>
            </label>
            <div class="vsp-interactive-hint">试试直接在输入框前面补上 <code>https://</code> 看即时反馈</div>
          </div>
        </div>`;

    case 'floating-bar':
      return `
        <div class="vsp-demo vsp-float">
          <div class="vsp-fl-box">
            <div class="vsp-fl-top-disabled">
              <span>合并复制</span><span>批量标签</span><span>批量删除</span>
            </div>
            <div class="vsp-fl-items">
              <label class="vsp-fl-item"><input type="checkbox" data-fl-cb checked /><span>Linear · 暗色标杆</span></label>
              <label class="vsp-fl-item"><input type="checkbox" data-fl-cb checked /><span>Topinspo · 活体词典</span></label>
              <label class="vsp-fl-item"><input type="checkbox" data-fl-cb /><span>Radix Colors · 色阶</span></label>
            </div>
            <div class="vsp-fl-tray is-show" data-fl-tray>
              <span data-fl-cnt>已选 2 项</span>
              <button type="button" class="vsp-fl-go">✦ 合并给 AI</button>
              <button type="button" class="vsp-fl-clr" data-fl-clear>清空</button>
            </div>
          </div>
        </div>`;

    case 'scroll-fade-mask':
      return `
        <div class="vsp-demo vsp-fade">
          <div class="vsp-fm-box">
            <div class="vsp-fm-strip">
              <span class="is-on">全部展厅</span>
              <span>AI 与 Agent 界面</span>
              <span>微交互与动效</span>
              <span>思考与等待动画</span>
              <span>3D 空间与着色器</span>
              <span>Bento 与数据看板</span>
              <span>字体排印与色板</span>
            </div>
          </div>
          <div class="vsp-interactive-hint">左右滑动标签条，观察右边缘硬截断 vs 透明渐隐收口</div>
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
    `以下是我们在写前端界面时必须遵守的 ${terms.length} 条视觉与交互精修规范（来自 Orbit 收藏系统 · 交互词典）：`,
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
              <span class="btn-label">✦ 整套 ${terms.length} 条复制给 AI</span>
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
