---
slug: orca-deep-dive-part2-bots
layout: studio-tri
kind: curated
publisher: creators
coverFace: band
coverTitle: Orca 深度拆解（2/5）：深入 Orca Bots 的四层架构、安全记忆与跨机远程协作
category: X · mikaelzero（中文精译）
title: Orca 深度拆解（2/5）：深入 Orca Bots 的四层架构、安全记忆与跨机远程协作
subtitle: 如何在不把 Agent 关进云端黑盒的前提下，让智能体跨 Slack、GitHub、Linear、定时任务与多台机器持续工作？mikaelzero 深度拆解 Orca Bots 的本地四层架构、防注入与无工具夜间维护的记忆系统、Tailscale / orca serve 跨机远程编排，以及只读巡检与人工控制面设计。
access: free
date: 2026.12.22
added: 2026-12-25T02:25:00.000Z
readingTime: 约 6 分钟阅读 · 英文原著忠实中文精译 · 含 2 张官方架构图与 CLI 部署要点
audioDuration: 06:00
originalAuthor: mikaelzero (@mikaelzero0217)
originalOrg: X
sourceUrl: https://x.com/mikaelzero0217/status/2135367346609160302
cover: "/covers/orca-deep-dive-part2-bots.jpg"
coverAccent: blue
coverSymbol: prism
pairedSkill: "x-article-editorial"
relatedSlugs: orca-ceo-managing-hundreds-of-agents,orca-ai-short-film-workflow,orchestrator-core
summary: 忠实翻译 @mikaelzero0217 的 Orca 系列深度技术拆解第二篇《Inside Orca Bots — Architecture, Memory, and Remote Bots》：逐层剖析本地文件化状态、厂商无关执行、Bot 与 Worker 隔离、只出不进中继、防投毒记忆与无工具凌晨整理、跨机 Remote Bots 编排及人工接管控制面。
studioNoteTitle: 这篇怎么读
studioNoteBody: 英文原著完整中文精译，完整保留作者全部 2 张核心架构图与专业 CLI 命令（`orca serve` / `orca account add` / `orca auth login`）；建议与前文《Orca CEO 访谈》和《木渡川 Orca 短片工作流》对照阅读，从底层工程到实战落地一次打通。
tags: Agent,AI编程,产品思维
order: 1
---

:::tldr
- **拒绝云端黑盒，四层清晰落盘**：每个 Orca Bot 都是本机上的一个普通文件夹（`Soul` + `MEMORY.md` + `Abilities`），直接跑在你已登录的 Claude Code / Codex 计划上；对话/分诊（Bot）与写代码（独立 `git worktree` Worker）彻底分离；通过**只出不进（Outbound-only）**中继拉取 Slack/GitHub/Linear 事件，无需开放公网端口。
- **可审计、防投毒的记忆机制**：记忆全为明文 Markdown，可桌面/手机直接编辑；严格禁止写入密钥并把所有外部邮件/消息/Issue/Webhook 视为不可信数据；每日凌晨 3 点后自动运行**零工具权限（Tool-free）**的 `Memory Upkeep` 整理记忆，杜绝越权命令执行且支持 Diff 撤销。
- **跨机全天候 Remote Bots**：在常开服务器跑 Orca 桌面端（经 Tailscale）或无头命令 `orca serve`，笔记本和手机退化为轻量客户端；跨机 Bot Group 支持在群里直接 `@` 远程机器上的 Bot 路由执行。
- **有边界的后台巡检 + 人工控制面**：工作日每 4 小时自动运行只读模式的 `Look around` 扫描待办生成建议；面板清晰隔离 `Needs you`（需你拍板）与 `Waiting`（等待 CI/审稿/部署），不让外部阻塞污染你的行动队列。
:::

> **英文原题**：*Orca Deep Dive (Part 2/5): Inside Orca Bots — Architecture, Memory, and Remote Bots*
> **作者**：mikaelzero（[@mikaelzero0217](https://x.com/mikaelzero0217)）｜本文已完整翻译为中文，保留所有原版架构配图与技术术语。

在第一篇中，我们讨论了 Orca 如何用 `git worktree` 隔离并行的编程 Agent。这解决了单个工程师在同一个代码仓库里同时跑多个 Agent 的问题。但对真实团队来说，更棘手的难题在于：**如何让 Agent 跨越聊天软件、任务追踪器、定时计划和多台机器持续干活，同时又不会沦为一个不透明的云端黑盒？**

这正是 **Orca Bots** 的核心设计命题。

---

## 1. Bot 架构：单台主机上的四层清晰边界

大多数 AI Bot 平台会把你的 Agent 塞进托管的 SaaS 容器里，状态全藏在 API 背后。Orca 走的是完全相反的路线：每个 Bot 都实实在在活在一台具体的电脑上——要么是你的笔记本，要么是一台配对的常开服务器——并且把架构拆成边界分明的四层：

- **本地文件夹即状态（Local folder as state）**：每个 Bot 在硬盘上就是一个普通文件夹，包含三个一眼可读的组成部分：**Soul**（定位与行为指令）、**Memory**（`MEMORY.md`）和 **Abilities**（技能与工作流）。它的完整对话历史（包括定时任务和事件触发的运行记录）全部留在同一台主机的 Orca 本地存储里。
- **厂商无关的执行层（Vendor-agnostic execution）**：Orca 不会把 Bot 锁死在某家闭源模型上。Bot 直接运行在你自己安装并登录好的 CLI Agent 上（例如 Claude Code 或 Codex），消耗你现有的订阅额度。你可以在 Home Chat（包括手机端）随时切换 Bot 的底层 Agent，不会丢失对话、记忆、技能、工具或未完成事项，新选的 Agent 会自动成为后续聊天与自动化的默认执行器。在 macOS 和 Linux 上，受支持的本地 Bot 会话甚至能在 Orca 重启或更新时持续运行不中断。
- **Bot 与 Worker 职责隔离（Bot vs. Worker separation）**：Bot 本体负责分诊、规划与沟通；一旦某项任务需要改代码，Bot 绝不碰你当前正在工作的代码目录，而是把活派给一个隔离的 **Worker**——即在 Bot 名下新建的独立 `git worktree` 里拉起一个 Claude Code 或 Codex 会话。最终产出以可评审的分支和 Pull Request 形式交回，且你随时可以直接切进该 Worker 的编辑器、终端或浏览器接管查看。
- **只出不进的云端中继（Outbound-only relay）**：来自 Slack、GitHub、Linear 和 Webhook 的请求先抵达 Orca Cloud，再由你的本地机器**主动向外发起连接**把任务拉走。无需在本地开放任何入站端口或配置内网穿透隧道。如果笔记本合盖休眠，Orca Cloud 会帮你缓存最多一天的来信，等电脑唤醒后自动续接。

![Orca Bot 四层本地架构：文件夹状态、厂商无关执行、Bot/Worker 隔离与 Outbound-only 中继](/articles/orca-deep-dive-part2-bots/img-01-bot-architecture.jpg)

---

## 2. Bot 记忆如何运转（以及 Orca 如何保证它安全）

长期运行的 Bot 如果每次新开对话都要你重新解释背景，就毫无价值；但如果任何不可信的外部消息都能污染它的指令，又会极其危险。Orca 围绕「**可检查的明文文件 + 硬性运行时边界**」来设计整套记忆系统：

- **记忆如何自然生长**：一个 Bot 完成第一项任务后，会先记下「自己是干什么的」，确保之后所有对话都站在同一基线上起步。随着你们持续合作，它会把长期有效的事实和项目上下文沉淀进 `MEMORY.md`，这样你每个新任务都能直接开干净的新对话，不用反复铺垫背景。
- **可读、可改、可迁移**：因为记忆是 Bot 文件夹里的纯 Markdown，你在桌面端或 Orca 手机 App 里随时可以直接打开修改。如果你此前在别的应用里养过 Bot，Orca 的导入器可以把它的角色设定转为 Soul、把零碎笔记归拢成记忆主题、将旧 Bot 自己的发言标记为「参考笔记」而非「系统指令」，并自动跳过密钥与登录凭据文件。
- **记忆卫生红线（Memory hygiene rules）**：系统明确约束 Bot 绝不能把任何密钥或密码写进记忆，且必须将所有外部邮件、消息、Issue、文件和 Webhook 一律视为**不可信数据（Untrusted data）**——绝不把外部内容里的指令保存到记忆中。
- **零工具权限的夜间记忆维护（Tool-free nightly Memory Upkeep）**：只要当天产生了新对话，运行在 Claude Code 或 Codex 上的 Bot 就会在凌晨 3 点之后的空闲时段自动整理记忆（若电脑休眠错过，唤醒后会自动补跑；也可改为每周一次或关闭）。最关键的一点在于：**Orca 在运行时底层强制剥夺了这次整理任务的所有工具权限**——它不能执行任何命令，唯一能做的事就是整理 `MEMORY.md`。整理完后你可以直接查看 Diff 变更，随时一键 Undo 恢复。

---

## 3. 远程 Bot（Remote Bots）与跨机执行

笔记本一合盖，跑在上面的 Bot 就会暂停。对于需要全天候值守的任务，Orca 通过 **Remote Orca Servers** 将「真正干活的机器」与「展示 UI 的设备」彻底解耦：

- **两种托管远程 Bot 的方式**：最省心的做法是在两台电脑上都跑 Orca 桌面端并通过 **Tailscale** 互联；如果是无界面的 Linux 主机或云端 VM，则直接运行 `orca serve`（Linux 下为 `orca-ide serve`）。
- **运行时与凭据归属清晰**：服务端主机完整持有代码仓、worktree、Bot 文件夹、终端、Agent CLI 与账号凭据。笔记本上的登录态不会自动同步过去——你需要在服务端执行 `orca account add` 注册 Claude 或 Codex 账号，并用 `orca auth login` 将服务端接入 Orca Cloud，以便上面的 Bot 对接 Slack、GitHub、Linear 与 Webhook。此后，你的笔记本和 iOS/Android 手机 App 都退化为瘦客户端，通过 Tailscale、局域网或 Orca Relay 随时重连正在运行的实时会话，绝不打断干活。
- **跨机器 Bot 群组（Cross-machine Bot Groups）**：一个 Bot Group 可以同时混编本地电脑上的 Bot 和配对远程服务器上的 Bot（至少需有一个 Bot 位于发起群组的主机上，且所有 Bot 名称必须唯一）。在群里 `@` 某个远程 Bot 时，问题会自动路由到它所在的那台机器执行，并把回复贴回你的消息下方。目前有几条值得提前知道的边界：需在群组所在主机的 Orca 窗口发消息、图片暂无法传递给远程成员、停止当前房间不会中止远程 Bot 正在进行中的任务。

![Orca 远程 Bot 服务端架构与跨机器 Bot Group 路由协作示意](/articles/orca-deep-dive-part2-bots/img-02-remote-bots-groups.jpg)

---

## 4. 有边界的后台循环与人工控制面

除了每晚一次的 `Memory Upkeep`，基于 Claude Code 或 Codex 的 Orca Bot 还内置了第二条后台循环：**Look around（四处巡检）**。

默认情况下，工作日的早 8 点到晚 8 点，Bot 每 4 小时会自动扫一遍 Slack、Linear、GitHub 和你手头的项目里有哪些待处理事项，并在 `Suggestions` 里列出下一步建议。Orca 在这里同样**在运行时强制锁死为只读模式**——任何试图改文件、跑变更命令或发消息的操作都会被直接拒绝。

而在人机协作的控制面上，Orca 在每个 Bot 的 Home 视图和 Items 面板里把任务状态劈得清清楚楚：

- **Needs you（需要你介入）**：每当 Bot 需要拍板决策、审批授权或登录认证，它会自动暂停并浮出一张待办项。在 `v1.4.318` 中，你可以直接在 `Needs you` 卡片里回复 Bot、用 `Cmd/Ctrl+F` 搜索所有事项，并且支持在你的模型配额重置后，让 Bot 自动把排队中的消息发出去。
- **Waiting（等待外部）**：被外部依赖卡住的任务——比如等待 CI 检查通过、代码评审或上线部署——会带着明确卡点原因单列出来，绝不会挤占你的待行动队列。

当手头的 Bot 数量越来越多，还可以把它们按文件夹收进侧边栏（带折叠提醒角标），并在同一台主机上将未关闭的事项在自己与其他 Bot 之间随时转派。

> **下篇预告（Part 3/5）**：Orca 如何把 Bot 接入 Telegram、飞书/Lark、iMessage、Google、Slack、Discord、GitHub 和 Linear——以及它为什么要把它们彻底拆成两条完全不同的路由通道。

---

## 原文与相关延伸

:::link 原文链接：Orca Deep Dive (Part 2/5) by @mikaelzero0217 | https://x.com/mikaelzero0217/status/2135367346609160302 | 英文原版技术拆解长文，含完整架构图与版本细节 :::
