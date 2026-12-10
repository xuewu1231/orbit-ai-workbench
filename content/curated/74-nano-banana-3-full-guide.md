---
slug: nano-banana-3-full-guide
layout: studio-tri
kind: curated
publisher: creators
coverFace: band
coverTitle: Nano Banana 3 全教程
category: X · 不叫韦恩
title: 怎么用好 Nano Banana 3：8 个新能力 + 提示词合集 + 全流程教程
subtitle: 翻遍官方文档、模型卡、开发者指南与实测帖的完整手册：从在哪用、API 价格、Google 自评跑分，到原生透明 PNG、图层拆分、分层 SVG、蒙版/涂鸦编辑、8K 超分、HEX 品牌控制与 10 大官方提示词公式一次收齐。
access: free
date: 2026.12.09
added: 2026-12-10T07:34:00.000Z
readingTime: 约 15 分钟深度教程 · 含 16 张可复制提示词卡与 10 张实操图
audioDuration: 15:00
originalAuthor: 不叫韦恩 (@VaneAILab)
originalOrg: X
sourceUrl: https://x.com/VaneAILab/status/2130655212478013901
cover: "/covers/nano-banana-3-full-guide.jpg"
coverAccent: orange
coverSymbol: rings
pairedSkill: ""
relatedSlugs: nano-banana-3-review-khazix,apple-product-visuals,gemini-neon-apple-motion
summary: 品牌设计师不叫韦恩（@VaneAILab）系统整理的 Nano Banana 3 全流程使用手册：详列 8 大生产级新能力、小白/设计师/开发者三条上手路线、17 条避坑清单以及全部 10 套 Google 官方提示词公式（均可一键复制）。
studioNoteTitle: 这篇怎么读
studioNoteBody: 完整保留不叫韦恩（@VaneAILab）原版封面、全文表格、全部 10 张实操截图与开源项目链接卡片，并将文中所有提示词与官方 10 大公式全部整理为可一键复制的 Prompt 卡片。建议搭配数字生命卡兹克的实测对比篇（/read/nano-banana-3-review-khazix）一起看。
tags: NanoBanana3,AI生图,提示词,设计工作流
order: 1
---

北京时间 12 月 9 日凌晨 1 点，Google DeepMind 发了 **Nano Banana 3**。

我花了一天时间把官方文档、模型卡、开发者指南，还有实测帖都翻了一遍。先说结论：

> 这次升级最值钱的地方不是画面更好看了，而是终于能像 PS 一样**拆图层、抠透明、只改一个物体**。画质本身？几乎没变。偏科不是坏事。它偏的那门课，正好是以前所有生图模型最弱的一门：**可控**。

这篇文章会讲清楚四件事：

1. Nano Banana 3 到底是什么，在哪能用，多少钱
2. 8 个新能力，每个都配一句能直接用的提示词
3. 三条上手路线：小白、设计师、开发者
4. 避坑清单 + 完整提示词合集

文章很长，建议先收藏。

![Nano Banana 3 核心能力全景概览](/articles/nano-banana-3-full-guide/01-overview.jpg)

---

## 一、Nano Banana 3 是什么

### 1. 基本信息

| 项目 | 内容 |
| :--- | :--- |
| **正式名称** | Nano Banana 3 |
| **API 型号 ID** | `gemini-nano-banana-3` |
| **发布时间** | 美国时间 2026 年 12 月 8 日，北京时间 2026 年 12 月 9 日 01:02 |
| **上一代** | Nano Banana 2.1（10 月 6 日正式上线） |
| **底层** | 模型卡写的是「adapted from Gemini 3.6 Flash」，部分新能力由其他 Gemini 模型支持 |
| **输入** | 文字、图片、视频（支持公开 YouTube 链接），PDF 也能当参考 |
| **分辨率** | 1K（默认）、2K、4K、8K（约 6700 万像素） |
| **宽高比** | 14 个预设，从 `1:8` 到 `8:1`；API 还能自定义尺寸 |
| **参考图** | 最多 14 张：10 个物体参考 + 4 个角色参考 |
| **思考档位** | `minimal` / `medium`（默认）/ `high` |
| **水印** | 每张图都带不可见的 SynthID 水印和 C2PA 内容凭证 |

有个细节值得一提：Ars Technica 注意到，Google 这次没在名字里带 Gemini 版本号，也不确认它是不是 Gemini 4。从模型卡看，主体还是 3.6 Flash，这也解释了为什么基础画质没怎么动。

### 2. 在哪能用

**普通用户：**

- **Gemini App（网页 + 手机）**：全球免费，18 岁以上才能用。一次最多出 4 张，Pro/Ultra 会员最多 10 张。
- **Google Search、Gemini Notebook**：所有人可用。Notebook 同一天还上了漫画功能，可以出多格漫画（Pro/Ultra 先用）。

**设计师 / 办公：**

- **Google Flow**：网页和手机都有，但新编辑器和 8 个新工具**只在网页版**。支持一次批量编辑 5 张、风格包、原生透明、超分、图层提取。
- **Google Pics / Docs / Slides / Drive**：面向 Google AI Pro/Ultra 和付费 Workspace 计划（Business Standard/Plus、Enterprise Standard/Plus 等）。12 月 8 日起快速发布域先推，12 月 15 日起计划发布域推送。能移动、缩放、旋转、裁剪图层，还有一键去背景。

**开发者：**

- **Gemini API**：只有付费档，没有免费额度。
- **AI Studio**：需要付费 API Key 或 Pro/Ultra 会员。
- **Google Antigravity**。

**第三方**：fal、Fuser 已上线；Adobe、ComfyUI、Figma Weave、Unreal Engine 的集成陆续上线。

*提醒一句：Whisk 已经在 2026 年 4 月 30 日停用并入 Flow 了，别再去 Whisk 里找。*

### 3. 多少钱

**Gemini App**：免费。但用量按算力算，官方没说每天能出几张。有用户在官方公告下回复出 2 张图用掉了 18% 额度，所以拆图层这类重活别太挥霍。

App 里的下载分辨率：

| 账号 | 预览 | 下载 |
| :--- | :--- | :--- |
| 无订阅 | 1K | 1K |
| AI Plus | 1K | 2K |
| AI Pro / Ultra | 2K | 2K |

也就是说，App 下载最高 2K，8K 主要在 API 和 Flow 里。

API 价格（每张图）：

| 分辨率 | 价格 |
| :--- | :--- |
| 1K | $0.0336 |
| 2K | $0.0504 |
| 4K | $0.113 |
| 8K | $0.3402 |

批处理（Batch）半价。官方说法是和 Nano Banana 2.1 同价，1K 起 $0.034。Fuser 的对比是：1K 价格大约是 Nano Banana 2 的一半、Nano Banana Pro 的四分之一。

### 4. 一句话定位

**Nano Banana 3 从生图模型变成了图像编辑 + 素材生产工具。**

以前你让 AI 改图，它会把整张图重画一遍，你只想换个水壶，结果墙壁颜色、光线、人物表情全跟着变。现在不会了。

---

## 二、8 个核心新能力

先看这一代独有的 8 个能力。大部分在 API（`v1beta`）里最完整，App 和 Flow 里有简化版。

### 能力 1：原生透明 PNG

**是什么**：直接生成带透明通道的真 PNG，不是那种画了个灰白棋盘格的假透明。也能编辑已有的透明 PNG，透明部分会保留。

**有多强**：模型卡的透明度评分，NB3 是 `0.93`，上一代只有 `0.429`。

```prompt 能力 1 · 原生透明 PNG 贴纸生成
Die-cut matte vinyl sticker for a cloud platform: circular Swiss-grid badge in electric cobalt (#1626C7) and white with a vermilion (#FF4D00) dot, reading "99.99% UPTIME" and "GLOBAL CLOUD", surrounded by a thick even white die-cut contour. Crisp edges, generous margin on all sides, isolated on a transparent background. No cast shadow.
```

要点：写 `isolated on a transparent background`。千万别写 `checkerboard`、`white background`、`solid background`，写了反而会画出背景。

![能力 1 实测效果：原生透明通道 PNG 素材](/articles/nano-banana-3-full-guide/02-transparent-png.jpg)

### 能力 2：图层拆分

**是什么**：一张平面图，一次拆成 3 到 6 个图层。第 0 层是补全好的干净背景，其他层是各自带透明通道的前景元素，位置和大小跟原图完全对齐。

最厉害的是**补全**：前景挡住的那部分背景，它会自己画出来。海报上被鞋子挡住的字母，它也能补回来。

```prompt 能力 2 · 海报 4 图层对齐拆解（含遮挡重建）
Decompose this 16:9 poster into 4 aligned layers on the original canvas: Layer 1 clean inpainted warm plaster wall with the diagonal window shadow; Layer 2 transparent PNG of ONLY the giant bold "MOTION" headline with the hidden middle letters "O", "T", and "I" fully restored behind the shoe; Layer 3 transparent PNG of ONLY the floating sculptural running shoe; Layer 4 transparent PNG of the corner metadata text. Keep every layer at its exact original position and size.
```

![能力 2 实测效果：16:9 海报拆解为对齐的 4 个独立图层](/articles/nano-banana-3-full-guide/03-layer-split.jpg)

### 能力 3：对象分割 / 抠图

**是什么**：把图里一个或几个物体抠出来放到透明背景上。毛发、树叶、玻璃这类难抠的边缘也能保住。画面太乱时，可以涂几笔标记告诉它抠哪个。

![能力 3 实测效果：复杂毛发与物体精细抠图](/articles/nano-banana-3-full-guide/04-object-cutout.jpg)

### 能力 4：可编辑的分层 SVG

**是什么**：把一张设计图重建成 SVG 文件。里面的文字是活的，可以直接改；图层有名字；照片作为内嵌位图单独一层。同时还会给你一张扁平的 PNG 预览。

这意味着：改个错别字、换句文案，不用再调用模型。

```prompt 能力 4 · 设计稿重建为可编辑分层 SVG
Rebuild this slide as a layered SVG with live editable text layers for the headline, stat, and labels, keeping the sourdough photograph on its own layer.
```

*注意：官方说法是结构化重建，不是像素描摹，所以不会和原图百分百一样。*

### 能力 5：蒙版 / 涂鸦精准编辑

分两种：

**硬蒙版**：准备一张跟原图一样大的黑白图，白色区域可以改，黑色区域锁死。

```prompt 能力 5A · 硬蒙版（Mask）局部替换
Replace only the masked jeans with the pleated black wool midi skirt from image 2. Keep the leather trench coat, pose, and concrete steps locked.
```

*小技巧：蒙版要把旧物体的阴影和倒影一起包进去，边缘留一点余量。*

**软蒙版（涂鸦）**：直接在图上画圈、画箭头，再用文字说明每个记号的意思。

```prompt 能力 5B · 软蒙版（涂鸦画圈 + 箭头）精准移动与替换
Move the cognac leather tubular-chrome lounge chair inside the dashed blue circle across to the sunlit window where the blue arrow points, angled inward toward the coffee table. Replace the wooden cube circled in red with an arched brushed-chrome floor lamp. Remove all drawn marks and match the room's daylight and shadows.
```

最后一定要加 `Remove all drawn marks`，不然你画的圈会留在图上。

### 能力 6：深度图、法线图、实例分割

**是什么**：用一句话让它输出和原图逐像素对齐的功能图：

- **实例分割**：每个物体一种颜色
- **深度图**：每个像素离镜头多远
- **法线图**：每个表面朝哪个方向

再写一小段代码把这些彩色图解码，就能拿到蒙版、深度、法线数据。

![能力 6 实测效果：逐像素对齐的深度图、法线图与实例分割](/articles/nano-banana-3-full-guide/05-depth-normal-seg.jpg)

普通人可能觉得这个没用，但 3D 美术和游戏开发者看到会很兴奋：一张照片 → 深度 + 法线 → 点云 → 能实时重新打光。X 上最炫的几个玩法都来自这个能力。

### 能力 7：8K 超分

**是什么**：一次把 1 到 14 张图放大到 2K、4K 或 8K，构图和比例不变。

规则有点多：

- 只能传图，带文字提示会报错
- 想到 8K，输入至少要是 2K 档，不能从 1K 直接跳 8K
- 不要设宽高比，思考档位也不起作用

![能力 7 实测效果：8K 原生超分辨率细节对比](/articles/nano-banana-3-full-guide/06-8k-upscale.jpg)

推荐流程：先在 1K/2K 下把图改满意，最后一步再超分，省钱也省时间。

### 能力 8：HEX 色号、指定字体、自定义风格

- **HEX 色号**：直接写 `#C86D49`，它就用这个颜色。
- **字体**：可以点名换字体，也可以上传一张字体样本让它模仿。
- **自定义风格（Gemini App）**：上传参考图，或者存一套颜色和字体，做成一个风格。之后用 `@风格名` 调用（比如 `@mybrand`），还能分享给别人。

品牌设计师应该会很喜欢这个：一套品牌规范存一次，团队里所有人都能用 `@` 调出来。

![能力 8 实测效果：HEX 品牌色控制、指定字体与自定义风格调用](/articles/nano-banana-3-full-guide/07-hex-font-style.jpg)

```prompt 能力 8 · HEX 品牌色 + 3D 包装贴图
Wrap the label from image 2 around the blank aluminum can in image 1 in satin #E2F13B ink with cobalt #1626C7 text, leaving the silver lid exposed and bending the wavy lettering under the water droplets.
```

### 老能力也变强了

除了这 8 个新能力，还有几项旧能力明显变强：

- **只改一个物体，其余不动**：这是这次最直观的体感变化。Fuser 做了个测试：只换架子上的一个水壶。NB3 在水壶以外的区域，平均只差 `2/255` 级颜色，肉眼看不出来；NB2.1 在水壶以外，有 `19%` 的像素变化超过 20 级。
- **文字渲染**：Fuser 的密集海报测试里，NB3 一个 18 格的表格全对；NB2.1 把品牌名写成了 `KILN & & HAND`。中文也基本不乱码。
- **多轮编辑不漂移**：连着改好几轮，构图、人物、品牌色都能保持住。
- **真实世界知识**：支持联网搜索和图片搜索接地。让它查巧克力从发酵到调温的温度和时间，再做成一张流程图，它能做到。
- **改画幅自动补画面**：横图改竖图，它会把缺的部分补出来，主体保持居中。

### 模型卡跑分（Google 自评，仅供参考）

| 指标 | NB3 | NB2.1 | GPT-Image-2.5 Sunburst |
| :--- | :--- | :--- | :--- |
| 图层拆分 Elo | **1109** | – | 997 |
| 分层 SVG Elo | **1093** | – | 994 |
| 蒙版 / 涂鸦编辑 Elo | **1072** | 972 | 1065 |
| 角色一致性 Elo | **1053** | 960 | 1016 |
| 产品一致性 Elo | **1053** | 979 | 1003 |
| 精准编辑 | **0.824** | 0.701 | 0.794 |
| 透明度 | **0.93** | 0.429 | 0.922 |
| 文字渲染 | **0.716** | 0.592 | 0.652 |
| 世界知识 | **0.776** | 0.600 | 0.738 |
| 颜色控制 Elo | 1033 | 879 | **1146** |
| 字体控制 Elo | 1034 | 926 | **1045** |
| 风格化 Elo | 1040 | **1098** | 970 |

这张表我觉得最有意思的是最后三行：

- 颜色控制、字体控制，NB3 还是不如 GPT-Image-2.5；
- 风格化，NB3 甚至比上一代 NB2.1 还低。

这是 Google 自己的跑分，自己都承认了。所以如果你要的是风格强烈的插画，NB3 不一定是最优选。

---

## 三、三条上手路线

按你的身份选一条。

### 路线 A：小白，用 Gemini App

不用花钱，满 18 岁就行。

1. **上传一张图**：打开 Gemini App，上传你想改的照片。
2. **选中一个物体**：新编辑器会自动识别画面里的单个物体，点选你要改的那个。

![Gemini App 实操 Step 2：自动识别并点选单个物体](/articles/nano-banana-3-full-guide/08-gemini-app-select.jpg)

3. **说你要怎么改**：直接套用下面这个中文模板；想指定颜色就直接写 HEX 色号，比如改成 `#C86D49` 的陶土色。

```prompt 中文精准编辑通用模板（防画面漂移）
只修改【目标元素】，将其修改为【具体要求】。严格保持原图中的其他元素、人物面部、构图、镜头角度、材质、光影及画面细节不变。
```

![Gemini App 实操 Step 3：用 HEX 色号精准换色，其余画面纹丝不动](/articles/nano-banana-3-full-guide/09-gemini-app-hex.jpg)

4. **去背景**：让它把主体放到透明背景上，下载下来就是透明 PNG。

![Gemini App 实操 Step 4：一键去背景导出原生透明 PNG](/articles/nano-banana-3-full-guide/10-gemini-app-cutout.jpg)

5. **存成自定义风格**：满意的配色和字体存成风格，下次用 `@风格名` 直接调用。
6. **下载**：记住免费账号只能下 1K，AI Plus 和 Pro/Ultra 能下 2K。

### 路线 B：设计师，用 Flow 或 Pics

**Flow（网页版）：**

1. 打开 Flow 网页版（新编辑器和 8 个新工具只在网页版有）；
2. 用图层提取把图拆开；
3. 用风格包统一一批图的风格，一次最多批量编辑 5 张；
4. 用原生透明和超分输出最终素材（Flow 可以原生生成 1K 或 2K，再超分到 8K）。

**Google Pics：**

1. 打开图片，用图层编辑把元素拆开；
2. 单独移动、缩放、旋转、裁剪每个图层；
3. 一键去背景，输出透明图；
4. 没灵感就去灵感画廊找模板。

### 路线 C：开发者，用 API

API 只有付费档，新能力大多要用 `v1beta`。下面是几个关键参数，具体请求结构以官方文档为准：

```json
// 1. 透明 PNG（注意：透明 + JPEG 会直接报 400）
{
  "response_format": { "background": "transparent" },
  "mime_type": "image/png"
}

// 2. 分层 SVG（只能单轮，不支持工具）
{ "task": "svg_layering" }

// 3. 8K 超分（只传图，不传文字，不设宽高比）
{ "task": "upscale" }
```

- **图层拆分**：不需要额外参数，靠提示词驱动。但**不要**把 `background` 设成 `transparent`，否则背景层也会变透明。输出选 PNG，思考档位建议开 `high`。
- **通用设置**：客户端超时设 300 秒以上（拆图层、4K/8K + `high` 档可能要跑几分钟）；别设 `max_output_tokens`（不支持，设了可能失败）；`temperature` 和 `topP` 已弃用。
- **推荐流程**：1K/2K 下生成母版 → 多轮精修 → 拆图层或转 SVG → 最后超分到 4K/8K。

---

## 四、避坑清单（17 条血泪总结）

### 提示词层面

1. **每次编辑结尾都加 keep clause**：英文写 `Change nothing else.`，中文写「其他元素保持不变」。这是官方提示词指南排第一的习惯。
2. **一次只改一个目标**：用位置、参考图编号、彩色圈圈明确指向。多轮编辑时每轮只动一处。
3. **要透明，别写棋盘格**：不要写 `checkerboard`、`white background`、`solid background`。
4. **拆图层要做三件事**：每个图层单独命名写清楚内容；明确要求补全被遮挡的部分；锁定所有图层在原画布上的位置和大小。
5. **思考档位按需选**：草稿用 `minimal`，日常用 `medium`，密集文字、复杂排版、对齐图层用 `high`。

### 技术层面

6. **8K 超分要 2K 以上的输入**：不能 1K 直接跳 8K。
7. **蒙版要和原图一样大**：用无损格式，原图不能带透明。蒙版编辑建议在 2K 以内做，改完再超分。
8. **拆图层和 8K 会慢**：官方没给速度数字，各家实测说法差很多，耐心等几分钟别急着重试。
9. **拆出来的背景层是重新生成的**：没动的背景像素也可能有轻微偏移，拆出来的是位图不是矢量。

### 能力边界

10. **小字还是会糊**：1K 下小字经常不清楚，长段落和整页排版也容易出错。要清晰的文字就用 2K 以上 + `high` 档。
11. **玻璃和镜面还是会翻车**：透明抠图时玻璃会变成不透明。
12. **抠出来的物体是重画的**：抠出的物体上的刻度数字是编出来的，对精度有要求的场景要仔细检查。
13. **拆出来的图层不带投影**：挪动位置后会有点飘，需要自己补阴影。
14. **模型卡已知局限**：偶尔左右搞混，偶尔只执行一半指令，涂鸦墨迹偶尔残留。

### 心理预期

15. **基础画质几乎没进步**：APPSO 的实测结论是综合生图不如 ChatGPT Images 2.6，AI 味重、画面容易脏、部分材质有塑料感。追求质感可以对比其他模型再选。
16. **水印去不掉**：每张图都有 SynthID 和 C2PA。
17. **知识截止日期**：截止到 2026 年 3 月，部分领域只到 2025 年 1 月。

---

## 五、Google 官方 10 大提示词公式合集

来源：Google Cloud《The ultimate Nano Banana 3 prompting guide》

### 1. 精准编辑
公式：`[改什么] + [目标] + [材质/颜色细节] + [保持不变的部分]`

```prompt 官方公式 01 · 精准材质与 HEX 换色编辑
Reupholster the cobalt sofa in this Milanese design gallery in warm terracotta bouclé (#C86D49) and swap the green marble plinth for honed travertine. Keep the amber Murano glass lamp, glass vessels, terrazzo floor, daylight, and camera angle identical.
```

### 2. 涂鸦标注编辑
公式：`[带标注的图] + [每种颜色记号的含义] + [去掉所有记号] + [保持不变的部分]`

```prompt 官方公式 02 · 涂鸦画圈与箭头移位编辑
Move the cognac leather tubular-chrome lounge chair inside the dashed blue circle across to the sunlit window where the blue arrow points, angled inward toward the coffee table. Replace the wooden cube circled in red with an arched brushed-chrome floor lamp. Remove all drawn marks and match the room's daylight and shadows.
```

### 3. 蒙版编辑
公式：`[原图] + [同尺寸蒙版] + [产品参考图] + [蒙版区域填什么] + [保持不变的部分]`

```prompt 官方公式 03 · 黑白蒙版局部穿搭替换
Replace only the masked jeans with the pleated black wool midi skirt from image 2. Keep the leather trench coat, pose, and concrete steps locked.
```

### 4. 透明抠图
公式：`[主体] + [透明背景] + [边框、留白、边缘]`

```prompt 官方公式 04 · 原生透明背景贴纸 / 素材直出
Die-cut matte vinyl sticker for a cloud platform: circular Swiss-grid badge in electric cobalt (#1626C7) and white with a vermilion (#FF4D00) dot, reading "99.99% UPTIME" and "GLOBAL CLOUD", surrounded by a thick even white die-cut contour. Crisp edges, generous margin on all sides, isolated on a transparent background. No cast shadow.
```

### 5. 图层拆分
公式：`[拆解这张图] + [干净的补全背景] + [命名每个图层] + [重建被挡部分] + [保持位置]`

```prompt 官方公式 05 · 海报多图层逆向拆解与文字补全
Decompose this 16:9 poster into 4 aligned layers on the original canvas: Layer 1 clean inpainted warm plaster wall with the diagonal window shadow; Layer 2 transparent PNG of ONLY the giant bold "MOTION" headline with the hidden middle letters "O", "T", and "I" fully restored behind the shoe; Layer 3 transparent PNG of ONLY the floating sculptural running shoe; Layer 4 transparent PNG of the corner metadata text. Keep every layer at its exact original position and size.
```

### 6. 分层 SVG
公式：`[分层设计 + 格式] + [每段文字及其作用] + [字体风格和 HEX 色号]`

```prompt 官方公式 06 · 幻灯片重建为可编辑分层 SVG
Rebuild this slide as a layered SVG with live editable text layers for the headline, stat, and labels, keeping the sourdough photograph on its own layer.
```

### 7. 品牌控制
公式：`HEX 色号 + 字体样本 + 把标签贴到 3D 包装上`

```prompt 官方公式 07 · 品牌色 + 3D 包装真实贴合
Wrap the label from image 2 around the blank aluminum can in image 1 in satin #E2F13B ink with cobalt #1626C7 text, leaving the silver lid exposed and bending the wavy lettering under the water droplets.
```

### 8. 多语言本地化

```prompt 官方公式 08 · 海报 / PPT 保持版式不变的多语言本地化
Localize all English text on this Swiss-grid cloud platform slide into Spanish ([替换为目标语言与对应文案]). Keep the drafting grid, vermilion rotary knob, and studio shadow identical.
```

### 9. 多轮编辑锁底尾句
每轮只改一处，结尾必加：

```prompt 官方公式 09 · 多轮精修防漂移锁底句（Keep Clause）
Keep the exact camera angle, window frames, walls, and all previously placed fixtures identical. Change nothing else.
```

### 10. 搜索 / 视频 / PDF 接地
公式：`[信息来源] + [要提取什么] + [视觉格式]`

```prompt 官方公式 10 · 联网搜索事实接地 + 信息图直出
Search for typical fermentation, roasting, conching, and tempering times and temperatures for single-origin dark chocolate, then design a 16:9 five-stage process slide titled "BEAN TO BAR" [补充你想要的视觉风格与配色].
```

---

## 最后

用一句话总结 Nano Banana 3：

> **它没让 AI 画得更好看，但让 AI 画的东西终于能用了。**

以前生图模型的问题不是画不出来，而是画出来改不动。想换个颜色要重新抽卡，想挪个位置要重新抽卡，想抠个透明图还得打开 PS。现在，透明 PNG、图层、可编辑 SVG、蒙版、8K，这些设计师每天在用的东西，模型原生就能给你。

它还是偏科。画质没进步，风格化甚至退步了，玻璃和镜面还会翻车。但如果你的工作是做素材、改图、出设计稿、做游戏美术，这一门偏科可能刚好就是你最需要的。Gemini App 免费，今天就去试试。

---

## 原文出处与作者开源库

:::link 怎么用好 Nano Banana 3 全流程教程 · X 原文 | https://x.com/VaneAILab/status/2130655212478013901 | 不叫韦恩（@VaneAILab）在 X 发布的原版教程与评论区交流 :::

:::link vane-gpt-image-skills · GitHub (1.9k+ Stars) | https://github.com/VaneAi888/vane-gpt-image-skills | 韦恩开源的 GPT Image 2.6 最全玩法合集：7 个 Skill、上百种风格一句话出图 :::

:::link dinggao-ui · GitHub | https://github.com/VaneAi888/dinggao-ui | 172 件设计师定稿单文件 HTML UI 动效，复制给 AI 即可 1:1 复刻 :::

:::link dinggao.design · 在线免费试玩 | https://dinggao.design | 全部 172 件开源定稿 UI 动效在线交互演示站 :::
