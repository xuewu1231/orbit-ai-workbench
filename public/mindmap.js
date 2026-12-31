import MindElixir, { LEFT, RIGHT, SIDE, DOWN, generateUUID } from './vendor/mind-elixir/MindElixir.js';
import { zh_CN } from './vendor/mind-elixir/i18n.js';
import { mindElixirToPlaintext, plaintextToMindElixir } from './vendor/mind-elixir/PlaintextConverter.js';

const STORAGE_KEY = 'orbit-mindmaps-v1';
const UI_PREF_KEY = 'orbit-mindmap-ui-v1';
const CAN_SYNC_SERVER = typeof window !== 'undefined' && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);

const LAYOUT_LABELS = {
  [SIDE]: '双向',
  [RIGHT]: '逻辑',
  [LEFT]: '左侧',
  [DOWN]: '架构',
};

const ORBIT_LIGHT_THEME = {
  name: 'OrbitLight',
  type: 'light',
  palette: [
    '#2563eb',
    '#059669',
    '#d97706',
    '#7c3aed',
    '#0891b2',
    '#e11d48',
    '#4f46e5',
    '#0d9488',
  ],
  cssVar: {
    '--node-gap-x': '32px',
    '--node-gap-y': '11px',
    '--main-gap-x': '64px',
    '--main-gap-y': '40px',
    '--root-radius': '16px',
    '--main-radius': '12px',
    '--root-color': '#ffffff',
    '--root-bgcolor': '#0a0a0b',
    '--root-border-color': 'rgba(10, 10, 11, 0.08)',
    '--main-border': '',
    '--main-color': '#0f172a',
    '--main-bgcolor': '#ffffff',
    '--main-bgcolor-transparent': 'rgba(255, 255, 255, 0.92)',
    '--topic-padding': '4px 8px',
    '--color': '#334155',
    '--bgcolor': '#fafbfc',
    '--selected': '#2563eb',
    '--accent-color': '#2563eb',
    '--panel-color': '#0f172a',
    '--panel-bgcolor': '#ffffff',
    '--panel-border-color': '#e5e7eb',
    '--map-padding': '36px 56px',
  },
};

const ORBIT_DARK_THEME = {
  name: 'OrbitDark',
  type: 'dark',
  palette: [
    '#38bdf8',
    '#34d399',
    '#fbbf24',
    '#a78bfa',
    '#22d3ee',
    '#fb7185',
    '#818cf8',
    '#2dd4bf',
  ],
  cssVar: {
    '--node-gap-x': '32px',
    '--node-gap-y': '11px',
    '--main-gap-x': '64px',
    '--main-gap-y': '40px',
    '--root-radius': '16px',
    '--main-radius': '12px',
    '--root-color': '#09090b',
    '--root-bgcolor': '#f4f4f5',
    '--root-border-color': 'rgba(255, 255, 255, 0.18)',
    '--main-border': '',
    '--main-color': '#f4f4f5',
    '--main-bgcolor': '#121215',
    '--main-bgcolor-transparent': 'rgba(18, 18, 21, 0.92)',
    '--topic-padding': '4px 8px',
    '--color': '#d4d4d8',
    '--bgcolor': '#060607',
    '--selected': '#38bdf8',
    '--accent-color': '#38bdf8',
    '--panel-color': '#f4f4f5',
    '--panel-bgcolor': '#141417',
    '--panel-border-color': '#27272a',
    '--map-padding': '36px 56px',
  },
};

function isDarkTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

function getOrbitTheme() {
  return isDarkTheme() ? ORBIT_DARK_THEME : ORBIT_LIGHT_THEME;
}

function createPresetMaps() {
  const now = Date.now();
  return [
    {
      id: 'preset-report-overview',
      title: '季度 / 周度工作汇报全景图',
      subtitle: '汇报框架 · 成果 / 进展 / 风险 / 计划',
      direction: SIDE,
      compact: false,
      preset: true,
      updatedAt: now,
      data: {
        nodeData: {
          id: 'rpt-root',
          topic: '阶段工作汇报与复盘',
          children: [
            {
              id: 'rpt-b1',
              topic: '核心成果与业务数据',
              direction: RIGHT,
              tags: ['核心结论'],
              children: [
                {
                  id: 'rpt-b1-1',
                  topic: '关键指标达成',
                  tags: ['超预期'],
                  children: [
                    { id: 'rpt-b1-1a', topic: '核心流程转化率 +18.4%' },
                    { id: 'rpt-b1-1b', topic: 'AI 自动化覆盖 85% 重复节点' },
                  ],
                },
                {
                  id: 'rpt-b1-2',
                  topic: '重点里程碑交付',
                  tags: ['已上线'],
                  children: [
                    { id: 'rpt-b1-2a', topic: '工作台 2.0 改版与 OLED 暗色体验' },
                    { id: 'rpt-b1-2b', topic: '沉淀 32 组活体交互标本与提示词库' },
                  ],
                },
              ],
            },
            {
              id: 'rpt-b2',
              topic: '重点项目推进现状',
              direction: RIGHT,
              tags: ['进行中'],
              children: [
                {
                  id: 'rpt-b2-1',
                  topic: 'Orbit 产品系统升级',
                  children: [
                    { id: 'rpt-b2-1a', topic: '每日待办：按日历追踪 + 子任务' },
                    { id: 'rpt-b2-1b', topic: '思维导图：汇报可视化 + 大纲互转' },
                  ],
                },
                {
                  id: 'rpt-b2-2',
                  topic: '跨团队协同与规范',
                  children: [
                    { id: 'rpt-b2-2a', topic: '统一周报结构，压缩 50% 沟通耗时' },
                    { id: 'rpt-b2-2b', topic: '设计验收标准接入 AI 上下文' },
                  ],
                },
              ],
            },
            {
              id: 'rpt-b3',
              topic: '当前卡点与风险项',
              direction: LEFT,
              tags: ['需协调'],
              children: [
                {
                  id: 'rpt-b3-1',
                  topic: '排期与资源瓶颈',
                  tags: ['高风险'],
                  children: [
                    { id: 'rpt-b3-1a', topic: '临时需求插队导致深度研发碎片化' },
                    { id: 'rpt-b3-1b', topic: '外部联调验收窗口不确定' },
                  ],
                },
                {
                  id: 'rpt-b3-2',
                  topic: '体验与质量短板',
                  children: [
                    { id: 'rpt-b3-2a', topic: '移动端复杂画布操作需持续打磨' },
                    { id: 'rpt-b3-2b', topic: 'AI 输出稳定性缺少自动回归门禁' },
                  ],
                },
              ],
            },
            {
              id: 'rpt-b4',
              topic: '下阶段行动与拍板项',
              direction: LEFT,
              tags: ['P0'],
              children: [
                {
                  id: 'rpt-b4-1',
                  topic: '未来 2 周冲刺目标',
                  children: [
                    { id: 'rpt-b4-1a', topic: '完善导图与待办的协同汇报模板' },
                    { id: 'rpt-b4-1b', topic: '上线 3 套高频场景可视化样板' },
                  ],
                },
                {
                  id: 'rpt-b4-2',
                  topic: '需要团队 / 管理层决策',
                  tags: ['待拍板'],
                  children: [
                    { id: 'rpt-b4-2a', topic: '锁定下月核心投入的前 2 个主战场' },
                    { id: 'rpt-b4-2b', topic: '明确跨组接口联调的固定截止日' },
                  ],
                },
              ],
            },
          ],
        },
        summaries: [
          {
            id: 'rpt-sum-1',
            parent: 'rpt-b1',
            start: 0,
            end: 1,
            label: '开场 3 分钟重点呈现',
          },
        ],
        arrows: [
          {
            id: 'rpt-arr-1',
            label: '需前置对齐',
            from: 'rpt-b3',
            to: 'rpt-b4',
            delta1: { x: 46, y: 42 },
            delta2: { x: 46, y: -42 },
          },
        ],
      },
    },
    {
      id: 'preset-orbit-architecture',
      title: 'Orbit · AI 工作台全景架构',
      subtitle: '五大系统 · 资产与能力地图',
      direction: RIGHT,
      compact: false,
      preset: true,
      updatedAt: now - 60_000,
      data: {
        nodeData: {
          id: 'orb-root',
          topic: 'Orbit · AI 工作台',
          children: [
            {
              id: 'orb-c1',
              topic: '收藏系统',
              tags: ['灵感与武器库'],
              children: [
                { id: 'orb-c1-1', topic: '网站与设计（审美买手墙）' },
                { id: 'orb-c1-2', topic: '交互词典 · 32 组活体对比标本' },
                { id: 'orb-c1-3', topic: 'MCP 与可执行 Skill 胶囊' },
              ],
            },
            {
              id: 'orb-c2',
              topic: '阅读系统',
              children: [
                { id: 'orb-c2-1', topic: '文章与帖子精读（划线批注）' },
                { id: 'orb-c2-2', topic: '播客精读与待听清单' },
                { id: 'orb-c2-3', topic: '精选学习站点目录' },
              ],
            },
            {
              id: 'orb-c3',
              topic: '创作系统',
              children: [
                { id: 'orb-c3-1', topic: '三步白板视频流水线' },
                { id: 'orb-c3-2', topic: '口播逐字稿与浏览器提词器' },
                { id: 'orb-c3-3', topic: '爆款动态视频视觉参考库' },
              ],
            },
            {
              id: 'orb-c4',
              topic: '沉淀系统',
              children: [
                { id: 'orb-c4-1', topic: 'AI Coding 实战方法论' },
                { id: 'orb-c4-2', topic: '用代码做视频（MotionHarness）' },
              ],
            },
            {
              id: 'orb-c5',
              topic: '行动工具',
              tags: ['双轨工作台'],
              children: [
                { id: 'orb-c5-1', topic: '每日待办（日历 / 子任务 / 备忘）' },
                { id: 'orb-c5-2', topic: '思维导图（图形可视化 / 汇报梳理）' },
              ],
            },
          ],
        },
        summaries: [],
        arrows: [],
      },
    },
    {
      id: 'preset-project-kickoff',
      title: '项目立项与方案决策拆解',
      subtitle: '组织架构视图 · 从问题到验收',
      direction: DOWN,
      compact: false,
      preset: true,
      updatedAt: now - 120_000,
      data: {
        nodeData: {
          id: 'prj-root',
          topic: '新需求立项与方案评审',
          children: [
            {
              id: 'prj-1',
              topic: '1. 问题与目标',
              tags: ['Why'],
              children: [
                { id: 'prj-1a', topic: '核心用户痛点与频次' },
                { id: 'prj-1b', topic: '可量化成功指标 (KPI)' },
              ],
            },
            {
              id: 'prj-2',
              topic: '2. 最小闭环 MVP',
              tags: ['What'],
              children: [
                { id: 'prj-2a', topic: '一期必做能力边界' },
                { id: 'prj-2b', topic: '明确本期不做清单' },
              ],
            },
            {
              id: 'prj-3',
              topic: '3. 技术与成本',
              tags: ['How'],
              children: [
                { id: 'prj-3a', topic: '复用现有组件与开源底座' },
                { id: 'prj-3b', topic: '风险预案与降级路径' },
              ],
            },
            {
              id: 'prj-4',
              topic: '4. 排期与验收',
              tags: ['When'],
              children: [
                { id: 'prj-4a', topic: '关键节点与责任人' },
                { id: 'prj-4b', topic: '上线后 7 天数据复盘' },
              ],
            },
          ],
        },
        summaries: [],
        arrows: [],
      },
    },
    {
      id: 'preset-ai-workflow',
      title: '个人 AI 提效工作流闭环',
      subtitle: '输入 → 导图拆解 → AI 执行 → 沉淀',
      direction: SIDE,
      compact: false,
      preset: true,
      updatedAt: now - 180_000,
      data: {
        nodeData: {
          id: 'aiw-root',
          topic: 'AI 协作提效闭环',
          children: [
            {
              id: 'aiw-1',
              topic: '灵感与素材捕获',
              direction: RIGHT,
              children: [
                { id: 'aiw-1a', topic: '收藏高审美参考与交互标本' },
                { id: 'aiw-1b', topic: '记录日常碎片想法进待办' },
              ],
            },
            {
              id: 'aiw-2',
              topic: '结构化拆解（导图）',
              direction: RIGHT,
              tags: ['提效关键'],
              children: [
                { id: 'aiw-2a', topic: '先画清主干逻辑再让 AI 扩写' },
                { id: 'aiw-2b', topic: '一键「复制给 AI」输出清晰边界' },
              ],
            },
            {
              id: 'aiw-3',
              topic: 'AI 执行与实机验收',
              direction: LEFT,
              children: [
                { id: 'aiw-3a', topic: '给模型 /llms.txt 与专属上下文' },
                { id: 'aiw-3b', topic: '逐屏检查浅色、深色与零报错' },
              ],
            },
            {
              id: 'aiw-4',
              topic: '复盘沉淀与复用',
              direction: LEFT,
              children: [
                { id: 'aiw-4a', topic: '把跑通的流程封装成 Skill' },
                { id: 'aiw-4b', topic: '导出高清导图用于团队汇报' },
              ],
            },
          ],
        },
        summaries: [],
        arrows: [],
      },
    },
  ];
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function countNodes(node) {
  if (!node) return 0;
  let total = 1;
  if (Array.isArray(node.children)) {
    for (const child of node.children) total += countNodes(child);
  }
  return total;
}

function formatShortTime(ts) {
  if (!ts) return '刚刚';
  const diff = Date.now() - ts;
  if (diff < 60_000) return '刚刚';
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)} 分钟前`;
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, '0');
  const today = new Date();
  if (d.toDateString() === today.toDateString()) {
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

function showToast(msg) {
  const el = document.getElementById('orbit-toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  el.classList.add('is-show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    el.classList.remove('is-show');
    setTimeout(() => {
      if (!el.classList.contains('is-show')) el.hidden = true;
    }, 220);
  }, 2400);
}

function sanitizeFilename(name) {
  return String(name || 'orbit-mindmap')
    .trim()
    .replace(/[\\/:*?"<>|]+/g, '-')
    .replace(/\s+/g, '-')
    .slice(0, 60) || 'orbit-mindmap';
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function normalizePastedOutline(raw) {
  const lines = String(raw || '').replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  for (const line of lines) {
    if (!line.trim()) continue;
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length - 1;
      out.push(`${'  '.repeat(level)}- ${headingMatch[2].trim()}`);
      continue;
    }
    const expanded = line.replace(/\t/g, '  ');
    const bulletMatch = expanded.match(/^(\s*)(?:[-*+•]|\d+[.)、])\s+(.*)$/);
    if (bulletMatch) {
      const indentSpaces = Math.floor(bulletMatch[1].length / 2) * 2;
      out.push(`${' '.repeat(indentSpaces)}- ${bulletMatch[2].trim()}`);
    } else {
      const leading = expanded.match(/^(\s*)/)?.[1].length || 0;
      const indentSpaces = Math.floor(leading / 2) * 2;
      out.push(`${' '.repeat(indentSpaces)}- ${expanded.trim()}`);
    }
  }
  return out.join('\n');
}

function buildAiMarkdown(title, data) {
  const plain = mindElixirToPlaintext(data).trim();
  return [
    `# 思维导图：${title}`,
    '',
    '以下是我在 Orbit 行动工具整理的思维导图大纲，请基于这份结构帮我补充细节、提炼汇报金句或梳理行动优先级：',
    '',
    plain,
    '',
  ].join('\n');
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Pure-vector SVG serializer built directly from rendered MindElixir geometry.
 * Produces crisp, zero-foreignObject SVG safe for Figma/Keynote & 2x Retina PNG export.
 */
function buildCleanSvgFromCanvas(mind) {
  const nodesEl = mind.nodes;
  if (!nodesEl) throw new Error('Canvas not initialized');

  const scale = mind.scaleVal || 1;
  const baseRect = nodesEl.getBoundingClientRect();
  const dark = isDarkTheme();
  const bgColor = dark ? '#060607' : '#ffffff';

  const toLocal = (rect) => ({
    x: (rect.left - baseRect.left) / scale,
    y: (rect.top - baseRect.top) / scale,
    w: rect.width / scale,
    h: rect.height / scale,
  });

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  const growBounds = (x, y, w, h) => {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x + Math.max(0, w));
    maxY = Math.max(maxY, y + Math.max(0, h));
  };

  const curveGroups = [];
  const overlayGroups = [];
  const nodeShapes = [];
  const labelShapes = [];

  const copySvgLayer = (svgEl, targetArr) => {
    if (!svgEl) return;
    const paths = svgEl.querySelectorAll('path, polyline, polygon, line, circle');
    if (!paths.length) return;
    const pos = toLocal(svgEl.getBoundingClientRect());
    const inner = [];
    for (const child of svgEl.children) {
      const clone = child.cloneNode(true);
      clone.removeAttribute('class');
      // Inline computed styles on paths for portable SVG
      const origPaths = child.matches('path,line,polyline,polygon')
        ? [child]
        : Array.from(child.querySelectorAll('path,line,polyline,polygon'));
      const clonePaths = clone.matches('path,line,polyline,polygon')
        ? [clone]
        : Array.from(clone.querySelectorAll('path,line,polyline,polygon'));
      origPaths.forEach((origEl, idx) => {
        const cEl = clonePaths[idx];
        if (!cEl) return;
        const cs = getComputedStyle(origEl);
        if (!cEl.getAttribute('stroke') && cs.stroke && cs.stroke !== 'none') cEl.setAttribute('stroke', cs.stroke);
        if (!cEl.getAttribute('stroke-width') && cs.strokeWidth) cEl.setAttribute('stroke-width', cs.strokeWidth);
        if (!cEl.getAttribute('fill')) cEl.setAttribute('fill', cs.fill || 'none');
        if (cs.strokeDasharray && cs.strokeDasharray !== 'none') cEl.setAttribute('stroke-dasharray', cs.strokeDasharray);
        cEl.setAttribute('stroke-linecap', 'round');
        cEl.setAttribute('stroke-linejoin', 'round');
      });
      inner.push(clone.outerHTML);
    }
    if (inner.length) {
      targetArr.push(`<g transform="translate(${pos.x.toFixed(2)},${pos.y.toFixed(2)})">${inner.join('')}</g>`);
    }
  };

  copySvgLayer(nodesEl.querySelector('svg.lines'), curveGroups);
  nodesEl.querySelectorAll('svg.subLines').forEach((s) => copySvgLayer(s, curveGroups));
  copySvgLayer(nodesEl.querySelector('svg.summary'), overlayGroups);
  copySvgLayer(nodesEl.querySelector('svg.topiclinks'), overlayGroups);

  const measureCtx = document.createElement('canvas').getContext('2d');
  const wrapTextLines = (text, maxWidth, fontCss) => {
    const paragraphs = String(text || '').split('\n');
    const lines = [];
    if (measureCtx) measureCtx.font = fontCss;
    for (const para of paragraphs) {
      if (!para) {
        lines.push('');
        continue;
      }
      if (!measureCtx || !maxWidth || measureCtx.measureText(para).width <= maxWidth + 4) {
        lines.push(para);
        continue;
      }
      let cur = '';
      for (const ch of para) {
        const next = cur + ch;
        if (cur && measureCtx.measureText(next).width > maxWidth + 2) {
          lines.push(cur);
          cur = ch;
        } else {
          cur = next;
        }
      }
      if (cur) lines.push(cur);
    }
    return lines;
  };

  const fontStack = '"Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

  nodesEl.querySelectorAll('.me-tpc').forEach((tpc) => {
    const box = toLocal(tpc.getBoundingClientRect());
    if (box.w <= 0 || box.h <= 0) return;
    growBounds(box.x, box.y, box.w, box.h);

    const cs = getComputedStyle(tpc);
    const bg = cs.backgroundColor;
    const hasBg = bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent';
    const borderW = parseFloat(cs.borderTopWidth) || 0;
    const borderColor = cs.borderTopColor || 'transparent';
    const radius = Math.min(parseFloat(cs.borderTopLeftRadius) || 0, box.h / 2);

    if (hasBg || borderW > 0) {
      nodeShapes.push(
        `<rect x="${box.x.toFixed(2)}" y="${box.y.toFixed(2)}" width="${box.w.toFixed(2)}" height="${box.h.toFixed(2)}" rx="${radius.toFixed(2)}" ry="${radius.toFixed(2)}" fill="${hasBg ? escapeXml(bg) : 'none'}"${borderW > 0 ? ` stroke="${escapeXml(borderColor)}" stroke-width="${borderW.toFixed(2)}"` : ''} />`
      );
    }

    const textEl = tpc.querySelector(':scope > .text') || tpc;
    const tBox = toLocal(textEl.getBoundingClientRect());
    const tCs = getComputedStyle(textEl);
    const fontSize = parseFloat(tCs.fontSize) || 14;
    const fontWeight = tCs.fontWeight || '500';
    const color = tCs.color || (dark ? '#e4e4e7' : '#0f172a');
    const lineHeight = parseFloat(tCs.lineHeight) || fontSize * 1.38;
    const rawText = (tpc.nodeObj?.topic ?? textEl.textContent ?? '').trim();

    if (rawText) {
      const fontCss = `${fontWeight} ${fontSize}px ${fontStack}`;
      const lines = wrapTextLines(rawText, Math.max(tBox.w, 40), fontCss);
      const totalH = lines.length * lineHeight;
      const startY = tBox.y + Math.max(0, (tBox.h - totalH) / 2) + fontSize * 0.84;
      const tspans = lines
        .map((ln, idx) => `<tspan x="${tBox.x.toFixed(2)}" y="${(startY + idx * lineHeight).toFixed(2)}">${escapeXml(ln)}</tspan>`)
        .join('');
      nodeShapes.push(
        `<text fill="${escapeXml(color)}" font-family='${fontStack}' font-size="${fontSize.toFixed(2)}" font-weight="${escapeXml(fontWeight)}">${tspans}</text>`
      );
    }

    tpc.querySelectorAll(':scope > .tags > span').forEach((tagEl) => {
      const tagBox = toLocal(tagEl.getBoundingClientRect());
      if (tagBox.w <= 0 || tagBox.h <= 0) return;
      growBounds(tagBox.x, tagBox.y, tagBox.w, tagBox.h);
      const tagCs = getComputedStyle(tagEl);
      const tagSize = parseFloat(tagCs.fontSize) || 11;
      const tagRad = Math.min(parseFloat(tagCs.borderTopLeftRadius) || 4, tagBox.h / 2);
      const tagText = (tagEl.textContent || '').trim();
      nodeShapes.push(
        `<rect x="${tagBox.x.toFixed(2)}" y="${tagBox.y.toFixed(2)}" width="${tagBox.w.toFixed(2)}" height="${tagBox.h.toFixed(2)}" rx="${tagRad.toFixed(2)}" fill="${escapeXml(tagCs.backgroundColor || '#dbeafe')}" />`
      );
      if (tagText) {
        nodeShapes.push(
          `<text x="${(tagBox.x + tagBox.w / 2).toFixed(2)}" y="${(tagBox.y + tagBox.h / 2 + tagSize * 0.35).toFixed(2)}" text-anchor="middle" fill="${escapeXml(tagCs.color || '#1d4ed8')}" font-family='${fontStack}' font-size="${tagSize.toFixed(2)}" font-weight="600">${escapeXml(tagText)}</text>`
        );
      }
    });
  });

  nodesEl.querySelectorAll('.svg-label').forEach((lbl) => {
    const lBox = toLocal(lbl.getBoundingClientRect());
    if (lBox.w <= 0 || lBox.h <= 0) return;
    growBounds(lBox.x, lBox.y, lBox.w, lBox.h);
    const lCs = getComputedStyle(lbl);
    const lBg = lCs.backgroundColor;
    const hasLBg = lBg && lBg !== 'rgba(0, 0, 0, 0)' && lBg !== 'transparent';
    const fontSize = parseFloat(lCs.fontSize) || 12;
    const txt = (lbl.textContent || '').trim();
    if (hasLBg) {
      labelShapes.push(
        `<rect x="${lBox.x.toFixed(2)}" y="${lBox.y.toFixed(2)}" width="${lBox.w.toFixed(2)}" height="${lBox.h.toFixed(2)}" rx="6" fill="${escapeXml(lBg)}" />`
      );
    }
    if (txt) {
      labelShapes.push(
        `<text x="${(lBox.x + 6).toFixed(2)}" y="${(lBox.y + lBox.h / 2 + fontSize * 0.35).toFixed(2)}" fill="${escapeXml(lCs.color || (dark ? '#d4d4d8' : '#334155'))}" font-family='${fontStack}' font-size="${fontSize.toFixed(2)}" font-weight="600">${escapeXml(txt)}</text>`
      );
    }
  });

  if (!Number.isFinite(minX)) {
    minX = 0;
    minY = 0;
    maxX = 960;
    maxY = 540;
  }

  const pad = 56;
  const vx = Math.floor(minX - pad);
  const vy = Math.floor(minY - pad);
  const vw = Math.ceil(maxX - minX + pad * 2);
  const vh = Math.ceil(maxY - minY + pad * 2);

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${vw}" height="${vh}" viewBox="${vx} ${vy} ${vw} ${vh}">`,
    `<rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="${bgColor}" />`,
    `<g id="mm-curves">${curveGroups.join('')}</g>`,
    `<g id="mm-nodes">${nodeShapes.join('')}</g>`,
    `<g id="mm-overlays">${overlayGroups.join('')}${labelShapes.join('')}</g>`,
    `</svg>`,
  ].join('');

  return { svg, width: vw, height: vh };
}

async function exportPngFromSvg({ svg, width, height }, filename) {
  const dpr = Math.min(2.5, Math.max(2, window.devicePixelRatio || 2));
  const maxDim = 4096;
  const scaleFactor = Math.min(dpr, maxDim / Math.max(width, height, 1));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width * scaleFactor));
  canvas.height = Math.max(1, Math.round(height * scaleFactor));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable');

  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  try {
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = (err) => reject(err);
      image.src = url;
    });
    ctx.setTransform(scaleFactor, 0, 0, scaleFactor, 0, 0);
    ctx.drawImage(img, 0, 0, width, height);
    const pngBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png', 1));
    if (!pngBlob) throw new Error('PNG generation failed');
    downloadBlob(pngBlob, filename);
  } finally {
    URL.revokeObjectURL(url);
  }
}

const NODE_FILL_PRESETS = {
  light: {
    blue: { background: '#dbeafe', color: '#1e3a8a' },
    mint: { background: '#d1fae5', color: '#065f46' },
    amber: { background: '#fef3c7', color: '#92400e' },
    rose: { background: '#ffe4e6', color: '#9f1239' },
  },
  dark: {
    blue: { background: '#172554', color: '#bfdbfe' },
    mint: { background: '#064e3b', color: '#a7f3d0' },
    amber: { background: '#451a03', color: '#fde68a' },
    rose: { background: '#4c0519', color: '#fecdd3' },
  },
};

function normalizeTagList(rawTags) {
  if (!Array.isArray(rawTags)) return [];
  return rawTags
    .map((t) => (typeof t === 'string' ? t : t?.text || ''))
    .map((s) => s.trim())
    .filter(Boolean);
}

function initMindmapWorkbench() {
  const rootWrap = document.getElementById('mindmap-workbench');
  const canvasEl = document.getElementById('mm-canvas');
  if (!rootWrap || !canvasEl) return;

  const els = {
    stageShell: document.getElementById('mm-stage-shell'),
    stage: document.getElementById('mm-canvas-stage'),
    rail: document.getElementById('mm-rail'),
    railToggleBtn: document.getElementById('mm-toggle-rail'),
    railCount: document.getElementById('mm-rail-count'),
    mapSearch: document.getElementById('mm-map-search'),
    mapList: document.getElementById('mm-map-list'),
    mapCount: document.getElementById('mm-map-count'),
    saveStatus: document.getElementById('mm-save-status'),
    activeTitle: document.getElementById('mm-active-title'),
    nodeCount: document.getElementById('mm-node-count'),
    zoomVal: document.getElementById('mm-zoom-val'),
    compactBtn: document.getElementById('mm-compact-toggle'),
    undoBtn: document.getElementById('mm-undo'),
    redoBtn: document.getElementById('mm-redo'),
    linkBtn: document.getElementById('mm-add-link'),
    dock: document.getElementById('mm-dock'),
    tagBtn: document.getElementById('mm-tag-btn'),
    tagPopover: document.getElementById('mm-tag-popover'),
    tagPresets: document.getElementById('mm-tag-presets'),
    tagForm: document.getElementById('mm-tag-form'),
    tagCustom: document.getElementById('mm-tag-custom'),
    styleBtn: document.getElementById('mm-style-btn'),
    stylePopover: document.getElementById('mm-style-popover'),
    styleBoldBtn: document.getElementById('mm-style-bold'),
    moreBtn: document.getElementById('mm-more-btn'),
    moreMenu: document.getElementById('mm-more-menu'),
    outlineDrawer: document.getElementById('mm-outline-drawer'),
    outlineInput: document.getElementById('mm-outline-input'),
    outlineToggleBtn: document.getElementById('mm-toggle-outline'),
    importFile: document.getElementById('mm-import-file'),
  };

  let store = loadInitialStore();
  let mind = null;
  let linkCleanup = null;
  let saveTimer = null;
  let serverSyncTimer = null;
  let isApplyingRemote = false;
  let mapSearchQuery = '';
  let lastSelectedNode = null;

  function loadInitialStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.maps) && parsed.maps.length > 0) {
          const activeId = parsed.maps.some((m) => m.id === parsed.activeId) ? parsed.activeId : parsed.maps[0].id;
          return { activeId, maps: parsed.maps };
        }
      }
    } catch {}
    const presets = createPresetMaps();
    return { activeId: presets[0].id, maps: presets };
  }

  function getActiveMap() {
    return store.maps.find((m) => m.id === store.activeId) || store.maps[0];
  }

  function getTargetNode() {
    if (mind?.currentNode && mind.nodes?.contains(mind.currentNode)) return mind.currentNode;
    if (lastSelectedNode && mind?.nodes?.contains(lastSelectedNode)) return lastSelectedNode;
    return mind?.nodeData?.id ? mind.findEle(mind.nodeData.id) : null;
  }

  function setSaveStatus(label) {
    if (els.saveStatus) els.saveStatus.textContent = label;
  }

  function persistLocal() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      setSaveStatus('已存本机');
    } catch (error) {
      setSaveStatus('未保存，请导出');
      window.reportStorageFailure?.('思维导图', error);
    }
  }

  function syncServerDebounced() {
    if (!CAN_SYNC_SERVER) return;
    clearTimeout(serverSyncTimer);
    serverSyncTimer = setTimeout(async () => {
      try {
        await fetch('/api/mindmaps', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(store),
        });
      } catch {}
    }, 650);
  }

  function captureActiveMapFromCanvas() {
    if (!mind) return;
    const active = getActiveMap();
    if (!active) return;
    const live = mind.getData();
    active.data = {
      nodeData: live.nodeData,
      arrows: live.arrows || [],
      summaries: live.summaries || [],
    };
    active.direction = typeof mind.direction === 'number' ? mind.direction : active.direction;
    active.compact = Boolean(mind.compact);
    active.updatedAt = Date.now();
  }

  window.addEventListener('pagehide', () => {
    if (!saveTimer || !mind) return;
    clearTimeout(saveTimer);
    saveTimer = null;
    captureActiveMapFromCanvas();
    persistLocal();
  });

  function scheduleSave() {
    if (isApplyingRemote) return;
    setSaveStatus('保存中…');
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveTimer = null;
      captureActiveMapFromCanvas();
      persistLocal();
      syncServerDebounced();
      updateMetaIndicators();
      renderMapList();
      if (els.outlineDrawer && !els.outlineDrawer.hidden) {
        els.outlineInput.value = mindElixirToPlaintext(getActiveMap().data);
      }
    }, 260);
  }

  function updateLayoutButtons(dir) {
    document.querySelectorAll('[data-mm-layout]').forEach((btn) => {
      const val = Number(btn.getAttribute('data-mm-layout'));
      btn.classList.toggle('is-on', val === dir);
      btn.setAttribute('aria-pressed', String(val === dir));
    });
  }

  function updateZoomLabel(val) {
    const pct = Math.round((val || mind?.scaleVal || 1) * 100);
    if (els.zoomVal) els.zoomVal.textContent = `${pct}%`;
  }

  function updateHistoryButtons() {
    if (!mind || !mind.historyStack) return;
    const st = mind.historyStack;
    const canUndo = typeof st.canUndo === 'function' ? st.canUndo() : st.index >= 0;
    const canRedo = typeof st.canRedo === 'function' ? st.canRedo() : st.index < (st.entries?.length || 0) - 1;
    if (els.undoBtn) els.undoBtn.disabled = !canUndo;
    if (els.redoBtn) els.redoBtn.disabled = !canRedo;
  }

  function updateMetaIndicators() {
    const active = getActiveMap();
    if (!active) return;
    if (els.activeTitle && document.activeElement !== els.activeTitle) {
      els.activeTitle.value = active.title;
    }
    const cnt = countNodes(active.data?.nodeData);
    if (els.nodeCount) els.nodeCount.textContent = `${cnt} 节点`;
    if (els.compactBtn) {
      els.compactBtn.classList.toggle('is-on', Boolean(active.compact));
      els.compactBtn.setAttribute('aria-pressed', String(Boolean(active.compact)));
    }
    updateLayoutButtons(typeof active.direction === 'number' ? active.direction : SIDE);
  }

  function renderMapList() {
    if (els.mapCount) els.mapCount.textContent = String(store.maps.length);
    if (els.railCount) els.railCount.textContent = `${store.maps.length} 张`;
    if (!els.mapList) return;
    const q = mapSearchQuery.trim().toLowerCase();
    const visibleMaps = q
      ? store.maps.filter((m) => (m.title || '').toLowerCase().includes(q))
      : store.maps;
    if (!visibleMaps.length) {
      els.mapList.innerHTML = `<div class="mm-empty-list">没有匹配的导图</div>`;
      return;
    }
    els.mapList.innerHTML = visibleMaps
      .map((m) => {
        const isActive = m.id === store.activeId;
        const nodes = countNodes(m.data?.nodeData);
        const dirText = LAYOUT_LABELS[m.direction] || '双向';
        const timeText = formatShortTime(m.updatedAt);
        const safeTitle = escapeXml(m.title || '未命名导图');
        return `
          <div class="mm-map-item${isActive ? ' is-active' : ''}" role="option" aria-selected="${isActive}" data-map-id="${escapeXml(m.id)}" tabindex="0">
            <div class="mm-map-main">
              <div class="mm-map-name">${safeTitle}</div>
              <div class="mm-map-meta">
                <span class="mm-meta-chip">${dirText}</span>
                <span>${nodes} 节点</span>
                <span>·</span>
                <span>${timeText}</span>
              </div>
            </div>
            <div class="mm-map-ops">
              <button type="button" class="mm-mini-op" data-dup-map="${escapeXml(m.id)}" title="复制一份" aria-label="复制这份导图">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              </button>
              <button type="button" class="mm-mini-op is-danger" data-del-map="${escapeXml(m.id)}" title="删除导图" aria-label="删除这份导图">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
              </button>
            </div>
          </div>`;
      })
      .join('');
  }

  function closePopovers(except = null) {
    if (except !== 'tag' && els.tagPopover) {
      els.tagPopover.hidden = true;
      els.tagBtn?.classList.remove('is-active');
    }
    if (except !== 'style' && els.stylePopover) {
      els.stylePopover.hidden = true;
      els.styleBtn?.classList.remove('is-active');
    }
    if (except !== 'more' && els.moreMenu) {
      els.moreMenu.hidden = true;
      els.moreBtn?.classList.remove('is-active');
      els.moreBtn?.setAttribute('aria-expanded', 'false');
    }
  }

  function setRailOpen(open) {
    if (!els.rail) return;
    els.rail.hidden = !open;
    els.railToggleBtn?.classList.toggle('is-active', open);
    els.railToggleBtn?.setAttribute('aria-expanded', String(open));
    if (open) {
      renderMapList();
      closePopovers();
    }
  }

  function setOutlineOpen(open) {
    if (!els.outlineDrawer) return;
    els.outlineDrawer.hidden = !open;
    els.outlineToggleBtn?.classList.toggle('is-active', open);
    els.outlineToggleBtn?.setAttribute('aria-expanded', String(open));
    if (open) {
      captureActiveMapFromCanvas();
      els.outlineInput.value = mindElixirToPlaintext(getActiveMap().data);
      closePopovers();
    }
  }

  function syncTagPopoverState() {
    const node = getTargetNode();
    const tags = new Set(normalizeTagList(node?.nodeObj?.tags));
    els.tagPresets?.querySelectorAll('[data-mm-tag]').forEach((btn) => {
      btn.classList.toggle('is-on', tags.has(btn.getAttribute('data-mm-tag')));
    });
  }

  function syncStylePopoverState() {
    const node = getTargetNode();
    const obj = node?.nodeObj;
    const isBold = obj?.style?.fontWeight === '700' || obj?.style?.fontWeight === 'bold';
    els.styleBoldBtn?.classList.toggle('is-on', Boolean(isBold));
    els.stylePopover?.querySelectorAll('[data-branch-color]').forEach((btn) => {
      btn.classList.toggle('is-on', btn.getAttribute('data-branch-color') === obj?.branchColor);
    });
  }

  function cancelLinkMode() {
    if (linkCleanup) {
      linkCleanup();
      linkCleanup = null;
    }
    if (els.linkBtn) els.linkBtn.classList.remove('is-active');
  }

  function startLinkMode() {
    cancelLinkMode();
    closePopovers();
    const fromNode = getTargetNode();
    if (!fromNode) {
      showToast('请先点击选中一个起点节点，再点击「连线」');
      return;
    }
    if (els.linkBtn) els.linkBtn.classList.add('is-active');
    const tip = document.createElement('div');
    tip.className = 'mm-link-tip';
    tip.textContent = '请点击另一个目标节点建立关联箭头（按 Esc 取消）';
    els.stageShell.appendChild(tip);

    const onClick = (ev) => {
      const tpc = ev.target?.closest?.('.me-tpc');
      if (tpc && tpc !== fromNode && mind.nodes.contains(tpc)) {
        ev.preventDefault();
        ev.stopPropagation();
        mind.createArrow(fromNode, tpc);
        showToast('已创建关联连线，双击连线标签可改字');
        cancelLinkMode();
        scheduleSave();
      } else if (!ev.target?.closest?.('#mm-add-link')) {
        cancelLinkMode();
      }
    };
    const onKey = (ev) => {
      if (ev.key === 'Escape') cancelLinkMode();
    };
    document.addEventListener('click', onClick, true);
    document.addEventListener('keydown', onKey, true);
    linkCleanup = () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('keydown', onKey, true);
      tip.remove();
    };
  }

  function fitAndCenterSoon() {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!mind || !mind.nodes) return;
        try {
          mind.scale(1);
          mind.toCenter();
          const stageRect = els.stage.getBoundingClientRect();
          const tpcs = mind.nodes.querySelectorAll('.me-tpc, .svg-label');
          if (stageRect.width > 0 && stageRect.height > 0 && tpcs.length > 0) {
            let minX = Infinity;
            let minY = Infinity;
            let maxX = -Infinity;
            let maxY = -Infinity;
            tpcs.forEach((el) => {
              const r = el.getBoundingClientRect();
              if (r.width <= 0 || r.height <= 0) return;
              minX = Math.min(minX, r.left);
              minY = Math.min(minY, r.top);
              maxX = Math.max(maxX, r.right);
              maxY = Math.max(maxY, r.bottom);
            });
            const contentW = Math.max(1, maxX - minX);
            const contentH = Math.max(1, maxY - minY);
            const availW = stageRect.width * 0.9;
            const availH = Math.max(240, stageRect.height - 136) * 0.9;
            const ratio = Math.min(availW / contentW, availH / contentH);
            const targetScale = Math.round(Math.max(0.55, Math.min(1.05, ratio)) * 100) / 100;
            mind.scale(targetScale);
            mind.toCenter();
            let nMinX = Infinity;
            let nMinY = Infinity;
            let nMaxX = -Infinity;
            let nMaxY = -Infinity;
            tpcs.forEach((el) => {
              const r = el.getBoundingClientRect();
              if (r.width <= 0 || r.height <= 0) return;
              nMinX = Math.min(nMinX, r.left);
              nMinY = Math.min(nMinY, r.top);
              nMaxX = Math.max(nMaxX, r.right);
              nMaxY = Math.max(nMaxY, r.bottom);
            });
            if (Number.isFinite(nMinX)) {
              const dx = stageRect.left + stageRect.width / 2 - (nMinX + nMaxX) / 2;
              const dy = stageRect.top + stageRect.height / 2 - (nMinY + nMaxY) / 2;
              if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
                mind.move(dx, dy, false);
              }
            }
          }
          updateZoomLabel(mind.scaleVal);
        } catch {}
      });
    });
  }

  function loadMapIntoCanvas(mapEntry) {
    if (!mind || !mapEntry) return;
    cancelLinkMode();
    closePopovers();
    lastSelectedNode = null;
    isApplyingRemote = true;
    try {
      const payload = deepClone(mapEntry.data);
      const targetDir = typeof mapEntry.direction === 'number' ? mapEntry.direction : SIDE;
      mind.direction = targetDir;
      mind.compact = Boolean(mapEntry.compact);
      mind.refresh({
        ...payload,
        direction: targetDir,
        theme: getOrbitTheme(),
      });
      mind.changeTheme(getOrbitTheme(), false);
      mind.clearHistory?.();
    } finally {
      isApplyingRemote = false;
    }
    updateMetaIndicators();
    renderMapList();
    updateHistoryButtons();
    if (els.outlineDrawer && !els.outlineDrawer.hidden) {
      els.outlineInput.value = mindElixirToPlaintext(mapEntry.data);
    }
    fitAndCenterSoon();
  }

  function switchMap(id) {
    if (id === store.activeId) {
      setRailOpen(false);
      return;
    }
    const target = store.maps.find((m) => m.id === id);
    if (!target) return;
    captureActiveMapFromCanvas();
    store.activeId = target.id;
    persistLocal();
    syncServerDebounced();
    loadMapIntoCanvas(target);
    setRailOpen(false);
  }

  function createNewMap() {
    captureActiveMapFromCanvas();
    const num = store.maps.length + 1;
    const title = `未命名导图 ${num}`;
    const newEntry = {
      id: 'map-' + generateUUID(),
      title,
      direction: SIDE,
      compact: false,
      updatedAt: Date.now(),
      data: {
        nodeData: {
          id: 'root-' + generateUUID(),
          topic: title,
          children: [
            {
              id: generateUUID(),
              topic: '核心目标与背景',
              direction: RIGHT,
              children: [
                { id: generateUUID(), topic: '背景说明' },
                { id: generateUUID(), topic: '关键指标' },
              ],
            },
            {
              id: generateUUID(),
              topic: '关键拆解要点',
              direction: RIGHT,
              children: [
                { id: generateUUID(), topic: '模块一' },
                { id: generateUUID(), topic: '模块二' },
              ],
            },
            {
              id: generateUUID(),
              topic: '下一步行动',
              direction: LEFT,
              children: [
                { id: generateUUID(), topic: '待确认事项' },
                { id: generateUUID(), topic: '时间节点' },
              ],
            },
          ],
        },
        summaries: [],
        arrows: [],
      },
    };
    store.maps.unshift(newEntry);
    store.activeId = newEntry.id;
    persistLocal();
    syncServerDebounced();
    loadMapIntoCanvas(newEntry);
    setRailOpen(false);
    if (els.activeTitle) {
      els.activeTitle.focus();
      els.activeTitle.select();
    }
    showToast('已新建思维导图');
  }

  function createMapFromTodos() {
    closePopovers();
    let todos = [];
    try {
      const raw = JSON.parse(localStorage.getItem('orbit-memos') || '[]');
      if (Array.isArray(raw)) todos = raw.filter((it) => it && typeof it.text === 'string' && it.text.trim());
    } catch {}
    if (!todos.length) {
      showToast('每日待办暂时还是空的，先去「每日待办」记几条再一键成图');
      return;
    }

    const pad2 = (n) => String(n).padStart(2, '0');
    const now = new Date();
    const todayStr = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
    const tomorrow = new Date(now.getTime() + 86_400_000);
    const tomorrowStr = `${tomorrow.getFullYear()}-${pad2(tomorrow.getMonth() + 1)}-${pad2(tomorrow.getDate())}`;

    const groups = [
      { key: 'today', title: '今天待推进', dir: RIGHT, items: [] },
      { key: 'upcoming', title: '明天与后续排期', dir: RIGHT, items: [] },
      { key: 'inbox', title: '未排期 / 灵感池', dir: LEFT, items: [] },
      { key: 'done', title: '已完成归档', dir: LEFT, items: [] },
    ];

    for (const item of todos) {
      const node = {
        id: generateUUID(),
        topic: item.text.trim(),
        tags: [
          ...(item.priority === 3 ? ['高优'] : []),
          ...(Array.isArray(item.tags) ? item.tags.slice(0, 2) : []),
        ].filter(Boolean),
        children: Array.isArray(item.subtasks)
          ? item.subtasks
              .filter((s) => s?.text?.trim())
              .map((s) => ({
                id: generateUUID(),
                topic: `${s.done ? '✓ ' : ''}${s.text.trim()}`,
              }))
          : [],
      };
      if (item.done) groups[3].items.push(node);
      else if (item.day === todayStr) groups[0].items.push(node);
      else if (item.day === tomorrowStr || item.day) groups[1].items.push(node);
      else groups[2].items.push(node);
    }

    const branches = groups
      .filter((g) => g.items.length > 0)
      .map((g) => ({
        id: generateUUID(),
        topic: `${g.title}（${g.items.length}）`,
        direction: g.dir,
        children: g.items,
      }));

    const title = `每日待办全景图（${now.getMonth() + 1}/${now.getDate()}）`;
    const newEntry = {
      id: 'map-' + generateUUID(),
      title,
      direction: SIDE,
      compact: false,
      updatedAt: Date.now(),
      data: {
        nodeData: {
          id: 'root-' + generateUUID(),
          topic: title,
          children: branches,
        },
        summaries: [],
        arrows: [],
      },
    };
    captureActiveMapFromCanvas();
    store.maps.unshift(newEntry);
    store.activeId = newEntry.id;
    persistLocal();
    syncServerDebounced();
    loadMapIntoCanvas(newEntry);
    setRailOpen(false);
    showToast(`已把 ${todos.length} 条待办一键生成思维导图`);
  }

  function duplicateMap(id) {
    captureActiveMapFromCanvas();
    const src = store.maps.find((m) => m.id === id);
    if (!src) return;
    const copy = deepClone(src);
    copy.id = 'map-' + generateUUID();
    copy.title = `${src.title}（副本）`;
    copy.preset = false;
    copy.updatedAt = Date.now();
    const idx = store.maps.findIndex((m) => m.id === id);
    store.maps.splice(idx + 1, 0, copy);
    store.activeId = copy.id;
    persistLocal();
    syncServerDebounced();
    loadMapIntoCanvas(copy);
    showToast('已复制导图');
  }

  function deleteMap(id) {
    const target = store.maps.find((m) => m.id === id);
    if (!target) return;
    if (!window.confirm(`确定删除导图「${target.title}」吗？删除后无法找回。`)) return;
    store.maps = store.maps.filter((m) => m.id !== id);
    if (!store.maps.length) {
      const presets = createPresetMaps();
      store.maps = [presets[0]];
    }
    if (!store.maps.some((m) => m.id === store.activeId)) {
      store.activeId = store.maps[0].id;
    }
    persistLocal();
    syncServerDebounced();
    loadMapIntoCanvas(getActiveMap());
    showToast('已删除导图');
  }

  function restorePresets() {
    closePopovers();
    captureActiveMapFromCanvas();
    const presets = createPresetMaps();
    const existingIds = new Set(store.maps.map((m) => m.id));
    let added = 0;
    for (const p of presets) {
      if (!existingIds.has(p.id)) {
        store.maps.push(p);
        added++;
      }
    }
    if (added === 0) {
      const freshReport = presets[0];
      freshReport.id = 'map-' + generateUUID();
      freshReport.title = '阶段工作汇报模板（新）';
      store.maps.unshift(freshReport);
      store.activeId = freshReport.id;
      loadMapIntoCanvas(freshReport);
      showToast('已新增一份全新的汇报模板');
    } else {
      store.activeId = presets[0].id;
      loadMapIntoCanvas(getActiveMap());
      showToast(`已恢复 ${added} 张默认汇报模板`);
    }
    persistLocal();
    syncServerDebounced();
    setRailOpen(false);
  }

  function applyLayout(dir) {
    if (!mind) return;
    if (dir === LEFT) mind.initLeft();
    else if (dir === RIGHT) mind.initRight();
    else if (dir === DOWN) mind.initDown();
    else mind.initSide();
    const active = getActiveMap();
    if (active) active.direction = dir;
    updateLayoutButtons(dir);
    scheduleSave();
    fitAndCenterSoon();
  }

  // Initialize Mind Elixir instance
  const initialMap = getActiveMap();
  mind = new MindElixir({
    el: canvasEl,
    direction: typeof initialMap.direction === 'number' ? initialMap.direction : SIDE,
    editable: true,
    allowUndo: true,
    toolBar: false,
    keypress: true,
    overflowHidden: false,
    compact: Boolean(initialMap.compact),
    newTopicName: '新主题',
    theme: getOrbitTheme(),
    scaleMin: 0.3,
    scaleMax: 2.2,
    scaleSensitivity: 0.15,
    contextMenu: {
      focus: true,
      link: true,
      locale: zh_CN,
    },
  });

  mind.init({
    ...deepClone(initialMap.data),
    direction: typeof initialMap.direction === 'number' ? initialMap.direction : SIDE,
    theme: getOrbitTheme(),
  }).then(() => {
    updateMetaIndicators();
    renderMapList();
    updateHistoryButtons();
    fitAndCenterSoon();
  });

  // Track last selected node so dock buttons always act cleanly
  canvasEl.addEventListener('pointerup', () => {
    if (mind?.currentNode) {
      lastSelectedNode = mind.currentNode;
      if (els.tagPopover && !els.tagPopover.hidden) syncTagPopoverState();
      if (els.stylePopover && !els.stylePopover.hidden) syncStylePopoverState();
    }
  });

  // Prevent bottom dock buttons from clearing MindElixir node focus on mousedown
  els.dock?.addEventListener('mousedown', (ev) => {
    if (ev.target.closest('button')) ev.preventDefault();
  });

  // Listen to MindElixir operations & zoom
  mind.bus.addListener('operation', () => {
    updateHistoryButtons();
    scheduleSave();
  });
  mind.bus.addListener('scale', (val) => {
    updateZoomLabel(val);
  });
  mind.bus.addListener('changeDirection', (dir) => {
    updateLayoutButtons(dir);
    scheduleSave();
  });
  mind.historyStack?.subscribe?.(() => {
    updateHistoryButtons();
  });

  // Auto-sync MindElixir theme when user toggles Orbit Light / Pure OLED Dark theme
  const themeObserver = new MutationObserver(() => {
    if (!mind) return;
    mind.changeTheme(getOrbitTheme(), true);
    fitAndCenterSoon();
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  // Bind sidebar map list clicks & search
  els.mapSearch?.addEventListener('input', () => {
    mapSearchQuery = els.mapSearch.value || '';
    renderMapList();
  });

  els.mapList?.addEventListener('click', (ev) => {
    const dupBtn = ev.target.closest('[data-dup-map]');
    if (dupBtn) {
      ev.stopPropagation();
      duplicateMap(dupBtn.getAttribute('data-dup-map'));
      return;
    }
    const delBtn = ev.target.closest('[data-del-map]');
    if (delBtn) {
      ev.stopPropagation();
      deleteMap(delBtn.getAttribute('data-del-map'));
      return;
    }
    const item = ev.target.closest('[data-map-id]');
    if (item) switchMap(item.getAttribute('data-map-id'));
  });
  els.mapList?.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' || ev.key === ' ') {
      const item = ev.target.closest('[data-map-id]');
      if (item) {
        ev.preventDefault();
        switchMap(item.getAttribute('data-map-id'));
      }
    }
  });

  // Bind topbar & drawer controls
  els.railToggleBtn?.addEventListener('click', () => setRailOpen(els.rail.hidden));
  document.getElementById('mm-close-rail')?.addEventListener('click', () => setRailOpen(false));
  document.getElementById('mm-new-map')?.addEventListener('click', createNewMap);
  document.getElementById('mm-rail-new')?.addEventListener('click', createNewMap);
  document.getElementById('mm-restore-presets')?.addEventListener('click', restorePresets);
  document.getElementById('mm-rail-restore')?.addEventListener('click', restorePresets);
  document.getElementById('mm-import-todos')?.addEventListener('click', createMapFromTodos);
  document.getElementById('mm-rail-from-todos')?.addEventListener('click', createMapFromTodos);

  // More menu popover
  els.moreBtn?.addEventListener('click', (ev) => {
    ev.stopPropagation();
    const opening = els.moreMenu.hidden;
    closePopovers(opening ? 'more' : null);
    els.moreMenu.hidden = !opening;
    els.moreBtn.classList.toggle('is-active', opening);
    els.moreBtn.setAttribute('aria-expanded', String(opening));
  });

  // Global outside-click closes popovers cleanly
  document.addEventListener('click', (ev) => {
    if (!ev.target.closest('.mm-menu-wrap') && !ev.target.closest('.mm-dock-anchor')) {
      closePopovers();
    }
  });

  els.activeTitle?.addEventListener('input', () => {
    const active = getActiveMap();
    if (!active) return;
    active.title = els.activeTitle.value.trim() || '未命名导图';
    active.updatedAt = Date.now();
    persistLocal();
    syncServerDebounced();
    renderMapList();
  });

  document.querySelectorAll('[data-mm-layout]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLayout(Number(btn.getAttribute('data-mm-layout')));
    });
  });

  // Floating Dock Node Actions
  document.getElementById('mm-add-child')?.addEventListener('click', () => {
    if (!mind) return;
    closePopovers();
    const target = getTargetNode();
    if (target) {
      mind.selectNode(target);
      mind.addChild(target);
    }
  });

  document.getElementById('mm-add-sibling')?.addEventListener('click', () => {
    if (!mind) return;
    closePopovers();
    const cur = getTargetNode();
    if (!cur || cur.nodeObj?.id === mind.nodeData.id) {
      showToast('根节点无法添加同级，请先点击任意分支节点');
      return;
    }
    mind.selectNode(cur);
    mind.insertSibling('after', cur);
  });

  document.getElementById('mm-add-summary')?.addEventListener('click', () => {
    if (!mind) return;
    closePopovers();
    const selected = (mind.currentNodes || []).filter((n) => n?.nodeObj?.id !== mind.nodeData.id);
    if (!selected.length) {
      const cur = getTargetNode();
      if (cur && cur.nodeObj?.id !== mind.nodeData.id) {
        mind.selectNode(cur);
      } else {
        showToast('请先选中 1 个或多个非根节点，再点击「摘要」');
        return;
      }
    }
    mind.createSummary();
    mind.unselectNodes(mind.currentNodes);
    showToast('已添加大括号摘要，双击摘要文字可编辑');
  });

  els.linkBtn?.addEventListener('click', () => {
    if (linkCleanup) cancelLinkMode();
    else startLinkMode();
  });

  // Tag Popover
  els.tagBtn?.addEventListener('click', (ev) => {
    ev.stopPropagation();
    const opening = els.tagPopover.hidden;
    closePopovers(opening ? 'tag' : null);
    els.tagPopover.hidden = !opening;
    els.tagBtn.classList.toggle('is-active', opening);
    if (opening) syncTagPopoverState();
  });

  const applyTagsToTarget = (nextTags) => {
    const node = getTargetNode();
    if (!node) {
      showToast('请先点击画布中的一个节点');
      return;
    }
    mind.reshapeNode(node, { tags: nextTags });
    syncTagPopoverState();
  };

  els.tagPresets?.addEventListener('click', (ev) => {
    const chip = ev.target.closest('[data-mm-tag]');
    if (!chip) return;
    const tagText = chip.getAttribute('data-mm-tag');
    const node = getTargetNode();
    if (!node) {
      showToast('请先点击画布中的一个节点');
      return;
    }
    const existing = normalizeTagList(node.nodeObj?.tags);
    const next = existing.includes(tagText)
      ? existing.filter((t) => t !== tagText)
      : [...existing, tagText].slice(0, 5);
    applyTagsToTarget(next);
  });

  els.tagForm?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const val = (els.tagCustom?.value || '').trim();
    if (!val) return;
    const node = getTargetNode();
    if (!node) {
      showToast('请先点击画布中的一个节点');
      return;
    }
    const existing = normalizeTagList(node.nodeObj?.tags);
    if (!existing.includes(val)) {
      applyTagsToTarget([...existing, val].slice(0, 5));
    }
    els.tagCustom.value = '';
  });

  document.getElementById('mm-clear-tags')?.addEventListener('click', () => {
    applyTagsToTarget([]);
  });

  // Style / Color Popover
  els.styleBtn?.addEventListener('click', (ev) => {
    ev.stopPropagation();
    const opening = els.stylePopover.hidden;
    closePopovers(opening ? 'style' : null);
    els.stylePopover.hidden = !opening;
    els.styleBtn.classList.toggle('is-active', opening);
    if (opening) syncStylePopoverState();
  });

  els.stylePopover?.addEventListener('click', (ev) => {
    const swatch = ev.target.closest('[data-branch-color]');
    if (swatch) {
      const node = getTargetNode();
      if (!node) {
        showToast('请先点击画布中的一个节点');
        return;
      }
      const color = swatch.getAttribute('data-branch-color');
      mind.reshapeNode(node, { branchColor: color });
      syncStylePopoverState();
      return;
    }
    const fillBtn = ev.target.closest('[data-node-fill]');
    if (fillBtn) {
      const node = getTargetNode();
      if (!node) {
        showToast('请先点击画布中的一个节点');
        return;
      }
      const tone = fillBtn.getAttribute('data-node-fill');
      const preset = (isDarkTheme() ? NODE_FILL_PRESETS.dark : NODE_FILL_PRESETS.light)[tone];
      if (preset) {
        mind.reshapeNode(node, { style: { background: preset.background, color: preset.color } });
      }
      return;
    }
  });

  els.styleBoldBtn?.addEventListener('click', () => {
    const node = getTargetNode();
    if (!node) {
      showToast('请先点击画布中的一个节点');
      return;
    }
    const curBold = node.nodeObj?.style?.fontWeight === '700' || node.nodeObj?.style?.fontWeight === 'bold';
    mind.reshapeNode(node, { style: { fontWeight: curBold ? '500' : '700' } });
    syncStylePopoverState();
  });

  document.getElementById('mm-style-reset')?.addEventListener('click', () => {
    const node = getTargetNode();
    if (!node) {
      showToast('请先点击画布中的一个节点');
      return;
    }
    mind.reshapeNode(node, { branchColor: undefined, style: undefined });
    syncStylePopoverState();
    showToast('已还原节点默认样式');
  });

  els.undoBtn?.addEventListener('click', () => {
    mind?.undo?.();
    updateHistoryButtons();
  });
  els.redoBtn?.addEventListener('click', () => {
    mind?.redo?.();
    updateHistoryButtons();
  });

  document.getElementById('mm-expand-all')?.addEventListener('click', () => {
    if (!mind) return;
    const rootEl = mind.findEle(mind.nodeData.id);
    if (rootEl) mind.expandNodeAll(rootEl, true);
    fitAndCenterSoon();
    showToast('已展开全部节点');
  });

  document.getElementById('mm-fit')?.addEventListener('click', () => {
    if (!mind) return;
    fitAndCenterSoon();
  });

  document.getElementById('mm-center')?.addEventListener('click', () => {
    if (!mind) return;
    mind.scale(1);
    mind.toCenter();
    updateZoomLabel(1);
  });

  document.getElementById('mm-fullscreen')?.addEventListener('click', () => {
    const isFs = els.stageShell?.classList.toggle('is-fullscreen');
    document.body.classList.toggle('is-mm-fullscreen', Boolean(isFs));
    setTimeout(() => fitAndCenterSoon(), 120);
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Escape') return;
    closePopovers();
    if (els.rail && !els.rail.hidden) setRailOpen(false);
    if (els.stageShell?.classList.contains('is-fullscreen')) {
      els.stageShell.classList.remove('is-fullscreen');
      document.body.classList.remove('is-mm-fullscreen');
      setTimeout(() => fitAndCenterSoon(), 120);
    }
  });

  els.compactBtn?.addEventListener('click', () => {
    if (!mind) return;
    const next = !mind.compact;
    mind.changeCompact(next);
    const active = getActiveMap();
    if (active) active.compact = next;
    updateMetaIndicators();
    scheduleSave();
    fitAndCenterSoon();
  });

  document.getElementById('mm-zoom-out')?.addEventListener('click', () => {
    if (!mind) return;
    const next = Math.max(0.3, Math.round(((mind.scaleVal || 1) - 0.15) * 100) / 100);
    mind.scale(next);
    updateZoomLabel(next);
  });
  document.getElementById('mm-zoom-in')?.addEventListener('click', () => {
    if (!mind) return;
    const next = Math.min(2.2, Math.round(((mind.scaleVal || 1) + 0.15) * 100) / 100);
    mind.scale(next);
    updateZoomLabel(next);
  });

  // Outline / Markdown Drawer
  els.outlineToggleBtn?.addEventListener('click', () => {
    setOutlineOpen(els.outlineDrawer.hidden);
  });
  document.getElementById('mm-close-outline')?.addEventListener('click', () => setOutlineOpen(false));
  document.getElementById('mm-pull-outline')?.addEventListener('click', () => {
    captureActiveMapFromCanvas();
    els.outlineInput.value = mindElixirToPlaintext(getActiveMap().data);
    showToast('已从当前画布同步最新大纲');
  });
  document.getElementById('mm-apply-outline')?.addEventListener('click', () => {
    const raw = els.outlineInput.value.trim();
    if (!raw) {
      showToast('请先输入或粘贴 Markdown 大纲内容');
      return;
    }
    try {
      const normalized = normalizePastedOutline(raw);
      const active = getActiveMap();
      const parsed = plaintextToMindElixir(normalized, active?.title || '思维导图');
      active.data = {
        nodeData: parsed.nodeData,
        arrows: parsed.arrows || [],
        summaries: parsed.summaries || [],
      };
      active.updatedAt = Date.now();
      persistLocal();
      syncServerDebounced();
      loadMapIntoCanvas(active);
      showToast('已按大纲一键生成可视化导图');
    } catch (err) {
      showToast(`大纲解析失败：${err?.message || '请检查缩进格式'}`);
    }
  });

  // Copy for AI
  document.getElementById('mm-copy-ai')?.addEventListener('click', async () => {
    closePopovers();
    captureActiveMapFromCanvas();
    const active = getActiveMap();
    const md = buildAiMarkdown(active.title, active.data);
    try {
      await navigator.clipboard.writeText(md);
      showToast('已复制为结构化 Markdown，可直接粘贴给 AI');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = md;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast('已复制为结构化 Markdown');
    }
  });

  // Export SVG & PNG
  document.getElementById('mm-export-svg')?.addEventListener('click', () => {
    closePopovers();
    try {
      const active = getActiveMap();
      const { svg } = buildCleanSvgFromCanvas(mind);
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      downloadBlob(blob, `${sanitizeFilename(active.title)}.svg`);
      showToast('已导出矢量 SVG 文件');
    } catch (err) {
      showToast(`SVG 导出失败：${err?.message || '请重试'}`);
    }
  });

  document.getElementById('mm-export-png')?.addEventListener('click', async () => {
    closePopovers();
    try {
      const active = getActiveMap();
      const result = buildCleanSvgFromCanvas(mind);
      await exportPngFromSvg(result, `${sanitizeFilename(active.title)}.png`);
      showToast('已导出 2× 高清 PNG 图片');
    } catch (err) {
      showToast(`PNG 导出失败：${err?.message || '请重试'}`);
    }
  });

  // Export / Import JSON backup
  document.getElementById('mm-export-json')?.addEventListener('click', () => {
    closePopovers();
    captureActiveMapFromCanvas();
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json;charset=utf-8' });
    const stamp = new Date().toISOString().slice(0, 10);
    downloadBlob(blob, `orbit-mindmaps-${stamp}.json`);
    showToast(`已导出全部 ${store.maps.length} 张导图备份`);
  });

  document.getElementById('mm-import-json')?.addEventListener('click', () => {
    closePopovers();
    els.importFile?.click();
  });

  els.importFile?.addEventListener('change', async () => {
    const file = els.importFile.files?.[0];
    els.importFile.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const incoming = Array.isArray(parsed?.maps)
        ? parsed.maps
        : parsed?.nodeData
          ? [{ id: 'map-' + generateUUID(), title: parsed.nodeData.topic || '导入的导图', direction: parsed.direction ?? SIDE, compact: false, updatedAt: Date.now(), data: parsed }]
          : null;
      if (!incoming || !incoming.length) throw new Error('未识别到有效导图数据');
      captureActiveMapFromCanvas();
      const mapById = new Map(store.maps.map((m) => [m.id, m]));
      for (const item of incoming) {
        if (!item?.data?.nodeData) continue;
        const id = item.id && !mapById.has(item.id) ? item.id : 'map-' + generateUUID();
        store.maps.unshift({
          id,
          title: item.title || item.data.nodeData.topic || '导入的导图',
          direction: typeof item.direction === 'number' ? item.direction : SIDE,
          compact: Boolean(item.compact),
          updatedAt: Date.now(),
          data: item.data,
        });
      }
      store.activeId = store.maps[0].id;
      persistLocal();
      syncServerDebounced();
      loadMapIntoCanvas(getActiveMap());
      showToast(`成功导入 ${incoming.length} 张思维导图`);
    } catch (err) {
      showToast(`导入失败：${err?.message || 'JSON 格式错误'}`);
    }
  });

  // Optional local server hydration (localhost only, zero 404 on GitHub Pages)
  if (CAN_SYNC_SERVER) {
    fetch('/api/mindmaps')
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        const remote = res?.data;
        if (!remote || !Array.isArray(remote.maps) || !remote.maps.length) return;
        const localRaw = localStorage.getItem(STORAGE_KEY);
        if (!localRaw) {
          store = {
            activeId: remote.maps.some((m) => m.id === remote.activeId) ? remote.activeId : remote.maps[0].id,
            maps: remote.maps,
          };
          persistLocal();
          loadMapIntoCanvas(getActiveMap());
        }
      })
      .catch(() => {});
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMindmapWorkbench);
} else {
  initMindmapWorkbench();
}
