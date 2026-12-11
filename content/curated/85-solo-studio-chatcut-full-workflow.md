---
slug: solo-studio-chatcut-full-workflow
layout: studio-tri
kind: curated
publisher: creators
coverFace: band
coverTitle: 一人内容工作室 · AI 剪辑全流程
category: X · 麦当mdldm
title: 一人内容工作室：除了录口播，剩下全交给 AI｜AI 自媒体剪辑全流程
subtitle: 单条出差下午做完、全网 121.9 万播放的保姆级开源实操：麦当完整公开「热点选题 → 语音口喷 → 写稿 Skill → 录口播 → Agent 遥控 ChatCut 粗剪/双语字幕/弹窗特效/AI 审稿补画面 → 导出与多平台定时发布 → 麦田 8 平台数据闭环」全链路。
access: free
date: 2026.12.09
added: 2026-12-11T09:19:00.000Z
readingTime: 约 10 分钟阅读 · 含 20 张全流程实拍截图、全套原话 Prompt 与开源 Skills
audioDuration: 10:00
originalAuthor: 麦当mdldm (@czzzzzzJ_)
originalOrg: X
sourceUrl: https://x.com/czzzzzzJ_/status/2130633575120650342
cover: "/covers/solo-studio-chatcut-full-workflow.jpg"
coverAccent: emerald
coverSymbol: rings
pairedSkill: "x-article-editorial"
relatedSlugs: solo-content-studio-sop,antigravity-chatcut-solo-workflow,antigravity-chatcut-daily-video
summary: 麦当（@czzzzzzJ_）用一条全网 121.9 万播放的真实爆款案例，一步步公开「除了录口播，剩下全交给 AI」的 8 步一人内容工作室全流程，附写稿/剪口播/麦田发布全套开源 Skills 与可直接抄的 Agent 对话指令。
studioNoteTitle: 这篇怎么读
studioNoteBody: 完整保留麦当（@czzzzzzJ_）原版封面、长文原文与全部 20 张实操截图（从 Grok Bot 热点雷达、ChatCut 逐字稿粗剪与双语字幕、AI 自动联网补 8 个弹窗，到 6 平台定时发布与麦田 121.9 万播放复盘大屏），所有对话指令可一键复制，全部开源 GitHub 仓库与工具站点可直接点击。
tags: 一人工作室,ChatCut,AI剪辑,自媒体全流程
order: 1
---

之前我发过一条麦田的分享，全网 **100 多万播放**。

但好笑的是这条内容其实是我出差的时候完成的，我人在北京。

全程基本上除了录口播之外，剩下的东西全是 AI 帮我完成的。就是一篇稿件，除了内容是我自己的，剩下都是 AI 来执行。

前段时间我还在说，我一直是在做中长类教学内容出身的。之前做一条 10～15 分钟、10 分钟以上的视频，差不多要半周到一周左右的制作时间，而且是非常赶的情况下。但目前竟然**一天一人一下午就搞定了**。

所以 AI 现在已经有生成这些东西的能力了。

只要你这个人是有想表达的东西的、是有内容的，其实就可以把完整的流程跑通。

今天给大家来一个手把手的教程。告诉你应该怎么把它做起来。

![一人内容工作室 8 步 AI 自媒体全流程总览](/articles/solo-studio-chatcut-full-workflow/01-workflow-overview.jpg)

---

## 第一步：选题

首先第一步就是选题嘛。一篇内容的绝对核心是选题，能不能爆，主要靠选题。

选题的话，我这边有几个方案：

### 1. Grok Bot 小镇里的选题 Bot

小镇里有一个「X 热点雷达」，每天早上 8 点按你的领域把热点推给你，Prompt 免费复制，扔给你的 Bot 就能跑。配合「个人选题 Bot」一起用，热点和你自己的经历能对上。

- 👉 X 热点雷达：[mdldm.club/grok-bots/C01](https://www.mdldm.club/grok-bots/C01)
- 👉 个人选题 Bot：[mdldm.club/grok-bots/C11](https://www.mdldm.club/grok-bots/C11)

![Grok Bot 小镇「X 热点雷达」与「个人选题 Bot」](/articles/solo-studio-chatcut-full-workflow/02-grok-bot-radar.jpg)

### 2. 我的付费教程：用 Codex 做一个自己的 AI 内容系统

这套是我用 Codex 三天上线的一个 AI Newsletter 产品，每天自动生成内容、自动发信，相当于给自己搭了一套选题和内容系统。

- 👉 [mdldm.club/series/6a46ac95f3cf8eba49f38c16](https://www.mdldm.club/series/6a46ac95f3cf8eba49f38c16)

![用 Codex 搭建的 AI Newsletter 选题与内容系统](/articles/solo-studio-chatcut-full-workflow/03-codex-newsletter.jpg)

另外，卡兹克做的 **AIHOT** 也值得用起来，一个专门追 AI 热点的项目，每天的新模型、新产品、新论文都给你排好了：

- 👉 [aihot.news](https://aihot.news/)

### 3. 直接让 ChatCut 帮你选题

不想自己搭的话，ChatCut 里也能直接做选题，我自己试下来有两种用法：

- **定时任务**：跟 Agent 说一句，它每天按时帮你把热点整理好，给出选题。建好以后在侧边栏「定时任务」里能看到日历排期（第七步有截图），需要 ChatCut 开着、电脑醒着。
- **数据复盘**：发过的视频数据会回到 ChatCut 的数据看板，一键发起 AI 复盘，它会对比你哪条好、哪条差，直接给出下一期的选题建议（看板长什么样，见第八步）。

```prompt title="ChatCut 每日热点 + 数据看板自动选题指令"
每天早上 8 点，帮我整理 [AI 领域] 今天最值得做的 5 个选题，结合我数据看板里表现最好的几条，告诉我每个选题为什么值得做。
```

热点从外面来，复盘从自己的数据来，两边一对，选题基本就不愁了。

---

## 第二步：口喷

第二个就是口播啊。口播这个内容其实是我比较擅长的，大家是否擅长其实无所谓：

- 如果你擅长写稿，你就拿手写稿子
- 如果你擅长视频、表达比较好，你就用口喷

但是我强烈建议大家：装一个语音输入法。我用的是网易的「叭哥说」，类似的东西有很多。你说话一定是比打字快的，这个因人而异，但大部分人都是。

所以大家看，其实到此为止，我需要前期去构思的就这两点：

1. 通过 AI 去帮我获取足够多的选题
2. 结合自己的观点和想法，把我的内容口喷出来

这个口喷对内容质量的要求其实并不高。我说的是，对你整个行文格式、爆点、内容架构的要求不高，对吧？因为后面我们都可以通过 AI 去优化。**观点是你自己的，这个最重要。**

---

## 第三步：写稿

再接下来就是写稿嘛。写稿这块其实就一句话：**能用好模型就别用坏模型。**

现在我觉得合格的就两个，要么你用 **Opus** 去做，要么你用 **Gemini** 去做，尽量把它的行文格式梳理成人话。

我一般是这么跟它说的，大家直接抄：

```prompt title="口喷草稿整理成口播稿 Prompt（麦当原版）"
下面是我用语音输入法口喷的一段内容，帮我整理成一篇可以直接录的口播稿：
1. 观点、例子、数据都用我的，不要自己加，不要编
2. 保留我的说话方式和口头禅，句子短，像我平时说话，不要书面腔
3. 开头 3 句话内抛出最反常识的那个点，结尾收成一句金句
4. 帮我理顺逻辑，删掉重复和绕的地方，按「钩子 → 观点 → 例子 → 升华」排
5. 控制在 [××] 字左右，录出来大概 [×] 分钟
写完再给我 3 个可选标题。

[粘贴你的语音口喷原文]
```

如果你要 skill 的话，我有一个自己的写稿 skill，专门把口述整理成我的风格，观点口播、脚本、商单都能写：

- 👉 [github.com/CzzzzzzJ/mdldm-skills · content-script-local-draft](https://github.com/CzzzzzzJ/mdldm-skills/tree/main/skills/content-script-local-draft)

---

## 第四步：录制

拿到稿子，基本上就是录制了，这一步的要求其实不高。

- 我这里的硬件方案就是一台 **大疆 Pocket 4**
- 如果你跟我一样，是录屏加展示的效果，撑死了再在电脑上装一个 **Screen Studio**
- 或者前段时间看 [@I_am_oil_oil](https://x.com/I_am_oil_oil) 发了一个 **oil Studio**，大家可以支持一下：[studio.oiloil.org](https://studio.oiloil.org/)

到此为止，你手头上应该有两样东西：

1. AI 帮你处理好的口播稿
2. 你的视频的原始素材

那到这里，需要你来准备的东西就结束了。后面完整的流程，就是用 AI 去帮你处理这些素材。

---

## 第五步：用 ChatCut 剪辑

那我这里剪辑用的是 **ChatCut**。

它现在已经不只是一个 AI 剪辑软件了，接了一批最好的视频和图片模型，能做数字人、音色克隆、AI 广告，找素材、剪辑、生成、发布、看数据，在一个对话里就能走完。说白了就是**一个人的内容工作室**。

![ChatCut 一人内容工作室功能全景界面](/articles/solo-studio-chatcut-full-workflow/04-chatcut-studio.jpg)

最方便的是什么呢？你可以完全通过 Agent 去遥控 ChatCut，帮你把内容处理好。Claude Code、Codex、Antigravity、Cursor、WorkBuddy 都可以，你本来就在 Agent 里查资料、写稿子，剪辑接着在同一个对话里做，前面聊过的东西它都记得，不用重新交代。

装起来也很简单，在你的 Agent 里输入这一句就行：

```prompt title="Agent 一行安装 ChatCut 指令"
Read https://chatcut.io/desktop to install ChatCut
```

或者直接去官网下载桌面端：[chatcut.io](https://chatcut.io/)。

下面拿我最近剪的一条口播给大家看看，每一步都是我的原话。

![Agent 直接遥控 ChatCut 剪辑口播对话界面](/articles/solo-studio-chatcut-full-workflow/05-agent-chatcut-init.jpg)

### 1. 建项目

```prompt title="步骤 1 · 建项目与自动排时间线原话"
我录了一篇口播，已经录好了，在 [NAS 视频素材下的文件夹] 里。你先找到对应的视频文件，然后 ChatCut 帮我初始化这个项目，我们要剪它。
```

AI 自己去找到原片，导进 ChatCut，自动转录。我录了两段，它对比开头结尾判断出谁前谁后，直接排好时间线。

### 2. 粗剪：像改稿一样剪视频

这个是我最喜欢的。ChatCut 能把时间线导出成一份文字稿，AI 像改作文一样，把重复的、口误的、录失败的那几遍划掉，写回去，画面和声音就跟着一起剪掉了。口头禅、停顿也是一键去掉。

两段原片快 7 分钟，粗剪完不到 5 分钟。

![ChatCut 像改文字稿一样自动完成粗剪与去气口](/articles/solo-studio-chatcut-full-workflow/06-rough-cut-text.jpg)

### 3. 字幕：中英双语，还要有高级感

```prompt title="步骤 3 · 中英双语字幕与样式微调原话"
先去加字幕。我这次选黑底白字吧，希望这次是中英文双字幕。
整体往下平移一点，现在挡着下巴了。把样式优化一下，现在样式有点像机打，设置一下新的字体、背景和位置，确保它美观、好看、有高级感。
```

识别错的词，在转录里改一次，字幕全部跟着变对。样式它去 ChatCut 的字幕模板库挑了一个，再帮我微调：中文大、亮，英文小、斜体、暗一档。

![中英双语高级感字幕实机效果](/articles/solo-studio-chatcut-full-workflow/07-bilingual-subtitle.jpg)

### 4. 特效：没截图，就做情景还原

```prompt title="步骤 4 · 数据图表与纸卡弹窗情景还原原话"
接下来加一些样式。比如前期提到的评论区内容没法放真实截图，可以用样式生成图片弹入，假装模拟还原现场。比如提到 [麦田] 时，看看开源截图、涨势和大概样式，再补充样式、做生成和弹出。
```

它先去 GitHub 拉了麦田真实的星标数据画成曲线，再按口播里的关键词找到每个弹窗该出现的那一帧，统一做成纸卡风格的动画。评论内容、数字、时间，都能在 ChatCut 的面板里直接改。

![自动拉取 GitHub 真实星标数据生成曲线与弹窗动画 01](/articles/solo-studio-chatcut-full-workflow/08-popup-effect-1.jpg)

![评论区纸卡风格情景还原弹窗与参数可调面板 02](/articles/solo-studio-chatcut-full-workflow/09-popup-effect-2.jpg)

### 5. 让 AI 审稿，把空的地方补满

```prompt title="步骤 5 · 让 AI 全文审稿并自动联网补画面原话"
好，继续审视一下全文，觉得哪些内容比较空，需要查素材去补充一下。
我没有时间录屏，能模拟的话就模拟，模拟不了就跳过。这些都可以做，直接做吧。
```

它按「缺证据、缺画面、缺例子」把空的地方标出来，联网查了事实，一口气补了 8 个弹窗。

![AI 审视全文标记「缺证据/缺画面/缺例子」清单 01](/articles/solo-studio-chatcut-full-workflow/10-ai-review-fill-1.jpg)

![AI 联网查证并一次性补齐 8 个动态弹窗 02](/articles/solo-studio-chatcut-full-workflow/11-ai-review-fill-2.jpg)

### 6. 收尾：气口、语速、配乐

```prompt title="步骤 6 · 收紧气口、调倍速与结尾配乐原话"
感觉有的气口剪的不太干净，语速有点慢 1.25 倍速试试，视频结尾升华的部分听不见 bgm。
```

一句话，气口收紧、整体提速、配乐换好。有个小经验：**先定节奏，再做包装**，不然一改倍速，弹窗和字幕全得重新对一遍。

OK，大家发现了吗，在 ChatCut 里剪辑其实非常方便，全程就是跟 Agent 说人话。一人内容工作室，很简单。

我把自己剪口播的流程也写成了 skill，可以直接装：

- 👉 [github.com/CzzzzzzJ/mdldm-skills · maidang-koubo](https://github.com/CzzzzzzJ/mdldm-skills/tree/main/skills/maidang-koubo)

---

## 第六步：导出

OK，那到此为止，你已经有了通过 AI 帮你处理好的视频内容。

ChatCut 除了导出视频，还可以导出：

1. 逐字稿
2. SRT 字幕

![ChatCut 同步导出成片视频、逐字稿与 SRT 字幕](/articles/solo-studio-chatcut-full-workflow/12-export-srt-transcript.png)

这些东西也方便你去生成配套的物料，各平台的文案、YouTube 字幕、X 长文都用得上。接下来就直接在 ChatCut 里发布。

---

## 第七步：用 ChatCut 发布

发布这一步，在 ChatCut 里直接就能做。我这期就是用它发的，全程跟大家说一遍。

### 1. 先把账号接上

在 ChatCut 的连接器里，把抖音、小红书、B 站、视频号扫码登录，YouTube、X 授权一下。登录都在 ChatCut 自己的窗口里，不碰你平时用的浏览器。

![ChatCut 连接器独立窗口登录国内外主流社媒账号](/articles/solo-studio-chatcut-full-workflow/13-connectors-login.jpg)

### 2. 文案用你自己的

剪完以后，跟 Agent 说一句：

```prompt title="多平台定时发布指令"
用我写好的这份发布文案和这几张封面，定时 [明天晚上 6 点]，发到 B 站、小红书、抖音、视频号和 YouTube。
```

它会先把每个平台的标题、简介、话题、封面、定时列出来给你确认。这一步很关键：Agent 自己起草的文案，它不会当成定稿，一定要你点头才开始。

我的建议是，文案还是按你自己的人设写好再交给它。我自己有一套规则，比如哪个平台能放链接、哪个平台不能写模型名，写进文案里，ChatCut 就照着发。

### 3. 它帮你填，你自己点发布

确认以后，ChatCut 会在后台把视频传上去，标题、简介、话题、封面、分区、定时一项项填好，停在发布按钮前面，最后那一下由你自己点。国内平台这样最稳。YouTube 走的是官方授权，设好定时就会自己公开，不用你守着。

![ChatCut 辅助发布自动填充平台后台表单 01](/articles/solo-studio-chatcut-full-workflow/14-assisted-publish-1.jpg)

![填完全部字段停在发布按钮前待人工确认 02](/articles/solo-studio-chatcut-full-workflow/15-assisted-publish-2.jpg)

### 4. 在定时任务里看排期

定了时间的发布，会出现在 ChatCut 的「定时任务」日历里，哪个平台、几点发、平台那边确认没确认，一眼就能看到。注意它跑在你自己电脑上，ChatCut 要开着、电脑别睡。

![ChatCut 定时任务日历视图总览各平台排期](/articles/solo-studio-chatcut-full-workflow/16-scheduled-calendar.jpg)

**几个小经验：**

1. 成片比较大（我这条 1.6G）的话，国内平台和 YouTube 分开发，上传更稳。
2. 有些选项平台只认你本人勾，比如小红书的原创声明、抖音的竖封面。ChatCut 会把剩下要你补的项列出来，照着点一下就行。

我自己平时还会再配一个开源的**麦田**，主要用来多铺几个平台，比如 Instagram、Threads、我的知识站。跟 Agent 说一句「我现在已经有了视频和逐字稿了，去帮我生成麦田的发布工程」，它会按每个平台的规则把文案写好，一起排进发布里。

- 👉 麦田开源地址：[github.com/CzzzzzzJ/mdldm-maitian](https://github.com/CzzzzzzJ/mdldm-maitian)
- 👉 麦田发布 skill：[github.com/CzzzzzzJ/mdldm-maitian · maitian-publish](https://github.com/CzzzzzzJ/mdldm-maitian/tree/main/skills/maitian-publish)

![用开源麦田自动生成多平台发布工程与适配文案](/articles/solo-studio-chatcut-full-workflow/17-maitian-publish.jpg)

---

## 第八步：看数据

发出去以后，数据会回到 ChatCut 的数据看板。6 个平台的播放、粉丝、互动全在一页，每条作品在每个平台的表现都能横着比，连曝光量、封面曝光量都有。

看不懂的，直接点右上角的 **AI 分析**，让它复盘哪条好、哪条差，顺手给你下一期的选题建议。这就又回到了第一步，整个流程转起来了。

![ChatCut 6 平台数据看板与一键 AI 复盘分析](/articles/solo-studio-chatcut-full-workflow/18-analytics-dashboard.jpg)

---

## 这条百万视频的完整发布和效果

开头说的那条《被问爆的 AI 自媒体工作台，我直接开源了》，就是这么做出来的，用 ChatCut 剪，用麦田发，一共发了 8 个平台：B 站、抖音、小红书、视频号、YouTube、X、Instagram，还有我的知识站。

到今天（12 月 7 日），麦田采到的数据：

![麦田采集的 8 平台发布数据汇总表（截至 12 月 7 日）](/articles/solo-studio-chatcut-full-workflow/19-maitian-metrics-table.png)

数据每天自动回到麦田的大屏上，哪个平台带来了什么，下一期往哪改，一眼就看清。

这是麦田里这一期的真实页面：**全平台 121.9 万播放，发布第 1 天就 46 万，是上一期同期的 22 倍**。每个平台哪天发的、播了多少、互动率多少，都在这一页。

![麦田单期真实数据大屏：全平台 121.9 万播放、首日 46 万（22 倍增长）](/articles/solo-studio-chatcut-full-workflow/20-maitian-1219k-views.jpg)

---

:::link ChatCut 桌面端 | https://chatcut.io/desktop | 下载 ChatCut 桌面版，通过 Claude Code / Codex / Antigravity 对话遥控完成全流程剪辑与发布 :::

:::link 麦当开源 Skills 仓库（写稿 + 剪口播） | https://github.com/CzzzzzzJ/mdldm-skills/tree/main/skills/maidang-koubo | 含 content-script-local-draft 口播写稿 Skill 与 maidang-koubo 剪辑工作流 Skill :::

:::link 开源麦田 mdldm-maitian | https://github.com/CzzzzzzJ/mdldm-maitian | 麦当开源的 8 平台分发与数据回流工作台（含 maitian-publish Skill） :::

:::link AIHOT 每日 AI 热点追踪 | https://aihot.news/ | 每日自动聚合最新 AI 模型、产品与论文，配合选题流程使用 :::

:::link 查看 X 原文（@czzzzzzJ_） | https://x.com/czzzzzzJ_/status/2130633575120650342 | 麦当原版 X Article 长文与讨论区 :::
