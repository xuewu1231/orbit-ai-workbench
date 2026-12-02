---
slug: orchestrator-core
layout: studio-tri
kind: curated
publisher: practice
coverFace: band
coverTitle: 编排工具
category: X · Edison
title: 从零设计多 Agent 编排工具
subtitle: 封面写的就是这四条线：能力注入、消息通信、状态容错、上下文交接。T3 Code 和 Orca 不是又一个 Claude Code，它们站在 Claude Code 和 Codex 的上面。
access: free
date: 2026.12.02
added: 2026-12-02T09:21:00.000Z
readingTime: 约 11 分钟阅读
audioDuration: 11:00
originalAuthor: Edison
originalOrg: X
sourceUrl: https://x.com/Edison_aware/status/2128014506366550262
cover: "/covers/orchestrator-core.jpg"
coverAccent: clay
coverSymbol: rings
pairedSkill: ""
relatedSlugs: post-ai-decade,neon-agent-team,anthropic-teams-claude-code
summary: Edison 译的这篇把多 Agent 编排拆成四层：怎么把能力注入模型，Agent 之间怎么传话，崩溃之后状态怎么不乱，换模型时怎么保住缓存。
studioNoteTitle: 这篇怎么读
studioNoteBody: 封面和六张结构图都是帖子里的原图，按章节放回原位。Edison 说这是 Erwin Wu 那篇技术帖的中译。下面按原文五章写全：Harness 和编排工具、MCP 与 CLI、RPC 与信箱、派发前后的两道容错、双层会话交接。
tags: Agent
order: 1
---

Edison 这条帖子是一篇译文。原技术帖来自 Erwin Wu，讲的是把 T3 Code、Orca 这类多 Agent 编排工具从底层拆开。封面标题是「从零设计多 Agent 编排工具核心架构」。图的上沿是编排工具，下沿是 Claude Code 和 Codex，中间四条线写着：能力注入、状态容错、消息通信、上下文交接。两个原生工具之间只有一封信，没有一根直连的管子。

他的出发点是：把不同厂商的模型拉到一张桌上，顺手的是表面。真把 Claude Code 和 Codex 放在一起，难点不在提示词，而在一串很具体的系统问题。下面按他自己的五章走，图留在原来的位置。

## 一、编排工具跟 Agent Harness 不是一层

先把两个常被混在一起的词分开。

Claude Code、Codex 这类官方工具是原生的 Agent Harness。它们给模型准备执行环境：工具链、提示词格式、执行循环。一个模型的能力要想用足，多半还是在它自家的 Harness 里最顺，因为后训练就是对着这套循环和这套工具格式做的。

OpenCode、DeepSeek Harness 也能接多家厂商的模型，让它们共用一个工作区。那仍然发生在**一个** Harness 里面：同一套工具，同一份上下文。图的左半边就是这个，相对简单。

T3 Code 和 Orca 站在更上面，是编排工具。它们不打算换掉底层的 Claude Code 或 Codex，只是把这些彼此隔离、互相不认识的原生 Harness 包起来，组成一个队。单个 Harness 里跑多个模型比较容易。编排工具要解决的是跨 Harness 的协同。图的右半边把这句话写成：上下文隔离，没有直连管道。编排工具自己充当上下文和通信的中间层。

![左边是一个 Harness 里的多个模型，共用工具；右边是编排工具把 Claude Code 和 Codex 包成一队](/articles/orchestrator-core/01-harness.jpg)

一旦不同厂商的 Harness 坐到一张桌上，四个连在一起的问题会同时出现：

1. **能力注入。** 底层模型怎么知道自己正跑在编排工具里，并且还能把别的 Agent 叫起来？
2. **Agent 之间通信。** 两个 Agent 没有直连管道，消息和任务怎么送？
3. **状态与容错。** 崩溃来得不可预期，全局状态怎么保证不乱？
4. **上下文交接。** 每家 Harness 有自己的会话。换模型时，对话历史和 Prompt Cache 怎么留住？

后面四章，一章接一个。

## 二、先教会模型：你在我这里，而且你能叫人

编排工具搭起来的第一件事不是调度。是先教会底层模型两件事：你现在跑在我的宿主环境里；你手里有唤起其他 Agent 的能力。

主流有两条路。

**MCP，T3 Code 走这条。** 编排工具自己起一个 MCP Server，把 `delegate_task` 这类委派登记成标准工具，把 JSON Schema 直接放进模型 API 原生的 tools 参数。

**CLI 加 Skill，Orca 走这条。** 系统提示词里指给模型一份 Skill 说明书。需要协作时，模型自己去读说明书，然后在终端里跑编排工具的命令。

![MCP 每次调用都走一轮往返；CLI 把命令嵌进一次 Bash，可以顺手派发多个任务](/articles/orchestrator-core/02-mcp-cli.jpg)

两条路的取舍，他按四件事比：

**可靠性和遵从度，MCP 更好。** 参数类型和必填字段走模型原生的工具调用，还有受限解码兜底，很少拼错。走 CLI 时，模型要自己在终端里拼字符串。参数名记混、引号转义错，或者干脆不读 Skill、凭印象猜命令，都很常见。

**复杂流程，CLI 更好。** 一次 Bash 里，模型可以把编排命令串进 Unix 管道：先 `git diff`，用 `jq` 看结果，再写一个 `for` 循环，一口气派发三个子任务。MCP 做不到。每一次工具调用都是单独一次往返。

**接入成本，CLI 几乎没有摩擦。** 只要这个 Agent 能跑终端（写代码的 Agent 基本都会），就能接上。有些 Agent 要支持 MCP，还得另装插件或手改配置。

**上下文开销，CLI 加 Skill 轻得多。** MCP 一启动，就把已经登记的工具的完整 JSON Schema 全部塞进上下文。这一轮用不用编排，Token 都要付。CLI 加 Skill 是用到才加载。

| 对比 | MCP（T3 Code） | CLI + Skill（Orca） |
| :--- | :--- | :--- |
| 调用可靠性 | 高 | 中 |
| 复杂流程编排 | 弱 | 强 |
| 接入成本 | 中 | 极低 |
| 上下文开销 | 较高 | 低 |

## 三、Agent 之间怎么把话送到

模型能调起编排工具之后，架构才真正分叉。Agent A 想让 Agent B 干一件活，或者问它一个问题，这条消息在底层怎么走？

Agent 之间从不直连。编排工具永远是中间人。这个中间层有两种完全不同的通信模型。

### RPC 执行树：T3 Code

直觉像写一次异步函数调用。协调者调一次委派，拉起一个子 Worker，拿到一个线程句柄，自己继续干别的，异步等 Worker 把结果吐回来。实现简单，编排工具几乎不用管中间的运行状态。

协作一复杂，裂缝就出来了。假设一个后端 Worker 写到一半，发现接口文档里有个字段没写清。纯 RPC 是围绕「请求，然后一个返回值」建的。这个子 Agent 只能停下来，把疑问当成阶段性结果退回协调者。就算后来支持用同一个线程句柄恢复，每一次来回仍然要绕回协调者，再走一轮。

![Worker 一有疑问就退回协调者，Worker 之间那条线被划掉](/articles/orchestrator-core/03-rpc.jpg)

两处会卡住。协调者变成传话筒，主会话的上下文很快胀起来。Worker 之间不能直接说话：A 想问 B 一个字段名，必须经协调者转手。整个队的上限卡在这一个点上。

### Mailbox：Orca，借的是 Actor

每个还活着的 Agent 是一个真实存在、持久运行的独立实体，各自有一个信箱地址。

还是那个卡住的 Worker。它不用销毁重来。它给队友发一条消息，然后原地挂起。编排工具截下这条消息，看接收方的状态：对方如果正忙着跑工具，消息就进队列，等这一轮跑完再递过去。回信到了，再把挂起的 Worker 原地唤醒，从刚才的进度接着写。

![Worker 发问后原地休眠，信箱排队，对方空了再读，回信之后原地点醒](/articles/orchestrator-core/04-mailbox.jpg)

这跳出了「调用完就销毁」。它支持双向异步，Worker 之间可以点对点，不用事事打扰协调者。代价是编排工具得自己扛路由、排队、挂起和唤醒这一整套生命周期。

就算离开第三方编排工具，头部的原生 Harness 在做多轮协作时也在往信箱靠，差别只是信箱放在哪：

- Claude Code 的 Agent Teams，给每个队友一个本地 JSON 信箱文件。
- Codex 的 Multi-Agent V2，队列放在进程内存里。
- Orca 把信箱落到 SQLite，方便持久化，也方便按依赖触发。

## 四、派发之前和派发之后，各守一段

接口和通信再往下，是状态和崩溃恢复。

剥掉名词，底座很朴素：这些工具用外部数据库，或者用带文件锁的 JSON，把运行状态存下来。真正分开的，是它们守住故障生命周期的哪一段。一段是执行前的可靠派发，一段是执行后的过期写入隔离。

**派发前，T3 Code 保的是投递可靠。** 它把自己放在一个多端同步的控制面上，各端状态一致排在第一位。编排工具既要改数据库，又要拉起本地或远程的 Agent 进程。万一数据库刚把任务标成 running，进程还没启动，软件就崩了，重启之后会留下一个永远僵着的任务。

它用 Transactional Outbox（事务性发件箱）堵住这个洞：状态更新和待执行的派发指令放进同一个数据库事务，再由后台循环去扫、去执行。中途断连或崩溃重启，各端看到的状态仍然对得上。

**派发后，Orca 隔离的是过期的 Worker。** 它主打多个终端、多个 Worktree 并行。最怕的是：任务派给 Worker A，A 卡死了，协调者判定超时，把任务重派给 Worker B；几分钟后 A 突然活过来，把 B 刚写好的新结果盖掉。

所以它把逻辑上的 Task，和每一次具体的 Dispatch（派工）拆开。每次重派都生成一个新的 Dispatch ID。过期的 Worker 带着旧 ID 来交结果，编排工具直接丢掉。

![左边是同一个事务里的任务状态和待派发指令；右边是旧的 Dispatch ID 被丢掉，新的才算数](/articles/orchestrator-core/05-outbox.jpg)

这两套不是二选一。生产里的编排工具往往两个都要。Outbox 自己的重试就可能造出重复派发，用 Dispatch ID 做隔离，正好是第二道。

## 五、换模型时，只补缺的那几轮

最后一层是 T3 Code 的上下文交接。天天用编排工具的人对这个过程很熟：同一个对话里，第 1 到第 3 轮先让 Codex 写实现，第 4 到第 5 轮切到 Claude Code 谈重构，第 6 轮再切回 Codex 改代码。

第 6 轮如果按最糙的做法，就是新开一个 Codex 会话，把前五轮从头灌进去。两笔损失是直接的。Codex 前三轮攒下的 Prompt Cache 全部作废，Token 重新计费。更糟的是，前三轮它自己用工具读过的大量代码细节也丢了，代码库得再看一遍。

![用户视角是一条总账；切回 Codex 时只补第 4、第 5 轮，原来的原生会话和缓存留着](/articles/orchestrator-core/06-handoff.jpg)

T3 Code 把会话拆成两层。

**AppThread** 是用户视角的总账，第 1 轮到第 6 轮都在。

**ProviderThread** 是底层引擎的映射表。它记着各家 Harness（Codex、Claude Code）各自的原生会话 ID，以及它们上次同步到了第几轮。

第 6 轮切回 Codex 时，查这张表，发现 Codex 原来的原生会话已经同步到第 3 轮，只缺中间的第 4、第 5 轮。于是直接复用原来的 Codex 会话，只把漏掉的两轮当成增量补进去。第 7 轮再切回 Claude Code，是同一套做法。

实际使用时还要看各家 Prompt Cache 的 TTL。过期时间通常从几分钟到一小时不等。缓存过了这个时间，复用会话也救不回那一段。

## 四层叠在一起

把上面叠起来，骨架就是封面那四条线：

- **能力注入。** MCP 换来更严的调用遵从。CLI 加 Skill 换来管道的自由，和更低的上下文开销。
- **通信。** RPC 执行树简单。Mailbox 持久队列才撑得起真正的异步、点对点。
- **状态与容错。** Transactional Outbox 扛崩溃。Task 和 Dispatch 拆开，挡住过期 Worker 来覆盖。
- **上下文交接。** 双层会话表只做增量同步，保住各家 Harness 的缓存，也保住它们用工具读过的记忆。

原文和这六张图，在[Edison 的这篇译文](https://x.com/Edison_aware/status/2128014506366550262)。技术帖的原作者是 Erwin Wu。
