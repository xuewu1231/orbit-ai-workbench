---
slug: one-person-video-studio-antigravity
layout: studio-tri
kind: curated
publisher: creators
coverFace: band
coverTitle: Antigravity 一人自媒体矩阵开源 SOP
category: X · Lonely
title: 一人自媒体工作室保姆级教程：Antigravity 一条龙搞定选题到发布「开源！开源！」
subtitle: 用 Antigravity + ChatCut 跑通「读数据定选题 → 锁人物三视图防抽卡 → 出片后期审片 → 多平台预填发布 → 复盘存记忆」完整闭环，附 6 段全流程内嵌录屏视频、9 条避坑干货与开源防抽卡 Skill（one-person-video-studio）。
access: free
date: 2026.12.09
added: 2026-12-14T09:44:00.000Z
readingTime: 约 11 分钟阅读 · 含 6 段内嵌实操视频、10 张截图、开源 Skill 与全套提示词
audioDuration: 11:00
originalAuthor: Lonely (@Lonely__MH)
originalOrg: X
sourceUrl: https://x.com/Lonely__MH/status/2130634264161173836
cover: "/covers/one-person-video-studio-antigravity.jpg"
coverAccent: blue
coverSymbol: rings
pairedSkill: "x-article-editorial"
relatedSlugs: solo-content-studio-sop,antigravity-chatcut-solo-workflow,solo-studio-chatcut-full-workflow
summary: Lonely（@Lonely__MH）完整开源「Antigravity + ChatCut」一人自媒体防抽卡 SOP（one-person-video-studio），内嵌 6 段从成片效果、连接器、对话剪辑到定时发布的全流程视频与 9 条避坑铁律。
studioNoteTitle: 这篇怎么读
studioNoteBody: 完整保留 Lonely（@Lonely__MH）原版封面、全文、全部 10 张操作截图与 6 段演示视频（已本地转码内嵌），全套对话提示词与开源 Skill 安装命令均可一键复制，文末附 GitHub 仓库与 ChatCut 官网直达卡片。
tags: 自媒体,视频创作,Agent
order: 1
---

> 🎉 开源！开源！继续开源！！一个人的自媒体矩阵，今天全线打通！！！

妈妈再也不用担心我做自媒体了！一个人跑通自媒体多个平台，从看数据到视频发布、复盘，一条龙全部完成。附 **9 条干货**以及开源防抽卡 Skill —— **[one-person-video-studio](https://github.com/lonely-dance-lab/one-person-video-studio)**。

我手上有小红书、抖音、视频号、B 站、YouTube 多个账号，兼职做自媒体三大痛点：每个后台数据分散没法横比、不知道哪个平台适合什么内容、AI 生视频容易一直抽卡烧积分。

最近把 **Antigravity + ChatCut** 接到一起后，看数据、做视频、发布、复盘全部在同一个对话里跑通了！先看这套流程做出的 47 秒成片结果：

:::video /videos/one-person-video-studio-antigravity/v1-result-short.mp4 | /articles/one-person-video-studio-antigravity/v1-poster.jpg | 用 Antigravity + ChatCut 防抽卡 SOP 制作出的 47 秒 GTA 风格创意短片成片（00:47） :::

---

## 一、连接账号（Agent 当大脑，ChatCut 当双手）

先说思路：Agent 当大脑，负责读数据、定选题、下指令；ChatCut 负责连接平台、看数据、剪辑和发布。**用 Antigravity 这类外部 Agent 剪辑不扣 ChatCut 积分**，只有生图、生视频、配乐和看板里的「AI 分析」才扣积分。

ChatCut 目前支持 ChatGPT/Codex、Claude Code、Antigravity、Grok Bot、Muse、Cursor、Hermes Agent 一网打尽：

![ChatCut 支持接入的主流本机与移动端 Agent 一览](/articles/one-person-video-studio-antigravity/01-agents-connect.jpg)

装好 ChatCut 客户端后，在「这台电脑上的 Agent」里点一下即可完成连接（不再需要手动贴 MCP 路径）：

:::video /videos/one-person-video-studio-antigravity/v2-connect-agent.mp4 | /articles/one-person-video-studio-antigravity/v2-poster.jpg | ChatCut 桌面端一键连接本机 Agent 操作演示（00:06） :::

再到「连接器」里绑定海内外 9 个主流平台（YouTube、X、TikTok、Instagram、抖音、小红书、视频号、快手、B 站）以及 Google Drive / Dropbox / Pinterest 素材库：

![ChatCut 连接器支持 9 大内容平台与网盘素材库](/articles/one-person-video-studio-antigravity/02-connectors.jpg)

> ⚠️ 注意：ChatCut 桌面端需要保持打开，Agent 才能读取数据与操作剪辑。

```prompt title="提示词 01 · 检查 ChatCut 连接与各平台账号作品数"
检查一下 ChatCut 是否已经连接。列出我在 ChatCut 里连接了哪些平台账号，以及每个账号目前有多少条作品。
```

---

## 二、分析数据：先读真实数据，再定选题

选题不要让 Agent 凭空想，先让它把你自己账号的真实数据读一遍：

```prompt title="提示词 02 · 跨平台作品数据分析与下周 3 个选题"
通过 ChatCut 读取我所有已连接平台的作品数据。
1. 按平台汇总播放、点赞、收藏、转发和涨粉
2. 找出表现最好的 5 条和最差的 5 条，对比它们在题材、标题、封面、时长上的差别
3. 告诉我每个平台分别适合发什么
4. 最后给我下周 3 个选题，每个说明理由
数据不够的地方直接告诉我，不要猜。
```

![Agent 读取多平台数据并输出分平台受众与选题差异分析](/articles/one-person-video-studio-antigravity/03-data-analysis.jpg)

对我最有用的一条结论是：**同一套内容不能全平台硬塞。** 小红书认 AI 热点和工具实测，抖音、视频号新号反而是强视觉短片起得快。

不开 Agent 时，ChatCut 看板右上角自带 5 种「AI 分析」报告（账号全面诊断、跨平台表现对比、封面标题点击诊断、爆款规律与下周选题、近期复盘与沉淀记忆），单条作品也可单独诊断：

![ChatCut 数据看板内置 5 大 AI 分析诊断模块](/articles/one-person-video-studio-antigravity/04-ai-report.jpg)

---

## 三、工程化防抽卡制作视频

先在 ChatCut 素材库里把角色、产品、品牌色、Logo、字体存一次，之后所有项目直接调用，人物和风格前后一致：

![在 ChatCut 素材库沉淀可复用角色、产品与品牌资产](/articles/one-person-video-studio-antigravity/05-brand-assets.jpg)

为了不盲目抽卡烧积分，严格按 **5 步工程顺序**推进（每步花积分前先报价确认）：

1. **出方案和逐秒脚本**：先分清哪些交给 AI 生成、哪些留给后期做（0 积分）
2. **锁人物和场景**：先出三视图和场景空镜，避免人物衣服前后穿帮
3. **出关键帧**：按脚本出关键帧，逐张检查
4. **生成视频**：挂着确认好的关键帧生成（日常短视频用 Seedance 2.5 Flash 480P 能省一大半积分）
5. **后期和导出**：文字、动效、配乐全在时间线上完成，让 AI 先自审再导出（0 积分）

![每一步消耗积分前自动报价确认](/articles/one-person-video-studio-antigravity/06-credit-quote.jpg)

这条片子的完整多轨时间线（顶层代码 GTA 游戏 UI 动效 + 视频轨 + 配乐与免费音效轨）：

![ChatCut 时间线多层轨道：代码动效、视频、配乐与卡点音效](/articles/one-person-video-studio-antigravity/07-timeline.jpg)

全程在 Antigravity 对话里遥控剪辑、加 GTA 游戏 HUD 界面、让 AI 自审揪出 4 处细节问题并重做配乐的完整录屏：

:::video /videos/one-person-video-studio-antigravity/v3-agent-editing.mp4 | /articles/one-person-video-studio-antigravity/v3-poster.jpg | Antigravity 对话遥控 ChatCut 时间线粗剪、代码动效与自审修改录屏（00:38） :::

![用纯代码叠加在视频顶层的 GTA 游戏界面 HUD 动效](/articles/one-person-video-studio-antigravity/08-gta-hud.jpg)

从建项目、锁母版、出关键帧到时间线后期的 30 秒浓缩全过程：

:::video /videos/one-person-video-studio-antigravity/v4-30s-pipeline.mp4 | /articles/one-person-video-studio-antigravity/v4-poster.jpg | 30 秒浓缩全流程：建项目 → 锁人物三视图 → 关键帧 → 生成 → 后期成片（00:30） :::

```prompt title="提示词 03 · 工程化防抽卡爆款复刻与制片指令"
连接 ChatCut，先读取我素材库里保存的角色。
参考 [参考视频路径]，学它的玩法，用我的角色设计一条新视频。按下面的顺序来，每一步等我确认再往下：
1. 先给逐秒脚本，分清哪些交给 AI 生成、哪些在后期做，不要花积分
2. 报积分，确认后先出人物三视图和场景空镜，再出关键帧
3. 报积分，确认后生成视频。视频里不要出文字，变速和慢放留到后期做
4. 排上时间线，加上动效、配乐和音效
5. 自己把完整视频看一遍、听一遍，有问题先告诉我，再导出
```

我已经把这套 8 道门防抽卡 SOP 封装成开源 Skill（单段最多重来 2 次，杜绝无限抽卡）：

```prompt title="一键安装开源防抽卡 Skill（支持 Antigravity / Claude Code / Codex / Cursor）"
npx skills add lonely-dance-lab/one-person-video-studio
```

---

## 四、多平台发布与数据复盘闭环

做完直接在 ChatCut 里按不同平台习惯自动填好标题、简介、标签并停在发布前：

:::video /videos/one-person-video-studio-antigravity/v5-auto-publish.mp4 | /articles/one-person-video-studio-antigravity/v5-poster.jpg | ChatCut 自动填充多平台标题/简介/标签并停在发布按钮前实录（00:19） :::

支持设定「定时任务」固定节奏自动跑：

![ChatCut 定时任务自动巡检与排期配置界面](/articles/one-person-video-studio-antigravity/09-schedule-task.jpg)

```prompt title="提示词 04 · 多平台差异化文案预填发布"
把这个视频发布到 [B 站和抖音]。标题、简介、标签按每个平台的习惯分别写，发布方式选「停在发布前」，我自己确认后再发。
```

```prompt title="提示词 05 · 发布后数据复盘与异常流量核实"
重新读取我最近发布的作品在各平台的数据，和账号平均水平比，告诉我好在哪、差在哪。
如果有哪条数据明显异常，先提醒我核实流量来源，不要直接当成规律。
最后把结论整理成几条，存进 ChatCut 的记忆，下次做选题时参考。
```

复盘最要注意：**数据少时别急着复制爆款**，先让 AI 提醒核实异常流量来源（比如有没有投 DOU+），再把真实结论存入 ChatCut 记忆：

![Agent 提醒核实异常高播放低赞率作品是否投放 DOU+ 避免误判规律](/articles/one-person-video-studio-antigravity/10-douplus-check.jpg)

---

## 五、9 条血泪避坑干货汇总

1. **先读数据，再定选题**：让 Agent 读你自己的真实数据，别凭空拍脑袋。
2. **同一套内容别全平台硬塞**：先看每个平台认什么，再定题材和画幅。
3. **数据少时别急着复制爆款**：异常数据先核实来源（如 DOU+）。
4. **花积分之前先报价**：每一步先报积分，确认了再生成。
5. **按工程级顺序做视频**：三视图与场景 → 关键帧 → 视频 → 后期，步步确认。
6. **源头参考图要干净**：一套衣服、一种表情，把互相打架的参考图拿掉。
7. **AI 视频只出画面**：文字、游戏界面、变速慢放全留到后期做。
8. **意见说具体，成片自己看一遍**：指出具体哪一秒不对；AI 说自检完，自己也要完整看听一遍。
9. **发布停在最后一步，结论存进记忆**：人把最后一道关，让复盘结论反哺下一轮选题。

ChatCut 首页还内置了短剧、带货广告、数字人、多语种出海与口播精剪模板：

:::video /videos/one-person-video-studio-antigravity/v6-templates.mp4 | /articles/one-person-video-studio-antigravity/v6-poster.jpg | ChatCut 首页内置短剧、带货广告、数字人与口播精剪模板浏览（00:34） :::

```prompt title="在任意 Agent 对话中一行安装 ChatCut 桌面端"
Read https://chatcut.io/desktop to install ChatCut
```

---

## 开源仓库与工具直达

:::link GitHub · lonely-dance-lab/one-person-video-studio | https://github.com/lonely-dance-lab/one-person-video-studio | 开源 AI 视频工程化防抽卡 SOP Skill：让任意 Agent 按 8 道门指挥 ChatCut 稳健出片 :::

:::link ChatCut 官网与桌面端下载 | https://chatcut.io/ | 连接 9 大内容平台与全部主流 Coding Agent 的一人内容工作室底座 :::

:::link 查看 X 原文（@Lonely__MH） | https://x.com/Lonely__MH/status/2130634264161173836 | Lonely 原版 X Article 长文及 24 篇历史实战教程索引 :::
