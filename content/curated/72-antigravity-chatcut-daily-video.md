---
slug: antigravity-chatcut-daily-video
layout: studio-tri
kind: curated
publisher: creators
coverFace: band
coverTitle: 不出镜日更视频流
category: X · 木马人
title: 不出镜还能日更，我用 Antigravity 复刻了油管 20 万粉博主的玩法！
subtitle: 拆解油管 26 万粉不露脸日更频道 World of AI 的底层套路：用 Antigravity（Gemini 4 Neon）实时挖新开源项目、按三类素材实拍/渲染去 AI 拼凑味，再丢给 ChatCut 桌面端自动总装时间线、5 分钟出英文双语版并一键多平台分发复盘。
access: free
date: 2026.12.09
added: 2026-12-10T07:32:00.000Z
readingTime: 约 9 分钟阅读 · 含全流程 19 张截图与视频画面
audioDuration: 09:00
originalAuthor: 木马人 (@cnyzgkc)
originalOrg: X
sourceUrl: https://x.com/cnyzgkc/status/2130634317391159524
cover: "/covers/antigravity-chatcut-daily-video.jpg"
coverAccent: blue
coverSymbol: compass
pairedSkill: "motion-harness-director"
relatedSlugs: ai-edit-30w-workflow,video-remake-mcp,ai-creator-zero-to-one
summary: 大厂工程师木马人公开「不出镜也能高质量日更」全链路工作流：Antigravity 挖 GitHub 爆火新项目 → 全自动实跑 / 人肉实机录屏 / 动态原理动画三路筹备素材 → ChatCut 产出可编辑时间线 + 一句话翻英文版 + 一键发抖音和 X 看数据看板。
studioNoteTitle: 这篇怎么读
studioNoteBody: 完整保留木马人（@cnyzgkc）原版封面、长文原文、全部 11 张操作截屏以及 8 段演示视频的关键帧画面（想直接播放 8 段动态演示视频，可点文末卡片跳转 X 原帖）。重点抄走「三种素材制作策略」与「一句话接入 ChatCut 并出中英双语版」的组合拳。
tags: Antigravity,ChatCut,AI视频,日更工作流
order: 1
---

> 不露脸，还能日更，我把油管大神的这套工作流无偿分享给大家~

WTF？这个博主不出镜，日更视频，在油管涨粉 20 万？

最近发现油管上的宝藏博主越来越多，挖到一个叫 **World of AI** 的频道，全程博主不出镜，靠着天天抓 GitHub 新开源项目和 AI 模型现场实跑测评，直接干到 26 万多粉，而且几乎天天日更没断过！

![油管不露脸日更频道 World of AI（26 万+ 订阅）](/articles/antigravity-chatcut-daily-video/01-world-of-ai.jpg)

我把它的视频给 AI 都拆解了一下，其实是一套很成熟的方案了~

正好最近 Antigravity 很火，我尝试用 **Gemini 4 Neon + ChatCut**，搞了一套非常牛逼的玩法：把找选题、跑真实案例、出动态演示、总装剪片甚至顺手出英文版，整套流程全打通了。

按照这套流程，一个人做到高质量视频日更完全不成问题！先看一下成片效果，文章后半部分还有快速制作成英文的方法。

![演示视频 01 画面预览：Antigravity + ChatCut 合成 1080p 中文成片（完整视频见文末 X 原帖）](/articles/antigravity-chatcut-daily-video/01v-final-demo.jpg)

效果是不是还可以？不装了，我摊牌了，直接把这套从找选题到出片的玩法全公开，建议先收藏再看，看完直接拿去抄作业~

---

## 一、工欲善其事，必先利其器

之前如果做这种视频，非常累，查资料、拍视频、后期剪辑要在不同软件之间手动切换，非常麻烦。如果你还同时用几个 AI 工具制作，每次切换，背景和资料还得重新跟 AI 交代一遍。

现在我在 **Antigravity** 里用 **Gemini 4 Neon** 当大脑，让它帮我拉实时热点、跑项目、写脚本。

**ChatCut** 负责整体视频素材剪辑，接入 Antigravity 后，负责把原始素材进行加工，剪辑配音加字幕、转场动态示意图全靠它来完成。

安装 ChatCut 非常简单，直接在你平时用的 Agent 对话里发下面这句，它自己就会帮你装好接上：

```prompt 一句话让 Agent 自动安装并接入 ChatCut
Read https://chatcut.io/desktop to install ChatCut
```

![在 Agent 对话中发一句话自动安装 ChatCut](/articles/antigravity-chatcut-daily-video/02-chatcut-install.jpg)

或者去官网 [chatcut.io/desktop](https://chatcut.io/desktop) 下载桌面端也行，用起来也非常方便，安装后打开，直接就选上平时在用的 Agent 就行。

![演示视频 02 画面预览：ChatCut 桌面端一键勾选常用 Agent 接入](/articles/antigravity-chatcut-daily-video/02v-desktop-agent.jpg)

接好之后，平时聊天和调度全走你自己的套餐，ChatCut 的积分全留给真正出画面和配音，美滋滋~ 而且前面在 Antigravity 查过的资料、跑出来的素材，ChatCut 接着就能直接用，根本不用来回折腾。

---

## 二、从选题到出片

想做到日更还能有流量，不能只是盯着对标账号做二手搬运或者对照洗稿，等你二创后发出来早就烂大街了。

怎么样做出真正的原创？三步帮你搞定。

### 第一步：实时去挖一手新选题

真正容易出爆款的，都是新鲜硬货，大家刷到有新鲜感，才会停下来点赞收藏。

所以第一步我先让 Antigravity 帮我查近两周涨得最猛的 10 个新开源 AI 项目作为我的选题素材。

![Antigravity 实时检索近两周飙升最猛的 10 个新开源 AI 项目](/articles/antigravity-chatcut-daily-video/03-trending-repos.jpg)

可以看到它找到的列表里，Top 3 都是非常火的大爆款，最牛的创建时间不到 5 天就破万 star：

- **sculta**：不到 2MB 的轻量 3D 建模工具，没显卡都能直接出高清渲染图。
- **opengame**：更离谱，仓库里直接自带 25 个能上手玩的开源小游戏。
- **llm.asm**：干脆直接干掉系统和驱动，纯汇编硬跑大模型。

这几个都非常合适拿来做 GitHub 项目分享，选题敲定了，下一步就是拆解！

### 第二步：三个项目三种做法，彻底去掉纯 AI 拼凑味

有选题后，别让 AI 直接就去做视频，不然你大概率得到的只会是下面这种视频，纯浪费 token。别人刷到一看，根本就没有真东西在跑，一眼假，两秒就划走了——2s 跳出率 +1，5s 完播率 -1。

![反面演示 03 画面预览：没有真东西在跑的纯 AI 拼凑视频，两秒就被划走](/articles/antigravity-chatcut-daily-video/03v-bad-ai-demo.jpg)

要让人看得下去，必须得有真实操画面，这一步其实也是卡住很多人的点。其实在 Antigravity 直接让它帮你跑就行，我搞了三种方案分享给你们：

**第一种：AI 全自动完成，跑项目、录制，全程零人工干预**

Sculta 本身就是一个专门给 Agent 用的 3D 建模工具，所以这一块下载安装部署到出品，包括录制，它都可以自动完成。具体可以看一下截图里的这段提示词：

![给 Antigravity 下发 Sculta 全自动安装、3D 渲染并录屏的提示词](/articles/antigravity-chatcut-daily-video/04-sculta-prompt.jpg)

实际跑出来的录屏和渲染效果看这里：

![演示视频 04 画面预览：AI 全自动跑通 Sculta 3D 建模与高清渲染实录](/articles/antigravity-chatcut-daily-video/04v-sculta-render.jpg)

**第二种：AI 帮我把项目跑起来，我自己去录制**

opengame 这种自带完整 Demo 的开源项目，里面有现成的 25 款能直接玩的游戏，但不要直接截几张图敷衍了事。

我的做法是让 Antigravity 把项目拉到本地跑起来，帮我挑了三款好出片的游戏真玩了一遍，然后我来把实机操作录下来。因为这种游戏本身需要实时操作和反应，非常不适合 AI 自己去跑——一旦 AI 没有提前规划每一步如何反应，它的操作根本跟不上节奏，放任它全自动去跑大概率会一直返工耗掉很久；自己上手录两分钟有真实的操作感，并且效率反而更快。

![演示视频 05 画面预览：AI 起本地环境 + 人工 2 分钟实机录屏 opengame 实玩画面](/articles/antigravity-chatcut-daily-video/05v-opengame-play.jpg)

通过画面实实在在地把实际玩游戏画面展示出来，效果好很多。

**第三种：让 AI 来渲染，重点是把信息传递清楚给 AI**

对于手头没条件实跑，或者本身偏底层原理的项目，只能让 AI 做动态示意图。

像 `llm.asm` 要在主板 UEFI 裸机环境接单卡 3090 跑的项目，手上没硬件根本部署不了，也没有现成的实机画面。这时最优解就是让 ChatCut 来制作出一段高质感动态原理视频。因为前面查过的技术细节全都在当前对话里，根本不用重新解释背景，所以只需一句话让它把原理视频做出来。

![演示视频 06 画面预览：ChatCut 一句话生成 llm.asm UEFI 裸机动态原理动画](/articles/antigravity-chatcut-daily-video/06v-llmasm-motion.jpg)

像这种动画，放在以前没点 AE 功底根本下不去手，现在一句话就能搞定。

### 第三步：把素材丢给 ChatCut 剪成完整视频

前面三段实打实的画面素材都准备好了，接下来就把它们拼成一条完整的视频。

方法很简单，直接把 `sculta` 的 3D 渲染视频、`opengame` 的实机录屏，还有刚做好的 `llm.asm` 动态原理视频路径全发进同一个对话里，让 Antigravity 调 ChatCut 桌面端统一剪辑加工。

![把三段本地素材路径发进同一对话，调 ChatCut 自动总装剪片](/articles/antigravity-chatcut-daily-video/05-chatcut-merge-prompt.jpg)

它直接就在 ChatCut 里做好了一条 73 秒的 1080p 完整中文视频。

我最喜欢的一点，是它给出来的不是一个导出完就改不了的成品文件，而是一条清清楚楚、每条轨道都能直接改的时间线。哪段节奏觉得拖了想剪短一点，或者哪句字幕想调个位置，直接发句话或者鼠标拖两下就能改完，手里一直有控制权。

![演示视频 07 画面预览：ChatCut 生成的 73 秒 1080p 可编辑多轨中文时间线](/articles/antigravity-chatcut-daily-video/07v-zh-timeline.jpg)

视频确认没问题之后，开头说的快速做英文版其实就一句话的事。还是在之前的对话里，直接来一句，让它的画面和节奏保持不变，换成英文配音和字幕再出一版：

![在原对话中一句话指令 ChatCut 保持画面节奏不变、切换英文配音与字幕](/articles/antigravity-chatcut-daily-video/06-en-dub-prompt.jpg)

在同一个项目中，它把原来的中文版原封不动地留着，把所有的中文内容和配音换成了英文，只需 5 分钟！下面直接看顺手做出来的英文成片效果：

![演示视频 08 画面预览：5 分钟同步产出的英文双语成片，实现一鱼多吃](/articles/antigravity-chatcut-daily-video/08v-en-output.jpg)

一份选题同时发国内和海外平台，实现一鱼多吃。

---

## 三、多平台一键发布，太爽了

中英两版视频都导出来之后，后面的发布和看数据也能直接在 ChatCut 里搞定。它把国内外主流的视频平台和常用网盘都接进来了，看图一目了然，省得每次发片都要一个个切后台传文件。

![ChatCut 内置支持国内外主流视频平台与常用网盘](/articles/antigravity-chatcut-daily-video/07-platforms-cloud.jpg)

还能在 ChatCut 的连接器接入你的社媒账号，这边我连上了我的抖音和 X。

![ChatCut 连接器绑定抖音与 X 社媒账号](/articles/antigravity-chatcut-daily-video/08-connectors.jpg)

接入后，只要直接在 Agent 里跟他说一句「发布到已绑定的社交媒体」，等它来处理就行。

![直接在 Agent 对话下发一键多平台发布指令](/articles/antigravity-chatcut-daily-video/09-publish-cmd.jpg)

几分钟后，我就在我的抖音后台看到了刚刚 ChatCut 帮我发的视频，真的太方便了~

![抖音创作者后台已自动收到 ChatCut 发布的成片](/articles/antigravity-chatcut-daily-video/10-douyin-published.jpg)

而且视频发出去之后，你想看数据也不用切换平台，直接在 ChatCut 的数据看板上就能看到各个平台的数据。你还可以问问 Agent 帮我总结评论，这样可以直接构思下次选题，也可以在 ChatCut 上面让 AI 帮你分析总结。

![ChatCut 跨平台数据看板与 AI 评论总结分析](/articles/antigravity-chatcut-daily-video/11-analytics-dashboard.jpg)

你甚至还可以直接回到原来的 Antigravity 对话，接着往下就行，前面的上下文都在，接着做特别快。

这整套跑下来，我自己最大的感受就是**别迷信或者去找什么 100% 全 AI 自动的方法了**。

查资料、装环境、剪辑配音这些耗时间的活，全交给 Antigravity 和 ChatCut 就行；人只需要把关选题、录一下实机操作，最后顺手调调成片节奏——既能保住真东西的质感，一个人做到日更也完全扛得住。可以先挑一两个你感兴趣的项目完整走一遍，跑通之后日更视频不是梦~

---

## 相关工具与原文出处

:::link 不出镜还能日更 · Antigravity + ChatCut 全流程 X 原文（含 8 段可播放视频） | https://x.com/cnyzgkc/status/2130634317391159524 | 木马人（@cnyzgkc）原帖，可完整播放 8 段中英文实操演示视频 :::

:::link ChatCut Desktop 官网 | https://chatcut.io/desktop | 支持直接接入 Antigravity / Claude 等 Agent 的可编辑时间线 AI 剪辑与多平台分发工具 :::
