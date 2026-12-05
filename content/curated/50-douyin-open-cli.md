---
slug: douyin-open-cli
layout: studio-tri
kind: curated
publisher: practice
coverFace: band
coverTitle: 抖音官方 CLI
category: X · Lonely / 阿磊
title: 抖音官方 CLI 实测：一句话让 AI 替你刷抖音、挖选题、发作品的 12 个玩法
subtitle: 抖音开放平台放出 douyin-open-cli 后，把官方指南丢给 Codex 或 Claude Code 就能直接操作抖音。收录 Lonely 的 12 个精选玩法与 Codex 投稿实测，并完整归档其引用的阿磊保姆级安装与避坑长文。
access: free
date: 2026.12.04
added: 2026-12-05T09:11:00.000Z
readingTime: 约 12 分钟阅读
audioDuration: 12:00
originalAuthor: Lonely（引用阿磊实测长文）
originalOrg: X
sourceUrl: https://x.com/Lonely__MH/status/2128860606648537196
cover: "/covers/douyin-open-cli.jpg"
coverAccent: slate
coverSymbol: rings
pairedSkill: ""
relatedSlugs: codefilm-studio,antigravity-code-video,dangerously-good-ai-agents
summary: Lonely 总结了抖音官方 douyin-open-cli 的 12 个高频玩法并附 Codex 一句话拟定文案封面准备投稿的实测截图，同时引用了阿磊从安装、24 项权限与 6 小时授权踩坑、能力边界到 12 套可复制提示词的完整长文。
studioNoteTitle: 这篇怎么读
studioNoteBody: 原链来自 Lonely 的分享帖（整理 12 个推荐玩法 + Codex 实测发布截图），正文引用了阿磊同日发布的完整长文《抖音官方 CLI，我装上了》。封面沿用原长文头图，下文先呈现 Lonely 的 12 个速览玩法与 Codex 实测，再完整保留阿磊的安装命令、扫码权限实测、能力边界、12 套可直接复制给 AI 的提示词与避坑清单。
tags: Agent,自媒体
order: 1
---

抖音开放平台在 12 月 3 日放出了官方命令行工具 `douyin-open-cli`。装好之后，不用在手机上手动刷屏、逐条记笔记，只要在 Claude Code、Codex 或豆包里说一句话，AI 就能自己敲命令去搜爆款、拉文稿、翻评论、复盘作品甚至准备投稿。

Lonely 在[原帖](https://x.com/Lonely__MH/status/2128860606648537196)里先把最值得跑的 **12 个玩法**浓缩成一张清单：

1. **丢链接，拆解爆款**（搜视频 + 拉数据 + 翻评论）
2. **研究对标账号**，摸清对方内容和数据
3. **关键词热点简报**，抓最近热门内容
4. **从评论区挖选题**，直接找用户真实需求
5. **收藏夹选题库**，把存过的视频变成内容素材
6. **我的刷抖音画像**，分析自己的浏览和互动习惯
7. **今日抖音**，整理当天看过的内容
8. **作品复盘**，看点赞/收藏比判断内容类型
9. **安全投稿**，先仅自己可见预览避免发错
10. **评论三分流**，自动分类并选择性回复
11. **让分身每小时巡一遍评论区**，自动回复新评论
12. **24 小时私信顾问**，先整理常见问题再搭建自动应答

同时他贴出了自己在 Codex 里装完抖音开放 CLI 和 Skill 的实测画面：先让 AI 查了已有作品数据（《螃蟹蹲》贡献了两条作品约 85% 的点赞和 98% 的分享，并明确提示接口未返回播放量），接着一句「帮我发布作品 demo.mp4」，Codex 19 秒内自动读出视频规格（20 秒、1080p 横屏、17.4 MB）、拟好文案和标签、截取第 10.5 秒作为封面，最后停下来等人工确认发布。

![Lonely 在 Codex 中实测抖音开放 CLI：自动检查已有作品、提取封面、拟定文案标签并在发布前请求确认](/articles/douyin-open-cli/01-codex-publish.jpg)

这条帖子直接引用了独立开发者阿磊同日发布的保姆级实测长文《[抖音官方 CLI，我装上了：一句话让 AI 替我刷抖音、找选题、翻评论区｜保姆级教程＋12 个玩法](https://x.com/yangleiocx3/status/2128857212952965213)》。阿磊装上后只跟 AI 说了两句话，10 秒内就从「AI 编程」近 7 天最高赞视频的评论区翻出一个 40 赞的高频问题（「这些知识能从哪里系统学到吗？」），直接挖出一个现成系列课选题；同时也实测出几处和网传信息对不上的真实细节（实装已是 `1.0.8`、授权只给了 6 小时、扫码一次全要 24 项权限且有一项拼错）。下面按原文脉络完整归档。

## 一、CLI 到底是什么

CLI 是 Command Line Interface（命令行工具）的缩写——黑底白字的终端窗口里打一行字、按回车，软件直接照做。

![CLI 是什么：对话框说一句，AI 替你敲命令，10.2 秒拿回 10 条视频标题、点赞与 7 条完整内容](/articles/douyin-open-cli/02-what-is-cli.jpg)

阿磊当晚跑的第一条命令是：

```bash
douyin-open-cli search video --keyword "AI编程" --publish-time 7 --sort-type 1 --count 10
```

意思是搜「AI编程」，限定最近 7 天，按点赞排序，取 10 条。返回的是一大串 JSON，人眼看着头大，但 AI 读这种结构化数据极顺——自动挑出标题、点赞数和视频文字稿，直接排成表格交给你。命令本身甚至不用自己记，在 Claude Code 里说人话就行。

## 二、怎么安装（AI 自动装与手动装）

最省事的办法，是直接把官方安装指南链接丢给能在你电脑上执行命令的 AI（Codex、豆包、Claude Code 都行，网页版纯聊天 AI 装不了）：

```text
参考这份指南安装抖音开放 CLI 和 Skill，并引导我登录：https://lf-aihub.douyinpic.com/obj/developer/douyin-open-cli/douyin-open-cli-installation-guide.md
```

阿磊没有让 AI 直接盲跑，而是先把安装脚本下下来通读了一遍：总共 312 行，动作很规矩——从抖音 CDN 拉程序、校验 SHA-256、装进 `~/.local/bin`，不需要管理员权限。有个小细节挺有意思：脚本查最新版本号时请求头带着 `x-use-ppe: 1`（字节内部预发布环境标识）。装完是一个 **19MB 的单文件**，不依赖 Python 也不依赖 Node.js。

如果 AI 没装成，也可以自己贴命令。

**macOS / Linux：**

```bash
tmp_dir="$(mktemp -d)"
curl --fail --location --proto '=https' --proto-redir '=https' \
  'https://lf-aihub.douyinpic.com/obj/developer/douyin-open-cli/install.sh' \
  --output "$tmp_dir/install.sh" &&
sh "$tmp_dir/install.sh"
```

装完如果提示找不到命令，在同一个终端里补执行：

```bash
export PATH="$HOME/.local/bin:$PATH"
```

想一劳永逸，把这行写进 `~/.zshrc`。

**Windows（PowerShell，无需管理员权限）：**

```powershell
$installer = Join-Path $env:TEMP "douyin-open-cli-install.ps1"
Invoke-WebRequest -UseBasicParsing `
  "https://lf-aihub.douyinpic.com/obj/developer/douyin-open-cli/install.ps1" `
  -OutFile $installer
powershell.exe -NoProfile -ExecutionPolicy Bypass -File $installer -AddToPath
```

官方建议先跑到 `-OutFile $installer` 那一行，打开脚本瞄一眼再执行最后一行；跑完后彻底退出重开终端和 AI 客户端，否则读不到新的 `PATH`。

**使用 Claude Code 的需要多一步：** 安装器默认把 Skill 装在 `~/.agents/skills`，而 Claude Code 读取的是 `~/.claude/skills`，复制一份过去即可：

```bash
mkdir -p ~/.claude/skills
cp -R ~/.agents/skills/douyin-open-cli ~/.claude/skills/
```

装好后跑 `douyin-open-cli -h`，能看到一共 **9 组、40 个子命令**。除了常见的搜索、视频、评论之外，网上文章较少提及的还有：`user mutuals`（列出互关列表）、`user follower-count`（查粉丝数）、`avatar message`（让 AI 分身主动向聊天推消息）、`search vision`（以图搜图）。

## 三、扫码授权：先看清这三件事

![扫码授权后实测看到的三件事：24 项权限一次全要、6 小时有效期、程序未做开发者签名](/articles/douyin-open-cli/03-auth-three-things.jpg)

登录命令是：

```bash
douyin-open-cli auth login
```

终端会生成二维码，用手机抖音扫码点确认即完成登录。立刻跑 `douyin-open-cli auth status` 检查状态，会看到三件必须心里有数的事：

1. **有效期实测只有 6 小时。** 官方帖子写的是「一次扫码有效 1 天」，阿磊 21:29 登录，状态里显示次日 03:29 过期，刚好 6 小时（可能随账号或版本浮动，以你自己 `auth status` 为准）。指望它半夜一直挂机值班回评论，目前还不现实。
2. **24 项权限一次全要，不能勾选取消。** 浏览记录、搜索历史、关注列表、直播观看记录、发作品、发评论、建分身、改分身人设、录分身音色全部打包申请。帮助文档写得很直白：登录总是申请全部已注册权限。哪怕你只想搜视频，发布权限也一并交出去了（其中有一项权限名 `user.serach.history_words` 甚至把 `search` 拼成了 `serach`）。
3. **二进制程序没有苹果开发者签名。** 用 `codesign` 检查显示签名是 `adhoc`，Team ID 为空，Gatekeeper 判定 `rejected`。因为是通过 `curl` 下载的，没有 `com.apple.quarantine` 隔离属性，macOS 才没弹窗拦截；安装脚本虽核对了 SHA-256（能确认来自抖音 CDN），但系统签名这关确实没过。

用完随时可以撤销授权：

```bash
douyin-open-cli auth logout
```

也可以在手机抖音「设置 → 授权管理」里直接撤回。

## 四、实测五组核心命令

阿磊当晚亲手跑通了五类常用指令：

### 1. 搜视频，顺带拿回视频文字稿

开头那条 `search video` 耗时 10.2 秒返回 10 条结果，包含标题、作者、时长、点赞数，以及一个关键字段 `high_quality_text`（视频口播文字稿）。10 条里有 7 条带文字稿，长的四千多字、短的不到两百字；其余 3 条没有，和时长无关。AI 不用看画面就能直接读懂每条视频讲了什么。局限是搜索列表只返回点赞数，不含收藏、评论和分享。

### 2. 查单条视频完整互动数

```bash
douyin-open-cli video get --video-id 视频ID
```

实测一条「手搓神经网络」视频：点赞 14625、收藏 8642、分享 2941、评论 110。收藏占点赞的 **59%**，典型的「先存起来回头学」硬核资料型内容；高赞第一条评论正好写着「硬核到评论区没人敢评论」。

### 3. 翻评论区（每页最多 50 条，带点赞数）

```bash
douyin-open-cli comment list --video-id 视频ID --page-size 50
```

按点赞排序后，立刻跳出两条高价值信号：「这些知识能从哪里系统学到吗？」（40 赞，系列课需求）、「没讲清楚具体怎么调整每个节点的权重，优化器的实现也没讲」（17 赞，可直接接着做深度续集）。

### 4. 查自己账号的数据与观看记录

```bash
douyin-open-cli video list --count 10
douyin-open-cli history video --count 20
```

列自己的作品一次最多 30 条；`user follower-count` 只返回当前粉丝数，没有历史曲线。查观看记录时 `--count 50` 会直接报错「超出允许范围」，改成 `20` 即可。注意每条观看记录不仅包含视频，还带着「你赞没赞、收没收藏」以及作者抖音号和签名，等于把整套行为轨迹都交给了 AI。

### 5. 写操作先用 `--dry-run` 演练

```bash
douyin-open-cli comment create --video-id 视频ID --text "测试预览，不会发送" --dry-run
```

返回里会显示 `submitted: false`，且提示只在本地预览、未向服务器发起请求（评论接口当前标为 `experimental`）。真要发送必须把 `--dry-run` 换成 `--yes`。

## 五、能做的，和做不了的

![实测能力边界：能做的 7 项能力与目前明确做不了的 7 项限制](/articles/douyin-open-cli/04-can-and-cannot.jpg)

| 维度 | 能做到（v1.0.8 实测与参数表） | 做不到 / 明确限制 |
| :--- | :--- | :--- |
| 内容检索 | 搜视频、图文、用户及以图搜图；按 1 天/7 天/半年筛，按点赞或最新排；实测 7/10 直接带文字稿 | 没有推荐流（读不到抖音此刻给你推什么）；无法拉取其他账号的完整作品列表（只能搜高赞样本） |
| 数据与评论 | 翻任意公开视频评论（50 条/页，带点赞）；用 `video get` 查单条点赞、收藏、分享、评论 | 拿不到播放量与完播率；粉丝数只有当前值、没有历史趋势 |
| 个人记录 | 读自己作品（最多 30 条/次）、粉丝数、观看记录（20 条/次，含赞藏状态）、搜索历史、关注列表 | 没有点赞、关注、收藏的命令 |
| 发布与互动 | 上传投稿（支持视频、图文、Live Photo、全景视频，可挂小程序/门店定位、设好友可见、禁下载）；发评/回评/建 AI 分身（需 `--yes`） | 不能定时发布、修改作品、删除作品；不能直接读私信/发私信（私信只能交给分身）；无法绕过平台审核 |

## 六、12 个完整玩法（附可直接复制的提示词）

![12 个玩法全景图：按研究同行、研究自己、替你干活、养分身四组划分，标注已实测项](/articles/douyin-open-cli/05-twelve-plays.jpg)

下面 12 段提示词直接复制给装好 `douyin-open-cli` 的 AI 就能运行（标「已实测」的为阿磊当晚跑通的流程）。

### A. 研究同行

**1. 丢个链接，看懂一条爆款（已实测）**

```text
帮我看懂这条抖音：【粘贴分享链接】
拉回它的数据、完整文稿和点赞最高的评论。按这五块说：它为什么火、开头前 3 秒怎么抓人、互动从哪来、评论区在吵什么、换成我自己的角度能拍什么。每个结论标出来自文稿还是评论。
```

**2. 研究对标账号**

```text
分析这个账号：【粘贴主页分享口令】
用他的高赞作品当样本，找出他靠哪个系列起量、观众是收藏型还是转发型、标题有什么套路。注明样本一共几条，别当成全部作品。
```

**3. 关键词热点简报**

```text
搜「【关键词】」的视频，限定最近 7 天，按最多点赞和最新各取 10 条。两种排序里都上榜的题目单独标出来。读它们的文稿，按话题聚类写一份简报。
```

**4. 从评论区挖选题（已实测）**

```text
翻这条视频的评论：【粘贴分享链接】
按点赞排，把观众在问、在吵、在求的东西分类，每类给 3 条原评论。最后告诉我哪 3 个问题原作者没答，可以拍成我的下一条。
```

### B. 研究自己

**5. 收藏夹选题库**

```text
读我最近的观看记录，挑出我点了收藏的那些，再筛出跟我账号方向相关、但我还没拍过的题目。去掉跟我最近 20 条作品重复的，列 5 个，每个附上收藏的那条视频。
```

**6. 我的刷抖音画像**

```text
读我最近的观看记录、点赞和收藏，算出我几点刷得最多、哪类内容看过却没点赞、我关注的人里哪些从没刷到过。最后用两句话概括我是个什么样的观众。
```

**7. 今日抖音**

```text
根据我最近的观看记录提取 5 个兴趣词，各搜最近 1 天点赞最高的 3 条视频，读完文稿写一份 5 分钟能看完的速览。没有文稿的视频注明「只能按标题判断」。
```

**8. 作品复盘（已实测）**

```text
复盘我最近 10 条作品，只读不发布。查出每条的收藏、评论、分享各占点赞的比例，把作品分成资料型、讨论型、转发型、情绪型。归纳评论里被问最多的问题，每个结论注明出自哪条作品。缺的数据写「无」，别补。
```

### C. 替你干活

**9. 安全投稿**

```text
要发【视频完整路径】，先别上传。先给我投稿方案：3 个标题、5 个话题、封面用第几秒，可见范围设成「仅自己可见」。我回复「按方案 X 发」再上传。改动任何一项都重新给我看。上传超时的话先查作品列表，别重复上传。
```

注意三个实操坑：CLI 里没有改作品、删作品的命令，发错只能回手机 App 处理，所以首次一定先设「仅自己可见」；投稿参数表里目前没有「AI 内容标识」字段，AI 生成视频要自己回 App 补标；大视频网速慢时先本地压缩再上传。

**10. 评论三分流**

```text
拉【作品链接】下最新 50 条评论和回复。分三类：能直接回答的、不用回的、涉及钱、合作、售后、隐私的（只列出来，我自己处理）。第一类每条起草一句 30 字以内的回复，按我平时的口吻，逐条编号。先检查哪些我已经回过，回过的跳过。这一轮只给草稿，不发。
```

「先查有没有回过」这一步绝不能省，否则同一位观众会收到两遍回复。确认时直接指定编号（例如「只发 2 和 5」），避免笼统回复「可以，发吧」。

### D. 养分身

**11. 让分身每小时巡一遍评论区**

```text
设一个每小时跑一次的任务：拉我作品下的新评论，只处理夸奖和咨询两类。夸奖的先道谢，再用人设口吻接一句；咨询的按作品内容和我给的资料回答，拿不准就跳过。以 AI 分身的身份回复，单条不超过 120 字，同一条评论只回一次，回完查一下是否已显示。
```

分身只回复开通之后的新评论，不会回补旧评论。

**12. 24 小时私信顾问**

先让 AI 汇总高互动视频与评论里被问最多的问题，整理出口径表供你确认，再按口径配置私信顾问：先追问一两个问题再推荐，附 3 个快捷问题，同步新品、直播时间和福利；商务合作与复杂售后只登记联系方式转交本人。上线前用另一个号实测 10 个刁钻问题，一次只开放私信单一场景。

**附赠：兴趣卡 CLI**

另外还有一套独立的「兴趣卡 CLI」，同样可以把官方指南丢给 AI 引导安装（需要 Node.js 22+，登录方式改为在浏览器里打开抖音创作者中心授权，而非扫码）：

```text
参考这个兴趣卡CLI指南做安装以及引导：https://lf3-static.bytednsdoc.com/obj/eden-cn/nuptubqnuhbo/interest-card-cli-installation-guide.md
```

## 七、写操作保险、日常维护与避坑清单

**写操作保险：** `--dry-run` 只在本地预览，且预览通过不代表服务器必然接收；真要执行必须加 `--yes`。阿磊给自己定的铁律是：**`--yes` 绝不写进 AI 的常驻系统指令**，每一条写操作必须看过草稿、亲口点头才放行。平台条款禁止批量营销、刷量刷评与冒充他人，AI 用你的号发出的每一条评论，责任都算在你头上。

**日常维护与升级：**

```bash
douyin-open-cli --version
douyin-open-cli self update --check
douyin-open-cli self update
```

macOS 与 Linux 版每 24 小时会自动检查更新；Windows 版不会自动升级，需重新下载 `install.ps1` 并加上 `-Force -AddToPath` 重跑。不用时记得 `auth logout` 或在手机端撤授权（注意：撤授权不会自动删除第三方工具此前已存到本地的数据）。

**最后避开这 7 个坑：**

1. **别装错同名山寨包：** PyPI 上的 `douyin-cli`、GitHub 上的 `tamnd/douyin-cli`、`dy-cli`、opencli 的抖音插件都不是官方版；认准 **`douyin-open-cli`**，官方域名为 `lf-aihub.douyinpic.com`。
2. 观看记录 `--count 50` 会报错，改成 `20` 正常。
3. 授权有效期以自己 `auth status` 为准，实测可能只有 6 小时而非 1 天。
4. 搜索结果不含收藏数，查收藏/分享必须单独跑 `video get`。
5. AI 在后台直接跑 `auth login` 会一直阻塞等扫码；改用 `auth login --begin` 先把二维码存成图片发给你，扫完再跑 `--complete`。
6. 程序无苹果开发者签名，若以后改从浏览器下载安装包，macOS Gatekeeper 可能会拦截。
7. 版本迭代极快（实测已到 `1.0.8`），动手前先用 `--version` 看清楚自己装的是哪一版。

参考原帖：[Lonely 的分享与 Codex 实测](https://x.com/Lonely__MH/status/2128860606648537196) · [阿磊的完整原长文](https://x.com/yangleiocx3/status/2128857212952965213)。
