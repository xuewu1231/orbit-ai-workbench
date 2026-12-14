---
slug: ux-design-principles-oil
layout: studio-tri
kind: curated
publisher: creators
coverFace: band
coverTitle: 一些 UX 设计的常用原则（8 视频实演）
category: X · oil-oil
title: 一些 UX 设计的常用原则
subtitle: 让 AI 写交互总感觉不太顺手？独立开发者 oil-oil 公开原 Oil Book Pro 付费长文：顺着一次操作的先后顺序，配 8 段正反交互对比实录视频讲透心智模型、雅各布定律、意符反馈、希克定律、渐进式披露、费茨定律、多尔蒂阈值、用户控制与峰终定律，文末附尼尔森十原则自查表。
access: free
date: 2026.12.14
added: 2026-12-14T09:39:00.000Z
readingTime: 约 14 分钟阅读 · 含 8 段本地内嵌交互演示视频 + 14 个 NN/g 权威参考链接
audioDuration: 14:00
originalAuthor: oil-oil (@I_am_oil_oil)
originalOrg: X
sourceUrl: https://x.com/I_am_oil_oil/status/2132346343452704791
cover: "/covers/ux-design-principles-oil.jpg"
coverAccent: blue
coverSymbol: grid
pairedSkill: "clean-ui-guardrail"
relatedSlugs: gemini-neon-designer-app-ui,ai-ui-motion-designer-course,12-design-websites-for-ai-ui
summary: oil-oil（@I_am_oil_oil）将 Oil Book Pro 付费文章全文公开：从第一眼看懂界面、选择点击、等待容错到最后一步收尾，结合 8 段正反交互对比视频与尼尔森十原则自查表，建立纠正 AI 交互的 UX 审美基本功。
studioNoteTitle: 这篇怎么读
studioNoteBody: 完整保留 oil-oil（@I_am_oil_oil）原版封面、长文全文、2 张原理配图、全部 8 段交互正反对比视频（已本地下载内嵌，可直接在线播放）以及文中 14 条 NN/g、Laws of UX 与 Oil Book 权威参考链接。
tags: 设计审美,产品思维
order: 1
---

> 之前发的 UX 设计常用原则那期视频，大家好像还蛮喜欢的，原文是 Oil Book 里的一篇 Pro 付费文章，这次把全文发在 X 上。
>
> 现在让 AI 直接写交互，有时候还是不太符合直觉，尤其是能力没那么强的模型。我们得能看出问题、正确地纠正它，所以自己还是要有一点 UX 基础。

---

## 前言

哈喽大家好，我是欧呦。今天想跟大家分享的是关于 UX 设计的一些心得。这里先给大家讲讲 UX 是什么，再结合具体的界面案例，一起看看怎么判断一个产品好不好用。

大家平时在用各种软件或者网站时，会不会有一种感受：有些产品的使用流程特别流畅，操作很符合直觉，哪怕 UI 并没有想象中那么精致，用起来也很顺手。但有些网站看着像是拼尽全力把 UI 做好了，真正用的时候，却经常找不到功能在哪里。

![UI（界面长相）与 UX（产品好不好用）的两个层面](/articles/ux-design-principles-oil/01-ui-vs-ux.jpg)

这两种感受，对应的是产品设计的两个层面：**UI（User Interface，用户界面）** 管的是界面长什么样，比如配色、字体、排版和图标（这部分之前在[《如何使用 AI 做出有高级感的设计》](https://book.oiloil.org/articles/ai-ui-design)里聊过）；**UX（User Experience，用户体验）** 管的是产品好不好用：能不能一眼看懂、是不是几步就能把事办完、误操作了能不能撤回。

UX 这个词是认知科学家**唐·诺曼**带进科技行业的。他是《设计心理学》的作者，1993 年加入苹果时，给自己起的头衔就叫「用户体验架构师」（User Experience Architect）。1998 年，他和网页可用性学者**雅各布·尼尔森**一起创办了研究机构 Nielsen Norman Group（简称 NN/g）。想了解 UX 具体包括哪些范围的话，可以看 NN/g 写的 [UX 定义](https://www.nngroup.com/articles/definition-user-experience/)。

我自己做产品时，最在乎的是它符不符合使用直觉。直觉听起来像是一种主观感受，但如果把一次操作按先后顺序拆开，从第一眼看懂界面、做选择和点击，到等待系统处理或者出错，再到最后完成，每一步背后其实都有前人总结好的原则。下面我们就按这个顺序来讲，每一步都配了一个直观的演示例子。

---

## 第一眼看懂界面

打开一个没用过的软件，我们一般不会去看使用文档，而是直接上手使用。之所以我们会直接就开始使用，是因为脑子里已经有一套「这类软件一般怎么用」的预期。

### 心智模型

这套预期，在 UX 里叫做**心智模型（Mental Model）**。NN/g 在[介绍心智模型的文章](https://www.nngroup.com/articles/mental-models/)里强调：心智模型指的是用户「以为」软件会怎么工作，而不是软件实际上怎么运行。一旦界面的反应和这套预期对不上，人就会卡住、点错，甚至以为软件坏了。

这套预期主要来自我们平时用过的其他产品。尼尔森把这一点总结成了以他名字命名的[雅各布定律（Jakob's Law）](https://lawsofux.com/jakobs-law/)，原话是：

> 用户绝大部分时间都花在别的网站上。（[出处](https://www.nngroup.com/videos/jakobs-law-internet-ux/)）

所以用户自然会希望，你的网站和他们熟悉的那些网站用法一样。点左上角的 Logo 回到首页、按 `Esc` 关掉弹窗，都是这样慢慢形成的共识。

举个例子，设置页里常见的拨动开关（Toggle Switch），大家对它的用法也早有共识：它就像墙上的电灯开关，拨过去就该立刻生效。macOS 系统设置、飞书和 Notion 都是这么做的；[NN/g 的拨动开关设计指南](https://www.nngroup.com/articles/toggle-switch-guidelines/)也要求拨动开关即时生效。但有些网站的设置页用了拨动开关，底部却又放了一个「保存修改」按钮。用户按习惯拨完开关直接切去别的栏目，结果刚才改好的设置就全没了。

:::video /videos/ux-design-principles-oil/v1-toggle.mp4 | /articles/ux-design-principles-oil/v1-poster.jpg | 交互对比 01：设置页拨动开关「必须点保存」vs「拨完即刻生效」对比演示（00:21） :::

所以我们做产品时，基础组件的用法尽量顺着大家的习惯来，把创意花在核心功能和视觉风格上，除非你的新用法明显强过用户重新学习的成本。

### 意符与反馈

习惯能让人知道一类组件该怎么用，但用户面对一个具体的页面时，还有两件事得在页面上直接看明白：**哪里可以操作？我的操作成功了没有？**

唐·诺曼在《设计心理学》里，把这两件事分别叫做**意符（Signifier）**和**反馈（Feedback）**。

- **意符**是提示「这里可以怎么操作」的线索。门上装竖拉手，人自然去拉；装一块平板，人就会去推。屏幕上的按钮有边框和底色、链接用了不同颜色，起的都是同样的作用。[NN/g 关于扁平化设计的研究](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/)发现，把按钮做得和普通文字一样时，用户就很难分清哪里能点。
- **反馈**是操作之后的回应。点下按钮后，界面要马上有变化，让人知道系统已经收到了。

拿手机上买会员举例：几档套餐横向排成一排时，Apple 官网和小红书的做法是让下一张卡片在屏幕右边露出一截（大约 15%），大家一看就知道能往左滑；选好套餐点「确认支付 ¥199」后，按钮应立刻变灰锁住、显示「正在支付…」，防止用户以为没点上而重复下单。

:::video /videos/ux-design-principles-oil/v2-signifier.mp4 | /articles/ux-design-principles-oil/v2-poster.jpg | 交互对比 02：手机收银台右侧露边滑动提示与支付按钮即时锁态反馈对比（00:23） :::

只要能看出哪里可以操作，点完又能马上看到变化，新用户不看使用文档也能顺利用下去。

---

## 选择和点击

在用户能够看懂页面之后，接下来就要做选择和点击了。而产品功能一多，用户往往会遇到两个问题：一是选项太多不知道选哪个，二是按钮不好点容易误操作。

### 希克定律

1952 到 1953 年，实验心理学家**威廉·希克**和**雷·海曼**测量了人在面对不同数量选项时的反应时间，总结出了[希克定律（Hick's Law）](https://lawsofux.com/hicks-law/)：

> 选项越多、越复杂，做出决定所花的时间就越长。

生活里最直观的例子是电视遥控器。老式遥控器有五六十个按键，换信号源要低头找半天；Apple TV 和小米遥控器只留方向键和几个常用键，不用低头也能按准。功能并没有阉割，只是放进了不同层级里。

![老式多键遥控器与极简遥控器的希克定律对比](/articles/ux-design-principles-oil/02-hicks-law-remote.jpg)

放到软件里，最常见的是会员定价页。一次展示 6 档密密麻麻的套餐，用户比到一半就会关掉网页；精简成 3 档、拉开差距，再标出「大多数人选择」，决策会快得多。

:::video /videos/ux-design-principles-oil/v3-hicks.mp4 | /articles/ux-design-principles-oil/v3-poster.jpg | 交互对比 03：6 档密集定价页 vs 3 档清晰推荐定价页决策效率对比（00:17） :::

### 渐进式披露

减少选项时会遇到一个矛盾：新手需要简洁，老手需要专业参数。常用的解决办法叫[渐进式披露（Progressive Disclosure）](https://www.nngroup.com/articles/progressive-disclosure/)：第一屏只放最常用的操作，把不常用的专业参数收进下一层，需要的时候再展开。

iPhone 相机主界面只有快门和焦段切换，往上滑才出现曝光补偿和滤镜。而不少手机 AI 生图工具一打开就把 CFG、采样步数、Seed、LoRA、VAE 等 12 个滑块全堆在第一屏，把真正要填的画面描述挤到最底下。

:::video /videos/ux-design-principles-oil/v4-progressive.mp4 | /articles/ux-design-principles-oil/v4-poster.jpg | 交互对比 04：AI 生图页「12 滑块全堆首屏」vs「基础输入 + 高级参数按需展开」（00:21） :::

不过，折叠一般不要超过两层，不然为了找一个开关，还得一层层翻菜单。

### 费茨定律

1954 年，心理学家**保罗·费茨**在研究瞄准动作时提出了[费茨定律（Fitts's Law）](https://www.nngroup.com/articles/fitts-law/)：

> 点中一个目标所需的时间，取决于目标有多远、有多大：越近、越大，就越快点中。

所以手机上按钮实际响应点击的热区，一般建议不小于 `44 × 44 pt`。设置页里的勾选框，比较好的做法是让整行（含右侧文字）都能点击勾选。

这条定律还有两种很巧的用法：

1. **借用屏幕边缘**：macOS 顶部菜单栏紧贴屏幕上沿，鼠标往上甩过头会被边缘挡住，相当于菜单无限高，不用减速瞄准。
2. **反过来用，故意让危险操作变难**：iPhone 的「滑动来关机」需要按住滑块从左滑到右，防止兜里误触；删库等高危操作也可以做成二次确认或重交互，让用户在意识清晰时执行。

:::video /videos/ux-design-principles-oil/v5-fitts.mp4 | /articles/ux-design-principles-oil/v5-poster.jpg | 交互对比 05：整行大热区勾选 vs 极小方框勾选，以及「一键关机」vs「滑动来关机」（00:29） :::

---

## 等待和误操作

点下按钮之后，系统开始处理。这段时间里，用户最在意两件事：要等多久，以及误操作了还能不能挽回。

### 多尔蒂阈值

1982 年，IBM 工程师**沃尔特·多尔蒂**和**阿文德·塔达尼**提出了[多尔蒂阈值（Doherty Threshold）](https://lawsofux.com/doherty-threshold/)：

> 系统的响应时间保持在 400 毫秒以内时，人的操作节奏就不会被等待打断。

很多操作本来就快不了（比如大文件上传、AI 生成回答），这时候要让人尽早看到点东西——就像物业在慢电梯厅装镜子缓解焦虑。软件里常用的办法有两种：

- **乐观更新**：先默认操作会成功，界面立刻变化，后台再同步（如微信发图秒出聊天框，失败才标红叹号）。
- **流式输出**：AI 回答需要好几秒时，0.4 秒内先吐第一批字，逐字往下输出。

:::video /videos/ux-design-principles-oil/v6-doherty.mp4 | /articles/ux-design-principles-oil/v6-poster.jpg | 交互对比 06：同样 5 秒总耗时，干等转圈一次性弹出 vs 0.4 秒即刻流式输出对比（00:11） :::

### 用户控制与自由

尼尔森 1994 年总结的[可用性十原则（10 Usability Heuristics）](https://www.nngroup.com/articles/ten-usability-heuristics/)里有一条叫「用户控制与自由」：谁都有手滑的时候，要提前留退路（微信撤回、浏览器 `Cmd/Ctrl + Shift + T` 恢复误关标签页）。

相比用户早就下意识盲点的「确定要发送吗？」弹窗，Gmail 桌面版的「撤销发送」更高明：点发送不弹窗，直接提示已发送并在左下角给 5 秒「撤销」按钮（后台故意延迟 5 秒才真发）。

:::video /videos/ux-design-principles-oil/v7-undo.mp4 | /articles/ux-design-principles-oil/v7-poster.jpg | 交互对比 07：忘挂 PDF 附件时，传统确认弹窗 vs Gmail 5 秒延迟撤销发送对比（00:25） :::

同样，高危删除应当优先走回收站 / 软删除，或者要求用户输入资源名称再执行。

---

## 最后一步：峰终定律

2002 年诺贝尔经济学奖得主、《思考，快与慢》作者**丹尼尔·卡尼曼**与合作者提出过[峰终定律（Peak-End Rule）](https://www.nngroup.com/articles/peak-end-rule/)：

> 人们回忆一段经历时，主要记住的是情绪最强烈的那一刻和结束时的感受，而不是整个过程的平均感受。

宜家逛累了出口的 1 块钱甜筒是正面例子；而网页花 20 分钟填完简历、点提交弹「登录已过期」、重新登录刷新后整张表全清空，则是灾难级反面例子。

:::video /videos/ux-design-principles-oil/v8-peak-end.mp4 | /articles/ux-design-principles-oil/v8-poster.jpg | 交互对比 08：提交简历登录过期时「刷新清空」vs「原地小窗重登并保留表单继续提交」（00:16） :::

所以在快要完成或最容易出错的一步，要优先保住用户已填内容（自动存草稿、原地弹窗重登、软件更新重启后无感恢复原状态）。

---

## 检查自己的页面：尼尔森可用性十原则自查表

平时检查自己或 AI 做完的页面时，可以直接对照这张表从头过一遍：

| 原则 | 检查要点 | 典型好例子 |
| --- | --- | --- |
| **系统状态可见** | 操作后或处理中，界面是否清晰显示当前状态 | 支付按钮变灰显示「正在支付」、AI 回答流式输出 |
| **贴合真实世界** | 是否使用用户熟悉的说法，而非内部技术词 | 写「回收站」，不写「软删除列表」 |
| **用户控制与自由** | 误操作了能不能撤回或后悔 | Gmail 5 秒撤销发送 |
| **一致性与标准** | 用法是否和同类产品、站内其他页面一致 | 拨动开关拨了就即时生效 |
| **防错设计** | 能不能在出错之前给出主动提醒 | 正文写了「见附件」却没传文件时发信前提醒 |
| **识别优于回忆** | 把选项和填过的信息直接显示出来，别让人记 | 点开搜索框直接列出最近搜过的词 |
| **灵活高效** | 新手有按钮可点，熟手有快捷键可用 | 高频操作同时配上快捷键 |
| **简洁美观** | 去掉和当前任务无关的干扰信息 | 定价页只留 3 档 |
| **帮助识别和恢复错误** | 报错时说清楚具体原因和解决办法 | 标出具体哪一栏格式不对，不只写「参数错误」 |
| **帮助与说明** | 说明简短且直接放在需要的地方 | 复杂字段旁边放一句行内提示 |

---

## 总结

判断一个产品好不好用，不需要死记概念，顺着一次操作的先后顺序看下来就够了：

1. **第一眼看懂**：基础组件顺着大家熟悉的用法来做；界面上给出能操作的线索，操作之后马上给反馈。
2. **选得快、点得准**：别一次展示太多选项，把不常用的参数收进下一层；常用按钮做大、放近，危险操作故意多加一步。
3. **等待和误操作时让人放心**：尽早给出回应，容易后悔的操作留出几秒撤销时间，最后一步保住用户已经填好的内容。

做完页面后，再拿尼尔森十原则对照检查一遍，大部分常见问题都能提前发现。

:::link Oil Book 交互网页版（可直接上手点击全部 8 个演示） | https://book.oiloil.org/articles/ux-fundamentals-and-principles | oil-oil 原版交互式文章，文内所有正反对照案例都支持亲自上手操作体验 :::

:::link Laws of UX 权威设计法则库 | https://lawsofux.com/ | 汇集雅各布定律、希克定律、费茨定律、多尔蒂阈值等全部核心 UX 心理学法则 :::

:::link Nielsen Norman Group (NN/g) | https://www.nngroup.com/articles/ten-usability-heuristics/ | 唐·诺曼与雅各布·尼尔森创立的全球权威可用性与用户体验研究机构 :::

:::link 查看 X 原文（@I_am_oil_oil） | https://x.com/I_am_oil_oil/status/2132346343452704791 | oil-oil 原版 X Article 长文与讨论区 :::
