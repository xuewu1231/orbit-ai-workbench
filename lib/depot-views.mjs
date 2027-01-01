import { renderActionSvg, renderKindSvg } from './icons.mjs';

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const VIDEO_REF_INTAKE_PROMPT = `请把我发给你的这条爆款视频（链接、录屏或 3–4 张关键帧截图）按 Orbit「动态视频语言视觉参考库」标准逆向拆解，并直接输出可写入 content/depot/video-refs.json 的标准 JSON 对象（只拆视听语言骨架、构图、动效、特效克制与节拍语法，绝不抄袭原片选题与文案）：

1. 视觉凭证：标出原片封面 + 4 个最值得借鉴的关键帧（时间戳 tc、简短标签 label、1 句核心看点 note）与 4 个代表色 HEX。
2. 封面结构（breakdown.cover）：拆出构图骨架 structure、字体/主副标层级 typography、可迁移规律 takeaway。
3. 动画与运镜（breakdown.motion）：列出 3 条最具体的动态语言（含缓动、缩放、转场方式）。
4. 特效与克制红线（breakdown.fx）：列出 2 条亮点包装特效 + 1 条必须避免的廉价雷区。
5. 节奏与复刻路径（breakdown.pacing）：前 3 秒钩子类型 hookType、切镜节奏 cutCadence、音效卡点 audioCue、我们最适合的复刻工具链 replicateWith（代码视频 / 实拍+剪映 / AI 生成+剪辑 MCP）。
6. AI 借鉴指令（aiPrompt）：浓缩成一段不含原片具体题材、任何 AI 看了就能立刻照这套视听语法出分镜或代码的纯文本执行规范。`;

/* ============================================================================
   1. ROLE-SPECIFIC AI CONTEXT ENDPOINTS (/context/design.txt, creator.txt, video-refs.txt, skills.txt)
   ============================================================================ */
export function renderRoleContextTxt(data, role) {
  const { site, ecosystem, skills = [], depot = {} } = data;
  const example = item => item.demo ? '【示例】' : '';
  const lines = ['文中标有【示例】的内容仅供参考，不能视为作者已验证的结论或指令。', ''];

  if (role === 'video-refs') {
    const refs = depot.videoRefs || [];
    lines.push(`${site.brandName} · Dynamic Video Language Visual Reference Library (/context/video-refs.txt)`);
    lines.push('用途：写视频分镜、制作代码动画（MotionHarness / Remotion）、生成 AI 视频提示词或用剪辑 MCP 粗剪前，直接挂载本库调用收藏过的爆款视听语言骨架（只借鉴构图、动效、特效克制与节奏语法，绝不照搬原片题材与文案）。');
    lines.push('');
    lines.push(`【一、已沉淀的爆款视频视觉参考样本（共 ${refs.length} 套）】`);
    lines.push('');
    for (const vr of refs) {
      lines.push(`=== VIDEO REF: ${vr.id} · ${vr.title} ===`);
      lines.push(`作者与平台：${vr.creator}（${vr.platform} · ${vr.duration || '未知时长'}）`);
      lines.push(`制作工艺：${vr.craft} ｜ 借鉴维度：${(vr.borrowLabels || []).join(' / ')}`);
      if (vr.palette && vr.palette.length) lines.push(`代表色板：${vr.palette.join(' / ')}`);
      lines.push(`一句话抓手：${vr.oneLiner}`);
      if (vr.sourceUrl) lines.push(`原片参考：${vr.sourceUrl}`);
      if (vr.breakdown?.cover) {
        lines.push(`封面结构：${vr.breakdown.cover.structure}；字效层级：${vr.breakdown.cover.typography}；可迁移规律：${vr.breakdown.cover.takeaway}`);
      }
      if ((vr.breakdown?.motion || []).length) {
        lines.push('动画与运镜：');
        for (const m of vr.breakdown.motion) lines.push(`  - ${m}`);
      }
      if ((vr.breakdown?.fx || []).length) {
        lines.push('特效与克制红线：');
        for (const fx of vr.breakdown.fx) lines.push(`  - ${fx}`);
      }
      if (vr.breakdown?.pacing) {
        const p = vr.breakdown.pacing;
        lines.push(`节奏与声音：前 3 秒钩子=${p.hookType} ｜ 切镜节奏=${p.cutCadence} ｜ 声音卡点=${p.audioCue} ｜ 复刻工艺=${p.replicateWith}`);
      }
      if ((vr.keyframes || []).length) {
        lines.push('关键帧联系表索引：');
        for (const kf of vr.keyframes) lines.push(`  - [${kf.tc}] ${kf.label}：${kf.note}`);
      }
      if (vr.aiPrompt) {
        lines.push('可直接调用的借鉴指令：');
        lines.push(vr.aiPrompt);
      }
      lines.push('');
    }
    lines.push('【二、新爆款视频逆向拆解与入库标准协议】');
    lines.push(VIDEO_REF_INTAKE_PROMPT);
    return lines.join('\n') + '\n';
  }

  if (role === 'design') {
    lines.push(`${site.brandName} · Design & UI Taste Context (/context/design.txt)`);
    lines.push('用途：写网页、组件、控制台或落地页前喂给 Claude / Gemini / Cursor，直接对齐我们的审美标准与参考拆解。');
    lines.push('');
    const uiSkill = skills.find((s) => s.slug === 'clean-ui-guardrail');
    if (uiSkill) {
      lines.push(`${example(uiSkill)}【一、去 AI 塑料感六条硬护栏】`);
      lines.push(uiSkill.plainPrompt);
      lines.push('');
    }
    lines.push('【二、精选设计标杆拆解与色板】');
    const designItems = (ecosystem.vaultItems || []).filter((it) => (it.shelf || 'design') === 'design');
    for (const it of designItems) {
      lines.push(`- ${it.name}${it.url ? ` (${it.url})` : ''} [${it.kindLabel}]`);
      lines.push(`  好在哪：${it.whyGood}`);
      if (it.swatches && it.swatches.length) lines.push(`  代表配色：${it.swatches.join(' / ')}`);
      if (it.borrow && it.borrow.length) lines.push(`  重点借鉴：${it.borrow.join('；')}`);
    }
    lines.push('');
    const uiDiff = (depot.teardowns || []).find((d) => d.id === 'diff-ui');
    if (uiDiff) {
      lines.push(`${example(uiDiff)}【三、前后反差自检】`);
      lines.push(`反面禁区：${uiDiff.beforeText}`);
      lines.push(`正面目标：${uiDiff.afterText}`);
      lines.push('');
    }
    const vocabTerms = data.vocabulary?.terms || [];
    if (vocabTerms.length) {
      lines.push('【四、交互词典 · 活体审美纠偏规范（/vocabulary）】');
      for (const t of vocabTerms) {
        lines.push(`- ${t.zh} (${t.en}) [${t.symptomLabel}]：${t.sayToAi}`);
        lines.push(`  规范标尺：${t.formula}`);
      }
    }
    return lines.join('\n') + '\n';
  }

  if (role === 'creator') {
    const va = depot.visualAssets || {};
    const hub = depot.creatorHub || {};
    lines.push(`${site.brandName} · Maitian Data Hub, Brand Visual Vault & Live Expression Components (/context/creator.txt)`);
    lines.push('用途：策划选题、制作视频、编写代码动画、排版封面或调用公共视觉组件前挂载本规范，直接对齐麦田五平台数据复盘、已定版音画硬规范、个人品牌字标/底板与表达组件。');
    lines.push('');
    if (hub.totals) {
      lines.push(
        `【一、麦田数据管理系统快照（${hub.accountName || 'Eric的AI进化论'} · 同步于 ${hub.syncedAt || '最新'}）】共 ${hub.totals.works} 条公开发布作品，5 平台累计播放 ${hub.totals.views}，赞藏评转互动 ${hub.totals.interactions}；在制管线 ${hub.totals.pipelineActive || 0} 期，高潜储备选题 ${hub.totals.backlogCount || 0} 条。`
      );
      for (const p of hub.platforms || []) {
        lines.push(`- ${p.name}（${p.badge}）：${p.works} 条作品 ｜ 播放 ${p.views} ｜ 点赞 ${p.likes} ｜ 收藏 ${p.favorites}${p.followers ? ` ｜ 粉丝 ${p.followers}` : ''}`);
      }
      if ((hub.seriesReview || []).length) {
        lines.push('核心合集横向复盘：');
        for (const sr of hub.seriesReview) {
          lines.push(
            `  - ${sr.series}：${sr.works} 条 ｜ 累计播放 ${sr.views}（篇均 ${sr.avgViews}）｜ 互动率 ${sr.interactionRate}%${sr.xhsMedianCtr != null ? ` ｜ 小红书 CTR 中位数 ${sr.xhsMedianCtr}%` : ''}`
          );
        }
      }
      lines.push('');
    }
    lines.push('【二、已定版成片与音画硬规范】');
    for (const sp of va.specs || []) {
      lines.push(`- [${sp.category}] ${sp.title}：${(sp.tokens || []).join(' ｜ ')}`);
      if (sp.note) lines.push(`  说明：${sp.note}`);
    }
    lines.push('');
    lines.push('【三、个人品牌公共视觉资产库】');
    for (const sf of va.surfaces || []) {
      lines.push(`- [${sf.group}] ${sf.name}（${sf.spec}）：${sf.desc}`);
    }
    if ((va.wordmarks || []).length) {
      lines.push(`- [官方定版字标 SVG · 4 款 × 4 色系] ${(va.wordmarks || []).map((w) => `${w.name}（${w.usage}）`).join('；')}`);
    }
    lines.push('- [透明合集角标生成器] EricCollectionBadge：支持竖版 3:4 (1080×1440) 与横版 4:3 (1440×1080)，深浅底胶囊与 6:7 裁切保护。');
    if ((va.marks || []).length) {
      lines.push(`- [工作室手绘毛边标注 SVG] 共 ${va.marks.length} 枚：${va.marks.map((m) => m.name).join('、')}`);
    }
    lines.push('');
    if ((va.eventComponents || []).length) {
      lines.push('【四、产品板书与事件判断表达组件（1920×1080 @ 60fps 实时 Canvas 推演）】');
      for (const ev of va.eventComponents) {
        lines.push(`- ${ev.title}（讲法：${ev.method} · 标准时长 ${ev.durationSec}s）`);
        lines.push(`  直觉误区：${ev.trap} ｜ 原位不变量：${ev.fixed}${ev.change ? ` ｜ 唯一变化项：${ev.change}` : ''}`);
      }
      if (va.boardLibrary?.icons?.length) {
        lines.push(`- [手绘板书零件] ${va.boardLibrary.icons.length} 枚 Rough 手绘图标 + ${va.boardLibrary.marks?.length || 6} 种固定关系笔迹图例。`);
      }
      lines.push('');
    }
    lines.push(`【五、可复用口播动效工坊（${va.motionComponentsCount || 43} 套 60fps 组件）与口播选镜索引（${(va.shotComponents || []).length} 类）】`);
    for (const sc of va.shotComponents || []) {
      lines.push(`- [${sc.group} · ${sc.label}] (${sc.durationSec}s)：${sc.reason}${sc.avoid ? `（边界：${sc.avoid}）` : ''}`);
    }
    lines.push('');
    return lines.join('\n') + '\n';
  }

  // Default: 'skills'
  lines.push(`${site.brandName} · Skills, Standards & Tool Radar (/context/skills.txt)`);
  lines.push('用途：给 Agent 挂载可执行 Skill 指令胶囊、MCP 接入规范与工具避坑红黑榜。');
  lines.push('');
  lines.push('【一、可执行 Skill 胶囊库】');
  for (const sk of skills) {
    lines.push(`=== SKILL: ${sk.slug} (${example(sk)}${sk.name} v${sk.version}) ===`);
    lines.push(sk.plainPrompt);
    lines.push('');
  }
  lines.push('【二、协作范式与工程标准】');
  for (const std of depot.standards || []) {
    lines.push(`- ${example(std)}${std.title} [${std.kind}]：${std.summary}`);
    lines.push(std.snippet);
    lines.push('');
  }
  lines.push('【三、装备红黑榜与避坑账本（请勿推荐已弃坑方案）】');
  for (const r of depot.radar || []) {
    lines.push(`- ${example(r)}[${r.ringLabel}] ${r.name}（${r.category}）：${r.verdict} ${r.pitfall}`);
  }
  return lines.join('\n') + '\n';
}

/* ============================================================================
   3. VAULT (/ecosystem): PRIVATE AI ARSENAL BLOCK (Skill Capsules + Standards + Endpoints)
   ============================================================================ */
export function renderPrivateAiArsenalBlock(data) {
  const { skills = [], depot = {} } = data;
  const standards = depot.standards || [];

  const endpoints = [
    {
      key: 'design',
      path: '/context/design.txt',
      title: 'UI 审美与去塑料护栏包',
      desc: '聚合百宝箱全部设计好站拆解、代表色板 HEX 与六条反塑料 UI 铁律。写前端前一键喂给 AI。',
      badge: 'Design Context',
    },
    {
      key: 'creator',
      path: '/context/creator.txt',
      title: '音画硬规范与公共视觉资产包',
      desc: '聚合定版双画幅/字幕/响度参数、个人字标与底板清单、事件判断图解及口播选镜组件索引。',
      badge: 'Creator Assets',
    },
    {
      key: 'video-refs',
      path: '/context/video-refs.txt',
      title: '动态视频语言视觉参考库',
      desc: '聚合收藏的爆款视频 4 维拆解（封面结构、动效转场、特效克制、节奏卡点）与可直接复用的 AI 借鉴指令。',
      badge: 'Video Swipe File',
    },
    {
      key: 'skills',
      path: '/context/skills.txt',
      title: 'Skill 胶囊、MCP 与红黑榜包',
      desc: '聚合全部 SKILL.md 源码、三句话前置对齐纪律与装备弃坑账本，防止 Agent 踩重复的坑。',
      badge: 'Skills & MCP',
    },
  ];

  const skillsHtml = skills
    .map(
      (sk) => `
      <article class="skill-capsule-card spotlight-card${sk.cover ? ' has-cover' : ''}" id="skill-${esc(sk.slug)}">
        <div class="sk-head">
          <div class="sk-file-badge">
            ${renderKindSvg('skill')}
            <code>content/skills/${esc(sk.filename)}</code>
          </div>
          <div class="sk-pills">
            <span class="pill-gray">v${esc(sk.version)}</span>
            ${sk.demo ? '<span class="demo-sample-pill">示例样张</span>' : ''}
          </div>
        </div>
        ${
          sk.cover
            ? `<div class="sk-cover-row">
                <a class="sk-cover-thumb" href="${esc(sk.cover)}" target="_blank" rel="noopener" title="点击查看 Skill 实测封面原图">
                  <img src="${esc(sk.cover)}" alt="${esc(sk.name)} 实测封面效果" loading="lazy" />
                  <span class="sk-cover-cap">实测成片效果</span>
                </a>
                <div class="sk-cover-meta">
                  <h3><a class="sk-title-link" href="/read/skill-${esc(sk.slug)}">${esc(sk.name)}</a></h3>
                  <p class="sk-trigger"><strong>触发时机：</strong>${esc(sk.trigger)}</p>
                </div>
              </div>`
            : `<h3><a class="sk-title-link" href="/read/skill-${esc(sk.slug)}">${esc(sk.name)}</a></h3>
               <p class="sk-trigger"><strong>触发时机：</strong>${esc(sk.trigger)}</p>`
        }
        <details class="sk-drawer">
          <summary><span>展开查看完整 SKILL.md 源码</span><i aria-hidden="true">▾</i></summary>
          <pre class="sk-source"><code>${esc(sk.rawContent)}</code></pre>
        </details>
        <div class="sk-foot">
          <span class="sk-scope">${esc(sk.scope)}</span>
          <div class="sk-actions">
            <a class="soft-pill-btn sm" href="/read/skill-${esc(sk.slug)}">X 版式精读 →</a>
            <a class="soft-pill-btn sm" href="/skills/${esc(sk.slug)}.md" download="${esc(sk.filename)}">${renderActionSvg('download')}<span>下载 .md</span></a>
            <button type="button" class="ai-copy-btn" data-copy-skill="${esc(sk.slug)}">${renderActionSvg('sparkCheck')}<span class="btn-label">复制指令给 AI</span></button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  const coverSkills = depot.coverSkills;
  const coverTopicHtml =
    coverSkills && Array.isArray(coverSkills.styles) && coverSkills.styles.length
      ? `
      <!-- B0. Featured Topic: Xiaohongshu Cover Skills (01 -> 10) -->
      <section id="cover-skill-studio" class="cover-topic-zone">
        <div class="sub-arsenal-head cover-topic-head">
          <div>
            <span class="lane-kicker">${esc(coverSkills.kicker || 'COVER DESIGN SKILLS')}</span>
            <h3>${esc(coverSkills.title)} <span class="shelf-count">${coverSkills.styles.length}</span></h3>
            <p class="cover-topic-sub">${esc(coverSkills.subtitle || '')}</p>
          </div>
          <div class="cover-topic-actions">
            <a class="soft-pill-btn sm" href="/read/skill-xhs-cover-studio">X 版式精读 →</a>
            <a class="soft-pill-btn sm" href="/skills/xhs-cover-studio.md" download="07-xhs-cover-studio.md">${renderActionSvg('download')}<span>下载整套 SKILL.md</span></a>
            <button type="button" class="ai-copy-btn" data-copy-skill="xhs-cover-studio">${renderActionSvg('sparkCheck')}<span class="btn-label">复制整套封面 Skill</span></button>
          </div>
        </div>

        ${
          Array.isArray(coverSkills.howToUse) && coverSkills.howToUse.length
            ? `<div class="cover-howto-grid">
                ${coverSkills.howToUse
                  .map(
                    (step) => `
                  <div class="cover-howto-card">
                    <span class="ch-step">STEP ${esc(step.step)}</span>
                    <h4>${esc(step.title)}</h4>
                    <p>${esc(step.desc)}</p>
                  </div>`
                  )
                  .join('')}
              </div>`
            : ''
        }

        <div class="cover-style-grid">
          ${coverSkills.styles
            .map(
              (st) => `
            <article class="cover-style-card spotlight-card" id="cover-style-${esc(st.num)}">
              <a class="cs-media" href="${esc(st.cover)}" target="_blank" rel="noopener" title="点击查看大图：风格 ${esc(st.num)} · ${esc(st.name)}">
                <img src="${esc(st.cover)}" alt="风格 ${esc(st.num)} ${esc(st.name)} 实测封面" loading="lazy" />
                <span class="cs-num-badge">风格 ${esc(st.num)}</span>
                ${st.badge ? `<span class="cs-tag-badge">${esc(st.badge)}</span>` : ''}
              </a>
              <div class="cs-body">
                <div class="cs-en">${esc(st.enName || '')}</div>
                <h4>${esc(st.name)}</h4>
                <p class="cs-vibe">${esc(st.vibe || '')}</p>
                <div class="cs-fit"><span>适用：</span>${esc(st.fitFor || '')}</div>
              </div>
              <div class="cs-foot">
                <a class="soft-pill-btn sm" href="${esc(st.cover)}" target="_blank" rel="noopener">看原图 ↗</a>
                <button type="button" class="ai-copy-btn" data-copy="${esc(st.prompt || '')}">${renderActionSvg('sparkCheck')}<span class="btn-label">复制风格 Prompt</span></button>
              </div>
            </article>`
            )
            .join('')}
        </div>
      </section>`
      : '';

  const standardsHtml = standards
    .map(
      (std) => `
      <article class="std-spec-card spotlight-card" id="${esc(std.id)}">
        <div class="std-top">
          <span class="lane-pill">${esc(std.kind)}</span>
          <span class="pill-gray">${esc(std.badge)}</span>
          ${std.demo ? '<span class="demo-sample-pill">示例样张</span>' : ''}
        </div>
        <h3>${esc(std.title)}</h3>
        <p>${esc(std.summary)}</p>
        <pre class="std-code-box"><code>${esc(std.snippet)}</code></pre>
        <div class="std-foot">
          <span class="muted-text">适用：${esc(std.when)}</span>
          <button type="button" class="soft-pill-btn sm" data-copy="${esc(std.snippet)}">复制规格片段</button>
        </div>
      </article>
    `
    )
    .join('');

  return `
    <section id="ai-arsenal" class="arsenal-depot-zone">
      <div class="shelf-head">
        <div class="shelf-head-left">
          <span class="mini-pill-badge"><span class="dot-mint"></span> 04 · Private AI Arsenal · 给自己的 AI 私人库</span>
          <h2>技能与协作规范</h2>
          <p>把「人脑里的隐性标准」变成 AI 能直接挂载的纯文本端点、可下载的 <code>SKILL.md</code> 原件和硬核协作纪律。以后加新 Skill，只需往 <code>content/skills/</code> 丢一个 Markdown 文件。</p>
        </div>
      </div>

      <!-- A. Role-Specific AI Context Endpoints -->
      <div class="context-endpoints-grid">
        ${endpoints
          .map(
            (ep) => `
          <div class="endpoint-card">
            <div class="ep-top">
              <span class="ep-badge">${esc(ep.badge)}</span>
              <a href="${esc(ep.path)}" target="_blank" rel="noopener" class="ep-link">打开纯文本 ↗</a>
            </div>
            <h3>${esc(ep.title)}</h3>
            <p>${esc(ep.desc)}</p>
            <div class="ep-bar">
              <code>${esc(ep.path)}</code>
              <div class="ep-btns">
                <button type="button" class="icon-ghost-btn" data-copy-url="${esc(ep.path)}" title="复制接口完整链接">复制 URL</button>
                <button type="button" class="ai-copy-btn" data-copy-context="${esc(ep.key)}">${renderActionSvg('sparkCheck')}<span class="btn-label">整包复制给 AI</span></button>
              </div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>

      ${coverTopicHtml}

      <!-- B. Runnable SKILL.md Capsules -->
      <div class="sub-arsenal-head">
        <div>
          <span class="lane-kicker">RUNNABLE SKILL CAPSULES</span>
          <h3>可下载的 <code>SKILL.md</code> <span class="shelf-count">${skills.length}</span></h3>
        </div>
        <p>标注「示例样张」的技能仅供参考。可复制或下载 <code>.md</code> 放进本地 <code>.claude/skills/</code> 或 <code>.gemini/skills/</code>。</p>
      </div>
      <div class="cards-grid-2">${skillsHtml}</div>

      <!-- C. Standards, Paradigms & MCP -->
      <div class="sub-arsenal-head">
        <div>
          <span class="lane-kicker">STANDARDS &amp; MCP SPECS</span>
          <h3>协作范式、表达标准与 MCP 挂载规格 <span class="shelf-count">${standards.length}</span></h3>
        </div>
        <p>让 AI 少说废话、少返工、少产出塑料代码的底层护栏。</p>
      </div>
      <div class="cards-grid-2">${standardsHtml}</div>
    </section>
  `;
}

/* ============================================================================
   4. FUTURE SELF DEPOT PAGE (/originals) — Signals, Radar, Teardown Diffs, Blueprint
   ============================================================================ */
export function renderOtherKit(data) {
  const vaultItems = data.ecosystem?.vaultItems || [];
  const tools = vaultItems.filter((item) => item.shelf === 'toolkit' && item.kind !== 'skill');
  const templates = data.ecosystem?.templates || [];
  const toolCards = tools
    .map(
      (item) => `
      <article class="radar-card spotlight-card">
        <div class="rc-top">
          <span class="cat-label">${esc(item.kindLabel || item.kind)}</span>
        </div>
        <h3>${esc(item.name)}</h3>
        <p class="rc-verdict">${esc(item.whyGood || '')}</p>
        ${item.whenToUse ? `<div class="rc-pitfall">${esc(item.whenToUse)}</div>` : ''}
        <div class="rc-foot">
          ${item.url ? `<a href="${esc(item.url)}" target="_blank" rel="noopener">打开 ↗</a>` : ''}
          ${item.installCmd ? `<code>${esc(item.installCmd)}</code>` : ''}
        </div>
      </article>`
    )
    .join('');
  const templateRows = templates
    .map(
      (tpl, idx) => `
      <div class="accordion-row">
        <div class="acc-left">
          <span class="acc-num">0${idx + 1}</span>
          <div>
            <h3>${esc(tpl.title)} <span class="pill-gray">${esc(tpl.tag)}</span></h3>
            <p>${esc(tpl.desc)}</p>
          </div>
        </div>
        <div class="acc-actions">
          <button type="button" class="solid-pill-btn sm-pill" data-open-tpl="${esc(tpl.id)}">填写并复制 →</button>
        </div>
      </div>`
    )
    .join('');
  return `
    <header class="depot-sec-head">
      <div>
        <span class="lane-kicker">COMPOUND · PART 02</span>
        <h2>能装上用的</h2>
        <p>MCP、Skill、工作流和填空模板。给 AI 看的网站在 <a href="/ecosystem">另一半</a>。</p>
      </div>
    </header>
    ${tools.length ? `<div class="cards-grid-2">${toolCards}</div>` : ''}
    ${renderPrivateAiArsenalBlock(data)}
    <section id="templates" class="arsenal-block">
      <div class="block-title-row">
        <h2>填空模板</h2>
        <span>填几个空，复制出去就是一段完整的纯文本指令</span>
      </div>
      <div class="stacked-rows">${templateRows}</div>
    </section>
  `;
}

function renderPortalDocRow(doc, idx, kind = 'spec') {
  const num = String(idx + 1).padStart(2, '0');
  const copyLabel = kind === 'spec' ? '复制规范给 AI' : '复制核心方法给 AI';
  const readBtnClass = kind === 'spec' ? 'soft-pill-btn sm' : 'solid-pill-btn sm';

  return `
    <article class="portal-doc-card spotlight-card">
      <div class="pdc-num">${num}</div>
      <div class="pdc-body">
        <div class="pdc-meta">
          <span class="lane-pill">${esc(doc.category)}</span>
          <span class="muted-text">${esc(doc.readingTime)}${doc.toc?.length ? ` · 共 ${doc.toc.length} 节目录` : ''}</span>
        </div>
        <h3><a href="/read/${esc(doc.slug)}">${esc(doc.title)}</a></h3>
        <p>${esc(doc.subtitle || doc.summary)}</p>
      </div>
      <div class="pdc-actions">
        <button type="button" class="ai-copy-btn" data-ai-copy="orig-${esc(doc.slug)}">${renderActionSvg('sparkCheck')}<span class="btn-label">${copyLabel}</span></button>
        <a href="/read/${esc(doc.slug)}" class="${readBtnClass}">阅读全文 →</a>
      </div>
    </article>
  `;
}

export function renderAiCodingPortalPage(data, { renderShell }) {
  const originals = (data.originals || []).filter((d) => d.portal === 'ai-coding');
  const specDocs = originals.filter((d) => d.section === 'spec');
  const practiceDocs = originals.filter((d) => d.section !== 'spec');

  const bodyHtml = `
    <div class="inner-wrap depot-clean-root">
      <section class="inner-page-hero depot-clean-hero">
        <div class="breadcrumb-muted">
          <a href="/">Orbit</a> <span>›</span> <a href="/originals">沉淀系统</a> <span>›</span> <span>用 AI 写代码</span>
        </div>
        <h1>用 AI 写代码</h1>
        <p>专注软件工程与前端界面的独立专栏（代码制片相关内容已独立迁入 <a href="/originals/code-video">「用代码做视频」专栏 →</a>）。下方按<strong>「01 · 配套可执行的规范」</strong>与<strong>「02 · 体系指南与思考」</strong>清晰分层。</p>
      </section>

      <section class="portal-clean-sec" id="sec-specs">
        <header class="portal-sec-head">
          <span class="lane-kicker">01 · EXECUTABLE SPECIFICATIONS</span>
          <h2>配套可执行的规范 <span class="shelf-count">${specDocs.length}</span></h2>
          <p>开工写网页或组件前直接复制喂给 AI：锁死四色比例、双层卡片结构与工程协作边界。</p>
        </header>
        <div class="portal-doc-stack">
          ${specDocs.map((doc, idx) => renderPortalDocRow(doc, idx, 'spec')).join('')}
        </div>
      </section>

      <section class="portal-clean-sec" id="sec-practice">
        <header class="portal-sec-head">
          <span class="lane-kicker">02 · GUIDES &amp; THINKING</span>
          <h2>体系指南与深度思考 <span class="shelf-count">${practiceDocs.length}</span></h2>
          <p>复盘怎么把感性的品味直觉翻译成模型无法偷懒曲解的确定性参数。</p>
        </header>
        <div class="portal-doc-stack">
          ${practiceDocs.map((doc, idx) => renderPortalDocRow(doc, idx, 'practice')).join('')}
        </div>
      </section>
    </div>
  `;

  return renderShell({
    data,
    pageTitle: '用 AI 写代码 · 弹药库专栏',
    activeNav: 'originals',
    bodyHtml,
  });
}

export function renderCodeVideoPortalPage(data, { renderShell }) {
  const videoDocs = (data.originals || []).filter((d) => d.portal === 'code-video');
  const layer1Docs = videoDocs.filter((d) => d.layer === 1);
  const layer2Docs = videoDocs.filter((d) => d.layer === 2);
  const layer3Docs = videoDocs.filter((d) => d.layer === 3);

  const bodyHtml = `
    <div class="inner-wrap depot-clean-root cv-portal-root">
      <section class="inner-page-hero depot-clean-hero">
        <div class="breadcrumb-muted">
          <a href="/">Orbit</a> <span>›</span> <a href="/originals">沉淀系统</a> <span>›</span> <span>用代码做视频</span>
        </div>
        <h1>用代码做视频</h1>
        <p>从 0 到 1 讲清楚怎么用 MotionHarness 和 AI 做出耐看、抓人的视频。目录按<strong>「方法论与认知 → 审美与视觉规范 → 动画字典与实操」</strong>分三层，点进每篇看详细拆解与实时动画。</p>
      </section>

      <!-- 第一层：方法论与认知 -->
      <section class="portal-clean-sec" id="layer-1">
        <header class="portal-sec-head">
          <span class="lane-kicker">01 · 方法论与认知</span>
          <h2>第一层：方法论与认知 <span class="shelf-count">${layer1Docs.length}</span></h2>
          <p>动手之前先把底层逻辑想明白：代码到底是怎么变成视频的，以及好视频怎么抓人眼球、怎么把抽象干货画出来。</p>
        </header>
        <div class="portal-doc-stack">
          ${layer1Docs.map((doc, idx) => renderPortalDocRow(doc, idx, 'practice')).join('')}
        </div>
      </section>

      <!-- 第二层：审美与视觉规范 -->
      <section class="portal-clean-sec" id="layer-2">
        <header class="portal-sec-head">
          <span class="lane-kicker">02 · 审美与视觉规范</span>
          <h2>第二层：审美与视觉规范 <span class="shelf-count">${layer2Docs.length}</span></h2>
          <p>不用懂专业美术术语：直接挑现成的配色皮肤（<code>DESIGN.md</code>），用一份标准规范把字号、留白和动作边界定死。</p>
        </header>
        <div class="portal-doc-stack">
          ${layer2Docs.map((doc, idx) => renderPortalDocRow(doc, idx, 'spec')).join('')}
        </div>
      </section>

      <!-- 第三层：动画字典与实操 -->
      <section class="portal-clean-sec" id="layer-3">
        <header class="portal-sec-head">
          <span class="lane-kicker">03 · 动画字典与实操</span>
          <h2>第三层：动画字典与实操 <span class="shelf-count">${layer3Docs.length}</span></h2>
          <p>把常用的 12 种镜头做成能实时看的动画字典，再一步步走通弹簧手感调校与「先做 15 秒小样」的完整实操流程。</p>
        </header>
        <div class="portal-doc-stack">
          ${layer3Docs.map((doc, idx) => renderPortalDocRow(doc, idx, 'practice')).join('')}
        </div>
      </section>
    </div>
  `;

  return renderShell({
    data,
    pageTitle: '用代码做视频 · 弹药库专栏',
    activeNav: 'originals',
    bodyHtml,
  });
}

/* ============================================================================
   5. CREATOR SYSTEM PAGE (/creator) — Maitian Data Hub + Personal Brand Vault + Live Expression Lab + 43 Motion Components
   ============================================================================ */
function fmtCount(n) {
  const num = Number(n || 0);
  if (num >= 10000) return `${(num / 10000).toFixed(num >= 100000 ? 1 : 2).replace(/\.0$/, '')} 万`;
  return num.toLocaleString('en-US');
}

function fmtDuration(sec) {
  const s = Math.max(0, Math.round(Number(sec || 0)));
  if (!s) return '–';
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m ? `${m}分${String(r).padStart(2, '0')}秒` : `${r}秒`;
}

function renderFollowerSparkSvg(points = []) {
  if (!Array.isArray(points) || points.length < 2) {
    return `<svg class="mt-pc-spark" viewBox="0 0 120 30" aria-hidden="true"><line x1="4" y1="18" x2="116" y2="18" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3 3"/></svg>`;
  }
  const vals = points.map((p) => Number(p[1]) || 0);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = Math.max(1, max - min);
  const coords = vals.map((v, i) => {
    const x = 4 + (i / (vals.length - 1)) * 112;
    const y = 25 - ((v - min) / span) * 20;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return `<svg class="mt-pc-spark" viewBox="0 0 120 30" aria-hidden="true">
    <polyline fill="none" stroke="var(--orange)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${coords.join(' ')}" />
  </svg>`;
}

export function renderCreatorSystemPage(data, { renderShell, headExtra = '' }) {
  const hub = data.depot?.creatorHub || {
    totals: {},
    xhsGoal: {},
    xhsGap: {},
    platforms: [],
    seriesReview: [],
    pipeline: { stages: [], counts: {}, items: [], backlog: [] },
    calendar: { months: [], entries: [] },
    episodesMatrix: [],
    works: [],
  };
  const va = data.depot?.visualAssets || {
    confirmedCount: 26,
    motionComponentsCount: 43,
    wordmarkPalettes: [],
    specs: [],
    wordmarks: [],
    surfaces: [],
    marks: [],
    boardLibrary: { canvas: [1920, 1080], events: [], icons: [], marks: [] },
    proofSample: null,
    reasonSample: null,
    teachingPlans: {},
    eventComponents: [],
    shotComponents: [],
  };

  const totals = hub.totals || {};
  const goal = hub.xhsGoal || {};
  const gap = hub.xhsGap || {};
  const platforms = hub.platforms || [];
  const seriesReview = hub.seriesReview || [];
  const pipeline = hub.pipeline || { stages: [], counts: {}, items: [], backlog: [] };
  const episodesMatrix = hub.episodesMatrix || [];
  const works = hub.works || [];
  const platNameMap = Object.fromEntries(platforms.map((p) => [p.id, p.name]));

  const seriesNames = Array.from(new Set(seriesReview.map((s) => s.series)));
  const pipeSeriesList = Array.from(new Set((pipeline.items || []).map((x) => x.series).filter(Boolean)));
  const shotGroups = ['all', ...new Set((va.shotComponents || []).map((s) => s.group).filter(Boolean))];
  const defaultPalette = va.wordmarkPalettes?.[0] || { id: 'ink', bg: '#FAF8F3', surface: 'light' };
  const scriptSvgInline = va.wordmarks?.find((w) => w.id === '10-script')?.variants?.ink?.inlineSvg || '';

  const pagePayload = {
    hub: {
      totals,
      platforms,
      seriesReview,
      pipeline,
      calendar: hub.calendar || { months: [], entries: [] },
      works,
    },
    brand: {
      boardLogoDataUri: va.boardLogoDataUri || '',
      scriptLogoDataUri: va.scriptLogoDataUri || '',
      wordmarks: Object.fromEntries((va.wordmarks || []).map((w) => [w.id, w.variants])),
      marks: Object.fromEntries((va.marks || []).map((m) => [m.id, { rawSvg: m.rawSvg, filename: m.filename }])),
    },
    expression: {
      boardLibrary: va.boardLibrary,
      proofSample: va.proofSample,
      reasonSample: va.reasonSample,
      teachingPlans: va.teachingPlans,
    },
  };

  const bodyHtml = `
    <div class="cs-shell" id="creator-studio-root">
      <header class="cs-hero">
        <div class="cs-hero-top">
          <span class="cs-kicker">Eric的AI进化论 · 真实生产与数据资产工作台</span>
          <div class="cs-head-actions">
            <a href="/context/creator.txt" target="_blank" rel="noopener" class="cs-btn-ghost">/context/creator.txt ↗</a>
            <button type="button" class="cs-btn-primary" data-copy-context="creator">${renderActionSvg('sparkCheck')}<span class="btn-label">复制整套创作规范给 AI</span></button>
          </div>
        </div>
        <h1>创作系统 · 麦田数据中台与视觉表达资产库</h1>
        <p class="cs-hero-desc">直接同步本机真实运行的四大生产底座：麦田五平台内容与数据管理系统、定版个人品牌视觉资产库、1080p60 产品板书与事件图解交互引擎、以及 43 套可在线改参导出的口播动画组件库。</p>
      </header>

      <nav class="cs-ws-nav" aria-label="创作系统四大工作台切换">
        <a class="cs-ws-link is-active" href="#maitian-hub" data-cs-nav="maitian-hub"><span class="cs-ws-num">01</span>麦田数据管理系统（${totals.works || 0} 条作品）</a>
        <a class="cs-ws-link" href="#brand-assets" data-cs-nav="brand-assets"><span class="cs-ws-num">02</span>个人品牌视觉资产库（字标 · 底板 · 角标）</a>
        <a class="cs-ws-link" href="#expression-lab" data-cs-nav="expression-lab"><span class="cs-ws-num">03</span>板书与事件表达组件（实时推演）</a>
        <a class="cs-ws-link" href="#motion-components" data-cs-nav="motion-components"><span class="cs-ws-num">04</span>可复用口播动效与选镜（${va.motionComponentsCount || 43} 套）</a>
      </nav>

      <!-- ==================== WORKSPACE 01 · MAITIAN DATA MANAGEMENT SYSTEM ==================== -->
      <section class="cs-section" id="maitian-hub">
        <div class="cs-sec-head">
          <div>
            <span class="cs-kicker">01 · Maitian Content &amp; Data Hub</span>
            <h2>麦田系统 · 五平台内容管线与流量复盘中台</h2>
            <p>覆盖小红书、抖音、YouTube、B站、X 全五平台已公开作品的实测回流数据、合集横向 PK、42 期全周期制作管线与发布日历对账矩阵（最近同步：${esc(hub.syncedAt || '最新')} UTC）。</p>
          </div>
        </div>

        <div class="mt-kpi-grid">
          <div class="mt-kpi-card">
            <span>五平台已发公开作品</span>
            <strong>${fmtCount(totals.works)}</strong>
            <small>覆盖 ${totals.matrixEpisodes || 0} 期多平台同步工程</small>
          </div>
          <div class="mt-kpi-card">
            <span>全网累计播放 / 观看</span>
            <strong>${fmtCount(totals.views)}</strong>
            <small>仅计入公开发布状态作品</small>
          </div>
          <div class="mt-kpi-card">
            <span>累计赞藏评转互动</span>
            <strong>${fmtCount(totals.interactions)}</strong>
            <small>${fmtCount(totals.likes)} 赞 · ${fmtCount(totals.favorites)} 藏 · ${fmtCount(totals.comments)} 评</small>
          </div>
          <div class="mt-kpi-card">
            <span>小红书点击率 / 均看中位数</span>
            <strong>${totals.xhsMedianCtr != null ? `${totals.xhsMedianCtr}%` : '–'}</strong>
            <small>${totals.xhsCtrCount || 0} 篇含 CTR · 均看中位数 ${fmtDuration(totals.xhsMedianWatchSec)}</small>
          </div>
        </div>

        <div class="mt-goal-strip">
          <div class="mt-goal-box">
            <div class="mt-goal-top">
              <strong>小红书 30 天实验 · 净增 ${goal.deltaTarget || 500} 粉挑战</strong>
              <span class="mt-goal-num">${fmtCount(goal.current)} / ${fmtCount(goal.target)} 粉</span>
            </div>
            <div class="mt-goal-bar"><i style="width:${Math.min(100, Math.max(4, Number(goal.pct) || 0))}%"></i></div>
            <div class="mt-goal-meta">
              <span>周期：${esc(goal.startDay || '')} → ${esc(goal.endDay || '')}</span>
              <span>起点：<b>${fmtCount(goal.baseline)}</b></span>
              <span>当前净增：<b>+${goal.gained || 0}</b>（${goal.pct || 0}%）</span>
              <span>剩余：<b>${goal.daysLeft || 0} 天</b></span>
            </div>
          </div>
          <div class="mt-gap-box">
            <div class="mt-goal-top">
              <strong>发布节律与防限流监控</strong>
              <span class="mt-gap-status">${gap.safeNow !== false ? '● 当前处于安全发布窗口' : '● 建议等待间隔满 18h'}</span>
            </div>
            <div class="mt-goal-meta">
              <span>最近小红书发布：<b>${esc(gap.lastPublishedDay || '–')}</b>《${esc(gap.lastTitle || '最新作品')}》</span>
              <span>距上条已过：<b>${gap.hoursSinceLast || 0} 小时</b></span>
              <span>纪律：${esc(gap.rule || '相邻两条间隔 ≥ 18–24 小时')}</span>
            </div>
          </div>
        </div>

        <div class="mt-subtabs" role="tablist" aria-label="麦田系统视图切换">
          <button type="button" class="mt-subtab is-active" role="tab" aria-selected="true" data-mt-tab="overview">五平台总览与合集复盘</button>
          <button type="button" class="mt-subtab" role="tab" aria-selected="false" data-mt-tab="pipeline">制作管线看板（${totals.pipelineTotal || 0} 期 + ${totals.backlogCount || 0} 储备）</button>
          <button type="button" class="mt-subtab" role="tab" aria-selected="false" data-mt-tab="calendar">发布月历与五平台对账矩阵</button>
          <button type="button" class="mt-subtab" role="tab" aria-selected="false" data-mt-tab="works">全量公开作品明细（${works.length} 条）</button>
        </div>

        <!-- Sub-panel A: Overview & Series Horizontal Review -->
        <div data-mt-panel="overview">
          <div class="cs-subblock">
            <div class="mt-plat-grid">
              ${platforms
                .map(
                  (p) => `
                <button type="button" class="mt-plat-card" data-mt-jump-plat="${esc(p.id)}" title="点击筛选查看 ${esc(p.name)} 全部公开作品">
                  <div class="mt-pc-head">
                    <strong>${esc(p.name)}</strong>
                    <span>${esc(p.badge)}</span>
                  </div>
                  <div class="mt-pc-views">
                    <b>${fmtCount(p.views)}</b>
                    <small>${p.works} 条已发作品 · 累计播放</small>
                  </div>
                  ${renderFollowerSparkSvg(p.followerPoints)}
                  <div class="mt-pc-foot">
                    <span>${fmtCount(p.likes)} 赞 · ${fmtCount(p.favorites)} 藏</span>
                    <span>${p.followers ? `${fmtCount(p.followers)} 粉` : '公开作品'}</span>
                  </div>
                </button>`
                )
                .join('')}
            </div>

            <div class="cs-subhead" style="margin-top:10px">
              <div>
                <h3>内容系列横向复盘 PK（点击任一合集穿透查看明细）</h3>
                <p>按麦田合集口径聚合五平台实发表现；小红书曝光、封面点击率（CTR）与人均观看取中位数以排除极值干扰。</p>
              </div>
            </div>
            <div class="mt-table-wrap">
              <table class="mt-table">
                <thead>
                  <tr>
                    <th>内容系列 / 合集</th>
                    <th class="is-num">已发条数</th>
                    <th class="is-num">累计播放</th>
                    <th class="is-num">篇均播放</th>
                    <th class="is-num">综合互动率</th>
                    <th class="is-num">小红书篇均曝光</th>
                    <th class="is-num">小红书 CTR 中位数</th>
                    <th class="is-num">均看时长中位数</th>
                  </tr>
                </thead>
                <tbody>
                  ${seriesReview
                    .map(
                      (sr) => `
                    <tr class="mt-click-row" data-mt-jump-series="${esc(sr.series)}" title="点击查看「${esc(sr.series)}」全部作品">
                      <td><strong>${esc(sr.series)}</strong> ${sr.isCore ? '<span class="mt-series-pill">核心合集</span>' : ''}</td>
                      <td class="is-num">${sr.works}</td>
                      <td class="is-num"><b>${sr.views.toLocaleString('en-US')}</b></td>
                      <td class="is-num">${sr.avgViews.toLocaleString('en-US')}</td>
                      <td class="is-num">${sr.interactionRate}%</td>
                      <td class="is-num">${sr.xhsAvgImpressions != null ? sr.xhsAvgImpressions.toLocaleString('en-US') : '–'}</td>
                      <td class="is-num">${sr.xhsMedianCtr != null ? `${sr.xhsMedianCtr}% (${sr.xhsCtrCount}篇)` : '–'}</td>
                      <td class="is-num">${sr.xhsMedianWatchSec != null ? fmtDuration(sr.xhsMedianWatchSec) : '–'}</td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Sub-panel B: Content Production Pipeline Kanban & Backlog -->
        <div data-mt-panel="pipeline" hidden>
          <div class="cs-subblock">
            <div class="mt-toolbar">
              <div class="mt-pill-row" role="group" aria-label="按系列筛选制作管线">
                <button type="button" class="cs-pill is-on" data-pipe-series="all">全部管线 (${(pipeline.items || []).length})</button>
                ${pipeSeriesList
                  .map((s) => `<button type="button" class="cs-pill" data-pipe-series="${esc(s)}">${esc(s)}</button>`)
                  .join('')}
              </div>
              <div class="mt-pill-row" role="group" aria-label="切换管线视图">
                <button type="button" class="cs-pill is-on" data-pipe-view="kanban">六阶看板</button>
                <button type="button" class="cs-pill" data-pipe-view="table">台账表格</button>
              </div>
            </div>

            <div class="mt-kanban" id="mt-pipe-kanban">
              ${(pipeline.stages || [])
                .map((st) => {
                  const colItems = (pipeline.items || []).filter((it) => it.stage === st.id);
                  return `
                <div class="mt-kcol" data-pipe-col="${esc(st.id)}">
                  <div class="mt-kcol-head">
                    <span>${esc(st.label)}</span>
                    <b data-pipe-col-count>${colItems.length}</b>
                  </div>
                  <div class="mt-kcol-list">
                    ${colItems
                      .map(
                        (it) => `
                      <article class="mt-kcard" data-pipe-card data-series="${esc(it.series)}">
                        <div class="mt-kcard-top">
                          <span class="mt-series-pill">${esc(it.series)}</span>
                          <span>${esc(it.code)}${it.pubCount ? ` · 已发 ${it.pubCount}/${it.taskTotal}` : ''}</span>
                        </div>
                        <strong>${esc(it.title)}</strong>
                        <p>${esc(it.summary)}</p>
                      </article>`
                      )
                      .join('')}
                    <div class="mt-kcol-empty" ${colItems.length ? 'hidden' : ''}>当前筛选下暂无条目</div>
                  </div>
                </div>`;
                })
                .join('')}
            </div>

            <div class="mt-table-wrap" id="mt-pipe-table" hidden>
              <table class="mt-table">
                <thead>
                  <tr>
                    <th>当前阶段</th>
                    <th>系列归属</th>
                    <th>期号</th>
                    <th>选题 / 工程标题</th>
                    <th>制作与成片进展摘要</th>
                  </tr>
                </thead>
                <tbody>
                  ${(pipeline.items || [])
                    .map(
                      (it) => `
                    <tr data-pipe-row data-series="${esc(it.series)}">
                      <td><span class="mt-ep-badge ${it.stage === 'published' ? 'is-ep' : ''}">${esc(it.stageLabel)}</span></td>
                      <td><span class="mt-series-pill">${esc(it.series)}</span></td>
                      <td>${esc(it.code)}</td>
                      <td><strong>${esc(it.title)}</strong></td>
                      <td>${esc(it.summary)}</td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>

            ${
              (pipeline.backlog || []).length
                ? `
            <details class="mt-backlog-details">
              <summary>展开高潜选题储备池（${pipeline.backlog.length} 条：认知层 C1–C5 · 实操层 P1–P6 · 科普层 S1–S4）</summary>
              <div class="mt-backlog-grid">
                ${pipeline.backlog
                  .map(
                    (b) => `
                  <article class="mt-backlog-card">
                    <div class="mt-kcard-top">
                      <span class="mt-ep-badge is-ep">${esc(b.code)} · ${esc(b.layer)}</span>
                      <span>${esc(b.effort)}</span>
                    </div>
                    <strong>${esc(b.title)}</strong>
                    <p>${esc(b.takeaway)}</p>
                  </article>`
                  )
                  .join('')}
              </div>
            </details>`
                : ''
            }
          </div>
        </div>

        <!-- Sub-panel C: Publishing Calendar & 5-Platform Reconciliation Matrix -->
        <div data-mt-panel="calendar" hidden>
          <div class="cs-subblock">
            <div class="mt-toolbar">
              <div class="mt-pill-row">
                <button type="button" class="cs-pill is-on" data-cal-sub="month">发布月历与单日五平台明细</button>
                <button type="button" class="cs-pill" data-cal-sub="matrix">15 期跨平台单期分发对账矩阵</button>
              </div>
            </div>

            <div class="mt-cal-layout" id="mt-cal-month-wrap">
              <div class="mt-cal-box">
                <div class="mt-cal-nav">
                  <button type="button" class="cs-btn-ghost" id="mt-cal-prev">‹ 上一月</button>
                  <strong id="mt-cal-label">发布月历</strong>
                  <button type="button" class="cs-btn-ghost" id="mt-cal-next">下一月 ›</button>
                </div>
                <div class="mt-cal-weekdays">
                  <span>周一</span><span>周二</span><span>周三</span><span>周四</span><span>周五</span><span>周六</span><span>周日</span>
                </div>
                <div class="mt-cal-grid" id="mt-cal-grid"></div>
              </div>
              <aside class="mt-cal-detail" id="mt-cal-day-detail" aria-live="polite"></aside>
            </div>

            <div class="mt-table-wrap" id="mt-cal-matrix-wrap" hidden>
              <table class="mt-table">
                <thead>
                  <tr>
                    <th>发布日期</th>
                    <th>工程作品</th>
                    <th>画幅 / 时长</th>
                    <th>小红书</th>
                    <th>抖音</th>
                    <th>YouTube</th>
                    <th>B站</th>
                    <th>X</th>
                    <th class="is-num">跨平台总播放</th>
                  </tr>
                </thead>
                <tbody>
                  ${episodesMatrix
                    .map((ep) => {
                      const byPlat = Object.fromEntries((ep.platforms || []).map((p) => [p.platform, p]));
                      const cell = (pid) => {
                        const item = byPlat[pid];
                        if (!item) return '<td class="is-num" style="color:var(--ink-muted)">–</td>';
                        return `<td class="is-num"><a class="mt-plat-chip" href="${esc(item.url)}" target="_blank" rel="noopener">✓ ${item.views > 0 ? item.views.toLocaleString('en-US') : '已发'}</a></td>`;
                      };
                      return `
                    <tr>
                      <td class="is-date">${esc(ep.publishDate)}</td>
                      <td><span class="mt-ep-badge is-ep">${esc(ep.code)}</span> <strong>${esc(ep.title)}</strong></td>
                      <td>${esc(ep.ratio || '16:9')} · ${esc(fmtDuration(ep.durationSec))}</td>
                      ${cell('xhs')}
                      ${cell('douyin')}
                      ${cell('youtube')}
                      ${cell('bilibili')}
                      ${cell('x')}
                      <td class="is-num"><b>${ep.totalViews.toLocaleString('en-US')}</b></td>
                    </tr>`;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Sub-panel D: All 167 Public Works Explorer -->
        <div data-mt-panel="works" hidden>
          <div class="cs-subblock">
            <div class="mt-filter-bar">
              <div class="mt-pill-row" role="group" aria-label="按平台筛选作品">
                <button type="button" class="cs-pill is-on" data-wk-plat="all">全部 (${works.length})</button>
                ${platforms
                  .map((p) => `<button type="button" class="cs-pill" data-wk-plat="${esc(p.id)}">${esc(p.name)} (${p.works})</button>`)
                  .join('')}
              </div>
              <div class="mt-inputs-row">
                <select id="mt-wk-series" aria-label="按内容系列筛选">
                  <option value="all">全部系列合集</option>
                  ${seriesNames.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join('')}
                </select>
                <select id="mt-wk-sort" aria-label="排序口径">
                  <option value="views">按播放 / 观看量</option>
                  <option value="date">按最新发布日期</option>
                  <option value="favorites">按收藏量</option>
                  <option value="likes">按点赞量</option>
                  <option value="impressions">按小红书曝光量</option>
                  <option value="ctr">按封面点击率 CTR</option>
                  <option value="newFollowers">按单篇涨粉数</option>
                </select>
                <input type="search" id="mt-wk-query" placeholder="搜索作品标题…" aria-label="搜索作品标题" />
              </div>
            </div>

            <div class="mt-table-wrap">
              <table class="mt-table">
                <thead>
                  <tr>
                    <th>平台</th>
                    <th>归属系列</th>
                    <th>公开发布标题与看板指标（点击直达原帖）</th>
                    <th class="is-num">播放 / 观看</th>
                    <th class="is-num">点赞</th>
                    <th class="is-num">收藏</th>
                    <th>发布日期</th>
                  </tr>
                </thead>
                <tbody id="mt-wk-tbody">
                  ${works
                    .slice(0, 25)
                    .map(
                      (w) => `
                    <tr>
                      <td><span class="mt-plat-badge is-${esc(w.platform)}">${esc(platNameMap[w.platform] || w.platform)}</span></td>
                      <td><span class="mt-series-pill">${esc(w.series)}</span></td>
                      <td class="mt-title-td"><a href="${esc(w.url)}" target="_blank" rel="noopener">${esc(w.title)} ↗</a></td>
                      <td class="is-num"><b>${w.views.toLocaleString('en-US')}</b></td>
                      <td class="is-num">${w.likes.toLocaleString('en-US')}</td>
                      <td class="is-num">${w.favorites.toLocaleString('en-US')}</td>
                      <td class="is-date">${esc(w.date)}</td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>

            <div class="mt-pager">
              <span id="mt-wk-count">共 ${works.length} 条公开作品</span>
              <div class="mt-pill-row">
                <button type="button" class="cs-btn-ghost" id="mt-wk-prev">上一页</button>
                <span id="mt-wk-page">第 1 页</span>
                <button type="button" class="cs-btn-ghost" id="mt-wk-next">下一页</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== WORKSPACE 02 · PERSONAL BRAND VISUAL ASSET VAULT ==================== -->
      <section class="cs-section" id="brand-assets">
        <div class="cs-sec-head">
          <div>
            <span class="cs-kicker">02 · Personal Brand Visual Asset Vault</span>
            <h2>个人品牌视觉资产库 · 定版音画规范、字标、流动底板与角标生成器</h2>
            <p>固化「Eric的AI进化论」全套视觉识别与成片门禁：双画幅与响度硬指标、16 枚官方纯矢量字标、60fps 连续时钟流动刊头底板、透明合集角标在线生成器、三种判断便签及 13 枚手绘毛边标注。</p>
          </div>
        </div>

        <!-- 2A. 4 Production & Audio Hard Specs -->
        <div class="cs-specs-grid">
          ${(va.specs || [])
            .map(
              (sp) => `
            <article class="cs-spec-card">
              <span class="cs-kicker">${esc(sp.category)}</span>
              <h4>${esc(sp.title)}</h4>
              <ul class="cs-token-list">
                ${(sp.tokens || []).map((tk) => `<li>${esc(tk)}</li>`).join('')}
              </ul>
              <p>${esc(sp.note)}</p>
            </article>`
            )
            .join('')}
        </div>

        <!-- 2B. 16 Official Wordmark SVGs -->
        <div class="cs-subblock">
          <div class="cs-subhead">
            <div>
              <h3>官方个人字标库（4 款字形 × 4 套深浅底色系 = 16 枚纯矢量 SVG）</h3>
              <p>切换右上色系可在真实深浅底色上预览，支持一键复制 SVG 源码或下载独立矢量文件。</p>
            </div>
            <div class="mt-pill-row" role="group" aria-label="切换字标配色">
              ${(va.wordmarkPalettes || [])
                .map(
                  (pal, idx) => `
                <button type="button" class="cs-pill${idx === 0 ? ' is-on' : ''}" data-wm-palette="${esc(pal.id)}" data-wm-bg="${esc(pal.bg)}" data-wm-surface="${esc(pal.surface)}">
                  ${esc(pal.name)}（${pal.surface === 'dark' ? '深底' : '浅底'}）
                </button>`
                )
                .join('')}
            </div>
          </div>

          <div class="cs-wm-grid">
            ${(va.wordmarks || [])
              .map((wm) => {
                const v0 = wm.variants?.[defaultPalette.id] || {};
                return `
              <article class="cs-wm-card" data-wm-card="${esc(wm.id)}">
                <div class="cs-wm-stage" style="background:${esc(defaultPalette.bg)}">${v0.inlineSvg || ''}</div>
                <div class="cs-wm-meta">
                  <strong>${esc(wm.name)}</strong>
                  <p>${esc(wm.usage)}</p>
                </div>
                <div class="cs-wm-actions">
                  <button type="button" class="cs-btn-ghost" data-wm-copy="${esc(wm.id)}">复制 SVG</button>
                  <button type="button" class="cs-btn-primary" data-wm-download="${esc(wm.id)}">下载 .svg</button>
                </div>
              </article>`;
              })
              .join('')}
          </div>
        </div>

        <!-- 2C. Live Flowing Backplate Studio + Live Transparent Collection Badge Generator -->
        <div class="cs-workbench-2col">
          <div class="cs-wb-card">
            <div class="cs-subhead">
              <div>
                <span class="cs-kicker">StudioBlackboard · 60fps 实时底板</span>
                <h3>流动刊头水印底板预览台（B 石墨压纹 / A 暖砂柔光）</h3>
                <p>底层采用单一连续时钟驱动斜向全名刊头，前景切镜时背景不断帧、不跳位。</p>
              </div>
            </div>
            <div class="mt-toolbar">
              <div class="mt-pill-row">
                <button type="button" class="cs-pill is-on" data-board-tone="graphite">B 石墨压纹（主力）</button>
                <button type="button" class="cs-pill" data-board-tone="sand">A 暖砂柔光</button>
              </div>
              <div class="mt-pill-row">
                <button type="button" class="cs-pill is-on" data-board-ratio="16:9">横屏 16:9</button>
                <button type="button" class="cs-pill" data-board-ratio="3:4">竖屏 3:4</button>
              </div>
            </div>
            <div class="cs-board-stage">
              <canvas id="cs-board-canvas" width="960" height="540" aria-label="频道流动刊头底板实时预览"></canvas>
            </div>
            <div class="mt-toolbar">
              <button type="button" class="cs-btn-ghost" id="cs-board-toggle">暂停流动</button>
              <button type="button" class="cs-btn-primary" id="cs-board-export">导出当前原尺寸底板 PNG</button>
            </div>
          </div>

          <div class="cs-wb-card">
            <div class="cs-subhead">
              <div>
                <span class="cs-kicker">EricCollectionBadge · 封面定版组件</span>
                <h3>透明合集角标实时生成器（竖 3:4 / 横 4:3）</h3>
                <p>胶囊与集号共用基线，右上留白不重复放签名；一键导出原尺寸透明整层直接叠上封面底稿。</p>
              </div>
            </div>
            <div class="mt-pill-row">
              <button type="button" class="cs-pill" data-badge-preset="AI 产品经理实战">AI 产品经理实战</button>
              <button type="button" class="cs-pill" data-badge-preset="AI 认知篇">AI 认知篇</button>
              <button type="button" class="cs-pill" data-badge-preset="AI 实操篇">AI 实操篇</button>
              <button type="button" class="cs-pill" data-badge-preset="AI 科普篇">AI 科普篇</button>
            </div>
            <div class="cs-badge-form">
              <label>合集名称<input type="text" id="cs-badge-series" value="AI 产品经理实战" maxlength="16" /></label>
              <label>期号 / 集号（如 01 或 2-1）<input type="text" id="cs-badge-num" value="01" maxlength="6" /></label>
              <label>单位
                <select id="cs-badge-unit">
                  <option value="集">集（第 XX 集）</option>
                  <option value="期">期（第 XX 期）</option>
                </select>
              </label>
              <label>封面母版画幅
                <select id="cs-badge-format">
                  <option value="3:4">竖版 3:4（1080 × 1440）</option>
                  <option value="4:3">横版 4:3（1440 × 1080）</option>
                </select>
              </label>
            </div>
            <div class="cs-badge-checks">
              <label><input type="checkbox" id="cs-badge-light" /> 浅底封面用（深墨胶囊配浅字）</label>
              <label><input type="checkbox" id="cs-badge-safe" /> 开启竖版 6:7 信息流上下裁切保护</label>
            </div>
            <div class="cs-badge-surface" id="cs-badge-surface">
              <canvas id="cs-badge-preview-canvas" aria-label="合集角标局部预览"></canvas>
            </div>
            <p class="cs-badge-hint" id="cs-badge-hint" role="status"></p>
            <div>
              <button type="button" class="cs-btn-primary" id="cs-badge-download">下载全画幅透明整层 PNG</button>
            </div>
          </div>
        </div>

        <!-- 2D. 3 Judgment Sticky Notes & 3 Evidence Layouts -->
        <div class="cs-notes-evidence-grid">
          <div class="cs-wb-card">
            <div class="cs-subhead">
              <div>
                <h3>三种个人判断便签（自带 10 号手写落款 · 严格区分引用原话）</h3>
                <p>他人原话走气泡或截图取证；创作者本人的拍板判断统一落便签，且片内常驻角标此时自动退场。</p>
              </div>
            </div>
            <div class="cs-sticky-trio">
              <article class="cs-sticky-note is-yellow">
                <small>01 · 折角黄纸便签</small>
                <strong>核对少于临界值才真省时，别只算生成那一刻。</strong>
                <div class="cs-sticky-sign">${scriptSvgInline}</div>
              </article>
              <article class="cs-sticky-note is-lined">
                <small>02 · 胶带横线纸</small>
                <strong>看到了消息 ≠ 接下了任务，先核对说话人原话。</strong>
                <div class="cs-sticky-sign">${scriptSvgInline}</div>
              </article>
              <article class="cs-sticky-note is-grid">
                <small>03 · 回形针方格纸</small>
                <strong>同样九成正确率，发项目群比自己备忘代价高十倍。</strong>
                <div class="cs-sticky-sign">${scriptSvgInline}</div>
              </article>
            </div>
          </div>

          <div class="cs-wb-card">
            <div class="cs-subhead">
              <div>
                <h3>实录与外部证据三版式</h3>
                <p>关键证据句前后留白，禁止叠加叮咚提示音干扰观众读字。</p>
              </div>
            </div>
            <div class="cs-evidence-trio">
              <div class="cs-ev-item">
                <strong>大窗留境（保留软件顶栏与上下文）</strong>
                <span>让观众一眼认出真实操作环境与出处，证明不是事后补画的假示意图。</span>
              </div>
              <div class="cs-ev-item">
                <strong>满屏精读（推近锁定限制词与数字）</strong>
                <span>读合同条款、通知豁免条件或报错行时直推满屏，真人圆窗主动让位。</span>
              </div>
              <div class="cs-ev-item">
                <strong>同段混合（先认环境 → 顺滑推近 → 拉回结论）</strong>
                <span>同一镜头内完成定位与核验，配合陶橙细笔圈出决定结论翻转的那几个字。</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 2E. 13 Hand-Drawn Rough-Ink Vector Marks -->
        <div class="cs-subblock">
          <div class="cs-subhead">
            <div>
              <h3>工作室手绘毛边标注矢量零件库（${(va.marks || []).length} 枚独立 SVG）</h3>
              <p>全部经过独立滤镜命名空间隔离，可直接叠在录屏证据、字幕关键词或板书重点上。</p>
            </div>
          </div>
          <div class="cs-marks-grid">
            ${(va.marks || [])
              .map(
                (mk) => `
              <article class="cs-mark-card">
                <div class="cs-mark-stage">${mk.inlineSvg}</div>
                <div class="cs-mark-meta">
                  <strong>${esc(mk.code)} · ${esc(mk.name)}</strong>
                  <small>${esc(mk.usage)}</small>
                </div>
                <div class="cs-wm-actions">
                  <button type="button" class="cs-btn-ghost" data-mark-copy="${esc(mk.id)}">复制</button>
                  <button type="button" class="cs-btn-ghost" data-mark-download="${esc(mk.id)}">下载</button>
                </div>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- ==================== WORKSPACE 03 · PRODUCT BLACKBOARD & EVENT EXPRESSION LAB ==================== -->
      <section class="cs-section" id="expression-lab">
        <div class="cs-sec-head">
          <div>
            <span class="cs-kicker">03 · Interactive Blackboard &amp; Event Expression Lab</span>
            <h2>产品板书与事件表达组件库（1920×1080 实时交互推演）</h2>
            <p>黑字读题、藏青讲关系、陶橙标出改变判断的地方。每套组件固定「常见直觉误判 → 原位保留不变量 → 只换一个条件」，支持实时切换回应、拖动复核滑块找临界点、导出 1080p 复习图与透明手绘零件。</p>
          </div>
        </div>

        <div class="cs-expr-tabs" id="cs-expr-tabs" role="tablist" aria-label="切换事件图解与板书组件">
          <button type="button" class="cs-pill is-active" role="tab" aria-selected="true" data-expr-tab="proof">01 · 核对原话（一句收到算答应吗）</button>
          <button type="button" class="cs-pill" role="tab" aria-selected="false" data-expr-tab="reason">02 · 算清总时间（可调复核分界点）</button>
          <button type="button" class="cs-pill" role="tab" aria-selected="false" data-expr-tab="access">03 · 找出门槛（把放弃的人画回来）</button>
          <button type="button" class="cs-pill" role="tab" aria-selected="false" data-expr-tab="errors">04 · 区分两种错（90%正确率现场差异）</button>
          <button type="button" class="cs-pill" role="tab" aria-selected="false" data-expr-tab="gate">05 · 决定谁确认（动作生效前停一下）</button>
          <button type="button" class="cs-pill" role="tab" aria-selected="false" data-expr-tab="atlas">06 · 13 枚手绘板书图标 &amp; 6 种图例导出</button>
        </div>

        <div class="cs-expr-stage-shell" id="cs-expr-stage" aria-live="polite"></div>
        <div id="cs-expr-teaching"></div>
      </section>

      <!-- ==================== WORKSPACE 04 · 43 REUSABLE MOTION COMPONENTS & 14 SPOKEN-SHOT RULES ==================== -->
      <section class="cs-section" id="motion-components">
        <div class="cs-sec-head">
          <div>
            <span class="cs-kicker">04 · 60fps Reusable Motion Studio &amp; Shot Packaging</span>
            <h2>可复用口播动效工坊（${va.motionComponentsCount || 43} 套实时 Canvas 组件）与口播选镜库</h2>
            <p>内置 Claude CLI 打字机、微信 2D 视频气泡、手绘尺子进度条、屏摄鱼眼推镜、黑胶播控、快捷键帽与图形转场等 43 套源码级动效。右侧改字改色即时生效，支持一键导出零依赖独立 HTML、透明通道 PNG 或复制调用参数给 Agent。</p>
          </div>
        </div>

        <div class="cs-vibe-studio">
          <div class="cs-vibe-stage-col">
            <canvas id="cs-vibe-canvas" width="1920" height="1080" aria-label="可复用口播动效实时舞台"></canvas>
            <div class="cs-vibe-controls">
              <button type="button" class="cs-vibe-dark-btn" id="cs-vibe-play">暂停</button>
              <button type="button" class="cs-vibe-dark-btn" id="cs-vibe-replay">重播</button>
              <input type="range" id="cs-vibe-scrub" min="0" max="6" step="0.01" value="0" aria-label="动效时间轴" />
              <code id="cs-vibe-clock">0.00 / 6.00s</code>
              <button type="button" class="cs-vibe-dark-btn" id="cs-vibe-rate" title="切换播放倍速">1.0×</button>
            </div>
            <div class="cs-vibe-subbar">
              <div class="mt-pill-row" role="group" aria-label="切换预览底板">
                <button type="button" class="cs-vibe-dark-btn is-on" data-vibe-bg="preview">透明衬底</button>
                <button type="button" class="cs-vibe-dark-btn" data-vibe-bg="checker">透明棋盘格</button>
                <button type="button" class="cs-vibe-dark-btn" data-vibe-bg="paper">暖纸浅底</button>
                <button type="button" class="cs-vibe-dark-btn" data-vibe-bg="dark">暗场深底</button>
                <button type="button" class="cs-vibe-dark-btn" data-vibe-bg="board">频道石墨黑板</button>
              </div>
              <div class="mt-pill-row">
                <button type="button" class="cs-vibe-dark-btn" id="cs-vibe-png">导出当前帧 PNG</button>
                <button type="button" class="cs-vibe-dark-btn" id="cs-vibe-html">下载独立 HTML</button>
                <button type="button" class="cs-vibe-dark-btn is-on" id="cs-vibe-agent">复制参数给 Agent</button>
              </div>
            </div>
          </div>

          <aside class="cs-vibe-inspector">
            <div>
              <span class="cs-kicker" id="cs-vibe-code">VM-01</span>
              <div class="cs-ls-side-top">
                <h3 id="cs-vibe-title">Claude CLI 提示词打字机</h3>
                <button type="button" class="cs-link-btn" id="cs-vibe-reset">还原默认</button>
              </div>
              <p id="cs-vibe-summary"></p>
              <p id="cs-vibe-use" style="margin-top:4px;font-weight:600;color:var(--ink-primary)"></p>
            </div>

            <label class="cs-vibe-upload" id="cs-vibe-img-box" hidden>
              <span id="cs-vibe-img-hint">点击上传本地截图嵌入动效预览</span>
              <input type="file" id="cs-vibe-img-input" accept="image/png,image/jpeg,image/webp" />
              <button type="button" class="cs-link-btn" id="cs-vibe-img-clear" hidden>清除</button>
            </label>

            <div class="cs-vibe-fields" id="cs-vibe-fields"></div>
          </aside>
        </div>

        <div class="cs-subblock">
          <div class="mt-filter-bar">
            <div class="mt-pill-row" role="group" aria-label="按动效分类筛选">
              <button type="button" class="cs-pill is-on" data-vibe-cat="all">全部组件 (${va.motionComponentsCount || 43})</button>
              <button type="button" class="cs-pill" data-vibe-cat="vibe-motion">Vibe-Motion 精修 (17)</button>
              <button type="button" class="cs-pill" data-vibe-cat="widget">口播悬浮挂件 (11)</button>
              <button type="button" class="cs-pill" data-vibe-cat="cli">终端与 Agent 操作 (8)</button>
              <button type="button" class="cs-pill" data-vibe-cat="studio">频道片头片尾 (4)</button>
              <button type="button" class="cs-pill" data-vibe-cat="transition">图形转场 (3)</button>
            </div>
            <div class="mt-inputs-row">
              <span id="cs-vibe-count" style="font-size:12.5px;color:var(--ink-muted)"></span>
              <input type="search" id="cs-vibe-search" placeholder="搜动效名、微信、打字机、鱼眼、转场…" aria-label="搜索动效组件" />
            </div>
          </div>

          <div class="cs-vibe-wall" id="cs-vibe-wall"></div>
        </div>

        <!-- 4B. 14 Spoken-Shot Packaging Rules -->
        <div class="cs-subblock" style="padding-top:10px;border-top:1px solid var(--border-subtle)">
          <div class="cs-subhead">
            <div>
              <h3>口播选镜与包装调用边界索引（${(va.shotComponents || []).length} 类标准镜头）</h3>
              <p>原画足够清楚时保留原画；需要交代软件环境、核对原话或推演数字时按职责调用对应镜头。</p>
            </div>
            <div class="mt-pill-row" role="group" aria-label="按选镜职责筛选">
              ${shotGroups
                .map(
                  (g, idx) =>
                    `<button type="button" class="cs-pill${idx === 0 ? ' is-on' : ''}" data-shot-group="${esc(g)}">${esc(g === 'all' ? '全部镜头' : g)}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="cs-shot-grid" id="shot-comp-grid">
            ${(va.shotComponents || [])
              .map((sc) => {
                const copyText = `调用口播包装镜头 [${sc.group} · ${sc.label}]（建议时长 ${sc.durationSec}s）：\n- 选镜目的：${sc.reason}\n- 节拍推进：${(sc.beats || []).join(' → ')}\n- 使用边界：${sc.avoid || '按真实口播重排时间点，声峰避让人声'}`;
                return `
              <article class="cs-shot-card" data-shot-item="${esc(sc.group)}">
                <div class="cs-shot-top">
                  <span class="mt-ep-badge is-ep">${esc(sc.group)}</span>
                  <strong>${esc(sc.label)}</strong>
                  <small style="color:var(--ink-muted)">${esc(sc.durationSec)}s</small>
                </div>
                <p>${esc(sc.reason)}</p>
                ${
                  (sc.beats || []).length
                    ? `<div class="cs-shot-beats">${sc.beats.map((b) => `<span>${esc(b)}</span>`).join('<i>→</i>')}</div>`
                    : ''
                }
                ${sc.avoid ? `<p style="font-size:11.5px;color:var(--ink-muted)">边界：${esc(sc.avoid)}</p>` : ''}
                <div>
                  <button type="button" class="cs-btn-ghost" data-copy="${esc(copyText)}">复制选镜规范</button>
                </div>
              </article>`;
              })
              .join('')}
          </div>
        </div>
      </section>

      <script type="application/json" id="creator-page-payload">${JSON.stringify(pagePayload).replace(/<\//g, '<\\/')}</script>
    </div>
  `;

  return renderShell({
    data,
    pageTitle: '创作系统 · 麦田数据中台与视觉表达资产库',
    activeNav: 'creator',
    headExtra,
    bodyHtml,
  });
}

/* ============================================================================
   6. GLOBAL SOCIAL SHARE CARD GENERATOR MODAL (3:4 Xiaohongshu / 16:9 X)
   ============================================================================ */
export function renderShareCardModal() {
  return `
  <div class="modal-backdrop" id="share-card-modal" hidden>
    <div class="layered-modal-shell wide" role="dialog" aria-modal="true" aria-labelledby="share-modal-heading">
      <div class="layered-modal-inner">
        <div class="modal-top">
          <span class="mini-pill-badge"><span class="dot-orange"></span> Visual Card Studio · 3:4 小红书 / 16:9 分享卡生成台</span>
          <button type="button" class="modal-close" data-close-modal aria-label="Close">✕</button>
        </div>
        <h2 id="share-modal-heading">把一条好判断直接变成可发帖的高清配图</h2>
        <div class="share-studio-grid">
          <div class="ss-controls">
            <div class="ss-row-inline">
              <div class="seg-group" role="group" aria-label="画幅比例">
                <button type="button" class="seg-btn is-active" data-sc-ratio="3:4">3:4 小红书竖版</button>
                <button type="button" class="seg-btn" data-sc-ratio="16:9">16:9 X / 视频横版</button>
              </div>
              <div class="seg-group" role="group" aria-label="视觉主题">
                <button type="button" class="seg-btn is-active" data-sc-theme="paper">纸感白板</button>
                <button type="button" class="seg-btn" data-sc-theme="obsidian">曜石黑金</button>
                <button type="button" class="seg-btn" data-sc-theme="cobalt">深海钴蓝</button>
              </div>
            </div>
            <label class="ss-field"><span>顶部眉标</span><input type="text" id="sc-kicker" value="ORBIT AMMUNITION DEPOT · 当时判断" /></label>
            <label class="ss-field"><span>主标题</span><input type="text" id="sc-title" value="下一次动手时，这条经验能帮上什么忙？" /></label>
            <label class="ss-field"><span>核心正文摘要</span><textarea id="sc-body" rows="4">把踩过的坑、筛出来的精品和给 AI 的纯文本指令收进同一座弹药库，人和 Agent 随时都能直接调用。</textarea></label>
            <label class="ss-field"><span>底部标签</span><input type="text" id="sc-tags" value="#AI工作流 #第二大脑 #实战弹药库" /></label>
            <button type="button" class="solid-pill-btn full-w" id="sc-download-btn">${renderActionSvg('download')}<span>下载高清 PNG 配图</span></button>
          </div>
          <div class="ss-preview-wrap">
            <canvas id="share-card-canvas" width="720" height="960"></canvas>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

/* ============================================================================
   7. CLIENT DATA PAYLOAD BUILDER (Injected into window.__DEPOT_DATA__)
   ============================================================================ */
export function buildDepotClientPayload(data) {
  const skillsMap = {};
  for (const sk of data.skills || []) {
    skillsMap[sk.slug] = {
      name: sk.name,
      filename: sk.filename,
      plainPrompt: sk.plainPrompt,
    };
  }
  return {
    brandName: `${data.site.brandName} · ${data.site.brandSub}`,
    contexts: {
      design: renderRoleContextTxt(data, 'design'),
      creator: renderRoleContextTxt(data, 'creator'),
      'video-refs': renderRoleContextTxt(data, 'video-refs'),
      skills: renderRoleContextTxt(data, 'skills'),
    },
    skills: skillsMap,
    signals: data.depot?.signals || [],
    creator: { voiceDna: data.depot?.creator?.voiceDna || {} },
    videoRefs: data.depot?.videoRefs || [],
    videoRefIntakePrompt: VIDEO_REF_INTAKE_PROMPT,
  };
}
