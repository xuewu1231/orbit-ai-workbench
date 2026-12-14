---
slug: extract-taste-ui-skill
layout: studio-tri
kind: curated
publisher: creators
coverFace: band
coverTitle: 开源 UI Skill · extract-taste
category: X · 苏乐
title: 开源 UI Skill「extract-taste」：把任何网页、图片或视频的审美抽成 AI 能照抄的真实代码画布
subtitle: 别再跟 Agent 反复提“高端、简洁、高级感”——ibelick 开源的 extract-taste 用无头 Chrome / ffmpeg 实测字体、色板与动效参数，输出 Shadow DOM 可交互代码画布并自动质检，让 AI 写 UI 直接抄品味。
access: free
date: 2026.12.13
added: 2026-12-14T09:33:00.000Z
readingTime: 约 3 分钟阅读 · 含一键安装命令与开源仓库直达
audioDuration: 03:00
originalAuthor: 苏乐 (@ai_suxiaole)
originalOrg: X
sourceUrl: https://x.com/ai_suxiaole/status/2132083128072348150
cover: "/covers/extract-taste-ui-skill.jpg"
coverAccent: purple
coverSymbol: grid
pairedSkill: "clean-ui-guardrail"
relatedSlugs: 12-design-websites-for-ai-ui,gemini-neon-designer-app-ui,ai-frontend-design-rules
summary: 苏乐（@ai_suxiaole）拆解土豆姐力推的开源 UI Skill「extract-taste」（ibelick/skills）：通过实测采样、提炼极简 CSS 变量、构建可交互 Shadow DOM 代码画布与自动截图质检，让 Agent 真正学会高审美 UI。
studioNoteTitle: 这篇怎么读
studioNoteBody: 完整保留苏乐（@ai_suxiaole）原帖配图与 4 步工作机制拆解，附一键安装命令（npx skills add）与 ibelick/skills 开源仓库直达卡片。
tags: 设计审美,Agent,AI编程
order: 1
---

连土豆姐都夸过的开源 UI Skill **`extract-taste`**，直接把任何网页、图片或视频的审美，抽成 AI 能照抄的真实代码画布！

它的核心思路很反直觉：别再跟 Agent 反复提“高端、简洁、高级感”，直接把好看的参考丢进去，让它用真实代码把“品味”拆解出来。

---

## 具体是怎么跑通的

### 01｜全格式实测采样（不靠猜）

支持网址、图片、视频、App 截图甚至实物照片。内置脚本调无头 Chrome（或像素网格 / ffmpeg），直接量出真实字体、字号行高、配色占比、圆角阴影、Hover 状态和动效时长。

### 02｜沉淀极简规则 + CSS 变量

把测出来的数据浓缩成 **4–12 个 `:root` 变量**和 **3–6 条带精确数值的单行规则**（明确写清该用什么、避开什么），不占无谓上下文。

### 03｜生成可交互的真实代码画布

输出一份独立的 `taste/<slug>/index.html`，用 Shadow DOM 1:1 重建 **6–14 个真实可交互的切片**：

- **必带三件套**：色板占比条、字体样本、完整字号层级
- **Signature**：用纯 CSS / SVG / Canvas 重建原参考最具辨识度的核心视觉，严禁偷懒画灰色占位框
- **Application**：用提取出的同一套审美，生成一个原参考里“原本没有”的新组件，直接验证迁移效果

### 04｜自动质检 + 接入 Agent 工作流

自带 `check` 命令自动排查占位符、字体未加载、缺少焦点态或动效降级等问题，并 1:1 截图对照原图微调。

跑完后在 `CLAUDE.md` 或 `AGENTS.md` 里加一句指引，后续写 UI 直接复用这套画布，还能搭配同作者的 `refine-taste` 继续精修。

---

## 一键安装命令与开源仓库

```prompt title="安装 extract-taste UI Skill"
npx skills add ibelick/skills --skill extract-taste
```

:::link GitHub · ibelick/skills（extract-taste & refine-taste） | https://github.com/ibelick/skills | 把任意网页、图片或视频的视觉审美实测提取成 CSS 变量与可交互 Shadow DOM 代码画布的开源 UI Skills :::

:::link 查看 X 原帖（@ai_suxiaole） | https://x.com/ai_suxiaole/status/2132083128072348150 | 查看苏乐原帖及评论区交流 :::
