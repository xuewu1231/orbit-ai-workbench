---
slug: apple-product-visuals
layout: studio-tri
kind: curated
publisher: practice
coverFace: band
coverTitle: 苹果风产品宣传图
category: X · 不叫韦恩
title: 怎么让 ChatGPT 做出苹果风的产品宣传图
subtitle: 把苹果感拆成 5 个可写进提示词的要素 + 通用公式 + 6 套直接可复制的产品宣传图模板（浅色主视觉 / 深色 Pro / 材质微距 / 多色排列 / 悬浮拆解 / 生活场景）、文字排版双路线与 5 大翻车修法。
access: free
date: 2026.12.07
added: 2026-12-08T09:55:00.000Z
readingTime: 约 6 分钟阅读
audioDuration: 6:00
originalAuthor: 不叫韦恩 (@VaneAILab)
originalOrg: X
sourceUrl: https://x.com/VaneAILab/status/2129866231725617251
cover: "/covers/apple-product-visuals.jpg"
coverAccent: slate
coverSymbol: compass
pairedSkill: ""
relatedSlugs: editorial-cover-skill,gemini-flow-tvc,ai-frontend-design-rules
summary: 不叫韦恩反复实测总结的 GPT 苹果风产品宣传图实战手册：拆解 AI 生图廉价感的本质、苹果感 5 要素与英文提示词公式，提供 6 套覆盖全场景的可直接复制提示词模板、中文加字双路线、5 个高频翻车修法与单变量迭代技巧，附全套 16 张高清实测与图解配图。
studioNoteTitle: 这篇怎么读
studioNoteBody: 完整保留不叫韦恩（@VaneAILab）的原文、原版 5:2 封面与全套 16 张高清对比/实测成片图；文中 8 组英文提示词（含反向约束 Avoid、6 套全场景产品模板与中文字效排版块）均已放入支持一键复制的独立提示词卡片，直接把方括号里的产品名替换成你的产品即可上手出图。
tags: 视觉生图,设计审美,提示词
order: 1
---

你肯定见过这种图：

一台设备，立在纯白的背景里，光很柔，影子很淡，上面一行字，下面什么都没有。

你一眼就知道，这是苹果。

然后你打开 GPT，输入帮我做一张苹果风格的产品海报，出来的东西却是，背景有光斑，产品在发光，四周飘着粒子，标题是一行歪歪扭扭的字，整体像一张 2015 年的淘宝详情页。

问题不在 GPT，在于你没告诉它苹果风到底是什么。

![同样是 AI 生图，差距不在工具，在提示词：直接写「苹果风海报」 vs 用 5 要素 + 反向约束](/articles/apple-product-visuals/01-contrast.jpg)

这篇文章把我反复测试后的方法整理出来：苹果风拆成哪几个要素、提示词怎么写、6 套可以直接复制的模板，以及最容易翻车的地方怎么修。

## 一、先搞懂：AI 图为什么一看就廉价

AI 生图有个天然倾向：想把画面填满。

你给它的信息越模糊，它就越喜欢往里加东西：光效、粒子、反光、装饰、渐变。因为在它的训练数据里，高级、科技感、海报这些词，往往和很多视觉元素绑在一起。

而苹果恰好是反过来的。

苹果的宣传图，核心只有一句话：把所有不重要的东西拿掉。

所以让 GPT 做出苹果感，本质上是一件事：用提示词给它做减法。

![用提示词给 AI 做减法：把所有不重要的装饰拿掉](/articles/apple-product-visuals/02-subtraction.jpg)

## 二、苹果感 = 5 个可以写进提示词的要素

我拆了几十张 `apple.com` 的首屏图，发现苹果风可以落到 5 个具体的描述上。

![苹果感拆解为 5 个可写进提示词的具体要素](/articles/apple-product-visuals/03-five-elements.jpg)

### 1. 背景：只有三种

- 纯白
- 浅灰（苹果官网标志性的 `#F5F5F7`）
- 纯黑

没有场景，没有纹理，没有花哨渐变。日常类产品用浅色，Pro 和性能类产品用黑色。

### 2. 光线：柔，但有方向

影棚柔光，影子要淡，产品底部可以有一点点倒影。深色背景就用一圈很细的轮廓光勾出边缘。

### 3. 构图：产品是唯一的主角

一张图只放一个产品，最多是同一产品的几种颜色。产品占画面 40% 到 70%，四周大量留白。

### 4. 材质：把质感拍出来

苹果非常喜欢拍材质：钛金属的拉丝、铝的喷砂、玻璃的通透。很多时候它干脆只拍一个局部，比如一圈边框、一个镜头。

### 5. 克制：不要的比要的更重要

不发光，不描边，不加粒子，不加镜头光晕，颜色不过饱和。

这 5 条，就是接下来所有提示词的骨架。

## 三、提示词公式

我用下来最稳的结构是这样的：

> 主体 + 摆放位置 + 背景 + 光线 + 材质 + 留白 + 风格锚点 + 画幅 + 反向约束

![苹果风产品图提示词九段式通用公式](/articles/apple-product-visuals/04-prompt-formula.jpg)

有 3 个细节很关键。

**第一，用英文写画面描述。**

GPT 理解中文没问题，但描述光线、材质这类摄影术语时，英文更准确，出图也更稳定。需要出现在图上的中文字，再单独用引号写进去。

**第二，一定要写不要什么。**

这是大多数人漏掉的一步。GPT 默认会往画面里加东西，你必须明确地把它们一个个排除掉。我的固定写法是：

```text
Avoid: no text, no logo, no watermark, no clutter, no extra objects,
no neon glow, no outline stroke, no heavy drop shadow,
no lens flare, no oversaturated colors, no busy background.
```

![反向约束 Avoid 清单：把 AI 默认爱加的廉价特效逐一排除](/articles/apple-product-visuals/05-avoid-list.jpg)

**第三，加风格锚点，但别只写苹果风。**

只写 `Apple style`，GPT 很容易直接给你画一台 iPhone，甚至带上 Logo。更好的写法是描述苹果的营销语境：

- `Apple product marketing style`
- `apple.com hero image aesthetic`
- `Apple keynote aesthetic`
- `generous negative space`
- `premium materials, precise details`

## 四、6 套直接能用的模板

下面这 6 套，覆盖了产品宣传最常见的场景。把方括号里的内容换成你自己的产品就行。

### 模板 1：浅色主视觉（最经典的官网首屏）

适合：新品发布、产品主图

```text
Apple product marketing style, apple.com hero image aesthetic.
[A sleek minimalist wireless speaker without any logo], standing upright,
slightly angled three-quarter view, placed in the lower-middle of the frame.
Seamless pure white background. Soft diffused studio lighting,
gentle reflection on the floor surface, subtle soft shadow.
Leave the top 35% of the frame completely empty.
Generous negative space, premium materials, precise details,
photorealistic product render, ultra sharp. Vertical 2:3 composition.

Avoid: no text, no logo, no clutter, no extra objects, no glow,
no heavy shadow, no oversaturated colors.
```

![模板 1 实测效果：浅色主视觉官网首屏风（顶部留白 35% 给标题）](/articles/apple-product-visuals/06-tpl-light-hero.jpg)

重点在这句：`Leave the top 35% of the frame completely empty.` 它会给你后期加标题留出位置。

### 模板 2：深色 Pro 风（性能、专业感）

适合：数码产品、高端工具、强调「强」的卖点

```text
Apple keynote aesthetic, dark premium product shot.
[A minimalist titanium laptop without logo], half-open,
floating at a slight angle in the center of the frame.
Pure black background. A thin cool rim light outlining the edges,
soft gradient highlight across the metal surface,
dramatic but restrained lighting.
Generous negative space, high-end commercial photography, ultra sharp.
Horizontal 3:2 composition.

Avoid: no text, no logo, no neon colors, no smoke, no particles,
no lens flare, no busy background.
```

![模板 2 实测效果：深色 Pro 旗舰风，细轮廓光勾边克制高级](/articles/apple-product-visuals/07-tpl-dark-pro.jpg)

深色图最容易翻车的地方是过度发光。如果出来的图边缘在发光，就在 Avoid 里加 `no glowing edges`。

### 模板 3：材质微距（拍质感）

适合：强调做工、材质、细节

```text
Extreme macro close-up in Apple product marketing style.
[The edge of a premium brushed titanium device frame], with a precisely
machined chamfered edge and fine metal texture.
Soft directional studio light creating a smooth highlight along the edge.
Neutral warm gray background, shallow depth of field.
Calm empty area in the lower third. Ultra sharp, high-end commercial photography.

Avoid: no text, no logo, no dust, no fingerprints, no scratches,
no oversaturated color.
```

![模板 3 实测效果：钛金属边框材质微距特写，精准倒角与柔和高光](/articles/apple-product-visuals/08-tpl-macro-material.jpg)

这一套是最容易做出高级感的，因为它不需要 AI 理解你的产品长什么样，只需要拍好一种材质。

### 模板 4：多色排列（配色款展示）

适合：一个产品有多种颜色

```text
Apple product marketing style. [Five identical minimalist smartwatches
without logo], in five soft pastel colors: sage green, pale blue,
soft pink, cream, and midnight, standing in a neat row with equal spacing,
centered in the frame. Seamless light gray background (#F5F5F7).
Soft even studio lighting, subtle shadows, gentle floor reflection.
Generous negative space above. Photorealistic, ultra sharp.
Horizontal 16:9 composition.

Avoid: no text, no logo, no uneven spacing, no extra objects,
no oversaturated colors.
```

![模板 4 实测效果：五款低饱和柔和配色整齐等距排列，搭配 #F5F5F7 浅灰背景](/articles/apple-product-visuals/09-tpl-multi-color.jpg)

苹果的配色永远是低饱和的。颜色名字后面加 `soft`、`pale`、`muted`，比直接写 `green`、`blue` 好得多。

### 模板 5：悬浮拆解（讲内部结构）

适合：讲技术、讲内部构造

```text
Apple keynote aesthetic. An exploded view of [a minimalist wireless earbud],
its internal components floating in precise vertical alignment
with equal spacing, centered in the frame. Pure black background.
Soft top lighting with subtle rim light on each component.
Clean, precise, technical yet elegant. Photorealistic, ultra sharp.

Avoid: no text, no labels, no logo, no glow, no particles, no messy layout.
```

![模板 5 实测效果：纯黑背景下的无线耳机悬浮爆炸拆解图](/articles/apple-product-visuals/10-tpl-exploded-view.jpg)

### 模板 6：生活场景（Shot on iPhone 感）

适合：品牌情绪、使用场景

```text
Authentic lifestyle photograph in the spirit of Apple's "Shot on iPhone"
campaign. [A person reading on a tablet by a large window] in a quiet
minimalist room, soft natural morning light, gentle shadows,
muted natural colors, candid and unposed moment, real skin texture.
Lots of calm negative space in the upper half.

Avoid: no text, no logo, no studio look, no plastic skin,
no heavy retouching, no HDR look, no oversaturated colors.
```

![模板 6 实测效果：自然晨光抓拍生活场景，告别 AI 塑料皮肤感](/articles/apple-product-visuals/11-tpl-lifestyle.jpg)

生活图的关键词是 **抓拍** 和 **自然光**。不写的话，人物很容易出现 AI 塑料感。

## 五、文字怎么处理

宣传图一定要有字。这里有两条路。

![宣传图文字处理的两条路线：GPT 直接出字 vs 无字底图后期加字](/articles/apple-product-visuals/12-typography-routes.jpg)

### 路线 A：让 GPT 直接出字

现在 GPT 的文字渲染已经进步很多，短中文基本能写对。写法是把文字单独拎出来，交代清楚字体、颜色和位置：

```text
Typography: headline "轻。薄。强。" in a clean modern sans-serif font
similar to PingFang SC Semibold, near-black color (#1D1D1F),
centered at the top of the frame. Below it, a smaller gray subtitle
"一整天的续航，只需一次充电。" in regular weight (#6E6E73).
Exact characters only, no extra text, generous margins.
```

几条经验：

- 主标题控制在 8 个字以内，越短越准
- 文字放引号里，并写上 `Exact characters only`
- 指定颜色，别让它自由发挥。苹果的标题是近黑色 `#1D1D1F`，副标题是灰色 `#6E6E73`
- 出图后逐字检查，错一个字就重新生成，或者改走路线 B

### 路线 B：GPT 出底图，自己加字更稳

如果你对排版要求高，最稳的做法是：用上面的模板生成无字底图（记得留出文字区），然后在 Figma、Canva、Keynote 里加字。

苹果风的加字规则很简单：

- 一张图只用一种字体，最多两种粗细（中粗加常规）
- 标题大概是副标题的 2 倍大
- 标题用近黑色，副标题用灰色，不用纯黑
- 四周留至少 8% 的边距
- 中文和数字、英文之间加空格：`22 小时`、`AI 工具`

![苹果风加字排版规范速查：字号比例、近黑/深灰配色、8% 安全边距与中西文空格](/articles/apple-product-visuals/13-typography-rules.jpg)

## 六、5 个最常见的翻车，和修法

![5 个最常见的翻车现象与对应提示词修法速查表](/articles/apple-product-visuals/14-five-pitfalls.jpg)

### 1. 画面太满，到处是装饰

→ 在 Avoid 里加 `no extra objects, no decorations`。正文里加 `generous negative space, minimalist`。

### 2. 产品在发光，像游戏海报

→ 加 `no glow, no glowing edges, no neon`。光线描述改成 `soft diffused lighting`。

### 3. 直接画了一台 iPhone，还带 Logo

→ 主体换成中性描述，比如 `a sleek minimalist device without any logo`。同时注意，商用作品里不要出现苹果的 Logo 和产品名。

### 4. 颜色太艳，像廉价广告

→ 颜色前面加 `soft`、`muted`、`pale`，Avoid 里加 `no oversaturated colors`。

### 5. 没留出放字的地方

→ 明确写出比例和位置：`Leave the top 35% of the frame completely empty`。比「留一些空白」有效得多。

## 七、迭代技巧：一次只改一件事

![单变量对话迭代技巧：第一张不满意时不要推倒重写，一次只调一个变量](/articles/apple-product-visuals/15-iteration-loop.jpg)

最后分享一个最实用的习惯。

第一张图不满意时，不要重写整段提示词。

GPT 支持在对话里继续修改。你只需要说清楚改哪一处：

- 光线再柔一点，影子再淡一点
- 产品缩小 20%，往下移
- 背景换成 `#F5F5F7` 浅灰
- 去掉产品边缘的反光

一次只改一个变量，你才能知道到底是哪个词起了作用。几轮下来，你就有了一套属于自己的、稳定出图的提示词。

还有一招：直接上传你喜欢的苹果官网截图当参考图，再说参考这张图的光线、构图和留白，产品换成你的产品。比任何文字描述都直接。（只学风格，不照搬画面。）

## 最后

苹果感从来不是一种滤镜。

它是一种取舍：只留一个产品，一句话，一束光。

提示词也是一样。你写得越克制，GPT 给你的就越高级。

把这篇存下来，下次做产品图的时候，直接从模板 1 开始试。

![总结卡：只留一个产品、一句话、一束光](/articles/apple-product-visuals/16-summary-card.jpg)

原文链接：[不叫韦恩（@VaneAILab）X 长文原帖](https://x.com/VaneAILab/status/2129866231725617251)
