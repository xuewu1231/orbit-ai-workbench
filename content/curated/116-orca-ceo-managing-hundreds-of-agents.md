---
slug: orca-ceo-managing-hundreds-of-agents
layout: studio-tri
kind: curated
publisher: creators
coverFace: band
coverTitle: 一个人如何管理几百个 AI？Orca 创始人梁津晶深度访谈
category: X · oil-oil
title: 一个人如何管理几百个 AI 同时工作？Orca 创始人梁津晶深度访谈
subtitle: 4 人团队、95% 精力做产品、每天发一个稳定版（每版上百 PR），开源 ADE 平台 Orca 从 5 万星一路飙破 19.7 万 Star！oil-oil 完整整理课代表立正对 Orca 联创梁津晶的 66 分钟深度访谈：拆透 ADE vs Harness 分层、400+ Git Worktree 状态分流与自动 SOP、多平台 $200 订阅 + Handoff 降本法、100 位用户访谈产品直觉，以及回到 ToC 与软硬结合的下一站方向。
access: free
date: 2026.12.20
added: 2026-12-21T14:40:00.000Z
readingTime: 约 22 分钟阅读 · 含 4 张原创架构图、交互金句卡、3 套可复制工作流/访谈模板与开源直达入口
audioDuration: 22:00
originalAuthor: oil-oil (@I_am_oil_oil) · 访谈嘉宾：梁津晶 (@JinjingLiang)
originalOrg: X
sourceUrl: https://x.com/I_am_oil_oil/status/2134594423346659496
cover: "/covers/orca-ceo-managing-hundreds-of-agents.jpg"
coverAccent: emerald
coverSymbol: rings
pairedSkill: "x-article-editorial"
relatedSlugs: vibe-working-personal-ai-os,google-antigravity-zero-to-one-guide,solo-creator-sop-ai-super-individual
summary: oil-oil（@I_am_oil_oil）将课代表立正（@sunyuzheng）对 19.7 万 Star 开源多 Agent 工作台 Orca 联合创始人梁津晶（@JinjingLiang）的 66 分钟访谈整理成深度长文：完整拆解 ADE 架构定位、400+ 并行工作树管理与自动化 SOP、多厂商订阅省钱杠杆、4 人团队与大厂差异化竞争、100 位用户深度访谈方法论与 AI 时代创业方向判断。
studioNoteTitle: 这篇怎么读
studioNoteBody: 完整保留 oil-oil（@I_am_oil_oil）原版雕版风封面、全部 6 大章节原文、4 张原创高信息密度架构图与全部外部延伸链接；文首新增三分钟速览卡，文中补充架构对比速查表，文末提炼 3 套可直接复制落地的实战模板/提示词、6 句可划重点原声金句卡与 6 项可勾选行动清单——非常值得标记「★ 必精读」或「↻ 待二刷」反复拆解。
tags: Agent,产品思维,创业出海
order: 1
---

我把 [`@sunyuzheng`](https://x.com/sunyuzheng) 9 月采访 **Orca** 联创 [`@JinjingLiang`](https://x.com/JinjingLiang) 的 65 分钟访谈整理成长文。当时 Orca 才 5 万 Star，现在 Orca 快 **20 万 Star** 了——今天回头再看，梁津晶老师对于多 Agent 协同、借力增长和产品打磨的判断都非常值得学习。

> **视频来源与覆盖说明：** 本文完整整理自 YouTube 频道「课代表立正（超线性学院）」对 **Orca** 联合创始人 **梁津晶（Jinjing Liang）** 的深度访谈（[YouTube 原视频](https://www.youtube.com/watch?v=LZlbXApG60E)｜[超线性学院官方伴读](https://www.superlinear.academy/c/recording/orca)，总长 66 分 53 秒；完整覆盖 0:55–1:05:28 全部 14 个官方章节）。采访录制时，开源 Agent 工作平台 [Orca](https://github.com/stablyai/orca) 的 GitHub 标星已达 4.9 万，视频上线时达 7 万，截至整理时（2026 年 12 月 20 日）已突破 **19.7 万（197,581 Stars）**。录制期间 Orca 团队只有 **4 个人**，保持每天发布一个稳定版本、每版包含上百个 PR 的节奏。注：主持人课代表立正在本次采访之后投资了 Orca。搭配上手教程可阅读[《从 0 到 1 上手多 Agent 协作工具 Orca》](https://book.oiloil.org/articles/orca-from-scratch)。

:::tldr 三分钟速览：这场 66 分钟深度访谈最硬核的 5 个洞见
- **一句话定论**：多 Agent 时代的核心瓶颈不是写代码，而是**人与上百个并行 Agent 之间的协同管理**——不要在旧软件里硬贴聊天框，而要顺着通用 Coding Agent 往上搭（Build on Top of It）。
- **ADE vs Harness 三层清晰分工**：模型负责单次推理，Harness（Claude Code / Codex / OpenCode / Devin）负责带工具的执行循环，**ADE（Orca）** 站在 Harness 之上，70% UI + 30% CLI 统一管状态、工单、验收与跨工具交接。
- **管理 400+ 并行任务的 4 个杠杆**：统一做 `Running / Blocked / Done` 状态分流（只盯阻塞与已完成）+ 传统快速索引搜索 + 主 Agent 调度子 Agent 出可视化 HTML 报告 + 将 200+ 重复工作沉淀成远程定时 SOP。
- **反直觉省钱与增长打法**：用多平台 `$200/月` 第一方补贴订阅 + 一键 `Handoff` 上下文交接，把月耗数万美元的 API 账单压到极低；用**借力思维（Leverage Marketing）** 拥抱而非对抗 Claude Code/Codex，95% 精力磨产品照样跑出 19.7 万星。
- **下阶段看好的 4 条创业主线**：① 回到 **ToC 增量需求**（开发成本骤降 + 用户愿为算力付费）；② **软硬结合硬件**（国内供应链的天然护城河）；③ **算力托管与芯片到 Token 优化层**；④ **用 AI 改造/收购传统老旧行业**（如建筑业与高摩擦服务业）。
:::

在终端里同时开 5 个 Claude Code 窗口，大多数人就已经分不清谁在干什么了。

但在 Orca 的重度用户群体里，同时推进几十甚至几百个并行任务已经是常态。梁津晶自己就同时开着 **400 多个工作树（Git Worktree）**——即独立的本地工作目录，方便同时开发多个互不干扰的分支——其中大约一半已经按固定流程自动运行。

一个人怎么管理几百个 AI 而不把自己变成监工？一个 4 人团队为什么敢做一款和 OpenAI 的 Codex、Anthropic 的 Claude Desktop 功能高度重合的产品，还在只花约 5% 精力做营销的情况下做到近 5 万星（如今逼近 20 万星）？前半场聊多 Agent 协作的产品取舍和工程细节，后半场聊她从 Google 到 Y Combinator（YC）的三次创业复盘，以及接下来看好的方向。

---

## 一、什么是 ADE，它和 Harness 差在哪？

一开场，主持人先问了一个大家最常见的问题：平时已经在终端里用 Claude Code 或 Codex 写代码了，为什么还需要一个叫「ADE」的新工具？

梁津晶介绍，Orca 给自己的定位是 **ADE（Agentic Development Environment，面向 Agent 的集成开发环境）**，简单说就是一个让人和多个 Agent 协作的工作平台。跟直接在终端里开 Claude Code 相比，差别主要体现在三件事上：

- **把整条工作流的工具集成到一起**：很多工程师每天上班都是从 GitHub Issue 或 Linear 工单开始。在 Orca 里，可以直接把当天要做的 20 条 Linear 工单拉起成 20 个并行线程；每个线程的进展会自动回写到 Linear，后面的 Code Review 和测试也都集成在同一个界面里，不用在五六个软件之间来回切窗口。
- **支撑高并发与跨工具配合**：普通终端开到 5 个会话人就很难分清谁在干什么；在 Orca 里，很多用户同时推进 10 到 20 个功能，每个功能下面又有四五个不同的 Agent 互相配合——比如让 Claude Code 通过 Orca 去调度 Codex 一起干活。
- **不逼用户换工具，一分钟就能上手**：Orca 没有重写一套底层 Agent，用户可以直接在 Orca 自带的终端里继续用原本的 Claude Code 和 Codex。

### 为什么叫 ADE 而不是 Harness？

主持人追问了一个业内常混淆的概念：大家都在聊 [Harness（运行框架）](https://book.oiloil.org/articles/ai-agent-principles-and-ecosystem)，Orca 为什么管自己叫 ADE 而不是 Harness？梁津晶把两者的分层划得很清楚：

![ADE 与 Harness 的三层架构分工](/articles/orca-ceo-managing-hundreds-of-agents/img-01-ade-vs-harness.jpg)

- **Harness 是带工具调用能力的执行循环（Loop）**：大模型本身只是一次输入对应一次输出；Harness 负责把这个过程包成一个持续循环，并给它接上执行 Bash 命令、搜索网页等工具。Claude Code、Codex、开源工具 OpenCode 与 Pi，以及云端编程 Agent Devin 都属于 Harness。
- **ADE 站在 Harness 之上，负责「人与多 Agent 的协同管理」**：Orca 不直接绑定某个模型，也不自己写底层执行循环，而是把干活的循环交给用户本来就在用的 Claude Code、Codex、OpenCode 或 Devin，自己专注解决上一层的问题——怎么在一屏里看清上百个 Harness 的中途进展、在需要人类拍板时怎么快速给反馈，以及怎么审阅它们产出的代码或 HTML 设计稿。

主持人用一个平时常见的场景做了类比：自己在终端里用非交互命令（`claude -p`）传一条提示词，让它修改或翻译一份 Markdown 文件（中间按需输出结构化 JSON），这就是调用了一次 Claude Code 的 Harness；而 ADE 做的事情，是把同时调度 100 个 Claude Code 的过程做成系统化的界面和工具。

梁津晶补充说，现在的 Orca 大约是 **70% 图形界面（UI）加 30% 命令行工具（CLI）**：UI 方便人全局查看和审阅，CLI 则方便不同的 Harness 之间互相调用、协调各自的执行循环。

### 终端界面（TUI）还是图形界面（GUI）？

梁津晶觉得，选 TUI 还是 GUI 很大程度上是个人习惯问题，因此 Orca 两种视图都支持，既可选任意一种作默认界面，也可在同一个会话里随时切换。但她坦言，GUI 更新速度肯定赶不上 TUI，优先把 TUI 做好有三点原因：

1. **老用户迁移成本近乎为零**：Claude Code 和 Codex 的命令行用户远大于桌面端用户。很多开发者已经在 iTerm、Ghostty 里用惯了 Claude Code，直接兼容终端界面一分钟就能切进来。
2. **不被第一方新特性拖慢脚步**：即便是 Anthropic 自家的 Claude Desktop，功能进度也落后于 Claude Code 命令行版好几步。第三方若强行把每种交互都重画成 GUI，只要 Claude Code 新出一个模式（比如 Ultra Mode），就得重写前端渲染，迭代速度会被严重拖慢。
3. **天然兼容所有主流与新兴 Harness**：直接承载 TUI，用户不仅能第一时间用到 Claude Code 和 Codex 的最新特性，也能随时接入 Pi、OpenCode 等其他好用的 Harness。

---

## 二、多工具状态分流与省钱方案

### 1. 统一查看所有工具的状态

梁津晶说，Claude Code 自身其实已经带有不少编排（Orchestration）能力和多 Agent 视图，在这方面比 Codex 做得好很多。但一旦你要同时推进几百个分支、而且混用多个不同的模型工具，单一工具自带的视图就不够用了。

她自己同时挂着 400 多个 Git Worktree。Orca 做的第一步，是把跨越所有 Worktree 和所有 Harness（Claude Code、Codex、OpenCode 等）的运行状态汇总到同一个界面里做**分流（Triage）**：

- **正在运行（Running）**：不用管，让它继续跑；
- **阻塞等待（Blocked）**：卡在某个需要拍板的节点，需要人立刻回复；
- **已完成（Done）**：结果已经出来了，等待人立即验收。

这样人不需要挨个点开终端窗口翻日志，只需要盯着**「阻塞等待」**和**「已完成」**这两类状态即可。

她认为，大家往往低估了「跨工具集成」和「中立性」本身的价值：用户正在从单一厂商明显转向多厂商和开源模型混用。主持人对此深有同感，还补了一条给读者的实操建议：**AI 时代各家政策随时可能调整，绝不能把自己锁死在某一家工具里——平时就把常用的 [Skills（可复用的 AI 技能指令）](https://book.oiloil.org/articles/skill-guide) 放到一个公共目录下，不要塞进某一家工具的私有目录里。**

### 2. 多平台第一方订阅 + 一键交接（Handoff）省钱法

几百个 Agent 再加上日常自动化任务，Token 消耗非常惊人。梁津晶算过自己的账：如果全部按 API 按量计费，她一个人的月消耗能达到**好几万美元**。

![多平台订阅杠杆与一键上下文交接](/articles/orca-ceo-managing-hundreds-of-agents/img-02-subscription-handoff.jpg)

她的降本打法是**「多平台第一方订阅套餐 + 一键交接（Handoff）」**：

- **吃透第一方订阅补贴**：模型厂商按 API 计费的毛利率极高（如 Anthropic 和 OpenAI 的 API 毛利约 90%），但在第一方订阅套餐上给了大量补贴（Claude Code、Codex、Kimi 等），其中 **$200/月 档位最划算**。
- **多平台分散配置**：她基本只买 $200/月 档位，在常用的几个平台（Claude Code、Codex、OpenCode、Grok、Antigravity 等）上各买一两个订阅，就足够覆盖整月高强度开发与自动化开销。
- **限流不停工的 Handoff 交接**：哪怕多个 Claude Code 账号轮换也无法无限加号（平台会限流）。此时 Orca 的 **Handoff（上下文交接）** 就派上了用场——Claude Code 一旦触及用量上限，一键把当前会话上下文转给 Codex 接着干，工作流完全不断；Codex 用完还能继续切 OpenCode Go（接入 DeepSeek 等模型）、Grok 或 Antigravity。

对企业来说，成本同样是转向多工具的直接动力。梁津晶提到，很多科技公司的 Anthropic 账单如今已经超过工程师薪资开销，成为公司第一大支出，因此大企业也在积极评估 Codex 和各类开源权重模型。

---

## 三、4 人团队怎么和大厂竞争？

面对「Orca 的很多功能和 Claude Desktop、Codex 桌面端高度重合，大厂完全可以自己做」的尖锐提问，梁津晶没有回避，直接承认单靠当前功能领先算不上长久壁垒，随后从三个维度拆清了差异。

### 1. 和 Anthropic、OpenAI 差在哪

- **商业动机（Incentive）天然不重合**：模型大厂的核心利益是生态锁定（Lock-in），它们没有动力去把「如何把 Claude Code 的活一键转给 Codex」「怎么统筹多套竞品订阅额度」做好。
- **所处环境与痛感不同**：Anthropic 和 OpenAI 内部团队拥有几乎无限的 Token 额度，很难切身焦虑「某个订阅快到期、额度不够用怎么切号」「怎么用最低成本最快把功能推上线」。
- **组织速度与吃狗粮密度**：大厂改功能要过 PM 调研和内部排期；而 4 个人的 Orca 自己既是产品经理又是重度开发者，**每天发布一个稳定版本，每版上百个 PR**。多终端编排和跨会话 Handoff 是 Orca 第一天就定下的核心能力（Orca 取自 *Orchestration for Agent*），而 Codex 直到访谈当周才刚补上会话自我感知（Self-aware）与跨会话交接能力。

### 2. 和 OpenCode、Pi 差在哪

OpenCode 和 Pi 只是在「接入不同大模型」上开放，但在 **Harness 层面并不开放**——选了它们就必须放弃 Claude Code，改用它们内置的执行循环。事实上 Claude Code 作为 Harness 的体验极强，很多开发者即便装了 Pi，最后还是宁愿在 Claude Code 里挂载中转 API 去调 DeepSeek、GLM 或 Kimi。

Orca 的策略正好相反：**借力而不是替代**。继续原封不动用你最顺手的 Claude Code / Codex，再叠加 Orca 的并发管理、工单集成和跨会话编排，不逼用户做二选一。

### 3. 从 Ghostty 踩出来的三个工程硬伤

团队此前做 AI 界面测试 Agent（Stably）时会话管理被客户夸好用，同时自己重度用 Ghostty、iTerm 切屏跑多 Agent，却踩出了传统终端的**三个硬伤**：

1. **没有以 Worktree 为中心的生命周期管理**：传统终端只管切屏，不管 Git Worktree 的创建清理，也不管 PR 状态流转。
2. **缺少结构化的 Agent 状态接口**：iTerm / Ghostty 里最多改一下标签页标题，开几十个根本看不清谁卡住了。Orca 把 Agent Status 做成了结构化状态和开放 API，支持 Extension 让用户自搭管理视图。
3. **软件一更新就杀掉所有后台会话**：Ghostty / iTerm 每次升级重启，后台跑着的 50 个终端会话全部中断，导致没人敢升级。为了支撑「日更且大家愿意每天升级」，Orca 为每个终端会话（PTY 伪终端进程）在本地数据库做了**快照与恢复机制**——更新重启后，历史记录、正在跑的 Agent 和本地 Dev Server 都不会被杀掉。真正难的是**同时托管几百个 PTY 还不爆内存**，团队在底层缓存和存储性能上花了不少工夫。

:::guide 架构速览：4 类开发工具到底差在哪？
| 维度 | 传统终端（Ghostty / iTerm） | 第一方 Harness（Claude Code / Codex） | 开源 Harness（OpenCode / Pi） | ADE 平台（Orca） |
| --- | --- | --- | --- | --- |
| **定位层级** | 终端容器 | 单一厂商执行循环 | 多模型执行循环 | 站在所有 Harness 之上的协同层 |
| **多厂商中立 & 交接** | 无内置上下文交接 | 偏向自家生态 Lock-in | 开放模型，但绑定自家循环 | 原生兼容各家 Harness + 一键 Handoff |
| **高并发状态可见性** | 仅改 Tab 标题，开 10+ 即失控 | 单工具视图，跨工具割裂 | 侧重单会话体验 | 结构化 `Running / Blocked / Done` 全局分流 |
| **升级重启保活** | 升级即杀掉全部后台会话 | 依赖宿主终端 | 依赖宿主终端 | 本地 DB 托管数百 PTY 快照，日更不断线 |
:::

主持人听完感慨：**从原型（Prototype）到真正的正式产品（Production）之间有一道很深的鸿沟，能力不够时甚至看不见这道鸿沟。** AI 能把人很快带到鸿沟边上，但真正跨过去依然考验软件工程功底。

---

## 四、一个人怎么管 400 多个任务？

对大多数人来说，同时管 400 多个 Agent 听起来像天方夜谭。梁津晶拆解了让高并发跑得起来的另外三个关键做法，以及 UI 插件生态与真实重度用例。

### 1. 像搜文档一样搜终端

两篇文档看列表一眼能找到，1000 篇文档必须靠搜索。管理几百个 Agent 会话完全一样。Orca 在底层做了一套**传统的快速索引搜索**（而不是耗时较长的 Agentic 搜索），把每个会话标题、Worktree 名称、关联的 Linear 工单关键词全部纳入排序——想查三天前某个功能的进展，搜关键词秒跳回对应终端。

### 2. 让 Agent 管理 Agent

![一个人调度 400+ 并行任务的工作闭环](/articles/orca-ceo-managing-hundreds-of-agents/img-03-400-agents-loop.jpg)

真靠人肉盯几百个终端是不现实的。重度用户的做法，是用 Orca CLI 写一套编排脚本（Recipe），把整套开发流程串起来交给主 Agent 调度子 Agent：

1. 读取 Linear 工单，收集需求并写出设计文档；
2. 对设计方案做多轮评审与校对；
3. 编写代码实现（常见组合：Claude Code 指挥 Codex 等工具干活）；
4. 调用 Orca 内置的浏览器自动化（Browser Use）和手机模拟器做 QA 测试；
5. 最后交出一份 PR 和一份**可视化 HTML 报告**（借助内置的 Artifact Sharing 功能直接审阅或分享团队）。

人只在开头交代清楚目标、验收标准、大致步骤和历史踩坑，中间基本不插手，最后检查 PR 和报告。**遇到重大决策必须问人时，很多用户提前立规矩：别甩大段纯文本，直接生成一个可视化 HTML 页面在内置浏览器里展示，人扫一眼拍板就继续跑。**

### 3. 把重复工作做成定时 SOP

她挂着的 400 多个任务里，大约有 **200 多个**已经跑成了固定 SOP，类似 OpenClaw 的「管理线程（Manager Thread）」，借助 Orca 自带的 Automation 部署在团队共享远程主机上定时执行：

- **每小时巡检的发版 Agent（Release Agent）**：日更稳定版要挑分支、去 Linear 和 Slack 翻内测 Bug。现在 Release Agent 每小时自动跑一次推进发版，只有遇到必须由人拍板的问题时才发一条 Slack 消息找她。
- **社区与社媒每日分流**：4 个人同时维护庞大的 Discord、微信群和数万粉丝 X 账号，自动化 Agent 每天归类问题、整理反馈并给回复建议。

### 4. UI 插件（Plugin）和 Skill 的区别

面向 AI 的插件很像 Skill（给 AI 看的指令与命令集合）；但 Orca 重点推进的 **Plugin 更偏向给人类用的交互界面扩展**。现在 Orca 内置了 Markdown 编辑器和可直接画圈批注的 HTML 编辑器；未来芯片专有格式、PPT 编辑、甚至左边 Claude Code 生成视频后右边直接剪辑视频的垂直界面，都将交给插件生态。

### 5. 重度用户平时在做什么

早期用户与 Cursor / Claude Code 高度重合，先做个人项目（Web / 移动 App / Electron 桌面应用），提效后再带入公司：

- **个人自动化（每日股票分析）**：左边 Claude Code 搜集整理当天信息，右边实时打开它生成的 HTML 股票分析页，人直接在页面画圈批注发回给左边一起迭代。
- **大公司批量 PR 审查**：一位 Cloudflare 工程师每天上班有 20 个 PR 要审，直接丢给一个主 Agent，用 Orca 的**嵌套工作树（Nested Worktree）** 一次性拉起 20 个子 Worktree 并行跟进，下班前喝杯咖啡统一验收交差。

---

## 五、三次创业、增长与用户访谈

### 1. 从 Google、YC 到 Orca 的三次迭代

2016 年毕业后受限于国际学生身份，梁津晶先做了量化投资，后加入湾区 Google（联创来自 Uber）。真正出来创业时这波 AI 还没火，手头没有完美点子，她很干脆：**「管他呢，先挑一个能上手的干起来。」** 三个项目个个都跑出了真实用户和收入：

1. **第一站（线上活动直播，入选 YC）**：赶上疫情尾声做婚礼和企业活动直播，进了 YC。但毕业复盘发现致命硬伤——**留存率太差**（婚礼几乎是一次性的），永远靠花钱拉新很难做成十亿美金级大公司。
2. **第二站（Stably，AI 软件测试）**：吸取教训转向高频开发者工具，签下不少企业客户。
3. **第三站（Orca，通用 Agent 工作平台）**：观察到**几乎所有专业工作流都在向通用 Coding Agent 收拢**——甚至连视频剪辑，人们都开始让 Claude Code 看帧、剪辑并调用 Seedance 生成素材。既然此前为测试 Agent 打造的调度底座已被客户夸好用，干脆全面转向更通用的 Agent 工作平台。

### 2. 95% 做产品，怎么只用 5% 营销跑出 19.7 万星？

- **好的产品品味（Taste）依然拉开巨大差距**：她特意反驳了「现在靠 AI 随便捏一个产品就行」的说法——至少在未来一年内，把产品真正做到好用仍需要大量时间和 Token 的持续打磨。
- **高留存撑起口碑复利**：开发者对多 Agent 新工具爱尝鲜，初期拿流量不难、难在留存。用户把同类工具挨个试一遍，无论先试还是后试 Orca 最后大多会留下来，高留存撑起了「一传二、二传三」。
- **借力定位 & 借力营销（Leverage Marketing）**：绝不把自己摆在 Claude Code 对立面逼用户二选一，而是定位为「帮你把刚买的 Claude Code 和 Codex 用得更好」。Claude Code 或 Codex 一发新功能，他们主动点赞并花 5 分钟分享「怎么在 Orca 里用好这个新技巧」，随手一发就能拿几百赞。

### 3. 100 位用户访谈与产品直觉

![从 100 位用户访谈到产品落地闭环](/articles/orca-ceo-managing-hundreds-of-agents/img-04-100-interviews-loop.jpg)

1. **执行力不是只会写代码，而是落地能力（Land）**：搞清赛道玩家、找出真痛点、快速落地——每一步背后拆着十个具体细节。YC 最看重的恰恰是不管给什么点子都能打通落地的执行力。
2. **回到白板，给 100 位用户打电话深度访谈**：遵循《The Mom Test》原则，绝不问「你愿不愿意买」，只问已发生的事实与真实花销：
   - 你当初为什么会想到要解决这件事？
   - 之前试过哪些替代方案（如为什么不用现成 Zoom），哪里没满足你？
   - 既然这个问题这么重要，你在类似方案上实际花过多少钱？
   - 结合 YC 导师 **Michael Seibel** 的 B2B 铁标准：摸清对方去年营收、增速、最大开支，**你解决的问题能不能排进对方的第一或第二大预算？**（她正是靠直接问几十家朋友和客户，发现科技公司第一大软件账单已从 Datadog 变成了 AI 预算。）
3. **借力客户土办法 + 用 AI 同时推 3 版试错**：先听客户内部做过什么土办法拿到 Baseline；痛点确认后不赌一次猜中，直接用 AI 同时出 3 版不同方案收真实反馈（比如 Agent Status 栏最初丢在右边没人看，反复挪动改了好多版才定型）。
4. **听反馈但守住创始人直觉，以及两次关键顿悟**：
   - 数据最多告诉你 20%–30% 的信息，最终拍板靠创始人的心智模型与 Product Sense；
   - **顿悟①**：拿不准时把自己当标准用户，先选能真切提效自己团队的方案；
   - **顿悟②**：看清 AI 产品路线分化——**路线 A（旧软件贴聊天框）** 存在巨大的上下文损耗（Context Loss）；**路线 B（基于通用 Coding Agent 往上搭）** 顺势而为、不要去跟通用底座对抗（*Build on Top of It, Don't Fight Against It*）。
5. **自然流量冷启动**：踩准时间点接住自然 Inbound 需求，同时善用平台搜索流量——团队大胆成为 GitHub 上最早标出 **ADE** 标签的项目，顺着搜索增长吃到了大量自然流量。

---

## 六、为什么不焦虑，以及看好的 4 个方向

### 1. 乐观的底气与清醒的担忧

- **不是零和游戏**：按掌控整颗行星能量的「I 类文明」来算，人类可能还在十亿分之一的路上——做饭机器人没普及、火星探索、生物医疗和地球开发还有无数空白，远不是「OpenAI 和 Anthropic 吃完蛋糕别人没饭吃」。
- **AI 与人类智能是互补的（像人类与虎鲸 Orca）**：AI 会沿它擅长的维度突飞猛进，但在原创直觉与人性洞察上与人类互补。主持人补充：AI 原生一代会反过来重估 **craft（手艺）、兴趣、passion（热情）与 mastery（精进）**。
- **清醒的担忧**：如果「人机互补」不成立，社会财富分配会面临严峻挑战；就像维多利亚时期纺织技术革新在历史长河里只是一瞬，落到亲历者头上却是决定人生的 5 年转型阵痛。所以非常理解各行各业的焦虑，但对自己而言保持适应力就不会慌。

### 2. 接下来看好的 4 类创业机会

| 方向 | 核心逻辑与 ROI 变化 | 切入原则 / 代表案例 |
| --- | --- | --- |
| **1. 回到 ToC 应用** | B2B 采购反因 AI 纠结而变慢、易解约；ToC 开发成本骤降 + 用户告别免费心态、愿为算力付费 | 避开和 TikTok 抢时间的零和内卷，做「过去成本太高做不出来」的增量需求（类似 iPhone 催生 Uber / Airbnb） |
| **2. 软硬结合硬件** | 中国硬件供应链的综合优势美国多年难追平，是国内创业者的天然主场 | 硬件 + AI 软件深度结合（如已跑出的 AI 录音笔 Plaud） |
| **3. 算力托管与芯片软件优化** | 芯片/存储/算力一两年内仍紧缺（高配 MacBook Air 脱销）；非单一垄断市场存在细分套利 | 企业模型私有化托管（Self-host）、算力聚合、芯片到 Token 之间的 CUDA 旁路软件优化层 |
| **4. FDE 落地与改造传统行业** | 强适应力跟热点做 AI 咨询落地；或直接收购老旧传统公司，用 AI 填平前沿模型与一线场景的巨大鸿沟 | 建筑业、高摩擦传统垄断服务（如 60 美元服务层层人工转手等一个月），AI 在这些行业是纯增量 |

---

## 附：可直接复制落地的 3 套实战模板与提示词

```prompt 模板 1 · Orca 风格「主 Agent 调度子 Agent 全自动流水线 Recipe」指令
你现在担任本任务的主调度 Agent（Manager）。针对需求：[贴入工单 / 功能描述]，请按以下 5 步流水线推进，并严格遵守汇报规则：

1. 【需求与设计】：拆解边界条件与技术方案，输出简明设计文档。
2. 【多轮自审】：切换审查视角挑出至少 3 个潜在架构漏洞或回退风险并修正。
3. 【分治实现】：在独立分支/工作树内编写代码，保持改动原子化、测试可独立运行。
4. 【真实验收】：通过浏览器自动化或端到端测试脚本实测核心路径，附真实运行结果。
5. 【可视化交付】：不要在终端甩大段纯文本！请输出一份单页可视化 HTML 验收报告（含改动摘要、前后对比、风险清单与待拍板选项），方便我一眼扫完直接决策。

汇报规则：运行顺利时无需打断我；只有触发需要人类拍板的架构分叉（Blocked）或全部验证通过（Done）时，再给我精炼摘要。
```

```prompt 模板 2 · 跨工具中立「多平台额度切换 Handoff 上下文交接卡」
当前对话的订阅额度即将触及上限，我准备把任务一键交接（Handoff）给下一个模型/Harness（如 [Codex / Claude Code / Antigravity / OpenCode]）无缝续跑。

请立刻整理一份高密度的《HANDOFF.md 交接上下文》，必须包含：
1. 【最终目标与验收标准】：一句话说明做到什么算完成。
2. 【已完成清单】：已修改的文件路径、关键提交或已完成步骤。
3. 【当前精确卡点】：下一步第一件要做的事 + 相关代码行号/报错信息。
4. 【已验证的坑与禁区】：已经试过且失败的方案（防止下一个 Agent 重复踩坑）。
5. 【续跑首句指令】：给我一段可直接粘贴给下一个 Agent 的启动指令。
```

```prompt 模板 3 · 《The Mom Test》+ YC Michael Seibel 100 位用户深度访谈脚本
任务：我要针对 [目标行业/痛点方向] 做真实用户电话访谈（绝不推销产品、不问「你愿不愿意买」）。请帮我把下面这套结构化访谈提纲细化为 25 分钟自然对话脚本与记录表：

【事实回溯（The Mom Test 三问）】
1. 你最近一次遇到 [核心痛点] 是什么时候？当时发生了什么促使你决定必须解决它？
2. 你之前试过哪些替代方案或内部「土办法」（脚本/外包/现成工具）？它们具体卡在哪里没满足你？
3. 为了解决这类问题，你们过去一年实际花了多少钱（软件费 + 人力时间）？

【预算优先级核查（Michael Seibel B2B 四问）】
4. 你们团队目前第一和第二大软件/AI 账单分别花在什么上？
5. 在你现在的季度目标里，这件事能排进 Top 2 优先级吗？如果不能，排在它前面的是什么？

请输出：① 访谈逐字发问话术；② 访谈后 3 分钟填完的标准化复盘表格（含「真实付费意愿」与「现有土办法基线」字段）。
```

---

:::quotes 梁津晶原声金句（可划重点 / 复制 / 生成分享卡片）
- 找对工具的方式不是去对抗通用 Coding Agent，而是顺着这股趋势建在它上面（Build on Top of It, Don't Fight Against It）。 | 梁津晶 | 产品路线顿悟 | 旧软件硬贴聊天框有巨大上下文损耗，承接通用 Agent 底座才是顺势而为。
- 从原型（Prototype）到正式产品（Production）之间有一道很深的鸿沟，能力不够时甚至看不见这道鸿沟。 | 课代表立正 | 工程深水区 | AI 能很快把人带到鸿沟边，但管理几百个 PTY 不爆内存、日更不断线，拼的仍是扎实工程功底。
- 你解决的问题够不够大，能不能排进客户的第一或第二大预算？如果连这些都不知道，产品设计和对外宣传都是在隔靴搔痒。 | 梁津晶（引 Michael Seibel） | 100 位用户访谈 | 别靠问卷和臆想，直接打电话问真实营收、最大账单和已发生的替代方案花费。
- 哪怕普通人也别陷入零和焦虑——按 I 类文明尺度来算，人类可能还在十亿分之一的路上，对构建者来说能做的事太多了。 | 梁津晶 | 乐观底气 | AI 时代不是巨头分完蛋糕别人没饭吃，而是大量过去成本太高做不出来的增量需求刚被解锁。
- 至少在未来一年内，「靠 AI 随便捏一个产品就行」是错的——把产品真正做到好用，依然需要大量时间、品味与 Token 的持续打磨。 | 梁津晶 | 产品品味 | 初期拿尝鲜流量不难，真正撑起 19.7 万 Star 口碑传播的是极高留存率。
- 绝不能把自己锁死在某一家 AI 厂商里——平时就把常用的 Skills 放到公共目录，养成跨工具协作与交接的习惯。 | 课代表立正 & 梁津晶 | 跨工具中立 | 模型政策与价格随时变化，跨 Harness 中立性是个人与企业的双重保险。
:::

:::actions 读完就能立刻落地的 6 个动作
- 把自己常用的 `Skills`、`AGENTS.md` 与核心提示词从单一工具私有目录迁到一个跨工具公共目录，建立厂商中立的工作资产。
- 试一次「状态分流」习惯：并行跑多个 Agent 时只处理 **Blocked（需拍板）** 和 **Done（待验收）**，不再来回切屏当监工。
- 遇到复杂任务需人类决策时，要求 Agent 生成**单页可视化 HTML 预览报告**，用扫一眼替代读几千字终端日志。
- 盘点自己正在付费的 AI 订阅与 API 账单，评估用第一方主力订阅 + Handoff 上下文交接替换昂贵零散 API 调用。
- 打算做新产品或新专栏前，强迫自己用 *The Mom Test* 真实打 10 通电话（问已发生事实与真实花销），先拿到客户现有「土办法」基线。
- 挑一项每周重复 3 次以上的繁琐动作（如发版巡检、评论归类、周报汇总），先亲手跑顺标准后再封装成定时自动化 SOP。
:::

---

## 原文、开源仓库与延伸阅读

:::link Orca 开源仓库（GitHub · 19.7 万+ Stars） | https://github.com/stablyai/orca | 面向多 Agent 协同的开源 ADE 工作平台，支持 Claude Code / Codex / OpenCode 并发管理、Worktree 生命周期与一键 Handoff :::

:::link YouTube 原访谈视频（课代表立正 · 66 分钟完整版） | https://www.youtube.com/watch?v=LZlbXApG60E | Orca CEO 梁津晶深度访谈：分享硅谷 AI 高手如何管理数百个 AI 为自己工作 :::

:::link Oil Book 精排完整版（带目录与划线批注） | https://book.oiloil.org/articles/orca-ceo-managing-hundreds-of-agents | oil-oil 整理的本篇访谈知识库精排原页 :::

:::link 从 0 到 1 上手多 Agent 协作工具 Orca（实操教程） | https://book.oiloil.org/articles/orca-from-scratch | oil-oil 撰写的 Orca 零基础安装、Worktree 与多 Agent 编排实操指南 :::

:::link 超线性学院官方伴读社区 | https://www.superlinear.academy/c/recording/orca | 课代表立正（超线性学院）本期访谈官方伴读讨论与补充资料 :::

:::link 延伸阅读：AI Agent 底层原理与 Harness 生态全景 | https://book.oiloil.org/articles/ai-agent-principles-and-ecosystem | 延伸理解文中提到的 LLM / Harness / ADE 分层与各家执行框架差异 :::

:::link 延伸阅读：Skills 实战编写指南 | https://book.oiloil.org/articles/skill-guide | 如何将可复用 AI 技能指令整理到跨工具公共目录中长期复用 :::

### 整理作者 oil-oil 作品矩阵

- **GitHub**：[github.com/oil-oil](https://github.com/oil-oil)
- **知识库 Oil Book**：[book.oiloil.org](https://book.oiloil.org)
- **UI Skill 库**：[ui.oiloil.org](https://ui.oiloil.org)
- **视频录制工具**：[studio.oiloil.org](https://studio.oiloil.org)
