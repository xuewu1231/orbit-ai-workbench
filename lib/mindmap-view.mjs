/**
 * Orbit Product System — Visual Mind Map Workbench (/mindmap)
 * Powered by Mind Elixir v6 (MIT), parallel to Daily To-Do (/products).
 */

export function renderMindmapBody({ productSwitchHtml = '' } = {}) {
  const ico = {
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>`,
    upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m0 0-4 4m4-4 4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>`,
    image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>`,
    outline: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M8 12h12M12 18h8M4 12h1M8 18h1"/></svg>`,
    sidebar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16"/></svg>`,
    undo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h11a5 5 0 0 1 0 10H9"/><path d="m7 5-4 4 4 4"/></svg>`,
    redo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 9H10a5 5 0 0 0 0 10h5"/><path d="m17 5 4 4-4 4"/></svg>`,
    center: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>`,
    fit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`,
    expand: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 10 5-5 5 5M7 14l5 5 5-5"/></svg>`,
    branch: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M6 8.5V14a4 4 0 0 0 4 4h5.5"/></svg>`,
    sibling: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="6" rx="2"/><rect x="4" y="14" width="16" height="6" rx="2"/></svg>`,
    summary: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4h2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2H8"/></svg>`,
    link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    fullscreen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/></svg>`,
  };

  return `
    <div class="mm-page-wrap" id="mindmap-workbench">
      <header class="td-page-head mm-page-head">
        <div class="td-head-left">
          <div class="breadcrumb-muted"><a href="/">Workbench</a> <span>›</span> <a href="/products">产品系统</a> <span>›</span> <span>思维导图</span></div>
          <h1>思维导图</h1>
          <p class="td-head-sub">基于开源 Mind Elixir 的图形可视化导图工作台。支持汇报框架整理、双击编辑、拖拽重组、4 种结构切换、Markdown 大纲互转与高清 PNG/SVG 导出。</p>
          ${productSwitchHtml}
        </div>
        <div class="td-head-actions mm-head-actions">
          <button type="button" class="td-util-btn is-accent" id="mm-copy-ai" title="把当前导图转成结构化 Markdown，直接复制给 AI 扩写或梳理">${ico.sparkles}<span>复制给 AI</span></button>
          <button type="button" class="td-util-btn" id="mm-toggle-outline" title="打开 Markdown / 大纲互转抽屉">${ico.outline}<span>大纲互转</span></button>
          <button type="button" class="td-util-btn" id="mm-export-png" title="导出 2× 高清无水印 PNG 图片（可直接贴进 PPT / 汇报文档）">${ico.image}<span>导出 PNG</span></button>
          <button type="button" class="td-util-btn" id="mm-export-svg" title="导出矢量 SVG（可在 Figma / Keynote 中无损编辑）">${ico.download}<span>SVG</span></button>
          <button type="button" class="td-util-btn" id="mm-export-json" title="导出全部导图 JSON 备份">${ico.copy}<span>备份</span></button>
          <button type="button" class="td-util-btn" id="mm-import-json" title="从 JSON 备份恢复导图">${ico.upload}<span>导入</span></button>
          <input type="file" id="mm-import-file" accept="application/json" hidden />
        </div>
      </header>

      <div class="mm-workspace" id="mm-workspace">
        <!-- 左侧导图列表（可一键折叠收起，留出 100% 全画布视野） -->
        <aside class="mm-rail" id="mm-rail" aria-label="思维导图列表">
          <div class="mm-rail-head">
            <div class="mm-rail-title">
              <strong>我的导图</strong>
              <span class="mm-rail-count" id="mm-map-count">0 张</span>
            </div>
            <button type="button" class="mm-new-btn" id="mm-new-map" title="新建一张空白思维导图">${ico.plus}<span>新建</span></button>
          </div>
          <div class="mm-rail-list" id="mm-map-list" role="listbox" aria-label="切换思维导图"></div>
          <div class="mm-rail-foot">
            <button type="button" class="mm-foot-link" id="mm-restore-presets">恢复默认汇报模板</button>
            <span class="mm-save-status" id="mm-save-status">自动保存中</span>
          </div>
        </aside>

        <!-- 主图形可视化画布（外灰内白双层卡，完美适配浅色与纯黑 OLED 深色） -->
        <section class="mm-stage-shell" id="mm-stage-shell" aria-label="思维导图交互画布">
          <div class="mm-stage-surface">
            <!-- 顶部精简图形控制栏 -->
            <div class="mm-toolbar">
              <div class="mm-tb-left">
                <button type="button" class="mm-icon-btn" id="mm-toggle-rail" title="收起 / 展开左侧导图目录" aria-label="切换侧边栏">${ico.sidebar}</button>
                <input type="text" class="mm-title-input" id="mm-active-title" maxlength="60" aria-label="当前导图名称" placeholder="给这张导图起个名字…" />
                <span class="mm-node-badge" id="mm-node-count">0 节点</span>
              </div>

              <div class="mm-tb-center" role="group" aria-label="导图结构布局">
                <button type="button" class="mm-seg-btn is-on" data-mm-layout="2" title="左右平衡发散思维导图">双向脑图</button>
                <button type="button" class="mm-seg-btn" data-mm-layout="1" title="向右逻辑树结构（汇报首选）">右侧逻辑</button>
                <button type="button" class="mm-seg-btn" data-mm-layout="3" title="自上而下组织架构图">组织架构</button>
                <button type="button" class="mm-seg-btn" data-mm-layout="0" title="向左展开结构">左侧展开</button>
              </div>

              <div class="mm-tb-right">
                <button type="button" class="mm-act-btn" id="mm-add-child" title="为选中节点添加子节点（快捷键 Tab）">${ico.branch}<span>子节点</span></button>
                <button type="button" class="mm-act-btn" id="mm-add-sibling" title="添加同级节点（快捷键 Enter）">${ico.sibling}<span>同级</span></button>
                <button type="button" class="mm-icon-btn" id="mm-add-summary" title="为选中节点添加大括号摘要">${ico.summary}</button>
                <button type="button" class="mm-icon-btn" id="mm-add-link" title="在两个节点之间拉一条关联箭头">${ico.link}</button>
                <span class="mm-tb-sep" aria-hidden="true"></span>
                <button type="button" class="mm-icon-btn" id="mm-undo" title="撤销 (Ctrl/⌘+Z)">${ico.undo}</button>
                <button type="button" class="mm-icon-btn" id="mm-redo" title="重做 (Ctrl/⌘+Y)">${ico.redo}</button>
                <button type="button" class="mm-icon-btn" id="mm-expand-all" title="展开全部节点">${ico.expand}</button>
                <button type="button" class="mm-icon-btn" id="mm-fit" title="缩放适应全图">${ico.fit}</button>
                <button type="button" class="mm-icon-btn" id="mm-center" title="居中根节点">${ico.center}</button>
                <button type="button" class="mm-icon-btn" id="mm-fullscreen" title="全屏 / 退出全屏画布">${ico.fullscreen}</button>
              </div>
            </div>

            <!-- 画布容器 + 右侧滑出 Markdown 大纲抽屉 -->
            <div class="mm-canvas-body">
              <div class="mm-canvas-stage" id="mm-canvas-stage">
                <div id="mm-canvas" class="mm-canvas" aria-label="Mind Elixir 思维导图画布"></div>

                <!-- 底部左下角极简快捷键与缩放提示 -->
                <div class="mm-hint-bar" aria-hidden="true">
                  <span><b>双击</b>改字</span>
                  <span><b>Tab</b>子节点</span>
                  <span><b>Enter</b>同级</span>
                  <span><b>拖拽</b>重组</span>
                  <span><b>右键</b>更多菜单</span>
                </div>

                <!-- 底部右下角紧凑度 + 缩放控制胶囊 -->
                <div class="mm-zoom-pill">
                  <button type="button" id="mm-compact-toggle" title="切换紧凑 / 舒展节点间距">紧凑</button>
                  <span class="mm-zoom-sep"></span>
                  <button type="button" id="mm-zoom-out" aria-label="缩小">−</button>
                  <span id="mm-zoom-val">100%</span>
                  <button type="button" id="mm-zoom-in" aria-label="放大">＋</button>
                </div>
              </div>

              <!-- 右侧可折叠大纲 / Markdown 互转抽屉 -->
              <aside class="mm-outline-drawer" id="mm-outline-drawer" hidden aria-label="大纲与 Markdown 互转">
                <div class="mm-od-head">
                  <div>
                    <strong>Markdown / 大纲互转</strong>
                    <small>用 2 空格缩进的 <code>- 节点</code>，直接贴 AI 提纲一键成图</small>
                  </div>
                  <button type="button" class="mm-od-close" id="mm-close-outline" aria-label="关闭抽屉">✕</button>
                </div>
                <textarea class="mm-od-textarea" id="mm-outline-input" spellcheck="false" placeholder="- 中心主题&#10;  - 一级分支 A&#10;    - 要点 1&#10;    - 要点 2&#10;  - 一级分支 B"></textarea>
                <div class="mm-od-foot">
                  <button type="button" class="mm-od-btn" id="mm-pull-outline">从画布同步大纲</button>
                  <button type="button" class="mm-od-btn is-primary" id="mm-apply-outline">一键生成导图 →</button>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </div>
  `;
}
