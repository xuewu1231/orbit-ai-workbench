---
slug: tudoujie-prompts-core
layout: studio-tri
kind: curated
publisher: practice
coverFace: band
coverTitle: 「土豆姐」提示词核心
category: X · 程序员鱼皮
title: 浏览破千万！全网刷屏的「土豆姐」提示词，核心居然这么简单？
subtitle: 拆解前 Meta React Compiler 作者、SpaceX Grok Bot 负责人「土豆姐」浏览破 1200 万的 4 组核心提示词：动手前对齐目标、敢提更高要求、拿实证验收、大胆删规则文档，全套配图 + 可一键复制的原版提示词卡。
access: free
date: 2026.12.08
added: 2026-12-08T18:14:00.000Z
readingTime: 约 14 分钟阅读
audioDuration: 14:00
originalAuthor: 程序员鱼皮 (@yupi996)
originalOrg: X
sourceUrl: https://x.com/yupi996/status/2130212500901908777
cover: "/covers/tudoujie-prompts-core.jpg"
coverAccent: orange
coverSymbol: compass
pairedSkill: ""
relatedSlugs: lauren-tan-grok-garden,claude-code-verification,gemini-neon-apple-motion
summary: 程序员鱼皮结合一线 AI 编程实践，完整拆解「土豆姐」（@poteto / Lauren Tan）全网破 1200 万浏览的 4 层 AI 协作心法与开源技能 pstack：涵盖目标复述与反向采访、/bro 极简同步、/reframe 词穷破局、/sharpen 深化任务、be empirical 实证验收，以及 5.3 万收藏的规则瘦身盲测提示词。
studioNoteTitle: 这篇怎么读
studioNoteBody: 完整保留程序员鱼皮（@yupi996）的原版封面、全文与 28 张高清图解，并将原文与提示词图卡里的全部英文原版提示词（流程对齐与反向采访、/bro、痴人说梦 4 句、/reframe、/sharpen、be empirical 与 pstack 实证验收、规则瘦身 4 步盲测、代码库重构与清理）全部整理为可一键复制的独立提示词卡片，直接点右上角复制即可交给 Claude Code / Cursor / Codex 使用。
tags: 提示词,AI编程,Agent,工作流
order: 1
---

大家好，我是程序员鱼皮。

最近几个月，如果你经常刷 X，大概率会看到一个吃烤红薯卡通头像的女生，中文圈都亲切地叫她「土豆姐」。

土豆姐以前是 Meta 的 React Compiler 核心作者，现在在 SpaceX 旗下 AI 团队负责 Grok Bot。

![土豆姐 Lauren Tan (@poteto) 简介](/articles/tudoujie-prompts-core/01-profile.jpg)

土豆姐最近到底有多火呢？

短短 4 个月时间，她的 X 粉丝从 3 万出头一路狂飙到近 40 万，马斯克转发和互动了她 20 多次，她所在的团队甚至靠 AI 一个月搞定了 **上万个** 代码合并请求。

![土豆姐粉丝增长与团队单月上万 PR 实绩](/articles/tudoujie-prompts-core/02-growth-prs.jpg)

更夸张的是，就在最近半个月里，她在 X 上连续发了几条提示词分享，累积浏览量直接突破 1,200 万！全网的 AI 玩家都在疯狂抄作业。

我把她这段时间发过的高价值提示词原帖全扒了一遍，看完之后心里就两个字：**这么简单？！**

其实她分享的很多用法，我平时工作里早就已经在用了。她并没有发明什么高深的新花样，就是用最直白的话，帮大家把以前用 AI 那些别扭的老习惯一层层推翻了。

接下来，我会按照从入门到进阶的顺序，把土豆姐最精华的几组提示词拆给大家看，再结合我自己这些年折腾 AI 编程和带团队的真实经历，聊聊背后那些能帮你少走弯路的门道。

![土豆姐提示词四层核心框架总览](/articles/tudoujie-prompts-core/03-overview.jpg)

## 1、动手前先对齐目标

很多人用 AI 总是得不到满意的结果，动不动就抱怨模型太笨。

其实很多时候真怪不了 AI，要么是你自己还没想清楚要做什么，要么是你脑子里想得挺明白，写给 AI 的时候却漏了一堆前提，结果人和 AI 的理解完全不在一个频道上。

就像我之前做 [《Vibe Coding 零基础教程》](https://ai.codefather.cn/vibe) 里的 3D 赛博竹知了实验时，我脑子里想的是拿一根棍子甩动绳子，让绳子受重力和惯性影响带着竹知了晃悠。

结果给 AI 写需求的时候，我偷懒只写了一句「鼠标拖动控制竹知了的旋转和朝向」。

AI 老老实实照做了，做出来的却是鼠标按住模型直接原地旋转，跟我脑子里的画面完全是两码事：

![3D 赛博竹知了实验：漏掉物理前提导致理解偏差](/articles/tudoujie-prompts-core/04-cicada-3d.jpg)

土豆姐最近最常用的一句提示词，其实非常简单，就一句话：

```prompt 对齐目标 · 先让 AI 用自己的话复述
restate in your own words what you think my goals are and what the problem i'm trying to solve is
```

翻译成大白话，就是先让 AI 用自己的话复述一遍：你觉得我的目标是什么？我正在试图解决什么问题？

她自己平时甚至懒得打字，经常直接打开语音唠嗑 10 分钟，把脑子里的碎片想法全倒给 AI，最后补一句让 AI 复述目标和问题。

![语音倾倒碎片想法 + 让 AI 复述目标与问题](/articles/tudoujie-prompts-core/05-voice-restate.jpg)

其实我自己也经常这么干，有时候一脑子零散的想法，干脆开语音直接口喷，让 AI 听完先帮我梳理复述一遍。

别小看这一步！

只要看一眼 AI 复述出来的内容，你马上就能发现它理解得对不对、自己是不是漏掉了什么前提，能帮你省下后面大把返工的时间。

不过，让 AI 复述只解决了「漏交代前提」的问题。万一我连自己想要什么都说不清楚，或者平时干活全靠直觉，不知道哪些经验该告诉 AI，怎么办？

土豆姐的解法是：反过来让 AI 采访你。

你可以让 AI 每次只问一个问题，围绕你平时怎么做决策、从哪里获取信息、怎么验收结果、什么情况必须停下来找你求助，一轮一轮把你脑子里潜藏的经验全问出来。

如果你想把一整个日常工作流交给 AI 负责，可以直接用土豆姐分享过的这套「流程对齐和反向采访提示词」：

![提示词卡 01 · 流程对齐与反向采访（完整原文）](/articles/tudoujie-prompts-core/06-prompt-interview.jpg)

```prompt 流程对齐 01 · 接管流程前先复述确认（+ 反向优化追问）
[AI名称], this is how I usually do this goal myself: [你的流程]
I want you to think about how you can take this over completely from me. Before you begin, restate what you think my goal and process is in simple English so I can give you feedback and confirm it. I don't want you to start executing on this yet, let's focus on getting the process planned first.

[确认后再追问] Review our process against my original goal, and if you see a way to make it better or more efficient, let me know.
```

```prompt 流程对齐 02 · 目标模糊说不清，让 AI 先来采访你
Hi [AI名称], I'd like you to be responsible for a goal, but I'm not sure how to best describe it. Can you ask me some questions and interview me until we have a goal that I'm happy with?
```

```prompt 流程对齐 03 · 交接流程前，把隐性经验和边界全问出来
[AI名称], help me figure out what I haven't told you about this process yet. Ask me questions about how I make decisions, where I get my information, how I check the work, and when you should ask me for help. Ask one question at a time, then walk me through a few examples so I can give you feedback before we automate this.
```

其实很早之前，我就给大家分享过类似的玩法。

有一个热门的 AI 技能叫 `/grill-me`，名字直译过来就是「拷问我」，底层思路跟土豆姐这套提示词不谋而合。

你只需要丢给 AI 一个模糊的想法，它不会急着写代码，而是顺着决策树一步步追问你，把所有前置依赖和细节全部理清，而且每个问题都会贴心附上它的推荐答案。

![/grill-me 技能：沿决策树逐题追问并附推荐答案](/articles/tudoujie-prompts-core/07-grill-me.jpg)

我之前规划出海产品、写长文大纲的时候经常用它，很多时候不用自己绞尽脑汁组织需求，顺着 AI 的追问一路回复「接受你的建议」，十来分钟就把原本糊成一团的目标理得明明白白。

把任务交代清楚之后，如果同时用 AI 推进好几个项目，很快就会遇到另一个头疼的问题。

现在 AI 干活的速度越来越快，很多人都不再一次只盯一个任务，而是同时开好几个窗口并行处理，像土豆姐甚至经常同时跑着 16 个项目。

但窗口一多，你来回切换的时候，根本记不清每个项目刚才聊到哪一步了，更没耐心去读 AI 甩出来的一大堆专业术语和长篇大论。

这时候怎么才能快速跟上进度呢？

最省心的办法，就是让 AI 说人话，把结论压缩到一眼就能拍板的程度。

土豆姐在自己的开源技能库里专门写了一个叫 `/bro` 的短提示词，用来治治 AI 爱讲专业黑话的毛病：

```prompt /bro · 戒掉专业黑话，用人话重说一遍
Restate your last message. Stop using jargon and speak coherently. State it more simply and concisely, like one human talking to another.
```

大概的意思就是让 AI 重新说一遍刚才那段话，别再用专业黑话，把逻辑讲顺，像一个正常人跟另一个人聊天那样，说得简单精炼一点。

当她同时盯着十几个并行项目时，切换回某个窗口最常用的就是下面这句：

```prompt /bro · 多项目并行切换时的极简进度同步
/bro catch me up on everything since my last message, and if there are any action items for me give me enough context (exec summary) to make a call
```

让 AI 用大白话把上次对话之后的进展快速同步一遍，如果有需要人来拍板的事项，只给足够做决定的精简背景。

就像她自己配的这张工作流插画一样，后台让多个 AI 各自把零碎工作梳理干净，最后汇总成一眼能看懂的总结递到你面前：

![多窗口并行协作插画：后台多 Agent 梳理，前台一眼拍板](/articles/tudoujie-prompts-core/08-bro-parallel.jpg)

这点我真是太有共鸣了！

了解我的老观众应该知道，很早之前我直播写代码、做技术科普的时候，就经常让 AI 用「傻子都能懂的大白话」来讲解概念，效果特别好。

---

## 2、敢向 AI 提更高的要求

以前我们总觉得，人类的想象力肯定比 AI 大。

但用 AI 越深你会越发现，AI 拥有全人类海量的跨领域知识和工程案例，在绝大多数我们不熟悉的领域里，它的想象力其实远远大于普通人。

所以遇到没有思路、说不清的时候，千万不要自己给自己加限制，要学会主动向 AI 求助，借助它把自己的思路打开。

看看土豆姐是怎么做的？

前阵子她花 4 天用 AI 做了一款能在页面里直接玩的小游戏，她对做音乐这件事没有任何基础，一开始只能磕磕巴巴描述：想要那种像 Game Boy 一样、切换场景还能丝滑衔接旋律的配乐。

![用 AI 做网页小游戏与跨场景无缝配乐的实操案例](/articles/tudoujie-prompts-core/09-gameboy-music.jpg)

后来她直接跟 AI 摊牌了：

```prompt 词穷破局 · 让 AI 先教专业词汇再重写需求
i lack the vocabulary to describe what i want
```

意思就是「我缺乏描述我想要的东西的词汇」，让 AI 先教她专业术语，再帮她把模糊的想法重写成精准需求。

到了 12 月 2 日，她又发了一条 100 多万浏览的热门分享，直接列出一串各行业的专业词汇，并在开头写下了这样一句话：

> learn new words. you can only ask for what you can imagine

**你只能问出你想象得到的东西。**

![learn new words：你只能问出你想象得到的东西](/articles/tudoujie-prompts-core/10-learn-new-words.jpg)

我再举 2 个例子，你就知道先学专业术语多有用了。

比如你让 AI 做一个动作小游戏，打怪总觉得软绵绵的，干着急说「帮我把打击感调爽一点」，AI 根本不知道改哪儿；但只要丢出游戏圈的「顿帧 hitstop」这个词，也就是砍中瞬间故意停顿几十毫秒再弹开，它立刻就能做出扎实的打击感。

再比如网页点赞按钮，傻等服务器返回再变红会觉得很卡；只要告诉 AI 用前端的「乐观更新 optimistic UI」，也就是一点赞页面先立刻变红、后台再发请求，它马上就能按成熟做法改正。

![精准术语威力对比：顿帧 hitstop 与乐观更新 optimistic UI](/articles/tudoujie-prompts-core/11-hitstop-optimistic.jpg)

学会借专业词汇把需求说准之后，接下来可以再往前迈一步：**把你给 AI 提的目标本身，也写得更大胆一点。**

这几天在全网刷屏最火的，就是土豆姐下面这段几句话的提示词，浏览量直接冲到了近 500 万：

![476 万浏览刷屏原帖：your prompts should feel a little delusional](/articles/tudoujie-prompts-core/12-prompt-dream-big.jpg)

```prompt 痴人说梦 4 句 · 给 AI 提 120 分的高标准目标
make this 100x faster
delete half the codebase without breaking anything
turn every bug we've ever fixed into a property test
find all implicit invariants, formally prove them or find counterexamples
```

简单来说，就是给 AI 提要求时可以「痴人说梦」。

在这之前，她还给过一个反直觉的提醒：**修 Bug 时别老叫 AI 尽量少改代码，不要用最快的方法先糊过去。**

以前人手写代码为了赶工期，经常先写几行临时代码把报错修掉。但用 AI 写代码时，你留下的每一行凑合的写法，后面接手的 AI 都会以为这是团队标准，顺手复制到满仓库都是。

既然苦力活都是 AI 干，还不如直接让它从根本上彻底重理一遍。

![别用临时补丁糊弄 Bug：避免劣质写法被 Agent 复制到满仓库](/articles/tudoujie-prompts-core/13-no-bandaid-fix.jpg)

这种大胆许愿的玩法，我自己早就试过，特别管用。

很多时候你跟 AI 说做到 80 分，它往往只交一个 70 分的凑合答案；可你敢要求它做到 120 分，它反而会被逼着跳出常规思路，说不定最后交出 99 分。就算目标真做不到，AI 也会老实告诉你卡在哪儿，顺便给出替代方案。

举一些例子，以后别再只说「帮我改这一个 Bug」或者「做一下 SEO」，试试让 AI「排查全系统确保核心链路 100% 没 Bug」或者「帮我的网站找到 100 万自然流量」。

当然，你也可以试试直接让 AI 帮你赚 100 万。。

![直接让 AI 帮你赚 100 万（趣味配图）](/articles/tudoujie-prompts-core/14-meme-1m.jpg)

**更进一步说，随着现在模型和工具的进步，我发现人类 90% 的经验其实都不用提供给 AI。**

你以为正确的技术栈或优化清单，放到今天未必是最优解，硬塞给 AI 反而容易把它的发挥限制住。

土豆姐也画过一张很形象的图，别老给 AI 塞做菜步骤（Process），直接告诉它你要一盘什么样的苹果派（Goal）就够了。

![给目标（Goal）而不是给死板步骤（Process）](/articles/tudoujie-prompts-core/15-goal-vs-process.jpg)

之前我用 Cursor 搭配 Claude Opus 模型做过一次对照实验，任务是复刻一个网页版的 Cursor。

第一组我写了很长一段堆满技术要求和开发步骤的提示词，结果 AI 没怎么规划就直接开写，最后跑出 8,300 多行代码，页面简陋、还翻了车：

![对照实验 A：写满开发步骤的长提示词产出 8,300 行却翻车](/articles/tudoujie-prompts-core/16-cursor-long-prompt.jpg)

第二组我换成了只有 5 行字的短提示词，只交代清楚最终目标和调研工具。结果 AI 主动先规划再动手，一口气写出近 13,000 行代码，一次跑通，连终端、主题切换、语法高亮和 Git 功能都自己补齐了：

![对照实验 B：5 行短目标提示词产出 13,000 行一次跑通](/articles/tudoujie-prompts-core/17-cursor-short-prompt.jpg)

所以我现在经常跟团队同学说，别再手把手教 AI 怎么做事了，只把需求和目标交给它。过程中它需要登录平台、账号密码或 API 密钥时配合一下，最后重点盯紧审核和验收就够了。平时多聊多看 AI 给出的方案，自己反而能快速拓宽对未知领域的了解。

不过，大胆提要求，也不是说建议直接让 AI 一口气做完十个项目。

AI 一次能记住的上下文终究是有限的，塞太多任务它顾头不顾尾，每个任务都只能草草应付。现在简单的活儿谁都能靠 AI 做，想做出让人记住的好作品，反而要每次 **聚焦一个核心模块往深处打磨**，再把人自己的真实判断加进去。

为了方便日常复用「找专业词」和「把任务做深」这两个思路，土豆姐专门在开源仓库里写了两个搭档提示词：

- `/reframe` 负责教你专业词汇并重写需求
- `/sharpen` 负责把任务往深处挖而不把范围摊大

![提示词卡 02 · 破除词穷 /reframe & 做深需求 /sharpen](/articles/tudoujie-prompts-core/18-reframe-sharpen.jpg)

```prompt /reframe · 让 AI 教你专家词汇并用新词重写需求
Teach the operator the expert words for what they are building. Start from their own files, code and description, not a summary.
If their description could name more than one problem, first list the two or three problems it could be, each with the one term that names it and the sign that would tell it apart from the others. Then teach the words for the most likely one and say why you picked it.
1. Give 8 to 12 terms, ranked by how much each would change what gets built. For each, give the word and its meaning in one plain sentence, the part of their description it names, one real project, paper or system that uses it that way, with a link, and what it lets them ask an agent for.
2. Pick 2 or 3 neighboring fields that solved the same shape of problem under other names. For each, say what carries over, where the analogy breaks, and which terms come back.
3. Name what they didn't mention but should care about.
4. Rewrite their description with the new words.
Open every link and confirm it uses the term that way. Cut any citation you can't confirm. No padding.
```

```prompt /sharpen · 把任务做「深」，不把范围摊「大」
I want a deeper version of this task, not a bigger one. Before rewriting it, do four things:
1. Say what a top professional in this field would do here that I'm not asking for.
2. Name the rawest material they would start from instead of what has already been digested for me.
3. Name the specific methods and tools they would use.
4. Say what, other than you or me, would show the result is right.

Then rewrite my prompt to ask for exactly that. Have the rewritten prompt ask the agent to prototype any choice an experiment can settle and recommend an option based on what it observed. Leave product or preference choices that no experiment can settle for me to make.
```

---

## 3、让 AI 拿出实证验收

敢对 AI 放手、大胆提要求之后，你肯定会担心另一件事。

AI 嘴上跟你说一句「搞定了」，你怎么知道它是真的做完了，还是在糊弄你呢？

这跟现实中带团队一模一样，光听口头保证没用，必须让 AI 拿出「傻子都能看懂」的实证。比如联网资料附上出处，或者把写好的程序真正跑起来截图、录屏、做数据对比。

土豆姐也分享了一条让 AI 给出实证的提示词：

![防幻觉作弊码：在提示词里撒一点 be empirical / prove empirically](/articles/tudoujie-prompts-core/19-prompt-evidence.jpg)

```prompt 实证防幻觉短语 · 附在任意任务提示词末尾
be empirical. prove empirically with real execution logs, screenshots, or benchmark comparisons before claiming done.
```

在日常开发里，她从不接受 AI 只回一句「我修好了」，而是直接把录屏截图、性能基线对比、并行多原型这套实证要求写成了标准提示词：

![提示词卡 03 · 实证验收与多原型对比（pstack 实战原文）](/articles/tudoujie-prompts-core/20-prompt-verify-std.jpg)

```prompt 实证验收 01 · 功能开发强制录屏截图作证
/poteto-mode build [功能描述与上下文]. use /control-app to verify your changes and show me a video and screenshots as proof
```

```prompt 实证验收 02 · 性能优化先测基线再实证对比
spawn a cloud agent to use /poteto-mode to improve the initial loading time of our app. first use /control-app to take a trace of the status quo, and identify opportunities for improvement. then do a targeted fix and use /control-app + a /swarm to confirm the win
```

```prompt 实证验收 03 · 别盲信第一版，并行做多原型对比
/poteto-mode prototype a few options for [功能需求]. use /control-app and take videos/screenshots for me to review and choose from
```

```prompt 实证验收 04 · 状态机可视化 + 形式化查深层 Bug
use /create-formal-verification-skill to model these state machines, one skill per subsystem. and use /statechart to visualize my most important user flows
```

靠这套实证机制，土豆姐团队单月合并上万个代码改动的同时，产品性能反而越做越快，Grok Bot 的冷启动耗时降了 31%，长对话打字延迟更是直接降了 61%！

![Grok Bot 实测性能提升：冷启动降 31%，长对话打字延迟降 61%](/articles/tudoujie-prompts-core/21-grok-perf-gains.jpg)

之前我也写过一个前端验收 Skill，给 AI 配上操作浏览器的「手」（Playwright）和看懂截图的「眼睛」（视觉模型），让 AI 完成任务后自己检查页面、自主修复，最后给出可以让我验收成果的截图。

---

## 4、大胆删掉多余的规则文档

看到这里，你可能已经准备把前面这些技巧全写进项目的 `AGENTS.md` 或 `CLAUDE.md` 规则文件里，让 AI 去遵守了。

但是，先别急着动手，土豆姐在最新分享中提到：代码库里绝大多数写给 AI 看的纯文字说明（像 `AGENTS.md`、Cursor Rules、各种 Skills 和规范文档）反而是累赘。认真跑一次评测就会发现，很多文档不仅没帮上忙，还在拖慢 AI 的发挥。

![大胆删掉多余的纯文字规则文档](/articles/tudoujie-prompts-core/22-delete-rules.jpg)

太对了！

以前模型能力没那么强的时候，每次 AI 踩坑后，我都会让它往文档里补几条注意事项。日积月累下来，规则文档动辄几十上百 KB，等到新模型变强后，里面的新旧规则互相打架，白白占着上下文窗口。

之前 Claude Code 官方针对新模型直接砍掉了 80% 以上的系统提示词，编码跑分一分没降；社区实测也发现，规则文件 50 行左右时 AI 遵循率高达 94%，堆到 400 行就暴跌到了 71%。

大模型的注意力预算有限，规则越冗长，AI 留给真正干活的脑子就越少。

![大模型注意力预算：规则行数从 50 行涨到 400 行，遵循率从 94% 暴跌至 71%](/articles/tudoujie-prompts-core/23-attention-budget.jpg)

土豆姐还分享了一段「规则大扫除提示词」，思路就是把能用代码和测试拦住的规则转成硬检查，剩下的分组盲测打分，没效果的一律删掉。

![提示词卡 04 · 5.3 万收藏长 Prompt：规则瘦身与盲测消融](/articles/tudoujie-prompts-core/24-prompt-cleanup-rules.jpg)

```prompt 规则大扫除 · 5.3 万收藏规则瘦身与 A/B/C 盲测消融
Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually earns its context window.

1. Inventory: list every doc, rule, and skill file, its byte size, and classify each claim into:
- Restates code or types (delete)
- Mechanically enforceable (convert into a linter, compiler check, typed API, or test, then delete the prose)
- Irreducible judgment call (candidate to keep, only if concise)

2. Prune and enforce: move enforceable rules into CI/lints/tests first, delete the dead prose, and shrink root instructions to only what automated checks cannot catch.

3. Run a blinded ablation eval before keeping any remaining instructions/skills:
- Pick 1 to 2 representative real tasks from this repo with an objective rubric and stress tests.
- Pre-register a prune rule before running (for example: drop the larger text set unless its median beats the smaller set by at least 2 points).
- Run 3 fresh isolated replicates per condition on clean commits that differ ONLY in the text under test:
  A: full current instructions/skills | B: domain-only instructions | C: minimal root instructions only (0 skills/extra docs)
- Audit transcripts for leaks (verify which files were actually opened vs just sitting in the system prompt).
- Grade blinded diffs + built artifacts only (strip branch names, SHAs, and notes) using a separate judge model + automated probe tests.

4. Report the scorecard, which docs/skills were never opened, where extra text hurt or helped, and delete everything that fails the pre-registered prune rule. Turn any recurring failure modes into tests or lints, not new prose.
```

然后就有开发者按这条提示词给仓库瘦身，实测 Token 消耗省了 43%、任务完成提速 30%！

还有个问题：多余的文字规则砍掉之后，以后 AI 再反复犯同一个错该怎么管住它？

土豆姐分享过一份经典的「纠正 Agent 倒金字塔」，按投入产出比从高到低排了五层：

![纠正 Agent 倒金字塔：从改架构、自动检查到人工 Review 的五层 ROI](/articles/tudoujie-prompts-core/25-correction-pyramid.jpg)

从上到下，效果最好的是改代码架构，排第二的是类型校验、Lint 和单元测试这类自动检查，再往下才是实证验证；写 `AGENTS.md` 这类纯文字规则排在倒数第二，人工一行行看代码直接垫底。

就像她早些时候给新手留过的一句忠告：

> start with nothing. don't download any plugins or skills. no AGENTS.md either. just prompt and observe the failure modes.

从零开始，别一上来就装一堆插件和规则，先裸跑观察 AI 在哪儿反复翻车，再优先靠代码检查和测试把坑填死。

她还写了两条改造代码库环境的提示词，分别用来从历史提交里挖坑重构架构、清理误导 AI 的废话注释和临时补丁：

![提示词卡 05 · 打造 Agent 友好代码库：历史踩坑重构 & 清除废话注释](/articles/tudoujie-prompts-core/26-prompt-refactor-env.jpg)

```prompt 代码库改造 01 · 从历史提交里挖坑，重构 Agent 友好架构
/poteto-mode create a new Project agent to refactor and rearchitect my repo so that our architecture is more agent friendly. it should use both the /correct and /architect skill to look through past commits and find the most common pitfalls that agents fall into, whether its with code quality, performance, or bugs. if relevant you can also use the /recall skill to find past conversations for context. it should make a high level plan for me to review. it should also answer its own open questions by prototyping rather than defer to me. come back to me with a plan backed by real data. once i approve the plan, use either the stack or full autopilot playbook (ask me which i want) to execute
```

```prompt 代码库改造 02 · 清理废话注释与临时补丁
create a project agent that uses /poteto-mode to spawn a /swarm to use /no-comments and identify useless code comments we can prune in my repo. come back with a high level plan of which of these workarounds would be best solved by refactoring and which we can straight up delete
```

这种把「口头约定」变成「自动检查」的思路，我自己一直在用。

比如我写作用的《图文创作工作流》，以前在风格文档里反复叮嘱 AI 别用破折号、不要泄露隐私路径，偶尔还是会犯。后来我干脆写了个交付前自动检查的脚本，文章写完后，自动识别出问题并打回给 AI 修改，100% 稳定。

---

## 最后哔哔

看到这里，你会发现，真正的 AI 高手早就不再纠结怎么把提示词写得更长了，而是把需求目标说清、把验证机制搭好，然后大胆让 AI 放手去干。

而且现在大模型进化太快了，今天费心总结的长篇规则，过两个月说不定就成了包袱。

与其到处收藏一堆用不上的提示词模板，不如把精力花在想清楚目标和验收标准上。

**多聊、多试、敢放手，你自然会感受到 AI 的强大。**

对了，土豆姐已经把自己分享的提示词和验证技能全都开源了，自取即可：

:::link cursor/plugins · pstack（土豆姐开源提示词与验证技能库） | https://github.com/cursor/plugins/tree/main/pstack | 包含 /bro、/reframe、/sharpen、/poteto-mode、/control-app 等全套开源 Skill 与提示词。 :::

![土豆姐开源仓库 pstack 页面预览](/articles/tudoujie-prompts-core/27-pstack-repo.jpg)

OK 就分享到这里，如果你想系统学习 AI 编程，欢迎阅读我免费开源的 [《Vibe Coding 零基础入门教程》](https://ai.codefather.cn/vibe)，上千张图、几十万字，带你从 0 开始快速学会 AI 编程，做出自己的产品、跑通变现全流程，一次拿捏。

:::link Vibe Coding 零基础入门教程 · 编程导航 | https://ai.codefather.cn/vibe | 程序员鱼皮免费开源的系统化 AI 编程教程，覆盖从 0 做产品到变现全流程。 :::

:::link liyupi/ai-guide（GitHub 开源仓库） | https://github.com/liyupi/ai-guide | 上千张图、几十万字的 AI 编程开源知识库，持续更新。 :::

![程序员鱼皮开源仓库 liyupi/ai-guide 页面预览](/articles/tudoujie-prompts-core/28-yupi-ai-guide.jpg)

我是鱼皮，持续分享 AI 编程干货。觉得有用的话记得点赞收藏和关注~

你最常用的提示词技巧是什么？欢迎评论区聊聊。

---

原文链接：[程序员鱼皮 (@yupi996) X 长文原帖](https://x.com/yupi996/status/2130212500901908777)
