/**
 * Orbit Product System — Full-Viewport Visual Mind Map Studio (/mindmap)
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
    library: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16"/></svg>`,
    undo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h11a5 5 0 0 1 0 10H9"/><path d="m7 5-4 4 4 4"/></svg>`,
    redo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 9H10a5 5 0 0 0 0 10h5"/><path d="m17 5 4 4-4 4"/></svg>`,
    center: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>`,
    fit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`,
    expand: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 10 5-5 5 5M7 14l5 5 5-5"/></svg>`,
    branch: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M6 8.5V14a4 4 0 0 0 4 4h5.5"/></svg>`,
    sibling: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="6" rx="2"/><rect x="4" y="14" width="16" height="6" rx="2"/></svg>`,
    summary: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4h2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2H8"/></svg>`,
    link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42Z"/><circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" stroke="none"/></svg>`,
    palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".9" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".9" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".9" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".9" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"/></svg>`,
    fullscreen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/></svg>`,
    more: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/></svg>`,
    todo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4" width="17" height="17" rx="3"/><path d="M8 2.5v3M16 2.5v3M3.5 9.5h17"/><path d="m8.8 14.8 2.1 2.1 4.4-4.4"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    reset: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`,
  };

  return `
    <div class="mm-studio" id="mindmap-workbench">
      <!-- 顶部单行极简工作台命令栏：贴合全屏画布，零冗余标题占位 -->
      <header class="mm-topbar" aria-label="思维导图控制栏">
        <div class="mm-tb-left">
          ${productSwitchHtml}
          <span class="mm-tb-sep" aria-hidden="true"></span>
          <button type="button" class="mm-lib-btn" id="mm-toggle-rail" aria-expanded="false" aria-controls="mm-rail" title="打开 / 收起我的导图库">
            ${ico.library}
            <span>导图库</span>
            <em id="mm-map-count">0</em>
          </button>
          <button type="button" class="mm-icon-btn" id="mm-new-map" title="新建一张思维导图" aria-label="新建思维导图">${ico.plus}</button>
          <input type="text" class="mm-title-input" id="mm-active-title" maxlength="60" aria-label="当前导图名称" placeholder="给这张导图起个名字…" />
          <span class="mm-node-badge" id="mm-node-count">0 节点</span>
          <span class="mm-save-dot" id="mm-save-status" title="修改会自动保存到浏览器本地">已保存</span>
        </div>

        <div class="mm-tb-center" role="group" aria-label="导图结构布局">
          <button type="button" class="mm-seg-btn is-on" data-mm-layout="2" title="左右平衡发散思维导图">双向脑图</button>
          <button type="button" class="mm-seg-btn" data-mm-layout="1" title="向右逻辑树结构（汇报首选）">右侧逻辑</button>
          <button type="button" class="mm-seg-btn" data-mm-layout="3" title="自上而下组织架构图">组织架构</button>
          <button type="button" class="mm-seg-btn" data-mm-layout="0" title="向左展开结构">左侧展开</button>
        </div>

        <div class="mm-tb-right">
          <button type="button" class="mm-pill-btn is-accent" id="mm-copy-ai" title="把当前导图转成结构化 Markdown，直接复制给 AI 扩写或梳理">${ico.sparkles}<span>复制给 AI</span></button>
          <button type="button" class="mm-pill-btn" id="mm-toggle-outline" aria-expanded="false" aria-controls="mm-outline-drawer" title="打开 Markdown / 大纲互转抽屉">${ico.outline}<span>大纲互转</span></button>
          <button type="button" class="mm-pill-btn" id="mm-export-png" title="导出 2× 高清无水印 PNG 图片（可直接贴进 PPT / 汇报）">${ico.image}<span>PNG</span></button>
          <div class="mm-menu-wrap">
            <button type="button" class="mm-icon-btn" id="mm-more-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="mm-more-menu" title="更多导出与同步选项" aria-label="更多选项">${ico.more}</button>
            <div class="mm-more-menu" id="mm-more-menu" role="menu" hidden>
              <button type="button" class="mm-menu-item" id="mm-export-svg" role="menuitem">${ico.download}<span>导出无损矢量 SVG</span></button>
              <button type="button" class="mm-menu-item" id="mm-import-todos" role="menuitem">${ico.todo}<span>从每日待办一键成图</span></button>
              <div class="mm-menu-sep" role="separator"></div>
              <button type="button" class="mm-menu-item" id="mm-export-json" role="menuitem">${ico.copy}<span>导出全部 JSON 备份</span></button>
              <button type="button" class="mm-menu-item" id="mm-import-json" role="menuitem">${ico.upload}<span>导入 JSON 备份</span></button>
              <div class="mm-menu-sep" role="separator"></div>
              <button type="button" class="mm-menu-item" id="mm-restore-presets" role="menuitem">${ico.reset}<span>恢复默认汇报模板</span></button>
            </div>
          </div>
          <input type="file" id="mm-import-file" accept="application/json" hidden />
        </div>
      </header>

      <!-- 全屏可操作画布主舞台（占满剩余 100% 视口，零页面滚屏） -->
      <section class="mm-stage-full" id="mm-stage-shell" aria-label="思维导图全屏画布">
        <div class="mm-canvas-stage" id="mm-canvas-stage">
          <div id="mm-canvas" class="mm-canvas" aria-label="Mind Elixir 思维导图画布"></div>
        </div>

        <!-- 左侧悬浮滑出：我的导图库（默认收起，不挤占画布） -->
        <aside class="mm-drawer-left" id="mm-rail" hidden aria-label="思维导图列表">
          <div class="mm-drawer-head">
            <div class="mm-drawer-title">
              <strong>我的导图</strong>
              <span class="mm-rail-count" id="mm-rail-count">0 张</span>
            </div>
            <div class="mm-drawer-ops">
              <button type="button" class="mm-new-btn" id="mm-rail-new">${ico.plus}<span>新建</span></button>
              <button type="button" class="mm-od-close" id="mm-close-rail" aria-label="关闭导图库">✕</button>
            </div>
          </div>
          <div class="mm-rail-search">
            ${ico.search}
            <input type="search" id="mm-map-search" placeholder="筛选导图名称…" autocomplete="off" aria-label="筛选导图" />
          </div>
          <div class="mm-rail-list" id="mm-map-list" role="listbox" aria-label="切换思维导图"></div>
          <div class="mm-rail-foot">
            <button type="button" class="mm-foot-link" id="mm-rail-from-todos">从每日待办成图</button>
            <button type="button" class="mm-foot-link" id="mm-rail-restore">恢复汇报模板</button>
          </div>
        </aside>

        <!-- 右侧悬浮滑出：Markdown / 大纲互转抽屉 -->
        <aside class="mm-outline-drawer" id="mm-outline-drawer" hidden aria-label="大纲与 Markdown 互转">
          <div class="mm-od-head">
            <div>
              <strong>Markdown / 大纲互转</strong>
              <small>支持 <code>- 列表</code> 或 <code># 标题</code>，直接贴 AI 提纲一键成图</small>
            </div>
            <button type="button" class="mm-od-close" id="mm-close-outline" aria-label="关闭抽屉">✕</button>
          </div>
          <textarea class="mm-od-textarea" id="mm-outline-input" spellcheck="false" placeholder="- 中心主题&#10;  - 一级分支 A&#10;    - 要点 1&#10;    - 要点 2&#10;  - 一级分支 B"></textarea>
          <div class="mm-od-foot">
            <button type="button" class="mm-od-btn" id="mm-pull-outline">从画布同步大纲</button>
            <button type="button" class="mm-od-btn is-primary" id="mm-apply-outline">一键生成导图 →</button>
          </div>
        </aside>

        <!-- 底部居中悬浮操作坞（FigJam / XMind 风格，直达节点增删改样式） -->
        <div class="mm-dock-anchor">
          <!-- 节点标签弹层 -->
          <div class="mm-popover" id="mm-tag-popover" hidden role="dialog" aria-label="编辑节点标签">
            <div class="mm-pop-head">
              <strong>节点标签</strong>
              <button type="button" class="mm-pop-clear" id="mm-clear-tags">清空</button>
            </div>
            <div class="mm-tag-presets" id="mm-tag-presets">
              <button type="button" class="mm-tag-chip" data-mm-tag="核心结论">核心结论</button>
              <button type="button" class="mm-tag-chip" data-mm-tag="P0">P0</button>
              <button type="button" class="mm-tag-chip" data-mm-tag="进行中">进行中</button>
              <button type="button" class="mm-tag-chip" data-mm-tag="已上线">已上线</button>
              <button type="button" class="mm-tag-chip" data-mm-tag="待拍板">待拍板</button>
              <button type="button" class="mm-tag-chip" data-mm-tag="需协调">需协调</button>
              <button type="button" class="mm-tag-chip" data-mm-tag="高风险">高风险</button>
              <button type="button" class="mm-tag-chip" data-mm-tag="里程碑">里程碑</button>
            </div>
            <form class="mm-tag-form" id="mm-tag-form">
              <input type="text" id="mm-tag-custom" maxlength="16" placeholder="输入自定义标签，回车添加…" autocomplete="off" />
              <button type="submit">添加</button>
            </form>
          </div>

          <!-- 节点配色与样式弹层 -->
          <div class="mm-popover" id="mm-style-popover" hidden role="dialog" aria-label="编辑节点配色">
            <div class="mm-pop-head">
              <strong>分支与节点配色</strong>
              <button type="button" class="mm-pop-clear" id="mm-style-reset">还原默认</button>
            </div>
            <div class="mm-pop-row">
              <span class="mm-pop-label">线条色</span>
              <div class="mm-swatch-row" id="mm-branch-swatches">
                <button type="button" class="mm-swatch" data-branch-color="#2563eb" style="--sw:#2563eb" title="钴蓝"></button>
                <button type="button" class="mm-swatch" data-branch-color="#059669" style="--sw:#059669" title="翠绿"></button>
                <button type="button" class="mm-swatch" data-branch-color="#d97706" style="--sw:#d97706" title="琥珀"></button>
                <button type="button" class="mm-swatch" data-branch-color="#7c3aed" style="--sw:#7c3aed" title="曜紫"></button>
                <button type="button" class="mm-swatch" data-branch-color="#0891b2" style="--sw:#0891b2" title="青蓝"></button>
                <button type="button" class="mm-swatch" data-branch-color="#e11d48" style="--sw:#e11d48" title="绯红"></button>
                <button type="button" class="mm-swatch" data-branch-color="#4f46e5" style="--sw:#4f46e5" title="靛蓝"></button>
                <button type="button" class="mm-swatch" data-branch-color="#64748b" style="--sw:#64748b" title="岩灰"></button>
              </div>
            </div>
            <div class="mm-pop-row">
              <span class="mm-pop-label">高亮底</span>
              <div class="mm-fill-row">
                <button type="button" class="mm-fill-btn" data-node-fill="blue">蓝标</button>
                <button type="button" class="mm-fill-btn" data-node-fill="mint">绿标</button>
                <button type="button" class="mm-fill-btn" data-node-fill="amber">黄标</button>
                <button type="button" class="mm-fill-btn" data-node-fill="rose">红标</button>
                <button type="button" class="mm-fill-btn" id="mm-style-bold">加粗</button>
              </div>
            </div>
          </div>

          <div class="mm-dock" id="mm-dock" role="toolbar" aria-label="节点操作栏">
            <button type="button" class="mm-dock-btn is-primary" id="mm-add-child" title="添加子节点（快捷键 Tab）">${ico.branch}<span>子节点</span></button>
            <button type="button" class="mm-dock-btn" id="mm-add-sibling" title="添加同级节点（快捷键 Enter）">${ico.sibling}<span>同级</span></button>
            <button type="button" class="mm-dock-btn" id="mm-add-summary" title="为选中节点添加大括号摘要">${ico.summary}<span>摘要</span></button>
            <button type="button" class="mm-dock-btn" id="mm-add-link" title="在两个节点间拉一条关联箭头">${ico.link}<span>连线</span></button>
            <button type="button" class="mm-dock-btn" id="mm-tag-btn" title="给选中节点打标签">${ico.tag}<span>标签</span></button>
            <button type="button" class="mm-dock-btn" id="mm-style-btn" title="调整分支线条色与高亮">${ico.palette}<span>配色</span></button>
            <span class="mm-tb-sep" aria-hidden="true"></span>
            <button type="button" class="mm-dock-ico" id="mm-undo" title="撤销 (Ctrl/⌘+Z)" aria-label="撤销">${ico.undo}</button>
            <button type="button" class="mm-dock-ico" id="mm-redo" title="重做 (Ctrl/⌘+Y)" aria-label="重做">${ico.redo}</button>
            <span class="mm-tb-sep" aria-hidden="true"></span>
            <button type="button" class="mm-dock-ico" id="mm-expand-all" title="展开全部节点" aria-label="展开全部">${ico.expand}</button>
            <button type="button" class="mm-dock-ico" id="mm-fit" title="缩放适应全图" aria-label="适应全图">${ico.fit}</button>
            <button type="button" class="mm-dock-ico" id="mm-center" title="居中重置 100%" aria-label="居中根节点">${ico.center}</button>
            <button type="button" class="mm-dock-ico" id="mm-fullscreen" title="沉浸全屏 / 退出全屏 (Esc)" aria-label="全屏">${ico.fullscreen}</button>
          </div>
        </div>

        <!-- 左下角极简快捷键提示 -->
        <div class="mm-hint-bar" aria-hidden="true">
          <span><b>双击</b>改字</span>
          <span><b>Tab</b>子节点</span>
          <span><b>Enter</b>同级</span>
          <span><b>拖拽</b>重组</span>
          <span><b>右键</b>更多</span>
        </div>

        <!-- 右下角紧凑度 + 缩放胶囊 -->
        <div class="mm-zoom-pill">
          <button type="button" id="mm-compact-toggle" title="切换紧凑 / 舒展节点间距">紧凑</button>
          <span class="mm-zoom-sep"></span>
          <button type="button" id="mm-zoom-out" aria-label="缩小">−</button>
          <span id="mm-zoom-val">100%</span>
          <button type="button" id="mm-zoom-in" aria-label="放大">＋</button>
        </div>
      </section>
    </div>
  `;
}
