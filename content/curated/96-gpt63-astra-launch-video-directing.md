---
slug: gpt63-astra-launch-video-directing
layout: studio-tri
kind: curated
publisher: creators
coverFace: band
coverTitle: 用 GPT-6.3 Astra 执导它自己的发布片
category: X · Dominik Kundel 译
title: 用 GPT-6.3 Astra 执导它自己的发布宣传片是什么体验【译】
subtitle: OpenAI DevX 成员 Dominik Kundel 亲述幕后：几乎整支官方发布视频诞生于同一个 Codex 对话线程——GPT-6.3 Astra 写 Python 做界面动画、操控 Blender 渲染物理仿真 3D 机械臂、用 Persistent 模式 6.5 小时通宵多机协同，甚至靠原生音视频理解自己挑配乐卡点。
access: free
date: 2026.12.11
added: 2026-12-14T09:40:00.000Z
readingTime: 约 10 分钟阅读 · 完整忠实中译 · 含 3 段本地内嵌官方与初剪视频
audioDuration: 10:00
originalAuthor: dominik kundel (@dkundel) · 忠实中译
originalOrg: X
sourceUrl: https://x.com/dkundel/status/2131522632688291959
cover: "/covers/gpt63-astra-launch-video-directing.jpg"
coverAccent: blue
coverSymbol: rings
pairedSkill: "x-article-editorial"
relatedSlugs: guizang-gpt63-astra-prompts-guide,ai-blender-mcp-3d-animation-guide,ai-code-animation-guide
summary: 忠实翻译 OpenAI DevX 成员 dominik kundel（@dkundel）亲述如何在一个 Codex 线程内，用 GPT-6.3 Astra 的 Persistent 模式、原生音视频理解、HyperFrames 动效库与 Blender 执导 GPT-6.3 官方发布宣传片。
studioNoteTitle: 这篇怎么读
studioNoteBody: 原文为英文 X Article（What it's like to direct a launch video with GPT-6.3 Astra），完整忠实译为中文，保留原版封面、3 张 Codex 标注/持久模式/审片工具原图、全部 3 段视频（官方成品 1:16 + 第一轮 52 秒初剪 + 机械臂景深 11 秒实拍，均已下载本地内嵌），并将作者关键导演 Prompt 整理成可复制卡片。
tags: 视频创作,Agent,AI编程
order: 1
---

今年早些时候，我开始尝试在 Codex 里做一些小动画。每一次模型更新，我都能看到一点点进步。但 **GPT-6.3 Astra** 吐出的头几个画面，真的让我觉得有种魔法般的感觉。于是我心想：**干脆让 GPT-6.3 Astra 来拍它自己的发布宣传片吧？**

你在下面看到的几乎全部画面，都诞生于**同一个 Codex 对话线程**。Astra 写 Python 来驱动界面动画，并用 Blender 渲染 3D 镜头。下面就是我拍出这支宣传片的完整幕后拆解。

> **引用原帖 · OpenAI Developers (`@OpenAIDevs`)**：GPT-6.3 Astra 是我们面向编程、专业工作与设计的全新旗舰模型。它更擅长理解你的真实意图、遵循指令并解释自己的工作，同时原生理解音频与视频。GPT-6.3 Astra 是我们迄今最快的边界模型，今日起在 Codex 与 API 全面上线。

:::video /videos/gpt63-astra-launch-video-directing/v0-launch-film.mp4 | /articles/gpt63-astra-launch-video-directing/v0-launch-poster.jpg | GPT-6.3 Astra 官方发布宣传片最终成片（01:16） :::

---

## 创意构想（The concept）

每次发新模型我最喜欢的环节之一，就是看 OpenAI 内部同事和早期测试者们晒出他们用新模型做的各种东西。连着好几天，我的 Slack 简直变成了一场大型成果展示会。

我心里对宣传片的大致走势有个模糊框架，于是把构想交给 Astra，让它去翻这些 Slack 聊天记录，找出最契合的 Demo。下面是我对开场的原始描述：

```prompt title="开场构想与整片叙事框架 Prompt（原意中译）"
整支视频的总体构想是：从我们正在 [launch film 频道] 制作的宣传片某一帧画面切入。接着出现一个 CUA 光标并浮现视频播放界面，镜头拉远露出制作这条视频的 Codex 线程 UI；然后切换到新对话，点击模型选择器，用一段动效把 6.2 Astra 切换成 6.3 Astra。随后在输入框里发起一个任务（展示第一个核心案例），接着从应用侧边栏再点开两个不同案例，展现模型的不同强项——其中一个甚至可以是 3D 打印设计，再接上它正在被 3D 打印出来的实拍画面。最后一个环节是在模型选择器里切到 Persistent（持久）模式并派发一个长任务，所以我们也需要一个适配它的案例。
```

你在成片里能看到几处细节在迭代中发生了变化，但这段描述给了它非常扎实的地基。

### 启动第一版剪辑

Astra 花了 **18 分钟**，交回了 **14 个创意点子**。

当时我们的创意团队正在打磨一个“红色跑车在雨中疾驰”的镜头；另一个 Slack 频道里，有位早期测试者刚晒出他做的一款赛车游戏。Astra 提议用一句 Prompt 把两者直接连起来：

> **把这个镜头变成一款赛车游戏。保留这场雨。**（Turn this shot into a racing game. Keep the rain.）

我让 Codex 把那张暂停画面作为附件传进去。上一秒你还在看一辆车穿过雨幕，几秒后你就坐进了驾驶舱，雨刷在挡风玻璃前来回摆动。

我用 **Annotations（批注功能）** 在回复里选中几个点子直接留了修改意见，挑中了四个想法让 Codex 开拍，并把 Codex 应用源码和我们的「动效库（motion library）」权限都交给了它。

“动效库”听着高大上，其实只是我从 GPT-6 Astra 时期起陆续攒下来的一小把 **HyperFrames** 组件。它们几乎全是通过把我们以往做过的动效视频丢给模型、让它拆解成独立场景组件做出来的。事实证明，**直接给 Codex 看“我们过去怎么让光标移动”，比用文字形容“我希望光标怎么动”省事太多了。**

![在 Codex 中使用 Annotations 对 Astra 提出的 14 个创意进行批注筛选](/articles/gpt63-astra-launch-video-directing/01-annotations.jpg)

### 第一版初剪的完整 Prompt

```prompt title="制作第一版 52 秒初剪的完整 Prompt（原意中译）"
我们正式开始制作这条视频吧。整体风格应该是一支抓人眼球的 Sizzle 混剪宣传片（以 [motion library URL] 里的组件作为参考），重点从最近新增的音视频感知组件中汲取灵感。使用逼真的 Codex 应用 UI，但不需要把整个应用界面一比一全重做出来——像圆点场景那样极简的 UI 就很好，你只需要聚焦最核心的必要组件即可。严格遵循前面确认的完整叙事构想：[粘贴整片叙事框架]。
```

### 第一轮运行之后

:::video /videos/gpt63-astra-launch-video-directing/v1-firstcut.mp4 | /articles/gpt63-astra-launch-video-directing/v1-firstcut-poster.jpg | 第一轮运行仅 23 分钟后产出的 52 秒初剪版本（已自带音效，00:52） :::

这一版初剪里 **0:46** 处有个我爱到不行的小细节——盯紧 “Profiling the rain shader” 旁边那个小圆点。

我之前让 Astra 为 Persistent 模式想一个演示案例，它把赛车游戏又带了回来，写了一条让 Codex 通宵优化雨滴着色器并跑完所有赛道的指令。然后，那个原本表示“Codex 正在运行中”的小圆点，自然过渡成了 **GPT-6.3** 里的小数点。

我本来以为自己得花大量时间绞尽脑汁想每个 Demo 之间怎么转场，以往的模型在把片段串起来这件事上一直很吃力；但 Astra 自己不断冒出这种神来之笔。

这版 **52 秒初剪**已经自带了音效，我 **23 分钟**后就发给了团队。第一版初剪消耗了 **3000 万 Token**（含前期调研共 4000 万 Token），全程都是在 **Persistent（持久）模式** 下跑出来的。

---

## 使用 Persistent（持久）模式

[Persistent 模式](https://learn.chatgpt.com/docs/long-running-work?surface=app#app-use-persistent-mode) 是我们随 GPT-6.3 Astra 推出的新模式，专门帮模型在更长的时间跨度里啃更硬的任务。它不仅具备**时间感知能力**，还特别擅长在运行中途随时接收你的方向微调（steering）。

因为一些众所周知的原因，我是在自己的笔记本电脑上迭代和渲染这支视频的，重型渲染任务有时挺占机器。Persistent 模式允许我让模型先收尾像“太空宇航员”这样的重渲染场景、留到晚上晚些时候继续，而我同时还能在同一个线程里继续打磨其他片段。

![Codex 中开启 Persistent 持久模式与并行任务调度界面](/articles/gpt63-astra-launch-video-directing/02-persistent-mode.jpg)

总体来看，即便你在中途反复介入改方向，GPT-6.3 Astra 依然非常擅长并行推进多项任务。

### 迭代、纠偏、再迭代、再纠偏

随着时间推移，我不断调整视频创意。我想把 3D 案例从单纯的 3D 打印再往前推一步，进入更硬核的物理工程领域。一时没想到好点子，于是趁模型在消化上一轮反馈时，我出门办了点事。

灵感突然冒出来时，我直接掏出手机打开 **Codex Remote**，用语音口述直接给正在跑的会话改了方向，完全不需要另开队列排队。做视频时这太重要了——渲染很耗时，你一旦想明白要改什么，绝不想眼睁睁看着它把旧方案渲染完。

```prompt title="手机语音口述远程转向 Prompt：多材料机械臂物理仿真 + 3D 打印"
关于那个 3D 案例，咱们能不能试试更偏物理工程一点的？我想让它设计一个比如机械臂末端的新零件——像多材料夹爪之类的。然后画面里能看到 Codex 真的跑一遍物理仿真，验证不同材料的抓握力度够不够；接着看到 3D 打印机用多材料把它打印出来；最后切到它在实际场景里干活的实拍感画面。全程都要达到超级照片级的写实质感。
```

面对长耗时渲染，我也习惯在下班前一次性甩一堆反馈让模型通宵跑。由于 Persistent 模式有时间感知，我甚至可以直接给它定截止时间。有天晚上，Codex 正在 Persistent 模式下同时跑两个剪辑版本，我在 8 分钟内连发了 5 条反馈，最后加了这样一句收尾：

> 你可以用子 Agent 分工协作。所有事情加起来总共给你 **6.5 小时**。

大约 45 分钟后，我用 Codex Remote 瞄了一眼进度，又顺手加了一句微调：

> 3D 案例结尾工作室里的机械臂镜头，如果需要更逼真的参考图，可以先调 ImageGen 生一张再完美还原。另外注意补上更真实的景深（depth of field）。

Codex 真的先用 ImageGen 生成了一张实验室参考图，再回到 Blender 里精确匹配窗外透进来的光线——它甚至算出了摄像机焦点大约落在砝码上 **“1 kg” 刻字后方约 1 厘米处**。

注意看机械臂提起砝码时，刻字是如何始终稳稳锁在焦点里的：

:::video /videos/gpt63-astra-launch-video-directing/v2-robotarm.mp4 | /articles/gpt63-astra-launch-video-directing/v2-robotarm-poster.jpg | Codex 先用 ImageGen 生成参考再回 Blender 精确匹配光线与 1kg 刻字景深的机械臂镜头（00:11） :::

跑满 **5.5 小时**后，两个剪辑版本连同我提的所有修改全部准时就绪，一分钟都没拖延。

---

## 我是如何引导 Codex 的

我的很多 Prompt 其实写得挺含糊，但我会尽量给足 Codex 搜集上下文的空间——比如把博客头图的实现代码丢给它看，让它理解 Codex 的视觉识别系统；或者把设计团队的参考稿与当前 Codex 代码库一起指向它，这样视频里的 UI 组件就能保持极高准确度。

![接入内部视频审片工具，直接在时间轴画面上圈画批注反馈](/articles/gpt63-astra-launch-video-directing/03-video-review-tool.jpg)

但光靠文字有时还是不够精确，所以我把线程接入了内部视频审片工具，能精确到具体时间戳留批注、直接在画面上圈出问题。我经常晚上留完精细批注就下班，让它通宵跑出一版新的。

**原生视频理解（Video perception）** 同样起到了决定性作用，帮我提前拦掉了无数毛病。动画的每一帧单看可能都很棒，但连起来播总觉得哪里不对劲。当 Astra 自己“看”了一遍钢琴演示片段后，立刻揪出并修掉了一个卡顿——**在 60fps 的视频里，那双弹琴的手竟然在以 24fps 移动。**

### 多线程与 `/side` 的配合

虽然绝大部分工作都在同一个线程里靠持续纠偏完成，但有几种场景我依然会切 `/side` 或另开线程：

- 以前跑长任务时，我得用 `/side` 偷偷问进度；有了 Persistent 模式后，直接在主线程里问一句“还要多久？”，Codex 会边回答边继续干活。
- `/side` 现在更适合用来做**平行实验**——比如拉个支线快速渲染几个备选开场，避免把主线程里的 Agent 绕晕。
- 临近定稿时，我还会让 Codex 在其他机器上拉起并行线程，比如同时渲染两个不同创意来替换钢琴的骨架镜头，或协同渲染最终 4K 发布片段。

---

## 用原生音视频理解挑选配乐

我另开的另一个独立线程专门用来**选配乐**。我用 `@` 提及把配乐线程和主剪辑线程连了起来，这样主剪辑一有改动，两边就能直接互通。

Astra 根据创意团队的简报，用 **Computer Use** 自己去翻音乐素材库挑候选曲目，再靠**原生音频和视频理解能力**逐首评估哪一首最贴合画面节奏、最配音效，甚至精准做了 **BPM 对拍**，微调了切入钢琴场景的转场时机。

---

## 尽情释放你的创造力

整个过程中我最着迷的一点在于：**GPT-6.3 Astra + Persistent 模式 + 原生音视频理解** 这套组合，给了我前所未有的创作底气。哪怕我甩出最天马行空的想法，模型不仅接得住，还能主动补上灵巧的转场、克制的动效节奏和出彩的叙事编排。这感觉不像在使唤工具，而像一场真正的创意共创。

你打算用 GPT-6.3 Astra 试什么脑洞？

:::link OpenAI Persistent Mode 官方文档 | https://learn.chatgpt.com/docs/long-running-work?surface=app#app-use-persistent-mode | 了解 Codex Persistent 模式的长程任务执行、时间感知与随时中途纠偏机制 :::

:::link 查看英文原文（@dkundel） | https://x.com/dkundel/status/2131522632688291959 | Dominik Kundel 原版 X Article 长文与讨论区 :::
