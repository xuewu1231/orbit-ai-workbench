import { renderActionSvg, renderKindSvg } from './icons.mjs';

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const VIDEO_REF_INTAKE_PROMPT = `请把我发给你的这条爆款视频（链接、录屏或 3–4 张关键帧截图）按 Orbit 工作台「动态视频语言视觉参考库」标准逆向拆解，并直接输出可写入 content/depot/video-refs.json 的标准 JSON 对象（只拆视听语言骨架、构图、动效、特效克制与节拍语法，绝不抄袭原片选题与文案）：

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
  const lines = [];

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
      lines.push('【一、去 AI 塑料感六条硬护栏】');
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
      lines.push('【三、前后反差自检】');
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
    const creator = depot.creator || {};
    const dna = creator.voiceDna || {};
    const videoRefs = depot.videoRefs || [];
    lines.push(`${site.brandName} · Creator Workflow, Voice DNA & Video Swipe File (/context/creator.txt)`);
    lines.push('用途：辅助选题判断、调用收藏过的爆款动态视频参考骨架、生成 Excalidraw 手绘白板分镜、改写自然口播稿与小红书文案话题。');
    lines.push('');
    lines.push('【一、自媒体三步视频标准工作流】');
    lines.push('Step REF 动态视觉参考：先从 /context/video-refs.txt 挑一套匹配当前选题的封面骨架、动效语法与节拍节奏。');
    lines.push('Step 0 选题三环过滤：同时评估「热门趋势度 × 我的真实兴趣 × AI 硬核增量」，拒绝无体感的纯参数搬运。');
    lines.push('Step 1 Excalidraw 白板画布：先把核心逻辑压成 1 个中心命题 + 3 个手绘框（痛点红框 → 机制蓝框 → 实操绿框），每框不超过 18 字。');
    lines.push('Step 2 自然口播逐字稿：顺着白板箭头扩成 8–16 字口语短句，标注 [切白板] [画笔圈重] [停顿半秒]，绝不背书面课文。');
    lines.push('Step 3 小红书发布包：3 个反差切角标题 + 纯文本短段落正文 + 5–8 个大流量与高精准组合 #话题。');
    lines.push('');
    if (dna.systemPrompt) {
      lines.push('【二、个人文风 DNA 与禁词红线】');
      lines.push(dna.systemPrompt);
      lines.push('');
    }
    lines.push('【三、前 3 秒黄金钩子公式库】');
    for (const hk of creator.hookVault || []) {
      lines.push(`- [${hk.type}] 公式：${hk.formula}`);
      lines.push(`  样张：${hk.example}`);
    }
    lines.push('');
    if (videoRefs.length) {
      lines.push('【四、动态视频语言视觉参考库摘要（完整版见 /context/video-refs.txt）】');
      for (const vr of videoRefs) {
        lines.push(`- [${vr.id} · ${vr.craft}] ${vr.title}`);
        lines.push(`  核心抓手：${vr.oneLiner}`);
        lines.push(`  色板：${(vr.palette || []).join(' / ')} ｜ 借鉴维度：${(vr.borrowLabels || []).join('、')}`);
        if (vr.breakdown?.cover?.structure) lines.push(`  封面骨架：${vr.breakdown.cover.structure}`);
        if (vr.breakdown?.pacing?.replicateWith) lines.push(`  复刻工艺：${vr.breakdown.pacing.replicateWith}`);
      }
      lines.push('');
    }
    lines.push('【五、全站长文与播客/博客总结排版标准（X Articles 风格）】');
    lines.push('写长文、博客总结、播客精读、复盘指南或方法论沉淀时，统一输出为 X Articles 呼吸感排版：短段落（2–4 句）+ --- 三点分隔线 + 所有网站可点击（重点站点用 :::link 标题 | URL | 说明 ::: 预览卡）+ 实操提示词用带标题的 ```prompt 标题 代码块并标出 [占位符]。');
    lines.push('');
    for (const sk of skills.filter(
      (s) =>
        s.slug === 'excalidraw-storyboard' ||
        s.slug === 'xiaohongshu-spoken-pack' ||
        s.slug === 'code-video-director' ||
        s.slug === 'motion-harness-director' ||
        s.slug === 'x-article-editorial'
    )) {
      lines.push(`【Skill · ${sk.name}】`);
      lines.push(sk.plainPrompt);
      lines.push('');
    }
    return lines.join('\n') + '\n';
  }

  // Default: 'skills'
  lines.push(`${site.brandName} · Private AI Skills, Standards & Tool Radar (/context/skills.txt)`);
  lines.push('用途：给 Agent 挂载可执行 Skill 指令胶囊、MCP 接入规范与工具避坑红黑榜。');
  lines.push('');
  lines.push('【一、可执行 Skill 胶囊库】');
  for (const sk of skills) {
    lines.push(`=== SKILL: ${sk.slug} (${sk.name} v${sk.version}) ===`);
    lines.push(sk.plainPrompt);
    lines.push('');
  }
  lines.push('【二、协作范式与工程标准】');
  for (const std of depot.standards || []) {
    lines.push(`- ${std.title} [${std.kind}]：${std.summary}`);
    lines.push(std.snippet);
    lines.push('');
  }
  lines.push('【三、装备红黑榜与避坑账本（请勿推荐已弃坑方案）】');
  for (const r of depot.radar || []) {
    lines.push(`- [${r.ringLabel}] ${r.name}（${r.category}）：${r.verdict} ${r.pitfall}`);
  }
  return lines.join('\n') + '\n';
}

/* ============================================================================
   2. HOMEPAGE: THREE-PILLAR AMMUNITION DEPOT OVERVIEW + LIVE PULSE
   ============================================================================ */
export function renderHomeDepotOverview(data) {
  const { skills = [], depot = {}, originals = [] } = data;
  const codingDocs = originals.filter((d) => (d.portal || 'ai-coding') === 'ai-coding');
  const videoDocs = originals.filter((d) => d.portal === 'code-video');
  const hooks = depot.creator?.hookVault || [];

  const pulseItems = [
    { tag: '沉淀系统', text: '用代码做视频：从底层原理、5 套配色皮肤到 12 种常用动画字典与实操步骤', href: '/originals/code-video' },
    { tag: '沉淀系统', text: '用 AI 写代码：界面审美去塑料规范 + 需求边界与提示词参数化', href: '/originals/ai-coding' },
    skills[0] ? { tag: '真 Skill 胶囊', text: `${skills[0].filename} · ${skills[0].name}`, href: '/kit' } : null,
  ].filter(Boolean);

  return `
    <section class="depot-home-sec wide-sec" id="depot-pillars">
      <div class="depot-pulse-bar reveal-up" aria-label="工作台核心入口脉冲">
        <span class="dp-badge"><i class="live-pulse-dot"></i> 沉淀系统 · LIVE</span>
        <div class="dp-items">
          ${pulseItems
            .map(
              (p) =>
                `<a href="${esc(p.href)}" class="dp-chip"><b>${esc(p.tag)}</b><span>${esc(p.text)}</span><i aria-hidden="true">→</i></a>`
            )
            .join('')}
        </div>
      </div>

      <div class="atelier-head reveal-up">
        <span class="mini-pill-badge"><span class="dot-blue"></span> Core System · 三大常驻后备力量</span>
        <h2>不仅给人逛，更是随时推弹上膛的后备力量。</h2>
        <p>把「写给自己的沉淀、给 AI 挂载的工具、从选题到发出去的创作」各自收拢得干干净净，随用随取。</p>
      </div>

      <div class="pillar-bento-grid">
        <!-- Pillar 1: Future Self -->
        <article class="pillar-card spotlight-card reveal-up">
          <div class="pc-top">
            <span class="pc-num">PILLAR 01 · AMMUNITION DEPOT</span>
            <span class="pill-mint">两大独立专栏</span>
          </div>
          <h3>沉淀系统</h3>
          <p class="pc-desc">把「用代码做视频」与「用 AI 写代码」拆成两个边界清晰的长期专栏，每个专栏底下都严格按「可执行规范」与「体系指南」归档。</p>
          <div class="pc-preview-stack">
            <div class="pcp-row">
              <span class="verdict-dot is-adopt"></span>
              <strong>专栏 01 · 用代码做视频</strong>
              <small>三层架构 · ${videoDocs.length} 篇独立图文与实时动效</small>
            </div>
            <div class="pcp-row">
              <span class="verdict-dot is-blue"></span>
              <strong>专栏 02 · 用 AI 写代码</strong>
              <small>${codingDocs.length} 篇（界面审美 + 协作边界 + 提示词）</small>
            </div>
          </div>
          <div class="pc-foot">
            <a href="/originals/code-video" class="solid-pill-btn sm">进入「用代码做视频」 →</a>
            <a href="/originals" class="soft-pill-btn sm">打开沉淀系统</a>
          </div>
        </article>

        <!-- Pillar 2: Private AI Arsenal -->
        <article class="pillar-card spotlight-card is-accent-blue reveal-up">
          <div class="pc-top">
            <span class="pc-num">PILLAR 02 · PRIVATE AI ARSENAL</span>
            <span class="pill-blue">${skills.length} 枚真胶囊</span>
          </div>
          <h3>给自己的 AI 私人库</h3>
          <p class="pc-desc">把审美标准、协作范式、MCP 配置与可下载的 <code>SKILL.md</code> 封装成 AI 秒懂的纯文本武器。</p>
          <div class="pc-preview-code">
            <div class="pcc-line"><code>/context/design.txt</code> <span>UI 审美与四色铁律</span></div>
            <div class="pcc-line"><code>/context/creator.txt</code> <span>自媒体流与文风 DNA</span></div>
            <div class="pcc-line"><code>/context/video-refs.txt</code> <span>爆款视频视觉参考库</span></div>
            <div class="pcc-line"><code>/context/skills.txt</code> <span>Skill 胶囊 + MCP 标准</span></div>
          </div>
          <div class="pc-foot">
            <a href="/kit" class="solid-pill-btn sm">打开收藏系统 · 工具 →</a>
            <button type="button" class="ai-copy-btn" data-copy-context="design">${renderActionSvg('sparkCheck')}<span class="btn-label">复制设计规范给 AI</span></button>
          </div>
        </article>

        <!-- Pillar 3: Self-Media System -->
        <article class="pillar-card spotlight-card is-accent-ink reveal-up">
          <div class="pc-top">
            <span class="pc-num">PILLAR 03 · CREATOR PIPELINE</span>
            <span class="pill-mint">全链路可交互</span>
          </div>
          <h3>创作系统</h3>
          <p class="pc-desc">把「爆款视频视觉参考库 → 三环定选题 → Excalidraw 白板 → 口播提词器 → 小红书文案与话题」打通成一条流水线。</p>
          <div class="pc-flow-steps">
            <div class="pcf-step"><b>REF</b><span>视频视觉参考库</span><small>${(depot.videoRefs || []).length} 套关键帧与 AI 借鉴词</small></div>
            <div class="pcf-step"><b>01</b><span>Excalidraw 白板</span><small>直出 .excalidraw 文件</small></div>
            <div class="pcf-step"><b>02</b><span>口播 &amp; 小红书</span><small>滚动提词 + 3:4 首图</small></div>
          </div>
          <div class="pc-foot">
            <a href="/creator" class="solid-pill-btn sm">进入创作系统 →</a>
            <span class="pc-sub-hint">含 ${hooks.length} 套钩子 · ${(depot.videoRefs || []).length} 套视频参考</span>
          </div>
        </article>
      </div>
    </section>
  `;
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
      title: '自媒体流水线与个人文风包',
      desc: '聚合三步白板视频 SOP、个人文风 DNA、禁词红线、前 3 秒钩子模板与爆款视频参考索引。',
      badge: 'Creator Context',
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
          <h2>范式、标准、MCP 与真 Skill 胶囊舱</h2>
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
          <h3>可开盖、可下载的真 <code>SKILL.md</code> 胶囊盒 <span class="shelf-count">${skills.length}</span></h3>
        </div>
        <p>点开就能看真实指令结构，支持一键复制或下载 <code>.md</code> 放进本地 <code>.claude/skills/</code> 或 <code>.gemini/skills/</code>。</p>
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

export function renderFutureSelfDepotPage(data, { renderShell }) {
  const originals = data.originals || [];
  const videoDocs = originals.filter((d) => d.portal === 'code-video');
  const codingDocs = originals.filter((d) => (d.portal || 'ai-coding') === 'ai-coding');

  const bodyHtml = `
    <div class="inner-wrap depot-clean-root">
      <section class="inner-page-hero depot-clean-hero">
        <div class="breadcrumb-muted"><a href="/">Workbench</a> <span>›</span> <span>沉淀系统</span></div>
        <h1>沉淀系统</h1>
        <p>写给自己的。规范、复盘、还没想完的话，按专栏放在这里。别人做好的网站和工具在收藏系统。</p>
      </section>

      <section class="series-shelf" aria-label="两个专栏">
        <a class="series-plate" href="/originals/code-video">
          <span class="series-kicker">专栏 1</span>
          <h2>用代码做视频系列</h2>
          <p>从代码怎么变成画面，到配色、镜头，和一步步做成片。细节在每一篇里。</p>
          <span class="series-go">${videoDocs.length} 篇</span>
        </a>
        <a class="series-plate" href="/originals/ai-coding">
          <span class="series-kicker">专栏 2</span>
          <h2>用 AI 写代码系列</h2>
          <p>写给自己的界面规范和协作边界。还没想完的话，也按这一栏往下加。</p>
          <span class="series-go">${codingDocs.length} 篇</span>
        </a>
      </section>
    </div>
  `;

  return renderShell({
    data,
    pageTitle: '沉淀系统',
    activeNav: 'originals',
    bodyHtml,
  });
}

export function renderAiCodingPortalPage(data, { renderShell }) {
  const originals = (data.originals || []).filter((d) => (d.portal || 'ai-coding') === 'ai-coding');
  const specDocs = originals.filter((d) => d.section === 'spec');
  const practiceDocs = originals.filter((d) => d.section !== 'spec');

  const bodyHtml = `
    <div class="inner-wrap depot-clean-root">
      <section class="inner-page-hero depot-clean-hero">
        <div class="breadcrumb-muted">
          <a href="/">Workbench</a> <span>›</span> <a href="/originals">沉淀系统</a> <span>›</span> <span>用 AI 写代码</span>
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
          <a href="/">Workbench</a> <span>›</span> <a href="/originals">沉淀系统</a> <span>›</span> <span>用代码做视频</span>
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
   5. CREATOR SYSTEM PAGE (/creator) — Topic Triangulator + 3-Step Excalidraw Pipeline
   ============================================================================ */
export function renderCreatorSystemPage(data, { renderShell }) {
  const creator = data.depot?.creator || {};
  const videoRefs = data.depot?.videoRefs || [];
  const candidates = creator.topicCandidates || [];
  const first = candidates[0] || {
    id: 'tc-default',
    title: '用 Excalidraw 白板配合 AI 录干货视频的极简工作流',
    hot: 85,
    interest: 92,
    aiDepth: 90,
    note: '',
    board: { center: '', pain: '', mechanism: '', action: '', takeaway: '' },
    script: '',
    xhsTitles: [],
    xhsBody: '',
    selectedTags: [],
  };
  const hooks = creator.hookVault || [];
  const tagGroups = creator.xhsTagPool || [];
  const dna = creator.voiceDna || {};

  const borrowFilters = [
    { key: 'all', label: '全部维度' },
    { key: 'cover', label: '封面结构' },
    { key: 'motion', label: '动效转场' },
    { key: 'fx', label: '特效包装' },
    { key: 'hook', label: '前 3 秒钩子' },
    { key: 'caption', label: '字幕排版' },
    { key: 'pacing', label: '节奏剪辑' },
  ];

  const craftOptions = [
    { key: 'all', label: '全部工艺' },
    ...Array.from(new Map(videoRefs.map((vr) => [vr.craftKey || vr.craft, vr.craft])).entries()).map(([key, label]) => ({
      key,
      label,
    })),
  ];

  const videoRefCardsHtml = videoRefs
    .map((vr) => {
      const coverFrame = {
        src: vr.cover,
        tc: 'COVER',
        label: '原片封面',
        note: vr.breakdown?.cover?.structure || vr.oneLiner,
      };
      const allFrames = [coverFrame, ...(vr.keyframes || [])];
      const dimsAttr = (vr.borrowDims || []).join(',');
      return `
      <article class="vref-card" id="vref-${esc(vr.id)}" data-vref-id="${esc(vr.id)}" data-vref-dims="${esc(dimsAttr)}" data-vref-craft="${esc(vr.craftKey || vr.craft)}">
        <div class="vref-media-wrap">
          <div class="vref-stage">
            <img class="vref-stage-img" src="${esc(vr.cover)}" alt="${esc(vr.title)}" loading="lazy" />
            <div class="vref-stage-badges">
              <span class="vref-craft-pill">${esc(vr.craft)}</span>
              <span class="vref-dur-pill">${esc(vr.duration || '')}</span>
            </div>
            <div class="vref-stage-cap">
              <span class="vref-cap-tc">COVER</span>
              <span class="vref-cap-text">${esc(coverFrame.label)} · ${esc(coverFrame.note)}</span>
            </div>
          </div>

          <div class="vref-strip" role="group" aria-label="切换关键帧预览">
            ${allFrames
              .map(
                (fr, idx) => `
              <button type="button" class="vref-thumb${idx === 0 ? ' is-active' : ''}" data-vref-frame="${idx}" data-frame-tc="${esc(fr.tc)}" data-frame-label="${esc(fr.label)}" data-frame-note="${esc(fr.note)}" title="${esc(`${fr.tc} · ${fr.label}`)}">
                <img src="${esc(fr.src)}" alt="${esc(fr.label)}" loading="lazy" />
                <span>${esc(fr.tc === 'COVER' ? '封面' : fr.tc)}</span>
              </button>`
              )
              .join('')}
          </div>
        </div>

        <div class="vref-body">
          <div class="vref-meta-top">
            <span class="vref-creator-line">${esc(vr.creator)} · ${esc(vr.platform)}</span>
            <div class="vref-swatches" aria-label="代表配色（点击复制 HEX）">
              ${(vr.palette || [])
                .map(
                  (hex) =>
                    `<button type="button" class="vref-swatch" style="--sw:${esc(hex)}" data-copy-hex="${esc(hex)}" title="点击复制色值 ${esc(hex)}" aria-label="复制色值 ${esc(hex)}"></button>`
                )
                .join('')}
            </div>
          </div>

          <h3 class="vref-title">${esc(vr.title)}</h3>
          <p class="vref-oneliner">${esc(vr.oneLiner)}</p>

          <dl class="vref-specs">
            <div>
              <dt>封面结构</dt>
              <dd>${esc(vr.breakdown?.cover?.structure || '')}</dd>
            </div>
            <div>
              <dt>核心动效</dt>
              <dd>${esc((vr.breakdown?.motion || [])[0] || '')}</dd>
            </div>
            <div>
              <dt>特效克制</dt>
              <dd>${esc((vr.breakdown?.fx || [])[0] || '')}</dd>
            </div>
            <div>
              <dt>复刻路径</dt>
              <dd>${esc(vr.breakdown?.pacing?.replicateWith || '')}</dd>
            </div>
          </dl>

          <div class="vref-tags-row">
            ${(vr.borrowLabels || []).map((lbl) => `<span class="vref-dim-chip">${esc(lbl)}</span>`).join('')}
          </div>

          <div class="vref-foot">
            <div class="vref-foot-main">
              <button type="button" class="ai-copy-btn" data-vref-copy="${esc(vr.id)}">${renderActionSvg('sparkCheck')}<span class="btn-label">复制给 AI 借鉴</span></button>
              <button type="button" class="soft-pill-btn sm" data-vref-inspect="${esc(vr.id)}">4 维深拆</button>
              <button type="button" class="icon-ghost-btn" data-vref-apply="${esc(vr.id)}" title="把这套视听参考和开场钩子带入下方创作流">↓ 带入创作流</button>
            </div>
            <div class="vref-foot-links">
              ${vr.relatedArticleSlug ? `<a href="/read/${esc(vr.relatedArticleSlug)}" class="vref-link">精读 →</a>` : ''}
              ${vr.sourceUrl ? `<a href="${esc(vr.sourceUrl)}" target="_blank" rel="noopener" class="vref-link">原片 ↗</a>` : ''}
            </div>
          </div>
        </div>
      </article>`;
    })
    .join('');

  const bodyHtml = `
    <div class="inner-wrap creator-studio-root">
      <section class="inner-page-hero creator-hero">
        <div class="breadcrumb-muted"><a href="/">Workbench</a> <span>›</span> <span>创作系统</span></div>
        <h1>创作系统</h1>
        <p>先把刷到的爆款沉淀成「人和 AI 都能调用的动态视觉参考库」，再顺着选题、白板、口播和小红书一路做到可发布。</p>

        <div class="creator-pipeline-ribbon">
          <a href="#video-ref-vault" class="cpr-node is-accent"><b>REF</b><div><strong>动态视觉参考库</strong><small>${videoRefs.length} 套爆款视听拆解</small></div></a>
          <span class="cpr-arrow">→</span>
          <a href="#topic-triangulator" class="cpr-node"><b>00</b><div><strong>三环定选题</strong><small>终结热门与兴趣纠结</small></div></a>
          <span class="cpr-arrow">→</span>
          <a href="#step-excalidraw" class="cpr-node"><b>01</b><div><strong>Excalidraw 白板</strong><small>直出 .excalidraw 画布</small></div></a>
          <span class="cpr-arrow">→</span>
          <a href="#step-teleprompter" class="cpr-node"><b>02</b><div><strong>口播稿 &amp; 提词器</strong><small>带镜头标记滚动开录</small></div></a>
          <span class="cpr-arrow">→</span>
          <a href="#step-xiaohongshu" class="cpr-node"><b>03</b><div><strong>小红书文案 &amp; #话题</strong><small>话题引用 + 3:4 首图导出</small></div></a>
        </div>
      </section>

      <!-- ===================================================================
           STAGE REF · DYNAMIC VIDEO LANGUAGE VISUAL REFERENCE VAULT
           =================================================================== -->
      <section class="creator-module-card vref-module" id="video-ref-vault">
        <div class="cm-head vref-head">
          <div>
            <span class="vref-kicker">VIDEO VISUAL SWIPE FILE · 动态视频语言视觉参考库</span>
            <h2>刷到爆款不再躺收藏夹吃灰，随手拆成任何 AI 都能调用的视听资产</h2>
            <p>每条样本固定沉淀「原封面 + 4 格关键帧联系表 + 封面/动效/特效/节奏 4 维语法 + 纯文本 AI 指令」。点底部缩略图可直接逐帧细看，也能一键喂给 Claude、Gemini、代码视频或剪辑 MCP。</p>
          </div>
          <div class="cm-head-actions vref-head-actions">
            <a href="/context/video-refs.txt" target="_blank" rel="noopener" class="icon-ghost-btn" title="打开供任何 AI 直接读取的纯文本参考库端点">/context/video-refs.txt ↗</a>
            <button type="button" class="soft-pill-btn sm" id="open-vref-intake-btn">+ 收录新爆款</button>
            <button type="button" class="ai-copy-btn" data-copy-context="video-refs">${renderActionSvg('sparkCheck')}<span class="btn-label">整库复制给 AI</span></button>
          </div>
        </div>

        <div class="vref-toolbar" aria-label="筛选爆款视频视觉参考">
          <div class="vref-filter-group" role="group" aria-label="按借鉴维度筛选">
            <span class="vref-filter-label">借鉴维度</span>
            <div class="vref-pills">
              ${borrowFilters
                .map(
                  (f, i) =>
                    `<button type="button" class="vref-filter-pill${i === 0 ? ' is-on' : ''}" data-vref-filter-dim="${esc(f.key)}">${esc(f.label)}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="vref-filter-right">
            <div class="vref-filter-group" role="group" aria-label="按制作工艺筛选">
              <span class="vref-filter-label">工艺</span>
              <div class="vref-pills">
                ${craftOptions
                  .map(
                    (c, i) =>
                      `<button type="button" class="vref-filter-pill is-craft${i === 0 ? ' is-on' : ''}" data-vref-filter-craft="${esc(c.key)}">${esc(c.label)}</button>`
                  )
                  .join('')}
              </div>
            </div>
            <span class="vref-count-badge" id="vref-match-count">显示 ${videoRefs.length} / ${videoRefs.length} 条资产</span>
          </div>
        </div>

        <div class="vref-active-banner" id="vref-active-banner" hidden>
          <span class="vref-ab-dot"></span>
          <span id="vref-active-text"></span>
          <button type="button" class="icon-ghost-btn" id="vref-clear-active">清除挂载</button>
        </div>

        <div class="vref-grid" id="vref-grid">
          ${videoRefCardsHtml}
        </div>

        <div class="vref-empty" id="vref-empty" hidden>
          <p>当前筛选组合下还没有对应样本。</p>
          <button type="button" class="soft-pill-btn sm" id="vref-reset-filters">重置筛选条件</button>
        </div>
      </section>

      <!-- ===================================================================
           STEP 00 · TOPIC TRIANGULATOR (热门 × 我感兴趣 × AI 内容 三环选题决策台)
           =================================================================== -->
      <section class="creator-module-card" id="topic-triangulator">
        <div class="cm-head">
          <div>
            <span class="mini-pill-badge"><span class="dot-orange"></span> Stage 00 · Topic Triangulator · 选题纠结终结器</span>
            <h2>热门趋势 × 我真感兴趣 × AI 硬核增量</h2>
            <p>选题卡壳时，把候选点子丢进来拉一下三环滑块：只热但不感兴趣会录成无情念稿机；只自嗨没痛点又没人看。交集亮绿灯再开干。</p>
          </div>
        </div>

        <div class="preset-topics-bar" role="group" aria-label="切换预设选题样本试试效果">
          <span class="ptb-label">点选样张体验：</span>
          ${candidates
            .map(
              (c, idx) =>
                `<button type="button" class="preset-topic-pill${idx === 0 ? ' is-on' : ''}${c.interest < 45 ? ' is-trap' : ''}" data-topic-preset="${esc(c.id)}">${idx === 3 ? '⚠️ 反例：纯蹭发布会通稿' : `样张 0${idx + 1}：${esc(c.title.slice(0, 15))}…`}</button>`
            )
            .join('')}
        </div>

        <div class="triangulator-grid">
          <div class="tri-controls">
            <label class="tri-topic-field">
              <span>当前评估选题（可直接改写成你正在纠结的题目）</span>
              <input type="text" id="tri-topic-input" value="${esc(first.title)}" />
            </label>

            <div class="tri-sliders">
              <div class="tri-slider-row">
                <div class="tsr-head">
                  <span>🔥 热门痛点度 <small>大众共鸣 / 搜索热度 / 痛感强弱</small></span>
                  <strong id="val-hot">${first.hot}</strong>
                </div>
                <input type="range" id="slider-hot" min="0" max="100" value="${first.hot}" />
              </div>

              <div class="tri-slider-row">
                <div class="tsr-head">
                  <span>❤️ 我的表达欲 <small>亲手踩过 / 真感兴趣 / 不吐不快</small></span>
                  <strong id="val-interest">${first.interest}</strong>
                </div>
                <input type="range" id="slider-interest" min="0" max="100" value="${first.interest}" />
              </div>

              <div class="tri-slider-row">
                <div class="tsr-head">
                  <span>🤖 AI 实战深度 <small>有具体工具流 / 方法增量 / 可抄作业</small></span>
                  <strong id="val-ai">${first.aiDepth}</strong>
                </div>
                <input type="range" id="slider-ai" min="0" max="100" value="${first.aiDepth}" />
              </div>
            </div>

            <div class="tri-angles-box">
              <span class="tab-kicker">确定做这个题？点一下切入角度，直接推入下方白板台：</span>
              <div class="tri-angle-btns">
                <button type="button" class="soft-pill-btn sm" data-apply-angle="pitfall">切角 A · 踩坑劝退流</button>
                <button type="button" class="soft-pill-btn sm" data-apply-angle="board">切角 B · 三格白板拆解流</button>
                <button type="button" class="soft-pill-btn sm" data-apply-angle="contrast">切角 C · 前后反差亮成品</button>
                <button type="button" class="ai-copy-btn" id="copy-topic-brainstorm">${renderActionSvg('sparkCheck')}<span class="btn-label">让 AI 帮我发散 5 个切角</span></button>
              </div>
            </div>
          </div>

          <div class="tri-visual-panel">
            <div class="venn-stage">
              <svg viewBox="0 0 280 230" class="venn-svg" aria-hidden="true">
                <circle id="venn-c-hot" cx="112" cy="96" r="64" fill="rgba(239, 68, 68, 0.16)" stroke="#EF4444" stroke-width="1.8"/>
                <circle id="venn-c-int" cx="168" cy="96" r="64" fill="rgba(37, 99, 235, 0.16)" stroke="#2563EB" stroke-width="1.8"/>
                <circle id="venn-c-ai" cx="140" cy="146" r="64" fill="rgba(16, 185, 129, 0.16)" stroke="#10B981" stroke-width="1.8"/>
                <circle id="venn-core-glow" cx="140" cy="112" r="22" fill="#F59E0B" fill-opacity="0.32" stroke="#D97706" stroke-width="1.6" stroke-dasharray="3 2"/>
                <text x="72" y="64" fill="currentColor" font-size="11" font-weight="700">热门关注</text>
                <text x="176" y="64" fill="currentColor" font-size="11" font-weight="700">我的体感</text>
                <text x="116" y="198" fill="currentColor" font-size="11" font-weight="700">AI 干货</text>
                <text id="venn-score-num" x="140" y="117" text-anchor="middle" fill="currentColor" font-size="16" font-weight="800">90</text>
              </svg>
            </div>
            <div class="tri-verdict-box" id="tri-verdict-box" data-state="gold">
              <div class="tvb-top">
                <span class="tvb-badge" id="tri-verdict-badge">黄金交集 · 强烈建议开拍</span>
                <strong id="tri-score-text">综合值得拍指数：90 / 100</strong>
              </div>
              <p id="tri-verdict-desc">${esc(first.note)}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ===================================================================
           STEP 01 · EXCALIDRAW WHITEBOARD GENERATOR (.excalidraw 真实文件直出)
           =================================================================== -->
      <section class="creator-module-card" id="step-excalidraw">
        <div class="cm-head">
          <div>
            <span class="mini-pill-badge"><span class="dot-blue"></span> Step 01 · Excalidraw Canvas · 白板画布生成台</span>
            <h2>先把骨架锁在手绘白板上，一键导出真 <code>.excalidraw</code> 文件</h2>
            <p>左侧改文字，右侧实时预览手绘分镜布局；点<strong>「下载 .excalidraw 画布文件」</strong>即可直接拖进 Excalidraw 桌面端、网页版或 Obsidian 白板里录视频！</p>
          </div>
          <div class="cm-head-actions">
            <button type="button" class="soft-pill-btn sm" id="excalidraw-prompt-copy">${renderActionSvg('promptDoc')}<span>复制白板生成 Prompt 给 AI</span></button>
            <button type="button" class="solid-pill-btn" id="download-excalidraw-btn">${renderActionSvg('download')}<span>下载 .excalidraw 画布文件</span></button>
          </div>
        </div>

        <div class="excalidraw-workbench" id="pipeline-workbench">
          <div class="ex-editor-col">
            <label>
              <span>顶部核心命题横幅（暖黄框 · 14 字内抓眼球）</span>
              <input type="text" id="ex-center" value="${esc(first.board.center)}" />
            </label>
            <label>
              <span>01 左侧红框 · 痛点 / 大多数人的旧做法</span>
              <input type="text" id="ex-pain" value="${esc(first.board.pain)}" />
            </label>
            <label>
              <span>02 中间蓝框 · 核心转折 / 底层机制</span>
              <input type="text" id="ex-mech" value="${esc(first.board.mechanism)}" />
            </label>
            <label>
              <span>03 右侧绿框 · 落地动作 / 我的弹药库解法</span>
              <input type="text" id="ex-action" value="${esc(first.board.action)}" />
            </label>
            <label>
              <span>底部收尾金句条（录到最后一句画笔划线点题）</span>
              <input type="text" id="ex-takeaway" value="${esc(first.board.takeaway)}" />
            </label>
            <div class="ex-sync-row">
              <button type="button" class="soft-pill-btn full-w" id="sync-board-to-script">↓ 按当前白板骨架重新生成口播初稿与小红书文案</button>
            </div>
          </div>

          <!-- Authentic Excalidraw Hand-Drawn Canvas Live Preview -->
          <div class="ex-canvas-stage" aria-label="Excalidraw 手绘白板实时预览">
            <div class="exc-toolbar">
              <span class="exc-tools-pill"><i>□</i><i>◇</i><i>◯</i><i>→</i><i>✎</i><small>orbit-storyboard.excalidraw</small></span>
              <span class="exc-cam-hint">🎥 前 3s 先特写红框，再拉全屏</span>
            </div>

            <div class="exc-board-body">
              <div class="exc-node is-banner">
                <span class="exc-step-tag">CORE THESIS · 核心命题</span>
                <strong id="prev-ex-center">${esc(first.board.center)}</strong>
              </div>

              <div class="exc-three-cols">
                <div class="exc-node is-pain">
                  <span class="exc-step-tag">01 · 痛点旧做法</span>
                  <p id="prev-ex-pain">${esc(first.board.pain)}</p>
                </div>
                <div class="exc-arrow" aria-hidden="true">
                  <svg viewBox="0 0 44 24" width="38" height="22" fill="none"><path d="M2 13C14 9 26 9 39 12M32 6L40 12L31 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  <small>破局</small>
                </div>
                <div class="exc-node is-mech">
                  <span class="exc-step-tag">02 · 关键机制</span>
                  <p id="prev-ex-mech">${esc(first.board.mechanism)}</p>
                </div>
                <div class="exc-arrow" aria-hidden="true">
                  <svg viewBox="0 0 44 24" width="38" height="22" fill="none"><path d="M2 11C15 15 27 14 39 11M32 5L40 11L32 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  <small>落地</small>
                </div>
                <div class="exc-node is-action">
                  <span class="exc-step-tag">03 · 实操拿走</span>
                  <p id="prev-ex-action">${esc(first.board.action)}</p>
                </div>
              </div>

              <div class="exc-node is-takeaway">
                <span class="exc-quote-mark">✦ 一句话带走：</span>
                <em id="prev-ex-takeaway">${esc(first.board.takeaway)}</em>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ===================================================================
           STEP 02 · SPOKEN SCRIPT & LIVE TELEPROMPTER (口播稿 + 录制提词器)
           =================================================================== -->
      <section class="creator-module-card" id="step-teleprompter">
        <div class="cm-head">
          <div>
            <span class="mini-pill-badge"><span class="dot-mint"></span> Step 02 · Spoken Script &amp; Teleprompter · 口播稿与提词器</span>
            <h2>带白板动作提示的自然口播稿，打开网页提词器直接开录</h2>
            <p>方括号里的 <code>[切白板]</code> <code>[画笔]</code> <code>[停顿]</code> 会在右侧提词器里自动高亮成醒目色块，眼睛盯着黄金视线带就能自然边指边讲。</p>
          </div>
          <div class="cm-head-actions">
            <span class="script-stat-pill" id="script-stat-pill">计算字数与时长中…</span>
            <button type="button" class="ai-copy-btn" id="copy-spoken-prompt">${renderActionSvg('sparkCheck')}<span class="btn-label">复制「白板转口播」Prompt</span></button>
          </div>
        </div>

        <div class="teleprompter-workbench">
          <div class="tp-editor-col">
            <div class="tpe-bar">
              <span>口播逐字稿编辑区（支持随时手改词句）</span>
              <span class="plastic-guard-badge is-clean" id="script-plastic-guard">✓ 零塑料套话</span>
            </div>
            <textarea id="spoken-script-input" rows="12">${esc(first.script)}</textarea>
            <div class="tpe-foot">
              <button type="button" class="soft-pill-btn sm" id="insert-cue-board">+ 插入 [切白板特写]</button>
              <button type="button" class="soft-pill-btn sm" id="insert-cue-pause">+ 插入 [停顿半秒]</button>
              <button type="button" class="soft-pill-btn sm" id="copy-raw-script">复制纯口播稿</button>
            </div>
          </div>

          <div class="tp-monitor-col" id="teleprompter-box" data-size="md" data-mirror="0">
            <div class="tpm-controls">
              <button type="button" class="solid-pill-btn sm tp-play-btn" id="tp-play-toggle">▶ 开启滚动提词</button>
              <button type="button" class="icon-ghost-btn" id="tp-reset-btn" title="回到开头">↺ 重置</button>
              <label class="tp-speed-wrap" title="滚动语速调节">
                <span>速度</span>
                <input type="range" id="tp-speed" min="1" max="6" step="0.5" value="2.5" />
                <b id="tp-speed-val">1.0×</b>
              </label>
              <button type="button" class="icon-ghost-btn" id="tp-font-toggle" title="切换提词字号">A+</button>
              <button type="button" class="icon-ghost-btn" id="tp-mirror-toggle" title="水平镜像翻转（配合分光提词镜使用）">⇄ 镜像</button>
              <button type="button" class="icon-ghost-btn" id="tp-fullscreen-toggle" title="全屏提词录制">⛶ 全屏</button>
            </div>
            <div class="tpm-viewport" id="tp-viewport">
              <div class="tpm-eyeline" aria-hidden="true"><span>EYE-LINE · 镜头视线区</span></div>
              <div class="tpm-scroll-content" id="tp-rendered-script"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- ===================================================================
           STEP 03 · XIAOHONGSHU COPY, #TAGS STUDIO & 3:4 COVER CARD
           =================================================================== -->
      <section class="creator-module-card" id="step-xiaohongshu">
        <div class="cm-head">
          <div>
            <span class="mini-pill-badge"><span class="dot-orange"></span> Step 03 · Publish &amp; Tags · 小红书发布文案与话题引用台</span>
            <h2>挑一个高点击标题，点选挂上 <code>#话题</code>，顺手导出 3:4 首图</h2>
            <p>复制出去自动组合成「选中标题 + 干净分段正文 + 底部 #话题串」，没有任何多余 Markdown 符号，打开小红书直接粘贴发布。</p>
          </div>
          <div class="cm-head-actions">
            <button type="button" class="ai-copy-btn lg-copy" id="copy-full-xhs-btn">${renderActionSvg('sparkCheck')}<span class="btn-label">一键复制完整小红书发布包</span></button>
          </div>
        </div>

        <div class="xhs-workbench">
          <div class="xhs-left-col">
            <div class="xhs-titles-block">
              <span class="xhs-label">1. 备选切角标题（点击切换采用，也会同步到右侧 3:4 首图）</span>
              <div class="xhs-title-options" id="xhs-title-options"></div>
              <input type="text" id="xhs-active-title" class="xhs-title-input" value="${esc(first.xhsTitles?.[0] || first.title)}" />
            </div>

            <div class="xhs-body-block">
              <span class="xhs-label">2. 发布正文（短段落留白排版）</span>
              <textarea id="xhs-body-input" rows="8">${esc(first.xhsBody)}</textarea>
            </div>

            <div class="xhs-tags-block">
              <div class="xhs-tags-head">
                <span class="xhs-label">3. 点击引用小红书 <code>#话题标签</code>（绿底为已挂载）</span>
                <div class="xhs-custom-tag">
                  <input type="text" id="xhs-custom-tag-input" placeholder="+ 输入新话题回车添加" />
                </div>
              </div>
              <div class="xhs-tag-groups" id="xhs-tag-groups">
                ${tagGroups
                  .map(
                    (g) => `
                  <div class="xtg-row">
                    <small>${esc(g.group)}</small>
                    <div class="xtg-pills">
                      ${(g.tags || [])
                        .map(
                          (tag) =>
                            `<button type="button" class="xhs-tag-pill${(first.selectedTags || []).includes(tag) ? ' is-picked' : ''}" data-xhs-tag="${esc(tag)}">${esc(tag)}</button>`
                        )
                        .join('')}
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
              <div class="xhs-selected-preview" id="xhs-selected-tags-line"></div>
            </div>
          </div>

          <div class="xhs-right-col">
            <div class="xhs-cover-studio">
              <div class="xcs-top">
                <strong>实时 3:4 小红书封面 / 金句图</strong>
                <div class="xcs-themes" role="group" aria-label="封面风格切换">
                  <button type="button" class="is-on" data-xhs-theme="paper">纸感白板</button>
                  <button type="button" data-xhs-theme="obsidian">曜石黑金</button>
                  <button type="button" data-xhs-theme="cobalt">克莱因蓝</button>
                </div>
              </div>
              <div class="xcs-canvas-wrap">
                <canvas id="xhs-inline-canvas" width="720" height="960"></canvas>
              </div>
              <div class="xcs-foot">
                <button type="button" class="solid-pill-btn full-w" id="download-xhs-cover-btn">${renderActionSvg('download')}<span>导出高清 3:4 小红书配图 (.png)</span></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ===================================================================
           LONG-TERM AMMO: HOOK VAULT + PERSONAL VOICE DNA
           =================================================================== -->
      <section class="creator-ammo-grid" id="creator-ammo">
        <div class="hook-vault-panel">
          <div class="sub-arsenal-head">
            <div>
              <span class="lane-kicker">3-SECOND HOOK VAULT</span>
              <h3>前 3 秒黄金钩子模板库 <span class="shelf-count">${hooks.length}</span></h3>
            </div>
            <p>开场第一句卡壳时挑一张点「塞进开头」，立刻替换掉温吞铺垫。</p>
          </div>
          <div class="hooks-grid">
            ${hooks
              .map(
                (hk) => `
              <article class="hook-card spotlight-card">
                <div class="hk-top">
                  <span class="lane-pill">${esc(hk.type)}</span>
                  <small>${esc(hk.scene)}</small>
                </div>
                <p class="hk-formula">${esc(hk.formula)}</p>
                <p class="hk-example">“${esc(hk.example)}”</p>
                <div class="hk-foot">
                  <button type="button" class="soft-pill-btn sm" data-inject-hook="${esc(hk.example)}">↑ 塞进 Step 2 口播开头</button>
                  <button type="button" class="icon-ghost-btn" data-copy="${esc(`前 3 秒钩子公式（${hk.type}）：\n${hk.formula}\n参考示范：${hk.example}`)}">复制公式</button>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>

        <aside class="voice-dna-card spotlight-card">
          <div class="vdna-top">
            <span class="mini-pill-badge"><span class="dot-blue"></span> Personal Voice DNA · 个人文风基因卡</span>
            ${dna.demo ? '<span class="demo-sample-pill">示例样张</span>' : ''}
          </div>
          <h3>让 AI 写出你的真人口吻，而不是播音腔</h3>
          <p class="vdna-persona"><strong>人设锚点：</strong>${esc(dna.persona || '')}</p>
          <div class="vdna-sec">
            <h4>✓ 我的表达习惯</h4>
            <ul>${(dna.rhythm || []).map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
          </div>
          <div class="vdna-sec">
            <h4>✕ 绝对禁词红线（见一个删一个）</h4>
            <div class="banned-chips">${(dna.bannedWords || []).map((w) => `<span>${esc(w)}</span>`).join('')}</div>
          </div>
          <button type="button" class="ai-copy-btn full-w-btn" data-copy="${esc(dna.systemPrompt || '')}">${renderActionSvg('sparkCheck')}<span class="btn-label">一键复制我的文风 DNA 给 AI</span></button>
        </aside>
      </section>

      ${(() => {
        const readingSlugs = [
          'ai-creator-zero-to-one',
          'tudoujie-prompts-core',
          'gemini-neon-apple-motion',
          'gemini-flow-tvc',
          'video-remake-mcp',
          'ai-code-animation-guide',
          'editorial-cover-skill',
          'skill-x-article-editorial',
        ];
        const readingItems = readingSlugs.map((slug) => data.bySlug?.get(slug)).filter(Boolean);
        if (!readingItems.length) return '';
        return `
      <!-- ===================================================================
           CREATOR READING SHELF · 创作方法论精读（X Articles 排版直达）
           =================================================================== -->
      <section class="creator-module-card creator-readings-card" id="creator-readings">
        <div class="cm-head">
          <div>
            <span class="mini-pill-badge"><span class="dot-blue"></span> X Articles Shelf · 创作方法论精读</span>
            <h2>创作系统核心长文与排版规范（统一 X 长文版式）</h2>
            <p>点开即进入 640px X Articles 专注阅读模式，内含可点击网站预览卡、高清原图与一键复制的实操提示词。</p>
          </div>
          <div class="cm-head-actions">
            <a href="/read/skill-x-article-editorial" class="soft-pill-btn sm">查看全站 X 排版规范 →</a>
            <a href="/curated" class="icon-ghost-btn">打开完整阅读系统 ↗</a>
          </div>
        </div>
        <div class="creator-reading-grid">
          ${readingItems
            .map(
              (art) => `
          <a class="cr-article-row" href="/read/${esc(art.slug)}">
            <div class="cra-meta">
              <span class="cra-badge">${esc(art.kind === 'skill' ? 'SKILL 规范' : art.category || '创作精读')}</span>
              <span class="cra-time">${esc(art.readingTime || '')}</span>
            </div>
            <h3 class="cra-title">${esc(art.title)}</h3>
            <p class="cra-summary">${esc(art.summary || art.subtitle || '')}</p>
            <span class="cra-cta">X 版式精读 <span>→</span></span>
          </a>`
            )
            .join('')}
        </div>
      </section>`;
      })()}

      <!-- ===================================================================
           MODAL A · VIDEO REFERENCE 4D INSPECTOR (4 维深度拆解与关键帧查看器)
           =================================================================== -->
      <div class="modal-backdrop" id="video-ref-modal" hidden>
        <div class="layered-modal-shell vref-modal-shell" role="dialog" aria-modal="true" aria-labelledby="vrm-title">
          <div class="layered-modal-inner vref-modal-inner">
            <div class="modal-top">
              <div class="vrm-top-meta">
                <span class="mini-pill-badge"><span class="dot-blue"></span> Video Visual Breakdown · 4 维视听语言深拆</span>
                <span class="pill-gray" id="vrm-craft"></span>
                <span class="pill-gray" id="vrm-duration"></span>
              </div>
              <button type="button" class="modal-close" data-close-modal aria-label="Close">✕</button>
            </div>

            <div class="vrm-header">
              <div>
                <h2 id="vrm-title"></h2>
                <p class="vrm-creator" id="vrm-creator"></p>
              </div>
              <div class="vrm-palette" id="vrm-palette" aria-label="代表配色（点击复制 HEX）"></div>
            </div>

            <div class="vrm-layout">
              <div class="vrm-media-col">
                <div class="vrm-stage">
                  <img id="vrm-main-img" src="" alt="" />
                  <div class="vrm-stage-caption">
                    <span class="vrm-tc" id="vrm-main-tc">COVER</span>
                    <strong id="vrm-main-label">原片封面</strong>
                    <span id="vrm-main-note"></span>
                  </div>
                </div>
                <div class="vrm-thumbs" id="vrm-thumbs" role="group" aria-label="切换关键帧画面"></div>
                <div class="vrm-ext-links" id="vrm-ext-links"></div>
              </div>

              <div class="vrm-spec-col">
                <div class="vrm-dim-block">
                  <h4>01 · 封面结构与构图</h4>
                  <p id="vrm-cover-structure"></p>
                  <p class="vrm-subline" id="vrm-cover-typo"></p>
                  <p class="vrm-takeaway" id="vrm-cover-takeaway"></p>
                </div>

                <div class="vrm-dim-block">
                  <h4>02 · 动画与运镜语法</h4>
                  <ul id="vrm-motion-list"></ul>
                </div>

                <div class="vrm-dim-block">
                  <h4>03 · 特效包装与克制红线</h4>
                  <ul id="vrm-fx-list"></ul>
                </div>

                <div class="vrm-dim-block">
                  <h4>04 · 节奏、声音卡点与复刻工艺</h4>
                  <div class="vrm-pacing-grid" id="vrm-pacing-grid"></div>
                </div>
              </div>
            </div>

            <div class="vrm-prompt-dock">
              <div class="vrm-prompt-head">
                <strong>给任意 AI 直接调用的视听参考指令（可微调后复制）</strong>
                <div class="vrm-prompt-actions">
                  <button type="button" class="soft-pill-btn sm" id="vrm-send-pipeline">↓ 带入下方选题 / 口播流</button>
                  <button type="button" class="ai-copy-btn" id="vrm-copy-prompt">${renderActionSvg('sparkCheck')}<span class="btn-label">复制这条给 AI 借鉴</span></button>
                </div>
              </div>
              <textarea id="vrm-prompt-text" rows="5"></textarea>
            </div>
          </div>
        </div>
      </div>

      <!-- ===================================================================
           MODAL B · VIDEO REFERENCE QUICK INTAKE (新爆款快速收录与 JSON 生成器)
           =================================================================== -->
      <div class="modal-backdrop" id="video-ref-intake-modal" hidden>
        <div class="layered-modal-shell wide vref-intake-shell" role="dialog" aria-modal="true" aria-labelledby="vref-intake-heading">
          <div class="layered-modal-inner">
            <div class="modal-top">
              <span class="mini-pill-badge"><span class="dot-orange"></span> Add New Specimen · 收录新爆款防吃灰</span>
              <button type="button" class="modal-close" data-close-modal aria-label="Close">✕</button>
            </div>
            <h2 id="vref-intake-heading">把刷到的爆款，1 分钟变成人和 AI 都能调用的资产</h2>
            <p class="vri-intro">最省事的用法：直接把爆款链接（或录屏 / 3–4 张关键帧截图）发给你的 AI 助手，附上下方拆解规范即可自动抽帧写入 <code>content/depot/video-refs.json</code> 并同步到 <code>/context/video-refs.txt</code>。</p>

            <div class="vri-quick-form">
              <div class="vri-row-2">
                <label>
                  <span>爆款标题 / 你记住它的叫法</span>
                  <input type="text" id="vri-title" placeholder="例：某博主 3 秒数字炸裂开场 + 纸感数据条" />
                </label>
                <label>
                  <span>原视频链接（X / YouTube / B站 / 小红书 / 抖音）</span>
                  <input type="url" id="vri-url" placeholder="https://..." />
                </label>
              </div>
              <div class="vri-row-2">
                <label>
                  <span>制作工艺归类</span>
                  <select id="vri-craft">
                    <option value="代码动画">代码动画 · MotionHarness / Remotion</option>
                    <option value="动效+证据叠加">动效+证据叠加 · 图谱与截屏取证</option>
                    <option value="实拍+包装">实拍+包装 · 口播 / 纪录片数据条</option>
                    <option value="AI生成+混剪">AI 生成 + 剪辑 MCP 混剪</option>
                    <option value="白板/手绘">白板 / Excalidraw 手绘讲解</option>
                  </select>
                </label>
                <label>
                  <span>你最想借鉴的亮点（封面 / 动效 / 特效 / 节奏）</span>
                  <input type="text" id="vri-why" placeholder="例：3 秒反差封面 + 荧光笔划重点" />
                </label>
              </div>
            </div>

            <div class="vri-preview-box">
              <div class="vri-preview-head">
                <strong>实时生成「发给 AI 的自动抽帧入库指令」</strong>
                <div class="vri-preview-btns">
                  <button type="button" class="soft-pill-btn sm" id="vri-copy-json">复制空 JSON 模板</button>
                  <button type="button" class="ai-copy-btn" id="vri-copy-intake">${renderActionSvg('sparkCheck')}<span class="btn-label">复制入库拆解指令给 AI</span></button>
                </div>
              </div>
              <textarea id="vri-output" rows="7" readonly></textarea>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  return renderShell({
    data,
    pageTitle: '创作系统 · 从选题到发出去',
    activeNav: 'creator',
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
            <label class="ss-field"><span>主标题</span><input type="text" id="sc-title" value="好工作台不是存了多少链接，而是下一次动手省下多少废话" /></label>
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
    creator: data.depot?.creator || {},
    videoRefs: data.depot?.videoRefs || [],
    videoRefIntakePrompt: VIDEO_REF_INTAKE_PROMPT,
  };
}
