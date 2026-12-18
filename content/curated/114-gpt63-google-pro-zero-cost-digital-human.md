---
slug: gpt63-google-pro-zero-cost-digital-human
layout: studio-tri
kind: curated
publisher: creators
coverFace: band
coverTitle: GPT-6.3 + Google Pro 零成本做数字人：中文 4 步、英文 3 步
category: X · Leaf Yeah!
title: 超详细｜GPT-6.3 + Google Pro零成本做数字人：中文 4 步、英文 3 步、5 种翻车
subtitle: 从 HeyGen 每分钟 $7.2 到如今一个 Google AI Pro 会员零额外成本搞定专属数字人：Leaf Yeah! 拆解中文 4 步（Nano Banana 3 定妆照 → Flow 出片 → Colab IndexTTS 10 秒声音克隆 → LatentSync 1.6 对口型）、英文 3 步（仅 8 积分）与 5 种翻车实录，全部附一键复制给 GPT-6.3 / Antigravity 的全自动调度指令。
access: free
date: 2026.12.13
added: 2026-12-18T08:12:00.000Z
readingTime: 约 13 分钟阅读 · 含 4 段实测对比/翻车视频、6 张流程截图与 4 套直接可复制指令
audioDuration: 13:00
originalAuthor: Leaf Yeah! (@leaf_sanren)
originalOrg: X
sourceUrl: https://x.com/leaf_sanren/status/2132104281272861177
cover: "/covers/gpt63-google-pro-zero-cost-digital-human.jpg"
coverAccent: emerald
coverSymbol: play
pairedSkill: "x-article-editorial"
relatedSlugs: google-ai-ecosystem-max-value-guide,douyin-viral-clone-gpt63-renoise,digital-human-ai-creator-100k-sop
summary: Leaf Yeah!（@leaf_sanren）实测用 GPT-6.3（或 Antigravity）自动调度 Google AI Pro 自带的 Flow 与 Colab，零额外费用做出中英文专属数字人：完整公开 JSON 定妆照、Flow 中文表演、Colab IndexTTS + LatentSync 一键指令与 Veo 3.1 / MiniMax H3 / 自训 LoRA 五种翻车复盘。
studioNoteTitle: 这篇怎么读
studioNoteBody: 完整保留 Leaf Yeah!（@leaf_sanren）原版封面、全文、全部 6 张关键截图与 4 段中英成片/翻车实测本地视频，JSON 定妆照模板、Flow 表演词、Colab 命令行与一键托管「换声 + 对口型」Agent 指令均已整理为一键复制卡片。
tags: 视频创作,Agent,提示词
order: 1
---

GPT-6.3 + Google Flow + Colab 👉 **零成本做数字人**（其中 GPT-6.3 也可换成 Antigravity / Gemini 4 Neon，方法通用）。

9 月我[横评了 14 个数字人方案](https://x.com/leaf_sanren/status/2104888575754228185)，能用的只有 HeyGen AV5，一分钟 $7.2。11 月[换成视频模型](https://x.com/leaf_sanren/status/2123352552305754457)，便宜了一截，但还是要另外花钱。这周 GPT-6.3 Astra 发布，我让它拿着我的 Google 会员通宵干活，做出了这两条：

:::video /videos/gpt63-google-pro-zero-cost-digital-human/v1-en-zh-compare.mp4 | /articles/gpt63-google-pro-zero-cost-digital-human/v1-poster.jpg | 左：英文虚拟形象（Flow 8 积分） vs 右：中文克隆本人声音 + 对口型成片（00:16） :::

左边说英文，换了一副音色；右边说中文，用的是克隆的我自己的声音。**除了会员费，一分钱没多花。** 没那么真，但不差——何况数字人也不用特别真，我之前一条数字人口播，在抖音放了 **30 万**：

![此前用数字人口播在抖音跑出 30 万播放的真实后台截图](/articles/gpt63-google-pro-zero-cost-digital-human/img-01.jpg)

今天把做法全拆开：前提是你有一个 Google AI Pro 会员，外加一个能跑 Agent 的订阅（用 Google 自家的 Antigravity 连 GPT 会员都省了）。

---

## 01｜一张照片 + 一段原声：两条路线怎么选

两条视频用的都是 Google AI Pro 会员自带的两样东西：**Google Flow**（照片 + 台词生成对镜口播）和 **Colab**（借云端显卡跑开源声音克隆与改嘴型），再加一个能看视频的 Agent（GPT-6.3 或 Antigravity）替你抢显卡、装环境、看片挑刺。

你要准备的就是**一张自己的照片 + 一段 10 秒原声**：

- **只说英文、声音无所谓**：只用 Flow 就够，录段自拍建虚拟形象直接出片（见第 07 节，3 步）。
- **像你本人 + 说中文 + 用你自己声音**：Flow 出画面和表演，再到 Colab 上用 IndexTTS 克隆声音、LatentSync 重画嘴型（见第 03–06 节，4 步）。

> **站在谁的肩膀上：** 开工前重点参考了黄小木（[`@ai_xiaomu`](https://x.com/ai_xiaomu)）的[《本地模型：数字人案例实测教程》](https://x.com/ai_xiaomu/status/2122653224997937307)（对比 MiniMax H3 / LatentSync / 美团 LongCat 与相似度打分法）以及黄老师（[`@servasyy_ai`](https://x.com/servasyy_ai)）62 万浏览的[《MiniMax H3 本地部署保姆级教程》](https://x.com/servasyy_ai/status/2085251627880255525)。

---

## 02｜会员额度：一个月够做几分钟 & 装好 Colab CLI

Google AI Pro（$20/月）包含：Flow 每月 1,000 积分（月底清零）、Colab 每月 200 单元（有效期约 3 个月可攒着），且 Flow 里用 Nano Banana 3 生图、把视频超分到 720P / 1080P **均不扣积分**（Ultra $100 档给 Flow 10,000 点 + Colab 1,000 单元；$200 档给 25,000 点 + 2,000 单元）。

按 Pro 测算：

- **中文 + 本人声音**：每段 8 秒耗 Flow 24 积分 + Colab 约 2 单元 → 每月可做约 40 段（约 **5 分钟**口播）；
- **英文虚拟形象**：每段 8 秒仅耗 8 积分 + 免费超分 720P → 每月可做约 **16 分钟**。

Colab 几步全交给 Agent，你只需装一次官方 CLI 并授权：

```bash
uv tool install google-colab-cli
colab usage
```

记住三条命令就够：`colab usage`（查剩余单元）、`colab sessions`（查有没有忘关机）、`colab stop`（关机，开着发呆也扣单元）。

---

## 03｜中文版①｜定妆照：一张图决定老不老

**花费：0 积分**

Flow 特别容易把人做出皱纹、显老显丑，直接截手机口播帧（张嘴、拿麦、光线暗）会雪上加霜。换成在 Flow 里用 **Nano Banana 3（0 积分）** 专门生成的「闭嘴、微笑、手不挡脸、柔光」定妆照，效果立刻舒服很多：

![原始口播截图（显老皱纹）vs Nano Banana 3 专用定妆照对比](/articles/gpt63-google-pro-zero-cost-digital-human/img-02.jpg)

提示词借鉴了 [`@jasonzhou1993`](https://x.com/jasonzhou1993) 的人像克隆 JSON 模板（眼镜、场景、衣服按自己情况替换，也可直接让 GPT-6.3 对照照片改写）：

```prompt title="中文版 Step 1 · Nano Banana 3 高还原防显老 JSON 定妆照模板"
Generate one image of the SAME real man as in the reference photo, strictly following this JSON spec. Keep his identity unmistakable (same face shape, eyes, nose, mouth, ears, hairline, [black thin-frame glasses]).
{"critical_constraints": [
 "IDENTITY: exactly the man in the reference photo, not a lookalike",
 "SKIN: real skin texture with visible pores, natural, mild under-eye shadow only, no heavy wrinkles emphasis",
 "TEXT: no text, captions, logos or app interface anywhere; plain black T-shirt without print",
 "PHONE: no phone, microphone, tripod or second device visible",
 "EXPRESSION: mouth closed, relaxed slight smile, calm eyes, intensity 4 of 10",
 "MEDIUM: must read as an unretouched phone video frame grab",
 "HANDS: both hands below frame, nothing covering the face or chin"],
"negative_prompt": ["8K, oversharpened, HDR, airbrushed, plastic skin, waxy, doll face", "motion blur, mouth open, hand in front of face, microphone", "text, captions, watermark"],
"scene": "[living room in the evening, light grey sofa, warm soft key light from front-left, no harsh top light]",
"camera": "vertical 9:16 phone front camera at eye level, about 60 cm away, medium close-up from mid-chest up"}
```

> **避坑：** 一定要**闭嘴、手放下**，否则首帧张嘴会让第一句口型对不上；务必写明 `real skin, no airbrushed` 避免塑料美颜脸。

---

## 04｜中文版②｜Flow 出片：让照片开口说中文

**花费：720P、8 秒 = 24 积分；超分到 1080P = 0 积分**

在 Flow 选「首帧生视频」，模型选 **Omni 1.2 Flash**，竖屏 9:16、720P、8 秒，上传定妆照。**场景和表演用英文写，台词用中文且不加引号**：

```prompt title="中文版 Step 2 · Flow Omni 1.2 Flash 首帧中文口播提示词"
Vertical 9:16 phone selfie talking-head video, one continuous shot. The man from the first frame sits on his sofa and talks directly to his phone's front camera like a casual Chinese creator vlog, relaxed and genuine, medium pace, with a small natural smile and one easy hand gesture rising into frame. Natural casual Mandarin Chinese male voice, warm, conversational, with tiny natural pauses between phrases. The person says exactly, in Mandarin Chinese: [会员每个月送的积分，其实能直接做数字人。今天我就用谷歌全家桶，给大家跑一遍。] The speaker says the line exactly once, word for word, nothing added, then smiles and holds still. Static phone framing with tiny natural micro-movements, real skin, no beauty filter, natural room sound only. Absolutely no text, no captions, no subtitles, no watermark, no background music.
```

> **避坑：** ① 别用 360P 省积分（说中文嘴型表情会僵，超分救不回）；② 场景千万别写中文，否则容易被烧成字幕；③ 台词严格控制在 8 秒内说得完，长文案按句拆段生成。

---

## 05 & 06｜中文版③④｜Colab 10 秒声音克隆（IndexTTS）+ 对口型（LatentSync 1.6）

**花费：Colab A100 跑一轮约 2 单元（含装环境）**

- **声音克隆（B 站开源 IndexTTS）**：给 10 秒原声念出与 Flow 完全一致的台词，声纹识别相似度实测高达 **0.87**（陌生人约 0.2）。CPU 也能跑，每句约 1 分钟。
- **重画嘴型（字节开源 LatentSync 1.6）**：只重画嘴部附近，完整保留 Flow 的眼神、表情和手势。GPT-6.3 会自动用人脸识别打分、对口型偏移打分、拼嘴部截图自查，最后把无损原始克隆音轨重新封装。
- **三大工程避坑**：① A100 硬盘仅 236G，只下必要模型文件避免写满崩溃；② 产物每分钟拉回本地防回收；③ Flow 是 24 帧而 LatentSync 要 **25 帧**，必须先转帧率，且最终替换回未压缩的原始克隆音轨。

把第 5、6 步打包成一段完整指令，连同 Flow 成片和 10 秒原声直接甩给 GPT-6.3 或 Antigravity 通宵跑：

```prompt title="中文版 Step 3 & 4 · 一键托管 Agent 在 Colab 自动完成「换声 + 对口型 + 验收 + 关机」"
我有一个 Google AI Pro 会员，Colab 命令行已经登录。请在 Colab 上帮我完成数字人的「换声 + 对口型」：

输入：
- Flow 生成的数字人视频：[视频路径]（台词：[原文]）
- 我的原声 10 秒：[音频路径]

步骤：
1. 申请 A100（没有就 G4），被拒就每 30 秒重试，别用 T4。开机后每隔几分钟跑一行简单代码保活。
2. 只下载必要的模型文件，硬盘用到 85% 立刻停。
3. 用 IndexTTS 克隆我的声音，念出与视频完全相同的台词；停顿对齐视频里的说话节奏。
4. 用 LatentSync 1.6 按克隆声重画嘴型，视频先转 25 帧。
5. 自己验收：人脸相似度、对口型偏移、关键几秒嘴部截图拼图，不满意就调参数重跑，最多 3 轮。
6. 最终成片用原始克隆音轨封装，不要二次压缩。
7. 产物每分钟拉回本地；跑完立刻关机，确认 colab sessions 为空，把消耗的单元数记下来告诉我。

预算上限 10 个单元，禁止调用任何付费接口。
```

---

## 07｜英文版｜录段自拍，8 积分出一条（3 步极简版）

**花费：360P、8 秒 = 8 积分；免费超分 720P = 0 积分**（不用 Colab、不用克隆声音、不用重画嘴）

1. **录自拍建虚拟形象**：在 Flow「角色」页点击「创建我的虚拟形象」，手机扫码对镜头念一串英文数字上传即可：

![Flow「角色」页面点击创建我的虚拟形象入口](/articles/gpt63-google-pro-zero-cost-digital-human/img-03.jpg)

![扫码跳转到手机端开启前置摄像头录制虚拟形象](/articles/gpt63-google-pro-zero-cost-digital-human/img-04.jpg)

![手机端按提示念出英文数字完成虚拟形象采集](/articles/gpt63-google-pro-zero-cost-digital-human/img-05.jpg)

2. **加一张好看的参考照**：把第 03 节的定妆照一起喂进去——**脸跟着虚拟形象走，气色、穿着、场景跟着参考照片走**（避免录制当天没打扮显老）。
3. **8 积分出片 + 免费超分**：素材选「我」+ 参考照，360P 出片后免费超分至 720P：

```prompt title="英文版 Step 3 · Flow 虚拟形象英文口播提示词片段"
... Natural casual male voice with a light Asian accent, warm, conversational ... The person says exactly, in English: [Your Google AI Pro plan already gives you enough credits to make a digital human. Today I'll show you how.] ...
```

> **注意：** 官方目前仅支持英语（说中文声音不会是你本人）；换场景别只靠文字，直接喂对应场景的参考照片。

---

## 08｜5 种做法翻车实录：不说中文、皮肤糊、恐怖谷

1. **Google Vids / Gemini API**：Vids 1080P 英文口型很自然（Pro 每月 25 次），但中文直接报「尚不支持此语言」；Gemini API 不收音频参考且按秒计费（720P 约 $0.07/秒）。
2. **Veo 3.1 Lite**：两句台词直接报「音频被过滤」，改一句才出片但后半段没词：

:::video /videos/gpt63-google-pro-zero-cost-digital-human/v2-veo31-lite.mp4 | /articles/gpt63-google-pro-zero-cost-digital-human/v2-poster.jpg | 翻车 2：Veo 3.1 Lite 音频过滤与后半段消音实测（00:08） :::

3. **开源 MiniMax H3**：Colab 直出 1080P 且声音是你的，但皮肤偏糊、笑起来法令纹很深：

:::video /videos/gpt63-google-pro-zero-cost-digital-human/v3-h3-skin.mp4 | /articles/gpt63-google-pro-zero-cost-digital-human/v3-poster.jpg | 翻车 3：开源 MiniMax H3 皮肤偏糊与法令纹过深实测（00:06） :::

4. **H3 + 3 秒真人参考视频**：眼神稳了不少，但嘴偶尔会噘成 O 形：

:::video /videos/gpt63-google-pro-zero-cost-digital-human/v4-h3-ref.mp4 | /articles/gpt63-google-pro-zero-cost-digital-human/v4-poster.jpg | 翻车 4：MiniMax H3 加 3 秒真人视频参考后的 O 形嘴翻车实测（00:06） :::

5. **Colab L4 自训 Wan 2.1（1.3B）专属 LoRA（300 步）**：从「巨恐怖」练到「小恐怖」，1.3B 小模型容量不够，想练得像需上 14B 大模型配几十张多角度素材：

![翻车 5：Wan 2.1 1.3B 自训专属 LoRA 300 步恐怖谷对比实录](/articles/gpt63-google-pro-zero-cost-digital-human/img-06.jpg)

---

## 写在最后 & 作者延伸推荐

回头看三个月：9 月闭源方案一分钟 $7.2 → 11 月视频模型降价但另花钱 → 现在一个 Google AI Pro 会员开源闭源搭着用，把成本压到零（Antigravity 完全可替代 GPT-6.3）。最熬人的抢显卡、装环境、看片挑刺、半夜关机全丢给 Agent，睡一觉起来收片。

- 延伸前作 1：[9 月横评 14 个数字人方案（@leaf_sanren）](https://x.com/leaf_sanren/status/2104888575754228185)
- 延伸前作 2：[11 月视频模型数字人实测（@leaf_sanren）](https://x.com/leaf_sanren/status/2123352552305754457)
- 同系列补充：[不买显卡，老电脑也能渲 3D 大片：GPT-6.3 低成本出片 4 招（@leaf_sanren）](https://x.com/leaf_sanren/status/2132126188734955768)
- 开源参考：[本地模型数字人案例实测教程（@ai_xiaomu）](https://x.com/ai_xiaomu/status/2122653224997937307) · [MiniMax H3 本地部署保姆级教程（@servasyy_ai）](https://x.com/servasyy_ai/status/2085251627880255525)
