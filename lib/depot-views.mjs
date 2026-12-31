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
    const videoRefs = depot.videoRefs || [];
    lines.push(`${site.brandName} · Production Specs, Brand Visual Assets & Multi-Platform Hub (/context/creator.txt)`);
    lines.push('用途：制作视频、编写代码动画、排版封面或调用公共视觉组件前挂载本规范，直接对齐已定版的画幅、字幕、响度门禁与表达组件。');
    lines.push('');
    lines.push('【一、已定版成片与音画硬规范】');
    for (const sp of va.specs || []) {
      lines.push(`- [${sp.category}] ${sp.title}：${(sp.tokens || []).join(' ｜ ')}`);
      if (sp.note) lines.push(`  说明：${sp.note}`);
    }
    lines.push('');
    lines.push('【二、个人品牌公共视觉资产清单】');
    for (const sf of va.surfaces || []) {
      lines.push(`- [${sf.group}] ${sf.name}（${sf.spec}）：${sf.desc}`);
    }
    if ((va.wordmarks || []).length) {
      lines.push(
        `- [定版字标 SVG] ${(va.wordmarks || []).map((w) => `${w.name}（${w.usage}）`).join('；')}`
      );
    }
    if ((va.marks || []).length) {
      lines.push(`- [手绘标注矢量库] 共 ${va.marks.length} 枚：${va.marks.map((m) => m.name).join('、')}`);
    }
    lines.push('');
    if ((va.eventComponents || []).length) {
      lines.push('【三、可复用事件判断图解组件】');
      for (const ev of va.eventComponents) {
        lines.push(`- ${ev.title}（讲法：${ev.method}）`);
        lines.push(`  常见误区：${ev.trap} ｜ 不变量：${ev.fixed}${ev.change ? ` ｜ 变化项：${ev.change}` : ''}`);
      }
      lines.push('');
    }
    if ((va.shotComponents || []).length) {
      lines.push('【四、口播选镜与动效包装组件索引】');
      for (const sc of va.shotComponents) {
        lines.push(`- [${sc.group} · ${sc.label}] (${sc.durationSec}s)：${sc.reason}${sc.avoid ? `（边界：${sc.avoid}）` : ''}`);
      }
      lines.push('');
    }
    if (hub.totals) {
      lines.push(
        `【五、五平台公开发布回流快照（同步于 ${hub.syncedAt || '最新'}）】共 ${hub.totals.works} 条公开作品，累计播放/观看 ${hub.totals.views}，赞藏评互动 ${hub.totals.interactions}。`
      );
      for (const p of hub.platforms || []) {
        lines.push(`- ${p.name}：${p.works} 条作品 ｜ 观看 ${p.views} ｜ 点赞 ${p.likes} ｜ 收藏 ${p.favorites}`);
      }
      lines.push('');
    }
    if (videoRefs.length) {
      lines.push('【六、动态视频语言视觉参考库摘要（完整版见 /context/video-refs.txt）】');
      for (const vr of videoRefs) {
        lines.push(`- [${vr.id} · ${vr.craft}] ${vr.title}：${vr.oneLiner}`);
      }
      lines.push('');
    }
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
   5. CREATOR SYSTEM PAGE (/creator) — Multi-Platform Data Hub + Visual Specs & Asset Vault + Reference Galleries
   ============================================================================ */
function fmtCount(n) {
  const num = Number(n || 0);
  if (num >= 10000) return `${(num / 10000).toFixed(num >= 100000 ? 1 : 2).replace(/\.0$/, '')} 万`;
  return num.toLocaleString('en-US');
}

function fmtDuration(sec) {
  const s = Math.max(0, Math.round(Number(sec || 0)));
  if (!s) return '';
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m ? `${m}:${String(r).padStart(2, '0')}` : `${r}s`;
}

export function renderCreatorSystemPage(data, { renderShell }) {
  const hub = data.depot?.creatorHub || { totals: {}, platforms: [], episodesMatrix: [], works: [] };
  const va = data.depot?.visualAssets || {
    confirmedCount: 26,
    wordmarkPalettes: [],
    specs: [],
    wordmarks: [],
    surfaces: [],
    marks: [],
    eventComponents: [],
    shotComponents: [],
  };
  const videoRefs = data.depot?.videoRefs || [];
  const coverSkills = data.depot?.coverSkills || { styles: [] };
  const coverStyles = coverSkills.styles || [];

  const totals = hub.totals || {};
  const platforms = hub.platforms || [];
  const episodesMatrix = hub.episodesMatrix || [];
  const works = hub.works || [];
  const platNameMap = Object.fromEntries(platforms.map((p) => [p.id, p.name]));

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
            </div>
            <div class="vref-foot-links">
              ${vr.relatedArticleSlug ? `<a href="/read/${esc(vr.relatedArticleSlug)}/" class="vref-link">精读 →</a>` : ''}
              ${vr.sourceUrl ? `<a href="${esc(vr.sourceUrl)}" target="_blank" rel="noopener" class="vref-link">原片 ↗</a>` : ''}
            </div>
          </div>
        </div>
      </article>`;
    })
    .join('');

  const shotGroups = ['all', ...new Set((va.shotComponents || []).map((s) => s.group).filter(Boolean))];
  const defaultPalette = va.wordmarkPalettes?.[0] || { id: 'ink', bg: '#FAF8F3' };

  const svgPayload = {
    palettes: Object.fromEntries((va.wordmarkPalettes || []).map((p) => [p.id, p])),
    wordmarks: Object.fromEntries((va.wordmarks || []).map((w) => [w.id, w.variants])),
    marks: Object.fromEntries((va.marks || []).map((m) => [m.id, { rawSvg: m.rawSvg, filename: m.filename }])),
  };

  const bodyHtml = `
    <div class="inner-wrap creator-studio-root" id="creator-studio-root">
      <section class="inner-page-hero creator-hero">
        <div class="breadcrumb-muted"><a href="/">Orbit</a> <span>›</span> <span>创作系统</span></div>
        <h1>创作系统 · 数据回流与视觉资产库</h1>
        <p>五平台公开发布数据回流、定版成片与音画规范、个人公共视觉矢量组件与外部参考拆解。</p>

        <nav class="creator-paths" aria-label="创作系统目录">
          <a href="#distribution-hub"><strong>五平台数据回流</strong><span>${totals.works || 0} 条已发作品 · ${fmtCount(totals.views)} 播放</span></a>
          <a href="#visual-assets"><strong>视觉规范与品牌资产</strong><span>音画参数 · ${(va.wordmarks || []).length * 4} 枚字标 · ${(va.marks || []).length} 枚手绘标注</span></a>
          <a href="#expression-components"><strong>图解与选镜组件</strong><span>${(va.eventComponents || []).length} 类事件图解 · ${(va.shotComponents || []).length} 项口播包装</span></a>
          <a href="#video-ref-vault"><strong>外部参考库</strong><span>${videoRefs.length} 套镜头深拆 · ${coverStyles.length} 套封面规范</span></a>
        </nav>
      </section>

      <!-- MODULE 01 · MULTI-PLATFORM DISTRIBUTION & DATA HUB -->
      <section class="creator-module-card chub-card" id="distribution-hub">
        <div class="cm-head">
          <div>
            <span class="mini-pill-badge"><span class="dot-blue"></span> Multi-Platform Data Hub · 五平台分发与数据回流</span>
            <h2>全网作品分发与整体数据回流</h2>
            <p>由本机多平台分发中台脱敏导出，仅收录公开发布作品（${esc(hub.accountName || 'Eric的AI进化论')} · 最近同步 ${esc(hub.syncedAt || '最新')} UTC）。点选任一平台卡片可直接筛选该平台作品，支持按不同指标排序对照。</p>
          </div>
          <div class="cm-head-actions">
            <div class="chub-kpis" aria-label="全网累计指标">
              <span><b>${fmtCount(totals.works)}</b><small>公开作品</small></span>
              <span><b>${fmtCount(totals.views)}</b><small>总观看/播放</small></span>
              <span><b>${fmtCount(totals.interactions)}</b><small>赞藏评互动</small></span>
              <span><b>${totals.matrixEpisodes || 0} 期</b><small>跨平台矩阵</small></span>
            </div>
          </div>
        </div>

        <div class="chub-platforms" role="group" aria-label="五平台分项数据（点击按平台筛选作品）">
          ${platforms
            .map(
              (p) => `
            <button type="button" class="chub-plat-card plat-${esc(p.id)}" data-hub-jump-plat="${esc(p.id)}">
              <div class="cpc-top">
                <strong>${esc(p.name)}</strong>
                <span class="cpc-badge">${esc(p.badge)}</span>
              </div>
              <div class="cpc-main">
                <b>${fmtCount(p.views)}</b>
                <small>累计观看</small>
              </div>
              <div class="cpc-meta">
                <span>${p.works} 条作品</span>
                <span>${fmtCount(p.likes)} 赞 · ${fmtCount(p.favorites)} 藏</span>
                ${p.followers ? `<span class="cpc-followers">${fmtCount(p.followers)} 粉丝</span>` : ''}
              </div>
            </button>`
            )
            .join('')}
        </div>

        <div class="chub-view-bar">
          <div class="chub-tabs" role="tablist" aria-label="切换回流视图">
            <button type="button" class="chub-tab is-active" role="tab" aria-selected="true" data-hub-tab="works">公开作品表现榜（${works.length}）</button>
            <button type="button" class="chub-tab" role="tab" aria-selected="false" data-hub-tab="matrix">跨平台单期分发矩阵（${episodesMatrix.length} 期）</button>
          </div>

          <div class="chub-controls" id="chub-works-controls">
            <div class="vref-pills" role="group" aria-label="按平台筛选作品">
              <button type="button" class="vref-filter-pill is-on" data-hub-plat="all">全部</button>
              ${platforms
                .map(
                  (p) =>
                    `<button type="button" class="vref-filter-pill" data-hub-plat="${esc(p.id)}">${esc(p.name)} (${p.works})</button>`
                )
                .join('')}
            </div>
            <div class="chub-sort-group" role="group" aria-label="切换排序指标">
              <span class="vref-filter-label">排序</span>
              <button type="button" class="vref-filter-pill is-craft is-on" data-hub-sort="views">观看量</button>
              <button type="button" class="vref-filter-pill is-craft" data-hub-sort="favorites">收藏量</button>
              <button type="button" class="vref-filter-pill is-craft" data-hub-sort="likes">点赞量</button>
              <button type="button" class="vref-filter-pill is-craft" data-hub-sort="date">最新发布</button>
            </div>
          </div>
        </div>

        <div id="chub-panel-works">
          <div class="chub-table-wrap">
            <table class="chub-table">
              <thead>
                <tr>
                  <th>平台</th>
                  <th>公开发布作品</th>
                  <th class="num">观看 / 播放</th>
                  <th class="num">点赞</th>
                  <th class="num">收藏</th>
                  <th>看板诊断线索</th>
                  <th>日期</th>
                </tr>
              </thead>
              <tbody id="chub-works-tbody">
                ${works
                  .map((w, idx) => {
                    const ex = w.extra || {};
                    const chips = [];
                    if (ex.ctr) chips.push(`点击率 ${ex.ctr}%`);
                    if (ex.newFollowers) chips.push(`单篇涨粉 +${ex.newFollowers}`);
                    if (ex.impressions) chips.push(`曝光 ${fmtCount(ex.impressions)}`);
                    return `
                  <tr class="hub-work-row${idx >= 18 ? ' is-folded' : ''}"
                      data-plat="${esc(w.platform)}"
                      data-views="${w.views}"
                      data-favorites="${w.favorites}"
                      data-likes="${w.likes}"
                      data-date="${esc(w.date)}">
                    <td><span class="plat-pill is-${esc(w.platform)}">${esc(platNameMap[w.platform] || w.platform)}</span></td>
                    <td class="work-title-cell"><a href="${esc(w.url)}" target="_blank" rel="noopener">${esc(w.title)} <span>↗</span></a></td>
                    <td class="num"><strong>${w.views.toLocaleString('en-US')}</strong></td>
                    <td class="num">${w.likes.toLocaleString('en-US')}</td>
                    <td class="num">${w.favorites.toLocaleString('en-US')}</td>
                    <td class="diag-cell">${chips.length ? chips.map((c) => `<span class="diag-chip">${esc(c)}</span>`).join('') : '<span class="muted-dash">—</span>'}</td>
                    <td class="date-cell">${esc(w.date)}</td>
                  </tr>`;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
          <div class="chub-table-foot">
            <span id="chub-works-count">当前共 ${works.length} 条精选回流记录</span>
            <button type="button" class="soft-pill-btn sm" id="chub-toggle-all" data-expanded="false">展开全部记录</button>
          </div>
        </div>

        <div id="chub-panel-matrix" hidden>
          <div class="chub-matrix-list">
            ${episodesMatrix
              .map(
                (ep) => `
              <article class="chub-matrix-row">
                <div class="cmr-main">
                  <div class="cmr-meta">
                    <span class="cmr-date">${esc(ep.publishDate)}</span>
                    ${ep.ratio ? `<span class="cmr-spec">${esc(ep.ratio)}</span>` : ''}
                    ${ep.durationSec ? `<span class="cmr-spec">${esc(fmtDuration(ep.durationSec))}</span>` : ''}
                    <span class="cmr-views">合集播放 ${ep.totalViews.toLocaleString('en-US')}</span>
                  </div>
                  <h3>${esc(ep.label)}</h3>
                </div>
                <div class="cmr-links" aria-label="各平台已发布直达链接">
                  ${ep.platforms
                    .map(
                      (pt) => `
                    <a class="plat-link-chip is-${esc(pt.platform)}" href="${esc(pt.url)}" target="_blank" rel="noopener">
                      <b>${esc(pt.name)}</b>
                      <span>${pt.views.toLocaleString('en-US')}</span>
                      <i>↗</i>
                    </a>`
                    )
                    .join('')}
                </div>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- MODULE 02 · BRAND VISUAL SPECS & PUBLIC VECTOR ASSET VAULT -->
      <section class="creator-module-card vasset-card" id="visual-assets">
        <div class="cm-head">
          <div>
            <span class="mini-pill-badge"><span class="dot-orange"></span> Visual Specs &amp; Brand Vault · 定版音画规范与品牌资产库</span>
            <h2>已定版音画规范与个人公共视觉资产（${va.confirmedCount || 26} 项标准件）</h2>
            <p>画幅、封面双母版、字幕坐标、响度门禁与个人字标/手绘矢量原件全部固化在此。人可直接预览并下载独立 SVG，AI 可通过 <code>/context/creator.txt</code> 直接对齐。</p>
          </div>
          <div class="cm-head-actions">
            <a href="/context/creator.txt" target="_blank" rel="noopener" class="icon-ghost-btn">/context/creator.txt ↗</a>
            <button type="button" class="ai-copy-btn" data-copy-context="creator">${renderActionSvg('sparkCheck')}<span class="btn-label">复制整套规范给 AI</span></button>
          </div>
        </div>

        <div class="vspec-grid">
          ${(va.specs || [])
            .map(
              (sp) => `
            <article class="vspec-item">
              <span class="vspec-cat">${esc(sp.category)}</span>
              <h3>${esc(sp.title)}</h3>
              <div class="vspec-tokens">
                ${(sp.tokens || []).map((tk) => `<code>${esc(tk)}</code>`).join('')}
              </div>
              <p>${esc(sp.note)}</p>
            </article>`
            )
            .join('')}
        </div>

        <div class="vasub-block">
          <div class="vasub-head">
            <div>
              <h3>个人品牌定版字标库（4 款字形 × 4 套深浅底配色 = 16 枚原生 SVG）</h3>
              <p>切换配色可在对应深浅底板上实时预览，一键复制 SVG 源码或下载矢量文件。</p>
            </div>
            <div class="vref-pills" role="group" aria-label="切换字标配色与底板">
              ${(va.wordmarkPalettes || [])
                .map(
                  (pal, i) => `
                <button type="button" class="vref-filter-pill${i === 0 ? ' is-on' : ''}" data-wm-palette="${esc(pal.id)}" data-wm-bg="${esc(pal.bg)}">
                  <i class="wm-dot" style="background:${esc(pal.bg)}"></i>${esc(pal.name)}（${pal.surface === 'dark' ? '深底' : '浅底'}）
                </button>`
                )
                .join('')}
            </div>
          </div>

          <div class="wm-grid">
            ${(va.wordmarks || [])
              .map((wm) => {
                const v0 = wm.variants?.[defaultPalette.id] || {};
                return `
              <article class="wm-card" data-wm-card="${esc(wm.id)}">
                <div class="wm-stage" style="background:${esc(defaultPalette.bg)}">
                  <div class="wm-svg-holder" data-wm-holder="${esc(wm.id)}">${v0.inlineSvg || ''}</div>
                </div>
                <div class="wm-body">
                  <div>
                    <strong>${esc(wm.name)}</strong>
                    <p>${esc(wm.usage)}</p>
                  </div>
                  <div class="wm-actions">
                    <button type="button" class="icon-ghost-btn" data-wm-copy="${esc(wm.id)}">复制 SVG</button>
                    <button type="button" class="soft-pill-btn sm" data-wm-download="${esc(wm.id)}">下载 .svg</button>
                  </div>
                </div>
              </article>`;
              })
              .join('')}
          </div>
        </div>

        <div class="vasub-block">
          <div class="vasub-head">
            <div>
              <h3>定版底板、判断便签与证据三版式</h3>
              <p>区分「底层频道质感」「本人拍板观点」与「外部实录证据」三类画面职责。</p>
            </div>
          </div>
          <div class="surface-grid">
            ${(va.surfaces || [])
              .map(
                (sf) => `
              <article class="surface-card tone-${esc(sf.tone)}">
                <div class="surface-preview" aria-hidden="true">
                  ${
                    sf.tone === 'graphite'
                      ? `<div class="sp-board is-graphite"><span>Eric的AI进化论 · Eric的AI进化论</span><b>B 石墨压纹 60fps</b></div>`
                      : sf.tone === 'sand'
                        ? `<div class="sp-board is-sand"><span>Eric的AI进化论 · Eric的AI进化论</span><b>A 暖砂柔光 60fps</b></div>`
                        : sf.tone === 'notes'
                          ? `<div class="sp-notes"><i class="sp-n1">折角黄纸<small>Eric</small></i><i class="sp-n2">胶带横线<small>Eric</small></i><i class="sp-n3">方格回形针<small>Eric</small></i></div>`
                          : `<div class="sp-evidence"><i>大窗留境</i><i class="is-full">满屏精读</i><i>同段混合</i></div>`
                  }
                </div>
                <span class="vspec-cat">${esc(sf.group)}</span>
                <h4>${esc(sf.name)}</h4>
                <code class="surface-spec">${esc(sf.spec)}</code>
                <p>${esc(sf.desc)}</p>
              </article>`
              )
              .join('')}
          </div>
        </div>

        <div class="vasub-block">
          <div class="vasub-head">
            <div>
              <h3>工作室手绘标注矢量零件库（${(va.marks || []).length} 枚独立 SVG）</h3>
              <p>陶橙手绘毛边笔刷与荧光笔触，可直接叠加在原话与图表重点处。</p>
            </div>
          </div>
          <div class="marks-grid">
            ${(va.marks || [])
              .map(
                (mk) => `
              <article class="mark-card" title="${esc(mk.usage)}">
                <div class="mark-stage">${mk.inlineSvg}</div>
                <div class="mark-meta">
                  <strong><span>${esc(mk.code)}</span> ${esc(mk.name)}</strong>
                  <small>${esc(mk.usage)}</small>
                </div>
                <div class="mark-actions">
                  <button type="button" class="icon-ghost-btn" data-mark-copy="${esc(mk.id)}">复制</button>
                  <button type="button" class="icon-ghost-btn" data-mark-download="${esc(mk.id)}">下载</button>
                </div>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- MODULE 03 · REUSABLE EVENT DIAGRAMS & SHOT PACKAGING COMPONENTS -->
      <section class="creator-module-card expr-card" id="expression-components">
        <div class="cm-head">
          <div>
            <span class="mini-pill-badge"><span class="dot-blue"></span> Reusable Expression Components · 视频表达组件库</span>
            <h2>可复用事件判断图解与口播选镜索引</h2>
            <p>把反复出现的逻辑关系沉淀为标准图解组件与口播包装镜头，避免每期从零凑零碎动画。</p>
          </div>
        </div>

        <div class="vasub-block is-first">
          <div class="vasub-head">
            <div>
              <h3>五类核心事件与判断图解组件</h3>
              <p>每套组件固定「常见误判 → 原位不变量 → 唯一变化条件」，让观众亲眼推出结论。</p>
            </div>
          </div>
          <div class="event-comp-grid">
            ${(va.eventComponents || [])
              .map((ev) => {
                const copyText = `请复用事件图解组件「${ev.title}」（约 ${ev.durationSec}s）：\n- 核心讲法：${ev.method}\n- 针对误区：${ev.trap}\n- 保持原地不动的不变量：${ev.fixed}\n- 唯一改变的条件：${ev.change}\n- 迁移追问：${ev.transfer}`;
                return `
              <article class="event-comp-item">
                <div class="eci-top">
                  <span class="lane-pill">${esc(ev.method)}</span>
                  <small>标准时长 ~${esc(ev.durationSec)}s</small>
                </div>
                <h4>${esc(ev.title)}</h4>
                <dl class="eci-dl">
                  <div><dt>针对误区</dt><dd>${esc(ev.trap)}</dd></div>
                  <div><dt>原位不变量</dt><dd>${esc(ev.fixed)}</dd></div>
                  ${ev.change ? `<div><dt>唯一变化项</dt><dd>${esc(ev.change)}</dd></div>` : ''}
                </dl>
                <div class="eci-foot">
                  <div class="vref-tags-row">${(ev.tags || []).map((t) => `<span class="vref-dim-chip">${esc(t)}</span>`).join('')}</div>
                  <button type="button" class="soft-pill-btn sm" data-copy="${esc(copyText)}">复制组件规范</button>
                </div>
              </article>`;
              })
              .join('')}
          </div>
        </div>

        <div class="vasub-block">
          <div class="vasub-head">
            <div>
              <h3>口播选镜与包装资产索引（${(va.shotComponents || []).length} 项）</h3>
              <p>原画足够清楚时保留原画；需要交代操作、核对证据或讲清数字时按下方标准镜头调用。</p>
            </div>
            <div class="vref-pills" role="group" aria-label="按镜头职责筛选">
              ${shotGroups
                .map(
                  (g, i) =>
                    `<button type="button" class="vref-filter-pill${i === 0 ? ' is-on' : ''}" data-shot-group="${esc(g)}">${esc(g === 'all' ? '全部镜头' : g)}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="shot-comp-grid" id="shot-comp-grid">
            ${(va.shotComponents || [])
              .map((sc) => {
                const copyText = `调用口播包装镜头 [${sc.group} · ${sc.label}]（建议 ${sc.durationSec}s）：\n- 选镜目的：${sc.reason}\n- 关键节拍：${(sc.beats || []).join(' → ')}\n- 使用边界：${sc.avoid || '按真实口播重排时间点，声峰避让人声'}`;
                return `
              <article class="shot-comp-item" data-shot-item="${esc(sc.group)}">
                <div class="sci-top">
                  <span class="sci-group">${esc(sc.group)}</span>
                  <strong>${esc(sc.label)}</strong>
                  <small>${esc(sc.durationSec)}s</small>
                </div>
                <p class="sci-reason">${esc(sc.reason)}</p>
                ${
                  (sc.beats || []).length
                    ? `<div class="sci-beats">${sc.beats.map((b) => `<span>${esc(b)}</span>`).join('<i>→</i>')}</div>`
                    : ''
                }
                ${sc.avoid ? `<p class="sci-avoid">边界：${esc(sc.avoid)}</p>` : ''}
                <button type="button" class="icon-ghost-btn sci-copy" data-copy="${esc(copyText)}">复制选镜参数</button>
              </article>`;
              })
              .join('')}
          </div>
        </div>
      </section>

      <!-- MODULE 04 · DYNAMIC VIDEO REFERENCE VAULT & COVER STYLES -->
      <section class="creator-module-card vref-module" id="video-ref-vault">
        <div class="cm-head vref-head">
          <div>
            <span class="vref-kicker">EXTERNAL REFERENCE GALLERIES · 外部视频与封面视觉参考库</span>
            <h2>动态视频语言参考与镜头拆解（${videoRefs.length} 套）</h2>
            <p>每条样本固定沉淀「原封面 + 4 格关键帧联系表 + 封面/动效/特效/节奏 4 维语法 + 纯文本 AI 指令」。点底部缩略图可直接逐帧细看，只借视听骨架，不搬原片题材。</p>
          </div>
          <div class="cm-head-actions vref-head-actions">
            <a href="/context/video-refs.txt" target="_blank" rel="noopener" class="icon-ghost-btn">/context/video-refs.txt ↗</a>
            <button type="button" class="soft-pill-btn sm" id="open-vref-intake-btn">+ 收录新参考</button>
            <button type="button" class="ai-copy-btn" data-copy-context="video-refs">${renderActionSvg('sparkCheck')}<span class="btn-label">整库复制给 AI</span></button>
          </div>
        </div>

        <div class="vref-toolbar" aria-label="筛选视频视觉参考">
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

      ${
        coverStyles.length
          ? `
      <section class="creator-module-card cover-vault-card" id="cover-style-vault">
        <div class="cm-head">
          <div>
            <span class="mini-pill-badge"><span class="dot-orange"></span> Cover Visual Reference · 封面视觉风格参考库</span>
            <h2>${esc(coverSkills.title || '10 套封面视觉风格参数参考')}</h2>
            <p>沉淀 10 种零塑料感的封面构图、材质光线与配色规范，按题材直接复制对应视觉约束。</p>
          </div>
          <div class="cm-head-actions">
            <a href="/read/skill-xhs-cover-studio/" class="soft-pill-btn sm">阅读完整封面规范 →</a>
          </div>
        </div>
        <div class="cstyle-grid">
          ${coverStyles
            .map(
              (cs) => `
            <article class="cstyle-card">
              <div class="cstyle-thumb">
                <img src="${esc(cs.cover)}" alt="${esc(cs.name)}" loading="lazy" />
                <span class="cstyle-num">${esc(cs.num)}</span>
                <span class="cstyle-badge">${esc(cs.badge)}</span>
              </div>
              <div class="cstyle-body">
                <strong>${esc(cs.name)}</strong>
                <small>${esc(cs.fitFor)}</small>
                <p>${esc(cs.vibe)}</p>
                <button type="button" class="soft-pill-btn sm full-w-btn" data-copy="${esc(cs.prompt)}">复制这套封面视觉规范</button>
              </div>
            </article>`
            )
            .join('')}
        </div>
      </section>`
          : ''
      }

      <!-- MODAL A · VIDEO REFERENCE 4D INSPECTOR -->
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
                  <button type="button" class="ai-copy-btn" id="vrm-copy-prompt">${renderActionSvg('sparkCheck')}<span class="btn-label">复制这条给 AI 借鉴</span></button>
                </div>
              </div>
              <textarea id="vrm-prompt-text" rows="5"></textarea>
            </div>
          </div>
        </div>
      </div>

      <!-- MODAL B · VIDEO REFERENCE QUICK INTAKE -->
      <div class="modal-backdrop" id="video-ref-intake-modal" hidden>
        <div class="layered-modal-shell wide vref-intake-shell" role="dialog" aria-modal="true" aria-labelledby="vref-intake-heading">
          <div class="layered-modal-inner">
            <div class="modal-top">
              <span class="mini-pill-badge"><span class="dot-orange"></span> Add New Specimen · 收录新视频参考</span>
              <button type="button" class="modal-close" data-close-modal aria-label="Close">✕</button>
            </div>
            <h2 id="vref-intake-heading">把刷到的好镜头，1 分钟沉淀进参考资产库</h2>
            <p class="vri-intro">直接把视频链接（或录屏 / 3–4 张关键帧截图）发给 AI 助手，附上下方拆解规范即可自动抽帧写入 <code>content/depot/video-refs.json</code> 并同步到 <code>/context/video-refs.txt</code>。</p>

            <div class="vri-quick-form">
              <div class="vri-row-2">
                <label>
                  <span>参考标题 / 你记住它的叫法</span>
                  <input type="text" id="vri-title" placeholder="例：某博主 3 秒数字开场 + 纸感数据条" />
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
                    <option value="代码动画">代码动画 · HyperFrames / Remotion</option>
                    <option value="动效+证据叠加">动效+证据叠加 · 图谱与截屏取证</option>
                    <option value="实拍+包装">实拍+包装 · 真人口播与板书包装</option>
                    <option value="AI生成+混剪">AI 生成 + 代码合片</option>
                  </select>
                </label>
                <label>
                  <span>最想借鉴的亮点（封面 / 动效 / 特效 / 节奏）</span>
                  <input type="text" id="vri-why" placeholder="例：原位字词替换转场 + 手写落笔同步" />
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

      <script type="application/json" id="creator-svg-payload">${JSON.stringify(svgPayload).replace(/<\//g, '<\\/')}</script>
    </div>
  `;

  return renderShell({
    data,
    pageTitle: '创作系统 · 数据回流与视觉资产库',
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
