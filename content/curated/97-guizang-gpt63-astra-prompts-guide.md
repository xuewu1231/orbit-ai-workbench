---
slug: guizang-gpt63-astra-prompts-guide
layout: studio-tri
kind: curated
publisher: creators
coverFace: band
coverTitle: 藏师傅 GPT-6.3 Astra 玩法与提示词大全
category: X · 歸藏
title: 藏师傅的 6.3 Astra 玩法和提示词大全
subtitle: 归藏实测 GPT-6.3 Astra 七大炸裂场景并公开全套提示词：549KB 纯代码 3D 唯美中式梦核网页、调用即梦+Tripo3D 做视差官网、海底龙宫与风雪山神庙 3D 像素场景、Kurzgesagt 风格 SVG 科普动画、播客分音轨与情绪监测、声乐修音及中式机甲游戏 Demo。
access: free
date: 2026.12.13
added: 2026-12-14T09:41:00.000Z
readingTime: 约 10 分钟阅读 · 含 7 段内嵌实测视频、13 张配图与全套可复制提示词
audioDuration: 10:00
originalAuthor: 歸藏(guizang.ai) (@op7418)
originalOrg: X
sourceUrl: https://x.com/op7418/status/2132042011633144070
cover: "/covers/guizang-gpt63-astra-prompts-guide.jpg"
coverAccent: purple
coverSymbol: rings
pairedSkill: "x-article-editorial"
relatedSlugs: gpt63-astra-launch-video-directing,ai-blender-mcp-3d-animation-guide,8-github-repos-ai-video-coding
summary: 歸藏（@op7418）完整汇总 GPT-6.3 Astra 实测最出彩的 7 个创作与多模态玩法，内嵌全部 7 段演示视频与 13 张细节配图，并完整公开 3D 场景生成/精修、CLI 官网、SVG 科普动画全套可复制提示词。
studioNoteTitle: 这篇怎么读
studioNoteBody: 完整保留歸藏（@op7418）长文原文、全部 13 张对比与设定配图、全部 7 段实测成片视频（已下载本地内嵌）及在线可玩 3D 梦核网页直达链接，文内 4 段核心提示词全部整理成可一键复制卡片。
tags: 视频创作,设计审美,提示词
order: 1
---

昨天 OpenAI 发布了 **6.3 Astra**。关于这个模型的基本信息，估计大家都在各种测评博主和 AI 博主那儿看过了，我就不再赘述。

这篇文章主要是汇总一下我昨天玩到的一些、我觉得 Astra 还不错的领域玩法，以及对应的提示词或工作流。希望能给大家一些启发。

---

## 一、网页 3D 动画：549 KB 纯代码 3D 唯美中式梦核场景网页

说实话，跑完它给我的第一版，我就已经觉得非常好了。然后又不断地让它加细节，我也没说什么专业的话，就是直觉感觉哪个地方细节有问题，就提示它让它改，改了三四轮吧，到了最后的这个样子。

你可以在这里直接上手玩这个网页：[guizang-isle.op7418.chatgpt.site](https://guizang-isle.op7418.chatgpt.site/)

:::video /videos/guizang-gpt63-astra-prompts-guide/v1-dreamcore.mp4 | /articles/guizang-gpt63-astra-prompts-guide/v1-poster.jpg | 纯代码 549KB 3D 唯美中式梦核交互网页实录演示（00:38） :::

首先是用 Midjourney V9 生成了一个设定图，提示词相当简单：`A beautiful Chinese-style 3D dreamcore scene`

![Midjourney V9 生成的中式 3D 梦核视觉参考设定图](/articles/guizang-gpt63-astra-prompts-guide/01-mj-dreamcore.jpg)

6.3 Astra 的美学我觉得还是有一定的问题：如果给它一个美学氛围比较好的参考，它就会做得很好；如果是纯让它从零开始做，每个地方都差一点，最后细节就差一些。

其实该怎么做 3D，现在的模型都已经很了解了，所以我的第一段提示词就相当简单：

```prompt title="提示词 01 · 看参考图生成纯代码可交互 3D 艺术网页"
用纯代码，就是 Three.js、GLSL 等你能想到的所有 3D 网页技术，根据这张图帮我创建一个有着生长动画、可以自由交互的 3D 场景网页。尽可能还原原图的构图、光影、色彩和氛围，整个场景应该是真正的三维空间，可以旋转和缩放。用你能想到的所有方法去增强它的表现力、真实感和趣味性。你可以自由发挥，增加一些符合场景意境的交互，让用户在探索的过程中发现变化。尽量少用 UI 和文字引导，整个东西应该是一个有审美、有情绪表达的数字艺术作品。
```

第一版就已经很可以了。第二版我让它修了一下：去掉亭子上挂的几个灯笼，去掉很 low 的复杂切换 UI，把所有变化和交互都移动到 3D 本身场景上去。如果第一次不太满意，可以给它第二段提示词去 PUA 它加细节：

```prompt title="提示词 02 · 二轮精修 PUA 提示词（截图对照 + Shader/MSAA/物理惯性）"
帮我进一步提升整个场景的精细度和真实感。实际打开网页截图，对照我提供的参考图，看看还有哪些地方可以做得更好。重点打磨模型细节、程序化材质、光影层次、环境遮蔽、景深、反射以及自然运动的细节。可以尝试多通道渲染、自定义 Shader、4× MSAA、2048 × 2048 阴影贴图等技术。交互也可以再发散一下，让物体根据真实的接触位置、方向和力度产生变化，具有自然的惯性、延迟和回弹。请反复截图检查和调整，尤其注意旋转时的闪烁、画面清晰度和动画的自然程度，保留已经做得好的部分。
```

我让它做了个不同部分的对比图片，你可以很清晰地看出每一层之间的区别，以及它用到的完整技术栈：

![3D 场景不同渲染层级效果对比图](/articles/guizang-gpt63-astra-prompts-guide/02-layer-diff.jpg)

![纯代码 3D 梦核网页技术栈拆解（唯一第三方依赖仅为 Three.js）](/articles/guizang-gpt63-astra-prompts-guide/03-tech-stack.jpg)

其中真正运行的第三方依赖其实只有 **Three.js**。项目里没有任何外部 3D 模型、照片贴图、HDR 环境贴图或预渲染视频，也没有 React、Unity 等大型框架，全是用代码生成的，整个网页大概只有 **549 KB**。

---

## 二、调用本地即梦 CLI + Tripo3D 生成 3D 视差产品官网

刚才那个网页没有让它用任何外部资源，这次我给了它我 CodePilot 的代码库，也允许它调用我本地的 CLI 工具，看它能做出什么样的官网：

:::video /videos/guizang-gpt63-astra-prompts-guide/v2-codepilot.mp4 | /articles/guizang-gpt63-astra-prompts-guide/v2-poster.jpg | GPT-6.3 Astra 调用即梦 CLI + Tripo3D 生成的 CodePilot 3D 动效官网演示（00:40） :::

开局提示词如下：

```prompt title="提示词 03 · 调度本地多模态 CLI 生成前沿 3D 动效官网"
我的电脑里应该有即梦 CLI，它能够生成视频、图片、音频，还有 Tripo3D CLI，可以通过提示词和图片生成 3D 模型。然后你电脑里应该自带 GPT-image 对吧？
用上这些所有的工具和素材，帮我给我的 [产品名称/代码库] 生成一个官网。要求非常有创意、美学表现拉满、动效拉满，可以用上 3D 等其他功能，帮我创建一个非常漂亮、同时能表达产品内容和产品逻辑的网页，用上你能用上的所有工具，使用前沿、前卫的视觉表现方式，但同时要具有让普罗大众能够理解。
```

这版我调得比较多，关键是“指出哪儿不对”：

- 第一屏 Hero 原本只是静态图、第二屏才切白模，我让它改成第一屏直接 3D + 无缝视差滚动衔接；
- 于是它做了一个黑洞从人物背后扩散的转场，背景从浅色无缝过渡到深色，人物始终悬浮聚焦；
- 接着给飞行员白模加上贴图，并做了扫描过去切换白模的旋转动作；
- 换成英文后它乱配了一堆字体，我让它先查英文排版基础规范再重排，效果立刻提升；
- 最后让 Hero 和底部山脉的灰尘做动态粒子效果，整张画面活了起来。

![第一屏改为 3D 无缝视差滚动衔接](/articles/guizang-gpt63-astra-prompts-guide/04-codepilot-parallax.jpg)

![人物背后黑洞扩散，浅色背景无缝过渡至深色](/articles/guizang-gpt63-astra-prompts-guide/05-blackhole-transition.jpg)

![给 3D 飞行员加上材质贴图与旋转扫描白模效果](/articles/guizang-gpt63-astra-prompts-guide/06-pilot-texture-scan.jpg)

![遵循英文排版基础规范重排字体后的效果对比](/articles/guizang-gpt63-astra-prompts-guide/07-typography-fix.jpg)

![给静态背景山脉补上飘浮灰尘动效](/articles/guizang-gpt63-astra-prompts-guide/08-floating-dust.jpg)

现在调整不需要跟它说那么多实现细节了，只需要指出问题，它自然就会修复。所以**“发现哪儿不对”的能力，变得越来越重要。**

---

## 三、3D 像素风格网页场景：海底龙宫 & 风雪山神庙

前天用 Neon 调了很多次像素场景，但一换场景就翻车；今天让 6.3 Astra 基于旧版做一个全新的**海底龙宫**场景，第一次就调得非常完美，甚至在海底龙宫里做了一条龙：

:::video /videos/guizang-gpt63-astra-prompts-guide/v3-dragon-palace.mp4 | /articles/guizang-gpt63-astra-prompts-guide/v3-poster.jpg | GPT-6.3 Astra 一次生成的 3D 像素风「海底龙宫」交互场景（00:49） :::

顺便让它总结了一套通用提示词（把图中黄色高亮的场景名替换掉即可，建议用 GPT-6.3 Astra 或 Fable 5.2）：

![3D 像素风格网页场景通用提示词模板截图](/articles/guizang-gpt63-astra-prompts-guide/09-pixel-3d-prompt.jpg)

如果是非常知名的场景，只需要跟它说几个字就行——比如这是我让它根据「**林教头风雪山神庙**」生成的场景，加细节后它连山神庙里的山神都做出来了：

:::video /videos/guizang-gpt63-astra-prompts-guide/v4-linchong.mp4 | /articles/guizang-gpt63-astra-prompts-guide/v4-poster.jpg | 仅换一句主题词生成的 3D 像素风「林教头风雪山神庙」场景（00:44） :::

---

## 四、SVG 动画科普视频

以往矢量 MG 科普动画需要设计师一点点画再用 AE 做动效，工作量极大。现在让 6.3 Astra 直接用 SVG 动画生成，配合 Seedaudio 1.5 配音，已经完全可用：

:::video /videos/guizang-gpt63-astra-prompts-guide/v5-svg-science.mp4 | /articles/guizang-gpt63-astra-prompts-guide/v5-poster.jpg | GPT-6.3 Astra 生成的矢量 SVG 科普动画 + Seedaudio 1.5 配音成片（00:46） :::

总结好的通用提示词如下（直接替换方括号问题即可）：

```prompt title="提示词 04 · Kurzgesagt + Yukai Du + Ordinary Folk 风格 SVG 矢量科普动画"
帮我做一条几十秒的矢量科普动画，讲清楚「【换成你想问的问题】」。可以参考 Kurzgesagt 讲故事的方式，结合 Yukai Du 的插画质感和 Ordinary Folk 的动效。具体怎么画、怎么讲，你根据题材来发挥。从一个让人好奇的情境开场，讲完原理再回到这一刻，让观众亲眼看到它改变了什么。最精彩的一幕要能当封面。前景从画边错落探入，中景留足空间让主角和环境互动，远景用两三层明暗拉开距离。镜头横移时近快远慢。自然轮廓用三次贝塞尔曲线勾勒，平滑接点保持相切。重复细节沿曲线按弧长排布，大小和间距随透视变化。纹理贴着形体走，颗粒随明暗有疏密。最难讲的那段，关掉字幕看一遍，从原理到结果，能不能一路看清它是怎么变的？中间有跳步，就把它接起来。先挑几个精彩镜头连成小样。放大两倍慢放，检查曲线接缝、细节错位和动作衔接。咱们看完一起调，再做整片。
```

其实最方便的还是找喜欢的插画师风格参考（注意版权，参考氛围质感，不要照抄）。

![矢量科普动画插画质感与动效风格参考示意](/articles/guizang-gpt63-astra-prompts-guide/10-svg-ref.jpg)

---

## 五、原生音频处理与情绪监测

6.3 Astra 的原生音频和视频理解能力极强，我拿四人播客实测了几个场景：

:::video /videos/guizang-gpt63-astra-prompts-guide/v6-podcast-audio.mp4 | /articles/guizang-gpt63-astra-prompts-guide/v6-poster.jpg | 四人播客分音轨、立体声声像还原、降噪压限与实时表情情绪监测演示（00:59） :::

- **分音轨**：四个人经常抢话叠声，它分得非常干净；
- **做立体声**：按坐的位置精准还原到对应的立体声声像位置；
- **人声美化与降噪**：不重要的插话自动压低分贝；
- **情绪分析与可视化**：只要有一人表情情绪变化就立刻标记，每句话配简短情绪短语，还顺手做好了上下分割可视化。

![播客音频处理与实时情绪监测上下分屏可视化效果](/articles/guizang-gpt63-astra-prompts-guide/11-audio-emotion-viz.jpg)

---

## 六、音乐修音和声乐教学

群友“金太热”发现的新玩法：它能听出人声唱歌时的音准/气息问题并给出专业教学建议；如果唱得还行，加和声、加混响、做合唱也完全没问题（跑调太离谱修完会像电音雷电法王）。

![GPT-6.3 Astra 识别人声问题并给出声乐教学与修音建议](/articles/guizang-gpt63-astra-prompts-guide/12-vocal-tuning.jpg)

---

## 七、彩蛋：中式机甲风格游戏 Demo

写文章时顺手做的一个中式机甲游戏 Demo，飞剑从背后飞出砸下去的技能是一键成型的，所有游戏性全是它自己设计的：

:::video /videos/guizang-gpt63-astra-prompts-guide/v7-mecha-demo.mp4 | /articles/guizang-gpt63-astra-prompts-guide/v7-poster.jpg | GPT-6.3 Astra 生成的中式机甲飞剑技能游戏 Demo 实机演示（00:44） :::

在测试这个模型的时候，是越测越悲观的，就像昨天冯骥说的那句话：真正稀缺的是 SOTA 模型背后的算力。在绝大多数任务上，以后谁用 SOTA AI 输出都不会有显著差异，厉害的是 AI，不是写提示词的我。

![冯骥关于 SOTA 模型算力与提示词差异的评论截图](/articles/guizang-gpt63-astra-prompts-guide/13-fengji-quote.jpg)

但今天看了一些案例，**审美和品味还是有一点点用的**。奇点已经到了，接下来所有的内容品类很快都会被卷成一片红海。接下来各位可以多关注线下，多关注自己，好好生活，在原子世界构建壁垒。

---

:::link 在线体验 · 藏师傅 549KB 纯代码 3D 梦核场景网页 | https://guizang-isle.op7418.chatgpt.site/ | GPT-6.3 Astra 仅用 Three.js 与纯代码生成的可旋转缩放中式梦核艺术网页 :::

:::link 查看 X 原文（@op7418） | https://x.com/op7418/status/2132042011633144070 | 歸藏原版 X Article 长文与讨论区 :::
