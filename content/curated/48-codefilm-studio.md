---
slug: codefilm-studio
layout: studio-tri
kind: curated
publisher: practice
coverFace: band
coverTitle: 代码宣传片
category: X · Levi 卧云
title: 用代码做大厂宣传片
subtitle: 封面写着拒绝抽卡。codefilm-studio 是一行命令装进 Claude Code、Codex 或 Antigravity 的 Skill，本地渲 1080p60，不花视频积分。
access: free
date: 2026.12.01
added: 2026-12-02T09:35:00.000Z
readingTime: 约 9 分钟阅读
audioDuration: 9:00
originalAuthor: Levi 卧云
originalOrg: X
sourceUrl: https://x.com/Leviwoyun/status/2127771940748415398
cover: "/covers/codefilm-studio.jpg"
coverAccent: slate
coverSymbol: rings
pairedSkill: ""
relatedSlugs: antigravity-code-video,orchestrator-core,post-ai-decade
summary: Levi 卧云开源了 codefilm-studio。宣传片不靠视频模型抽卡，改成让编码 Agent 按风格包写画面。帖子里是 32 套、一个轻入口、四级配乐，以及他删掉的那段荧光隧道。
studioNoteTitle: 这篇怎么读
studioNoteBody: 封面是他自己的那张：拒绝抽卡，用代码做大厂宣传片。仓库是 github.com/WoYun520/codefilm-studio，Apache-2.0。下面按原文三章：为什么不抽视频卡、开源时踩的三个坑、32 套风格怎么点。三句示例提示词留在原帖，这里只说它们各自要 AI 做什么。
tags: 视频创作,Agent
order: 1
---

Levi 卧云把一套纯代码视频工具开源了，名字叫 codefilm-studio，协议 Apache-2.0。[仓库](https://github.com/WoYun520/codefilm-studio)全免费。封面左边是「拒绝抽卡」，右边是一个渲染窗口：一行安装命令、32 套预设、配乐走 Lyria 或本地合成、时间线锁在 150 BPM。

他本来只想给自己的软件做一支像样的发布片。工作室外包一条 30 秒，报价动辄几万，而且软件每周都在改，片子下个月就废。后来去充视频模型的会员抽卡，风景和人物还行，一碰到软件界面、图表和发布会短片就露馅：按钮上的字糊成符号，品牌色从深青飘成荧光紫。标语错两个字也不能单改，整段重抽。

他把 Apple、Linear、Framer、Stripe、Cursor 的官方发布片逐帧拆开，发现撑住质感的大多不是实拍，而是踩在鼓点上的大字、界面缩放、浅景深卡片、玻璃折射，加上按键和转场的拟音。这些在浏览器里都能用代码画。字号、圆角、坐标和色号写在源码里，改一句中文、换一个 Logo、把某个镜头拖慢半秒，改完重渲大约一分钟。不花视频积分，也不开 Blender。

下面这帧就是这种画法：界面文字是清楚的，景深是虚的，像一支产品片的微距，而不是模型猜出来的界面。

![浅景深里的工单界面。字是写进去的，不是抽出来的](/articles/codefilm-studio/01-macro-ui.jpg)

## 一、开源之前，先把三个坑填上

自己电脑能跑，事情本来可以结束。他按普通用户的路径把仓库走了一遍，连踩三下。

**三十个技能收成一个入口。** 本地曾经是 30 个独立的 Skill 文件夹。若原样发出去，等于让 Claude Code 或 Codex 第一天背上 30 本手册，上下文先被占满。他推倒重做：对外只留一个很轻的总入口，像一本点菜目录。选定今天拍哪一种，Agent 才去读那一套的做法。

**没有 Suno 也能出声。** 36 个音频脚本里，有 24 个默认去读一条外部生成的音乐。他自己连着 Suno，忘了多数人没有。他改成四级。有一把普通的 Gemini 密钥，就按这套画风调用 Lyria，锁住节拍和调性，生成纯器乐，切镜不容易错拍。手里有本地 MP3，测拍脚本会扒出鼓点和高潮。什么都没有，就走一套离线合成器，内置轻快木琴、极简钢琴、科技脉冲、暖色爵士等 6 种氛围，配乐和音效一起出。之后若换到更合适的歌，可以只换音轨，不必重渲画面。

**给仓库自己做的宣传片翻过车。** 发帖前他想把全部风格融进一支片子，配上一段 57 秒的电音。中段一时手痒，塞进青紫色的旋转六边形隧道、红蓝抖动的大字，正中还放了一句口号。播出来像旧播放器的荧光屏保配上年会幻灯片。他当场删掉隧道、抖动字和口号，换回暗黑微距的按钮、暖纸上的衬线，再把风格从 01 到 32 顺着拍子演完。气口才对。做扁平矢量时他也塞过系统彩色表情，渲出来像贴在海报上的立体贴纸，后来改成手绘几何才顺眼。这些翻车写进了仓库的质检：全量渲染前先拼一张 16 帧大图，避免盲渲出废片。

## 二、32 套怎么点

本机有 Node.js、Chrome、Python 和 FFmpeg，终端里一行：

```bash
npx skills add WoYun520/codefilm-studio
```

它进的是 Claude Code、Codex 或 Antigravity。人不用先写前端。文档里提到的知名产品只是审美参照，出片时换成你自己的名字、数据和素材。帖子写的是 32 套、五大场景。仓库后来又加了一套，目录里现在是 33，多出来的是充气陶瓷 3D。下面仍按他在帖子里点名的那些抄。

做 AI 工具和设计软件，他点了微距暗黑 UI（`02-macro-ui-shader`）、弹性自动变焦录屏（`07-elastic-zoom-demo`）、深青色引用搜索（`08-editorial-teal-search`）。变焦这一支的成片里，仪表盘自己推近、游标点上曲线，字幕写着每一次缩放都像后期软件自动完成。

![弹性变焦录屏。画面推到曲线上，游标和数字跟着走](/articles/codefilm-studio/02-elastic-zoom.jpg)

做开发工具或开源项目，他点了极简黑白 3D 浅景深（`03-monochrome-3d-dof`）和多文件代码流 Diff（`06-codeflow-diff-ide`）。不想写脚本时，用 `09-repo-showcase-grid` 把 GitHub 仓库链接丢进去，它抓仓库里的真实截图和动图，出一条大约 30 秒的宣传片，再加一张适合放在 README 顶部的 6 宫格。

硬件和桌面应用，他点了液态玻璃折射（`18-liquid-glass-optics`）、复古黄手摇柄掌机（`19-crank-1bit-handheld`）、17×17 的凹陷微光点阵（`20-glyph-dot-matrix`）。帖子里有一支成片把一块玻璃透镜压在一张中文用量表格上，字仍然可读。

![玻璃透镜压在用量表格上。标题和数字都是排进去的](/articles/codefilm-studio/03-glass-dashboard.jpg)

金融和消费类，他点了流光渐变支付卡（`23-luminous-mesh-fintech`）、机械翻牌看板（`24-splitflap-fintech-board`）、实时 K 线终端（`25-amber-quant-terminal`）、零模糊的 3D 糖果按钮（`27-gamified-candy-3d`）。支付卡这一支是一张悬浮的金属卡，背景是色块，卡面的字和芯片是几何，不是生成模型糊出来的。

![流光背景上的支付卡。卡号、芯片和签名都是矢量](/articles/codefilm-studio/04-pay-card.jpg)

品牌故事偏文艺的，他点了暖纸文学衬线（`10-parchment-serif-editorial`）、瑞士包豪斯动态海报（`14-swiss-bauhaus-poster`）、宽银幕电影预告（`17-cinemascope-35mm-trailer`）。瑞士这一支几乎只有网格、几何色块和大字，节拍印在画面角上。

![瑞士网格海报。几何色块按拍子换，没有荧光隧道](/articles/codefilm-studio/05-swiss-poster.jpg)

装完之后，他给了三种说法，原文在[这篇帖子](https://x.com/Leviwoyun/status/2127771940748415398)。第一种把产品名、痛点和三件亮点填进去，先让它推荐两套风格，选定后再出 16 帧预览。第二种点名混搭，他举的例子是前半用 `03-monochrome-3d-dof` 做概念，后半切到 `25-amber-quant-terminal` 的 K 线，文案用中文。第三种把仓库链接交给 `09-repo-showcase-grid`，要一支 30 秒视频和 README 用的六宫格。

跑完到手的是两版 1080p、60 帧的 MP4：一版带交互音效，一版是干净配乐。另外留一份单文件源码，后面改字、改色、改时长可以自己动。

## 三、他删掉的那一层

帖子的结尾把差距收成两样东西：审美，和克制。模型写几百行前端、出一段带光影的动画，成本已经很低。大厂发布片和土味模板之间，差的是肯不肯把随手加上的霓虹、粒子和抖动字删掉。

他删掉的就是自己那句「高能来袭」。留下的是从 01 走到 32、踩在拍子上的那些风格。完整的中英文说明和动图预览在仓库里。
