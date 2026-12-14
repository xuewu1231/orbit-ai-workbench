---
slug: google-antigravity-zero-to-one-guide
layout: studio-tri
kind: curated
publisher: creators
coverFace: band
coverTitle: Google Antigravity 0 到 1 完全攻略
category: X · 数字生命卡兹克
title: 从0到1带你速通Google Antigravity，最新版完全攻略来了。
subtitle: 周活突破 500 万、连续 3 周高频迭代后终于好用到推荐：卡兹克手把手带你走完独立版下载、汉化插件、关键防踩坑设置（慎开 Orchestrator、必开 Verbose 与额度指示），并一次讲透 /grill-me、/swarm 蜂群赛马、/run-workflow、/boost、/teamwork、/browser 与 /automation 七大核心斜杠玩法。
access: free
date: 2026.12.11
added: 2026-12-14T09:46:00.000Z
readingTime: 约 16 分钟阅读 · 含 22 张全流程截图、2 段内嵌演示视频与官方/汉化直达链接
audioDuration: 16:00
originalAuthor: 数字生命卡兹克 (@Khazix0918)
originalOrg: X
sourceUrl: https://x.com/Khazix0918/status/2131212874148393120
cover: "/covers/google-antigravity-zero-to-one-guide.jpg"
coverAccent: blue
coverSymbol: rings
pairedSkill: "x-article-editorial"
relatedSlugs: vibe-working-personal-ai-os,antigravity-chatcut-solo-workflow,one-person-video-studio-antigravity
summary: 数字生命卡兹克（@Khazix0918）发布最新版 Google Antigravity 保姆级完全攻略：覆盖安装汉化、缓存避坑、必开设置，并用最直白的四句话彻底讲清 /swarm（广度）、/boost（深度）、/run-workflow（确定性）与 /teamwork（长度）的区别与实战用法。
studioNoteTitle: 这篇怎么读
studioNoteBody: 完整保留数字生命卡兹克（@Khazix0918）原版封面、全文、全部 22 张界面与蜂群调度配图，以及 2 段奶坤项目与 /browser 自动录屏演示视频（已本地下载内嵌）；文末附 Antigravity 官方下载与开源中文汉化项目直达卡片。
tags: Agent,AI编程,学习成长
order: 1
---

最近 Gemini 的热度直线飙升，连带着 Google 家的 Agent 产品 **Antigravity** 讨论的人也越来越多——周活用户已经突破 **500 万**。

> **Varun Mohan (`@_mohansolo`)**：Antigravity is growing quickly, just hit 5 million weekly active users 🚀 Resetting Gemini quota for everyone!

老粉应该都知道，我之前一直觉得 Antigravity 一言难尽，Gemini 那么好的模型配上难用的 Harness 替它可惜。好在最近几乎每天发新版本、连干近 3 周超高频迭代，核心缓存机制也大幅优化（我 200 刀 Ultra 会员连干好几天还剩 20% 左右），终于到了可以心安理得推荐给大家的地步。

![Antigravity 连续 3 周超高频版本更新记录](/articles/google-antigravity-zero-to-one-guide/01-updates.png)

今天这篇攻略从基础安装、配置讲到 Antigravity 最具特色的七大斜杠玩法，话不多说，直接开始。

---

## 一、安装

目前有两种方式：

1. **直接下载 Antigravity 独立客户端**（推荐，支持 Windows / Mac / Linux，可选模型更全）：[antigravity.google/download](https://antigravity.google/download)，选第一个 **Antigravity App** 即可。
2. **Mac 版 Gemini 客户端切换**：点 Gemini 客户端右上角按钮可直接切到 Antigravity 界面。

![Mac 版 Gemini 客户端右上角一键切换至 Antigravity](/articles/google-antigravity-zero-to-one-guide/02-gemini-switch.jpg)

简单区分两者：就像 ChatGPT 和 Codex——Gemini 面向日常聊天创作，Antigravity 专为 Coding 与复杂 Agent 任务打造，且目前两边额度**分开计算**，非常好评。

---

## 二、认识界面（附缓存避坑与一键汉化）

安装登录后看到的完整主界面：

![Google Antigravity 独立客户端主界面总览](/articles/google-antigravity-zero-to-one-guide/03-main-ui.jpg)

- **Plugins（插件商店）**：左上角进入，安装插件和导入 Skills 与其他 Agent 逻辑一致。

![Antigravity Plugins 插件与 Skills 商店](/articles/google-antigravity-zero-to-one-guide/04-plugins.jpg)

- **项目与 Worktree**：可在左侧栏或对话框上方点 `New Project` 选本地目录；有 Git 的项目支持 `Work in a New Worktree` 方便多 Agent 并行，平时单任务选 `Local Checkout` 即可（Antigravity 目前不会像 Codex 那样自动清理旧 Worktree）。

![Git 项目新建独立 Worktree 并发开发选项](/articles/google-antigravity-zero-to-one-guide/05-worktree.jpg)

- **模型选择与缓存避坑**：付费 Pro / Ultra 会员除了 Gemini 自家的 Neon、Carbon、Hydrogen，还能用 **Claude Sonnet 5.5** 和 **Claude Opus 5.5**。思考等级日常建议 `High`。
  - ⚠️ **极其不建议现阶段开 `Orchestrator` 模式**：因为双模型中途频繁切换（或中途改 `thinking_level`）都会导致 100% 前缀缓存失效、反而更费额度，现阶段直接用 **Neon** 就够了。

![模型列表与 Orchestrator 编排模式（现阶段因前缀缓存失效暂不建议开启）](/articles/google-antigravity-zero-to-one-guide/06-orchestrator.jpg)

- **权限模式**：`Request Review`（逐步审批）、`Auto`（高风险询问）、`Turbo`（完全访问权限，省去反复点击，我一般直接选 Turbo）。

![Request Review / Auto / Turbo 三档权限设置](/articles/google-antigravity-zero-to-one-guide/07-permissions.jpg)

- **右上角三件套**：更多操作（含远程控制与分屏）、**Overview**（实时查看改了哪些文件、子 Agent、后台任务与产物）、**Side Panel**（右侧代码与文件面板）。

![任务总览 Overview 面板：实时查看文件改动、子 Agent 与产物](/articles/google-antigravity-zero-to-one-guide/08-overview.jpg)

![右侧工作面板 Side Panel：直接浏览项目文件与代码](/articles/google-antigravity-zero-to-one-guide/09-sidepanel.jpg)

- **一键汉化**：Google 还没出官方中文界面，直接对 Antigravity 发送下面这句安装社区汉化项目：

```prompt title="让 Antigravity 自动安装开源中文汉化插件"
帮我安装并配置：https://github.com/antigravity-cn-community/Antigravity-Chinese-Localization
```

---

## 三、4 个强烈建议立刻修改的设置

点击左下角 `Settings`：

1. **General → Interface Layout**：`Knowledge Work`（知识工作模式，界面清爽适合办公）vs `Software Engineering`（软件工程模式，保留完整思维链与细节）。

![Knowledge Work 与 Software Engineering 两种界面布局对比](/articles/google-antigravity-zero-to-one-guide/10-layout-compare.jpg)

2. **Application**：打开 `Prevent sleep`（防休眠），如需手机远程干活顺手打开 `Enable Remote Control`。
3. **Appearance → Conversation steps**：强烈建议从 `Default` 改成 **`Verbose` 详细模式**，把 AI 思考过程与工具调用摊开看，避免闷头干半天没交互感。

![将 Conversation steps 设为 Verbose 详细模式看清每步工具调用](/articles/google-antigravity-zero-to-one-guide/11-verbose-steps.jpg)

4. **Advanced Settings**：打开 **`Context and Quota Indicator`**，对话框右下角实时显示上下文占比与剩余额度。

![开启 Context and Quota Indicator 实时查看上下文与剩余额度](/articles/google-antigravity-zero-to-one-guide/12-context-quota.jpg)

---

## 四、做个好玩的东西：初体验 `/grill-me`

Antigravity 现已可直接调用 **Nano Banana 3** 生成项目素材。先介绍一个我现在离不开的内置斜杠命令 —— **`/grill-me`**（拷问我，苏格拉底式追问）：你给它大概想法，它反过来问你选择题帮把需求理清。

我提前融了一张“奶龙 + 坤坤”参考图，选 `/grill-me` 口喷一段需求，它一口气给了 6 个带推荐项的问题，答完直接开干：

![提前生成的「奶坤」融合角色参考图](/articles/google-antigravity-zero-to-one-guide/13-naikun-ref.jpg)

![/grill-me 一口气追问 6 个带推荐选项的关键需求问题](/articles/google-antigravity-zero-to-one-guide/14-grill-me.jpg)

最终效果演示：

:::video /videos/google-antigravity-zero-to-one-guide/v1-naikun.mp4 | /articles/google-antigravity-zero-to-one-guide/v1-poster.jpg | 用 /grill-me 厘清需求后 Antigravity 自动生成的「奶坤」互动项目实机演示（00:12） :::

---

## 五、进阶玩法：7 大特色斜杠命令全解

### 1. `/migrate-agent-settings`：一键迁移 Claude Code / Codex 配置

把你之前在 Claude Code 或 Codex 里攒的 Skills 和规则，直接打包迁移成 Antigravity 插件：

![/migrate-agent-settings 一键迁移其他 Agent 的 Skills 与规则](/articles/google-antigravity-zero-to-one-guide/15-migrate-settings.jpg)

### 2. `/swarm`：蜂群模式（广度并行 & 赛马选最优）

直接对标 Claude Code Agent Teams，是我觉得目前 Antigravity 完成度最高的功能。把 `/grill-me` 和 `/swarm` 组合起来做一个团队素材库，中间的 Coordinator 拆任务，周围 5 只“小蜜蜂”并行分工，还能在 Graph 里看调度连线可视化：

![/grill-me 组合 /swarm 澄清团队素材库需求](/articles/google-antigravity-zero-to-one-guide/16-swarm-grill.jpg)

![蜂群模式实时可视化：Coordinator 协调 5 个子 Agent 并行干活](/articles/google-antigravity-zero-to-one-guide/17-swarm-bees.jpg)

![Swarm Graph 多 Agent 实时调度连线图](/articles/google-antigravity-zero-to-one-guide/18-swarm-graph.jpg)

此外 `/swarm` 还特别适合**赛马玩法**（参考 `@AlexFinn` 推荐：同时让 5 个 Agent 做 5 种不同风格前端 UI、比选最优架构、辩论决策或评测 System Prompt，直接挑最好的）。

### 3. `/run-workflow`：让代码管理 AI（流程确定性）

整理飞书历史素材这种流程明确的事，不需要一群 Agent 开会商量。口喷流程，Antigravity 直接写成 Python 脚本，用传统代码抓文档、过滤去重，只在需要语义理解与分类的环节瞬间拉起 14 个子 Agent 并发跑，最后还能存成 `.py` 文件反复复用：

![/run-workflow 由 Python 脚本并发调度 14 个子 Agent 处理文档](/articles/google-antigravity-zero-to-one-guide/19-workflow-14agents.jpg)

![生成可重复执行的 Python 工作流文件：确定性交代码，不确定性交 AI](/articles/google-antigravity-zero-to-one-guide/20-workflow-py.jpg)

> **`/swarm` 是让 AI 管理 AI（项目团队）；`/run-workflow` 是让代码管理 AI（确定性生产流水线）。**

### 4. `/boost`：Agent 层面深度思考（攻坚难题）

遇到单 Agent 修十几轮修不好的顽固 Bug 或死循环时，`/boost` 引入多个独立上下文的 Agent 接力死磕（方案执行 → 独立审查找反例 → 修正重测 → 主 Agent 验收）。

### 5. `/teamwork`：跨数天的超长程项目团队

用最直白的四句话彻底分清四大调度命令：

- **`/swarm`**：解决任务的**广度**，多个 Agent 分头干活
- **`/boost`**：解决任务的**深度**，多个 Agent 反复推理验证
- **`/run-workflow`**：解决流程的**确定性**，用代码调度 Agent
- **`/teamwork`**：解决任务的**长度**，通过「阶段性审计 + 文件上下文交接」让团队持续推进数天大型项目（Google Research 曾借此用 Gemini 4 + Lean 4 形式化证明悬而未决 13 年的数学猜想，生成 17.8 亿行证明代码）

![/swarm、/boost、/run-workflow 与 /teamwork 四大核心命令定位对照](/articles/google-antigravity-zero-to-one-guide/21-4commands-compare.jpg)

（注：`/boost` 与 `/teamwork` 仅付费用户可用且极烧额度，量力而行。）

### 6. `/browser`：独立浏览器子 Agent 并发测试录屏

可让多个浏览器子 Agent 同时打开网页真实点击交互，并直接录出功能演示视频：

:::video /videos/google-antigravity-zero-to-one-guide/v2-browser-agent.mp4 | /articles/google-antigravity-zero-to-one-guide/v2-poster.jpg | Antigravity /browser 子 Agent 自动打开素材库实测全部交互并录屏（00:11） :::

### 7. `/automation`：定时自动化任务

给 Agent 设定固定周期自动巡检干活（注意创建后要在左侧 `Automations` 面板手动启用）：

![/automation 创建定时任务并在左侧 Automations 列表启用](/articles/google-antigravity-zero-to-one-guide/22-automation.jpg)

---

## 写在最后

从 2 月写第一篇 Codex 教程，到今天看 Google 靠 Gemini 4 Neon 重回牌桌，模型已经足够好，接下来就看谁能把好模型做成真正顺手的产品。希望这篇攻略能帮你丝滑上手 Antigravity，Coding 愉快～

:::link Google Antigravity 官方下载 | https://antigravity.google/download | 下载 Windows / macOS / Linux 独立桌面客户端（Antigravity App） :::

:::link Antigravity 社区开源中文汉化项目 | https://github.com/antigravity-cn-community/Antigravity-Chinese-Localization | 社区维护的一键汉化工具，可直接发链接让 Antigravity 帮你自动安装 :::

:::link 查看 X 原文（@Khazix0918） | https://x.com/Khazix0918/status/2131212874148393120 | 数字生命卡兹克原版 X Article 长文与讨论区 :::
