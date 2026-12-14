---
slug: jacky-skill-year
layout: studio-tri
kind: curated
publisher: practice
coverFace: band
coverTitle: 十个 Skill
category: X · Jacky无限生长
title: 2026 年度最常用的 10 个 AI Skill
subtitle: 他扫了四个 Agent 的本地日志，2,480 个去重会话。排出来的不是新榜，是这一年真正读过 SKILL.md 的那些。
access: free
date: 2026.12.07
added: 2026-12-07T15:20:00.000Z
readingTime: 约 12 分钟阅读
audioDuration: 12:00
originalAuthor: Jacky无限生长
originalOrg: X
sourceUrl: https://x.com/Jackywxsz/status/2129821314966040680
cover: "/covers/jacky-skill-year.jpg"
coverAccent: slate
coverSymbol: rings
pairedSkill: ""
relatedSlugs: oil-ui-035,orchestrator-core,antigravity-code-video
summary: Jacky 用本地日志复盘 2026 年真正用过的 Skill。前十席从 web-access、ego-browser 排到自研内容工厂和 Orca 编排，后面串成研发和出片两条闭环。
studioNoteTitle: 这篇怎么读
studioNoteBody: 封面和分节图都是原帖里的。次数按他扫日志的口径：真正读了 SKILL.md、被注入或被显式调用，按独立会话计。文末那段可以直接贴给 Agent 的体检提示词留在原帖，这里只说它要求先体检、先别重写。
tags: Agent,认知判断
order: 1
---

去年 12 月 27 日，Jacky 发过一期《2025 年哪些 AI 产品值得深度使用》，20.7 万播放，盘的是 Gemini、NotebookLM、Claude Code、TapNow 这些独立产品。他现在的判断是：去年还在找好用的网页和客户端，今年的生产是围着 Agent 的 Skill 转。简单 Skill 会被模型自己吃掉。还能留下的，是克制的、抽象得刚好的那些。

这篇他自己标明没有广告。排序不靠印象。他把四台主力 Agent 的本地日志扫了一遍，一共 2,480 个去重会话。统计时去掉系统提示词里那份「可用 Skill 列表」，只算真正读了 `SKILL.md`、被原生注入或被显式调用的记录。

- Codex：2,244 个去重会话，其中 1,167 个触发过 Skill。2026-02-10 到 2026-12-06。
- Antigravity（Orca 里的 CLI 加 IDE）：172 个会话，37 个触发过 Skill。2026-11-12 到 2026-12-06。
- Pi：63 个会话，24 个触发过 Skill。2026-07-24 到 2026-11-12。
- Claude Code：本机环境清过一次，`~/.claude/projects` 只剩 1 个会话，这次不算。

清掉的 Claude Code 历史，加上上半年在别的桌面入口跑过的，都没进总数。所以总数比实际用量少。他说拉出来的名次和体感一致。

![2026 年度最常用的 10 个，按他的用法各写了一句](/articles/jacky-skill-year/06-top10.jpg)

## 1. web-access：让 Agent 看见网页

单个 Skill 会话最多的是一泽 Eze 开源的 web-access，466 次。

他比过几个搜索 Skill，留的是这一套分层。公开网页走搜索、抓取，再用 Jina 转成干净 Markdown，快，也省 token。小红书、X 这种静态抓取会被拦的站，自动改走浏览器 CDP：连上他自己日常用的浏览器，登录态还在，后台开标签，不抢他正在看的那一页。进去之后点卡片、往下滚、抽正文 DOM，不靠硬拼 URL。书签和历史也能一起查。

![web-access：公开页转 Markdown，动态站改走浏览器](/articles/jacky-skill-year/01-web-access.jpg)

## 2. ego-browser：别再跟 Agent 抢窗口

他以前用 Playwright 让 AI 开浏览器。新窗口是空登录态，要扫码的后台直接停。更烦的是窗口会突然弹出来，把他正在看的文档切走。

换成 Ego Lite 自带的 ego-browser 之后，近三个月 202 次，累计 217 次，Playwright 基本退场。Ego 给人机协作留了独立 Space：人在自己的空间里查资料，Agent 在它的空间里点页面、做验收。登录态可以一键复用。写完页面就开本地地址测交互，做内容就去对标主页看数据。遇到扫码、滑块或发布前要人看一眼，用 handoff 把控制权交回来，点完再继续。多步操作用 Node.js 脚本加语义快照，比一步一截图快。屏幕上有光标，能看见它在点哪里。

![Ego Lite：Agent 在自己的空间里开页面，不抢正在用的标签](/articles/jacky-skill-year/02-ego.jpg)

## 3. TW93 的 Waza：八个习惯，各管一段

TW93 把这套开源 Skill 叫成「优秀产品工程师的 8 个习惯」。Jacky 看重的是它克制，没有过度设计。八个刚好盖住用 Agent 干活的各段。图上的八个是 think、ui、hunt、check、read、write、learn、health。他公布了前七个的会话数，health 没有单独给数字。

![八个习惯分成设计、解决、表达、生长四对](/articles/jacky-skill-year/04-waza-map.jpg)

- check，298 次。上线前的仓库规范和遗漏项。他自认看不出代码好不好，这道关用得最勤。
- think，255 次。带产品取舍的计划：做什么、不做什么、风险在哪，而不是一张开发清单。
- hunt，183 次。宕机和修不好的错，先找原因，再下手，避免凭感觉打补丁。
- ui，108 次。写页面时管版式和质感。
- write，88 次。去掉界面文案里的机器翻译腔。他特别用在网站和产品详情页。
- learn，79 次。找一手信源，做专题研究。
- read，57 次。这套里他用得最少，主要是长链接和 PDF 的提炼。

![TW93：AI Skills for Real Engineers](/articles/jacky-skill-year/03-waza.jpg)

## 4. Matt Pocock 这一席：文科生用的三道护栏

Matt Pocock 的 Skill 很多。他一个非科班的人，日常真正高频的是三个。第三个 show-me 的仓库链接，帖子指向的是 humanlayer 的 show-me，他把它和前两个放在同一席。

动工前是 grill-me，77 次。构想很多、边界没想清就让 AI 开写，出来的多半不是要的东西。它一轮轮提问，每个问题自带推荐回答，选完答完，产品的框先立住。

开发里是 tdd，119 次。他判断对不对主要靠真机和预览。没有测试基准线，功能会一直往上堆，快上线才发现前面的核心逻辑坏了。tdd 在每个环节立基准。他还会再配一个只做验收和 review 的 Agent，写的和查的拆开。

用完回不去的是 show-me，24 次。主控 Agent 会维护一份一直加长的开发文档：技术路径、板块、已拍板的决定、下一步。名词一多，非技术背景读不动。丢给 show-me，它画成一个 HTML 页，模块和进度能一眼看完。

## 5. oil-ui-pro，再加 ui

页面审美上他先交代自己的底：品牌策划出身，不是资深前端。Oil 是前端出身，开源基础版叫 oil-ui，专业版是 oil-ui-pro。他支持的是专业版。

这一年日志里，ui 108 次，web-design-guidelines 65 次，taste-skill 16 次，再加上近期的 oil-ui-pro。他的判断是：手里有好的视觉参考，加上现在模型本身的能力，oil-ui-pro 和 TW93 的 ui 大部分时候够用。只有要探索某一种特定风格，才补 taste-skill。Oil 工具箱里和他现有体系重叠的，装多了会让 AI 选错规则，他不推。

个人站怎么做出高级感、参考怎么找，这篇没展开。他指回自己站里的《如何做出高级感的个人站》和《从 0 到 1 搭建个人知识站》。

![Oil UI 的页面。审美这一席他主要靠 oil-ui-pro 和 ui](/articles/jacky-skill-year/07-oil-ui.jpg)

## 6. oil-studio：录屏这截也交出去

oil-studio 只记了 7 次，因为是刚切过来的主力，他还是放进前十。

以前视频包装是人盯着时间线：录屏、剪、缩放、字幕。代码写视频之后，稿子和口播有了，信息动画交给 AI，人最不想干的是自己录、自己剪。oil-studio 配 Mac 上的 Oil Studio，让 AI 用命令行驱动本地录屏工程：录、去掉停顿和口误、给关键操作加局部放大、配字幕。人看成片，提修改。他还在跟自己的动画管线磨合。

![oil-studio：录屏、剪停顿、局部放大和字幕交给命令行](/articles/jacky-skill-year/08-oil-studio.jpg)

## 7. DBS：发之前的内容教练

他写的是自己正在研究和实践的东西，毛病是写嗨了：节奏、听不听得懂、平台敏感词都会漏。DBS 商业内容教练的 Skill 很全。他不推全家桶，发之前固定过这几道：

- dbs-content，14 次。初稿的结构和信息密度。
- dbs-script-flow，13 次。口播从头到尾顺一遍，哪一段容易被划走。
- dbs-title-cover-intro。打磨开头的前几秒。这篇没给次数。
- dbs-ai-check，22 次。标出工整但发虚的词，再自己改。
- dbs-content-risk-check，16 次。违禁词和敏感词，给最小改动。

他说这和网站上线前跑一遍 check 是同一套逻辑。

![发内容前的四道：判断、口播、AI 味、敏感词](/articles/jacky-skill-year/09-dbs.jpg)

## 8 和 9. 写 Skill 的 Skill，和他自己的内容工厂

skill-creator 是写和改 Skill 的元 Skill。今年 3 月到 11 月他用了 60 次。前七席是别人做好的。若同一件事在对话框里教了超过 5 次，规矩每次都在重复，就该把它封成自己的资产。

第 9 席是他这一年养出来的内容工厂。每期都在用，次数他没有单列。四个环节：写作 jacky-write，配图 jacky-illustration，封面 jacky-cover，信息动画 jacky-motion2-0 / jacky-remotion。

他想祛的魅是：很多自研 Skill 不是从零憋出来的。不必先做成 DBS 那种覆盖全行业的大套件。先解决自己的问题，再考虑开源，再考虑付费。

![skill-creator 收成自己的写作、配图、封面和动画](/articles/jacky-skill-year/10-factory.jpg)

## 10. orchestration：按模型拆活

下半年主力开发台切到多 Agent 工具 Orca，里面的 orchestration 是高频项。前提是不同模型本来就不擅长同一件事。

他现在的分工：

- 规划主控用 Opus 5.5，定目标、拆子项、收结果。
- 复杂架构单独派 Fable 5.2 当顾问，独立调研后交一份方案。
- 开发和内容执行分给 Opus 5.5 和 Gemini 4 Neon。
- 本机操控、GitHub 推拉和日常运维交给 Codex。
- 开发环节再留一个只做验收和 review 的 Agent，和第 4 席那套对抗式审查接上。

一两步能聊完的小事不编排，拆开只是多一次沟通。任务够大、能拆出并行线，这套才有用。他还在用 Orca 的 Bot 搭自己的多 Agent 团队，说回头单开一期。

![Orca 上的分工：谁规划，谁当顾问，谁执行，谁运维，谁验收](/articles/jacky-skill-year/13-orca.jpg)

![去年还在零散地用 AI 工具，今年围着 Agent 和 Skill](/articles/jacky-skill-year/05-year-shift.jpg)

## 两条已经在跑的闭环

十席拆开都好用。他把效率拉开的方式，是按业务顺序串成两条。一条做企业里的 AI 研发落地，一条做个人内容出片。

**研发。** 他这里说的 AI FDE，是下场帮企业把 AI 业务跑通的驻场研发。搭企业原型，或做他自己的个人知识站，链路是：零散文档和接口走 web-access；陌生课题先 learn。摸清之后不写代码，先 grill-me 问边界，再 think 出带取舍的方案。界面用 ui 加 oil-ui-pro，特定风格才补 taste-skill。核心逻辑用 tdd 立基准，并行任务用 Orca 拆给不同模型，文档看不懂交给 show-me，报错上 hunt。跑通后让 ego-browser 在独立 Space 里做功能和视觉验收，上线前过一遍 check。

![从查资料到上线的五步](/articles/jacky-skill-year/11-loop-dev.jpg)

**出片。** 选题用 web-access 和 learn，ego-browser 去真实对标账号看数据和切口。起草走 jacky-write，先稳住自己的口吻。初稿不急着发，先过内容教练：dbs-content，口播再加 dbs-script-flow，开头用 dbs-title-cover-intro，然后 dbs-ai-check 和 dbs-content-risk-check。文字过关之后，配图 jacky-illustration，封面 jacky-cover，动画 jacky-remotion，要录屏的片段交给 oil-studio。

![从选题到成片的四步](/articles/jacky-skill-year/12-loop-content.jpg)

还没有自己的 Skill 时，他建议先把「写完稿后的教练体检」串起来。原帖末尾有一段可以直接复制的话：先别重写全文，第一轮看结构、口播承接和开头，第二轮查发布风险和 AI 味，清单交给自己改。那段原文在[这篇帖子](https://x.com/Jackywxsz/status/2129821314966040680)。

## 他的收法

模型还在变，榜每天都在换。扫完这 2,480 个会话，他的结论是：如果只是偶尔打开对话框问几个问题，这 10 个一个都不用装。重叠的、过度设计的装多了，人记不住何时该用，AI 调用时也会打架。

已经把 AI 当主力生产力的，先从每天最花时间的一件事切进去，挑 3 到 5 个没有过度设计、能串进日常的用透。哪天发现同一件事教了超过 5 次，就用 skill-creator 封出第一个，哪怕只解决一个自己的小麻烦。

这篇和后面的多 Agent 拆解，他放在个人知识站「AI 无限生长星球」，[jackywxsz.club](https://www.jackywxsz.club)。

![个人知识站的入口。后续的多 Agent 拆解他说会放在这里](/articles/jacky-skill-year/14-site.jpg)
