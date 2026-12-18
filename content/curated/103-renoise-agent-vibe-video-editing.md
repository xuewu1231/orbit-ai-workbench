---
slug: renoise-agent-vibe-video-editing
layout: studio-tri
kind: curated
publisher: creators
coverFace: band
coverTitle: 剪映已死！用 Agent 进行「许愿式剪辑」
category: X · 马识途
title: 剪映已死！我现在用Agent进行“许愿式剪辑”
subtitle: 写代码有「许愿式编程」，剪视频也能用 Renoise Cutting Room 做「许愿式剪辑」：马识途用 All-In Podcast 双语切片与火山引擎梁汝波口播成片两套全流程实测，完整展示如何用一句话指令和「口播剪辑 Skill」把 7 小时剪辑压缩到十几分钟。
access: free
date: 2026.12.17
added: 2026-12-18T08:01:00.000Z
readingTime: 约 6 分钟阅读 · 含 5 段原片/成片对比视频、2 张操作配图与可复制剪辑指令
audioDuration: 06:00
originalAuthor: 马识途 (@shitunote)
originalOrg: X
sourceUrl: https://x.com/shitunote/status/2133536734038413314
cover: "/covers/renoise-agent-vibe-video-editing.jpg"
coverAccent: blue
coverSymbol: play
pairedSkill: "x-article-editorial"
relatedSlugs: ai-edit-30w-workflow,antigravity-chatcut-solo-workflow,solo-studio-chatcut-full-workflow
summary: 马识途（@shitunote）实测 Renoise 视频生成与剪辑 Agent 的 Cutting Room（剪辑室）功能：上传英文访谈播客或原始口播素材后，通过自然语言「许愿」和调用口播剪辑 Skill，全自动完成话题切片、中英双语字幕、去口误停顿、花字与 BGM 搭配。
studioNoteTitle: 这篇怎么读
studioNoteBody: 完整保留马识途（@shitunote）原版封面、全文与作者置顶补充说明，已将文中 5 段原视频/成片对比视频全部下载并本地内嵌，文中两段可直接复用的「许愿式剪辑」提示词已抽成一键复制卡片，文末附上 Renoise 网页/Mac 端与相关延伸教程链接。
tags: 视频创作,Agent,自媒体
order: 1
---

你现在还在用剪映这种剪辑软件来剪视频？太落伍了！

现在写代码是「许愿式编程」，剪视频也完全可以用 Agent 进行**「许愿式剪辑」**！

最近我用 **Renoise** 这个视频生成和剪辑 Agent 的 **Cutting Room（剪辑室）** 功能，把日常剪辑工作接了过去。不仅省时间，还能省钱！

---

## 一、油管热门访谈播客的切片（按需剪视频并配双语字幕）

热门访谈播客切片，是这两年互联网上的一个流量富矿。抖音、视频号、B站上有不少号就是靠这个起号的：从一、两个小时的英文访谈里挑出最炸的那几段，剪出来，配上中英双语字幕，发出去，往往能获得很多流量。

但这件事以前很麻烦。以前给英语视频配双语字幕，最好是 Mac 电脑或者本地有显卡（没有的话稍长一点的视频就会很慢了），先用 Whisper 做语音识别、产出带时间戳的字幕，再用 ffmpeg 把字幕烧进画面。每一步都得自己调，一条片子要折腾很长时间。

剪映也能「识别字幕+翻译」，但英文翻译经常出问题：人名译错、专业词硬翻、句子翻成机器腔，改起来比自己写还慢。

现在这段路可以整段省掉了！用 Renoise（[`@renoiseai`](https://x.com/renoiseai)）的 **Cutting Room（剪辑室）**，把要剪的视频传上去，自己的要求说清楚，然后 Agent 完全自动执行，几分钟一个带双语字幕的热门视频切片就剪出来了！

以世界最热门的播客之一的 **All-In Podcast** 12 月 12 日期开头谈论达里奥被评为时代周刊年度人物的视频为例，这是原视频（大概 2 分多钟）：

:::video /videos/renoise-agent-vibe-video-editing/v1-allin-raw.mp4 | /articles/renoise-agent-vibe-video-editing/v1-poster.jpg | 原视频：All-In Podcast 12 月 12 日期原始英文片段（02:21） :::

我把这个视频交给了 Renoise Agent，发了一句话：

```prompt title="英文播客切片 + 双语字幕「许愿式剪辑」指令"
把这条视频中关于[达里奥被评为时代周刊年度人物]、[主持人把达里奥和希特勒相比的内容]和[介绍达里奥买通华盛顿，在ai行业具有巨大影响力的内容]剪出来，并配上中英双语字幕
```

![Renoise Agent Cutting Room 接收播客切片与双语字幕指令界面](/articles/renoise-agent-vibe-video-editing/img-01.jpg)

然后 Renoise Agent 调用其 Cutting Room（剪辑室）功能，几分钟，完全按我的要求生成了这段很有话题感的热门视频切片：

:::video /videos/renoise-agent-vibe-video-editing/v2-allin-clip.mp4 | /articles/renoise-agent-vibe-video-editing/v2-poster.jpg | Renoise Agent 全自动剪出的中英双语话题切片成片（01:05） :::

我顺便把剪辑过程让 Renoise Agent 做成了一个视频：

:::video /videos/renoise-agent-vibe-video-editing/v3-editing-process.mp4 | /articles/renoise-agent-vibe-video-editing/v3-poster.jpg | Renoise Agent Cutting Room 自动剪辑全过程录屏（00:36） :::

---

## 二、剪口播：口误、停顿、字幕，对话全能搞定

自己录口播，最大的成本从来不是拍，是剪。

一段几分钟的口播，以前一刀一刀剪可能要数个小时：找口误、删停顿、对字幕、贴花字、铺音乐，中间还得反复回放确认。现在用 Agent，几十分钟就能搞定，而且效果也不错！

以昨天我剪的一条口播视频为例。昨天字节火山引擎大会上，梁汝波的演讲刷屏了，尤其是他那句**「在字节跳动所有生成的 token 的比例里，视频生成仅占 1.4%」**，很反直觉。这是个热门话题，我就此录了一条口播：

:::video /videos/renoise-agent-vibe-video-editing/v4-talking-head-raw.mp4 | /articles/renoise-agent-vibe-video-editing/v4-poster.jpg | 原始未剪辑口播草稿：包含口误、重复与长停顿（02:52） :::

如同所有没有经过剪辑的口播一样，这个口播草稿视频问题很多：**口误、重复、过长的停顿、画面过于单调**等等。

现在我录完直接传到 Renoise Agent 上，说一句：

```prompt title="调用「口播剪辑 Skill」一键剪辑口播指令"
用口播剪辑 Skill 帮我把这条剪好：剪掉口误、重复和过长的停顿，保留自然的气口；加字幕，关键词做花字；配一条不抢人声的背景音乐，人声要清楚。成片竖屏 [9:16]。
```

> **关键在「用口播剪辑 Skill」这半句。** Renoise 里有专门做口播的 Skill，说出来它就按这套流程走，比笼统说一句「帮我剪一下」效果好很多。真人拍的和数字人的口播都能剪。如果过程中不满意，可以直接给 Agent 提要求，它会按要求改。

Renoise Agent 经过几十分钟，把口播稿剪好了，如下：

:::video /videos/renoise-agent-vibe-video-editing/v5-talking-head-edited.mp4 | /articles/renoise-agent-vibe-video-editing/v5-poster.jpg | Renoise Agent 调用口播剪辑 Skill 输出的 9:16 成片（02:06） :::

整个过程，完全是和 Agent 对话，对 Agent「许愿」！

算一下这笔账：一条 10 分钟的口播，外包剪辑几百块，或者自己熬一个晚上。现在 **7 小时变成 10 多分钟，几百块变成一杯咖啡钱**。

剪映已死，现在用 Renoise 这类 Agent 工具，与 Agent 进行对话，对 Agent「许愿」来剪视频太方便了！

---

## 三、原文附带的 Renoise 工具信息与延伸教程

> **作者原帖说明（含商业推广标注）：**
> 12 月年付特惠信息——Advanced 年付首年 2.1 折（79% OFF），¥3,363/年，每天不到 ¥10；Advanced 年付会员用 Cutting Room 剪辑限时免费（平时按用量扣积分）；新会员 Unlimited 套餐包含 HappyWan、Seedance 2.5（480P/720P）、Kling 4.5 Preview（480P）等模型生成不扣积分；跟 Agent 聊天不扣积分，只有剪辑和生成才扣，成片可商用。其他套餐：Standard 年付首年 6 折 ¥2,883｜Starter 年付 8 折 ¥1,281｜新用户月付首月 Advanced ¥1,068｜Standard ¥360｜Starter ¥133。

![Renoise 12 月年付套餐与功能对比一览](/articles/renoise-agent-vibe-video-editing/img-02.jpg)

:::link Renoise Agent（手机 / 网页版入口） | https://renoise.ai/?utm_medium=xcom&utm_source=shitunote-v2-chen-202612 | 视频生成与 Cutting Room 智能剪辑 Agent 网页与移动端入口 :::

:::link Renoise Mac 桌面版下载 | https://renoise.ai/desktop?utm_medium=xcom&utm_source=shitunote-v2-chen-202612 | Renoise Agent macOS 客户端官方下载页 :::

:::link Renoise 视频模型全网比价页（compare.renoise.ai） | https://compare.renoise.ai | Seedance 2.5、Seedance 2.0 与 MAGI-2 等模型价格对比 :::

:::link 外区 Apple ID 注册教程（Notion） | https://glossy-jackrabbit-bac.notion.site/ID-41b3d6da5cc78153832dcbc47689e90f | 国内 App Store 搜不到 App 时的外区 Apple ID 注册图文说明 :::

### 作者文末推荐的相关教程

- [当 AI 视频终于能讲完一整段故事！视频生成模型 HappyWan 实测](https://x.com/shitunote/status/2130290450263351516)
- [我视频号上的一条视频火了，手把手告诉你起号和剪辑方法](https://x.com/shitunote/status/2120741245664518549)
- [现在用 AI 大模型做科普类 3D 动效视频太方便了！](https://x.com/shitunote/status/2107272846305337816)
- [我用 CC Switch 给 Claude Code 配置免费的蚂蚁百灵 Ling-3.0-flash 模型，跑通了给英文视频配双语字幕的工作流](https://x.com/shitunote/status/2081522161974727089)
