---
slug: gpt63-astra-blender-beginner-guide
layout: studio-tri
kind: curated
publisher: creators
coverFace: band
coverTitle: GPT-6.3 Astra + Blender 零基础小白保姆级实操教程
category: X · Cheery
title: GPT-6.3 Astra + Blender 制作高质量大片（零基础小白保姆级教程实操附截图篇）
subtitle: 不会建模、不懂代码也能上手：Cheery 手把手带 Mac 与 Windows 小白走通 ChatGPT 桌面端（Codex）+ Blender 装软件、开权限、选路线（脚本生模型 / Computer Use / Blender MCP 推荐）、足球篮球机器人灌篮三案例、6 类高频踩坑排错，以及 4 张桌面 Agent/模型/控制方式/受控软件全景替换对照表。
access: free
date: 2026.12.17
added: 2026-12-18T08:09:00.000Z
readingTime: 约 8 分钟阅读 · 含 14 张保姆级截图、1 段成片演示视频与 4 张进阶工具对比表
audioDuration: 08:00
originalAuthor: Cheery (@cheery9998)
originalOrg: X
sourceUrl: https://x.com/cheery9998/status/2133404645955674319
cover: "/covers/gpt63-astra-blender-beginner-guide.jpg"
coverAccent: emerald
coverSymbol: grid
pairedSkill: "x-article-editorial"
relatedSlugs: ai-blender-mcp-3d-animation-guide,gpt63-astra-20-mindblowing-uses,google-antigravity-zero-to-one-guide
summary: Cheery（@cheery9998）编写的零基础 GPT-6.3 Astra + Blender 完整实操教程：清晰拆解脚本、Computer Use 与 Blender MCP 三条路线，附 Mac/Windows 安装截图、迷你机器人运球上篮动画演示视频、高频排错清单及 4 张进阶替换对照表。
studioNoteTitle: 这篇怎么读
studioNoteBody: 完整保留 Cheery（@cheery9998）原版封面、全文、全部 14 张实操截图与迷你机器人运球上篮本地演示视频，文中各路线实操指令均整理为可一键复制提示词卡片，文末完整还原 4 张桌面 Agent / 模型 / 控制协议 / 14 款受控 DCC 软件全景对比表。
tags: 视频创作,Agent,学习成长
order: 1
---

不会建模、不懂代码，零基础也能用 AI 制作电影级大片！

很多刚接触 3D 的新手都会好奇：**GPT-6.3 Astra 怎么出片的？能不能让 AI 直接指挥 Blender，帮我们建模型、做动画、最后导出视频？**

答案是可以，但不同方法的上手难度和稳定程度差别很大。而且实操时更建议**「分步下指令」（先做单个物体 → 再做角色 → 最后合成动画）**，比指望一句话直接出完整大片稳妥得多。今天这篇保姆级教程，带你在 Mac 和 Windows 上走通全流程：装软件、开权限、选路线、做案例、避坑排错，一步步照着做就行。

---

## 一、先看懂 3 种玩法

AI 控制 Blender 主要有 3 条路线，你可以先挑适合自己的：

1. **脚本生模型（适合快速出单个模型 / 批量生成）**：让 AI 写一段 Blender 认识的 Python 代码（`bpy`），在后台生成 `.blend` 模型文件和预览图，你再打开 Blender 查看或微调。不容易受界面改版影响、出模型快，但属于「生成文件再打开看」，不是盯着界面实时一步步点。
2. **Computer Use 键鼠控制（适合看演示 / 临时应急）**：AI 看着你的屏幕截图，自己动鼠标、敲键盘，像真人一样点 Blender 的菜单和按钮。不用折腾插件，但一旦界面更新、语言切换或按钮位置变了就容易点错，适合尝鲜演示，不建议拿来做正式长项目。
3. **MCP 连接控制（推荐！适合持续改场景、做小动画）**：给 AI 和 Blender 搭一座「专用桥梁」（MCP），AI 可以直接看懂当前场景里有什么物体、改材质、调动作，不用每次从头写一大堆代码。最稳、最适合多步骤场景和动画，前期花几分钟配置连接（可直接让 AI 帮你配）。

![AI 驱动 Blender 三条技术路线（脚本 / Computer Use / MCP）对比示意图](/articles/gpt63-astra-blender-beginner-guide/img-01.jpg)

---

## 二、下载并安装软件

按顺序装好这两个核心软件，Mac 和 Windows 都能用。

### 1. 安装 ChatGPT 桌面端

- 前往官网下载页 [chatgpt.com/download](https://chatgpt.com/download)，选择系统版本：Mac 下载 `.dmg` 拖进「应用程序」；Windows 下载 `.exe` 按提示安装并登录账号。
- 打开桌面版后，在模型/模式切换处选到 **Codex**（和 GPT-6.3 Astra 搭配使用）。

![ChatGPT 桌面端切换至 Codex 与 GPT-6.3 Astra 界面示意](/articles/gpt63-astra-blender-beginner-guide/img-02.jpg)

### 2. 安装 Blender

- 前往官网 [blender.org/download](https://blender.org/download) 下载安装：Mac 下载 `.dmg` 拖入「应用程序」（Apple Silicon 芯片机型渲染体验更好）；Windows 可选 `.exe` 安装包或免安装压缩包（解压后直接运行 `blender.exe`）。有独立显卡（N 卡 / A 卡）或 Apple Silicon 芯片，渲染速度会更有优势。
- 首次打开 Blender 无需登录，在欢迎界面里就可以顺手把语言改成简体中文，确认能看到默认立方体场景即可。

![Blender 官网下载与首次启动欢迎界面语言切换](/articles/gpt63-astra-blender-beginner-guide/img-03.jpg)

![确认进入 Blender 默认立方体场景准备就绪](/articles/gpt63-astra-blender-beginner-guide/img-04.jpg)

---

## 三、3 种实操路线手把手演示

左上方选 **Codex**，并在对话框底部选择 **「此计算机」（本地电脑）**，就可以开始让 AI 干活了。

### 路线 A：用脚本生成模型（以「足球」为例）

1. 在输入框直接发送指令：

```prompt title="路线 A · 后台 Python 脚本直接生成足球 .blend 模型"
帮我用 blender 做一个足球建模。
```

2. AI 会在后台写脚本、生成模型，完成后提供 `.blend` 文件和预览图。
3. 双击打开 `.blend` 文件，就能在 Blender 里旋转查看和继续编辑。

![路线 A：Codex 后台运行 bpy 脚本自动构建足球模型](/articles/gpt63-astra-blender-beginner-guide/img-05.jpg)

![路线 A：生成的足球 .blend 工程文件与渲染预览效果](/articles/gpt63-astra-blender-beginner-guide/img-06.jpg)

### 路线 B：用 Computer Use 键鼠操作（以「篮球」为例）

1. 在 ChatGPT 桌面端切换 Codex，开启 Computer Use（注意新版开关位于 **设置 → 电脑操控 → 任意应用**），并按提示开启系统权限，Blender 窗口保持正常显示（别最小化）。
2. 发送指令，遇到弹窗授权时点击允许：

```prompt title="路线 B · Computer Use 键鼠操控 Blender 建篮球并渲染"
用 Blender 帮我做一个篮球，加黑色凹槽和皮革颗粒，再渲染预览图。
```

3. AI 会边看画面边操作，完成后生成预览图和模型文件。

![路线 B：在设置 → 电脑操控中开启任意应用 Computer Use 开关](/articles/gpt63-astra-blender-beginner-guide/img-07.jpg)

![路线 B：AI 实时操控键鼠在 Blender 界面建模过程截图](/articles/gpt63-astra-blender-beginner-guide/img-08.jpg)

![路线 B：篮球皮革颗粒与黑色凹槽最终渲染预览图](/articles/gpt63-astra-blender-beginner-guide/img-09.jpg)

> **重要提醒：** 汉化界面、按钮位置变动、版本更新都很容易导致 Computer Use 识别失败，只适合演示，正式项目不推荐。

### 路线 C：用 MCP 搭桥做场景与动画（推荐进阶玩法）

这条路线最适合连续修改场景和做动画，分三步走：

1. **让 AI 协助装好并连上 Blender MCP**：过程中遇到涉及联网或写入配置的权限确认按需点击允许，看到连接成功提示就算打通：

```prompt title="路线 C Step 1 · 一键安装并测试连接官方 Blender MCP"
帮我安装官方 Blender MCP，安装完成后测试是否正常连接 Blender。
```

2. **先做一个小角色测试**：拿到基础角色后再让它丰富细节（配篮球场、调材质灯光）：

```prompt title="路线 C Step 2 · 通过 Blender-MCP 创建迷你机器人测试角色"
使用 Blender-MCP 操作 Blender，做一个迷你机器人，保存可编辑文件并渲染预览图。
```

3. **合成完整小动画**：场景里有角色和道具后下达具体动画指令，预览发现穿帮、眨眼变形或抬手挡脸时，让 AI 针对性改关键帧再重渲染，最后在 Blender 里打开工程回放检查：

```prompt title="路线 C Step 3 · 合成迷你机器人运球上篮 1080p 动画"
把篮球和迷你机器人放进同一个球场，做一段运球上篮动画，1080p、16:9，导出 MOV 视频。
```

![路线 C：Blender MCP 安装与成功连通状态截图](/articles/gpt63-astra-blender-beginner-guide/img-10.jpg)

![路线 C：通过 MCP 搭建迷你机器人基础角色模型](/articles/gpt63-astra-blender-beginner-guide/img-11.jpg)

![路线 C：为机器人补充球场环境、材质与灯光细节](/articles/gpt63-astra-blender-beginner-guide/img-12.jpg)

![路线 C：机器人运球上篮关键帧动画调试画面](/articles/gpt63-astra-blender-beginner-guide/img-13.jpg)

![路线 C：检查动作穿帮并微调关键帧后的渲染结果](/articles/gpt63-astra-blender-beginner-guide/img-14.jpg)

:::video /videos/gpt63-astra-blender-beginner-guide/v1-robot-dunk.mp4 | /articles/gpt63-astra-blender-beginner-guide/v1-poster.jpg | Blender MCP 路线最终导出的迷你机器人运球上篮 1080p 成片（00:07） :::

---

## 四、小白高频踩坑排错

- **脚本报错跑不起来**：把报错信息直接发给 AI，让它按你当前的 Blender 版本重写一遍。
- **MCP 连不上**：检查 Blender 里的 MCP 服务是否已启动、端口有没有被占用，重启 Blender 和 ChatGPT 桌面端再试。
- **Computer Use 点不动**：先查系统权限是否勾全；其次 Blender 窗口别最小化，英文界面通常比中文界面更容易识别。
- **渲染出来一片黑**：重点检查场景里有没有放灯光、相机是不是对着物体；同时导出文件路径尽量用英文和数字，避免中文或特殊符号。
- **只有一堆图片，没有视频**：检查导出设置里选的是不是视频格式（如 MP4 / MOV），而不是单张图片序列。
- **最后注意自己的 Token 消耗**。

---

## 五、进阶替换选择（想换工具 / 模型看这里）

### 1. 桌面 Agent 替换选择表

| 桌面 Agent 应用 | 定位 | Computer Use | MCP | 一句话特点 |
| --- | --- | --- | --- | --- |
| Claude Desktop | 通用桌面 Host | ✅ 原生支持 GUI 计算机使用 | ✅（原生完善） | MCP 标杆，长任务、GUI 操控稳定，适合控制 Blender、软件自动化 |
| ChatGPT Desktop | OpenAI 桌面客户端 | ✅ | ✅（新版支持） | GPT 全家桶，综合全能，适合通用复杂任务 |
| DeepSeek Harness | Agent 运行框架（Harness） | 看模型 + 配置 | ✅ | 多模型切换、本地部署友好，适合自己搭建调度体系 |
| Cursor | AI 代码编辑器 Agent | ⚠️ 偏向代码、命令行，不是通用 GUI 操控主打 | ✅ | 代码 + 脚本自动化很强，适合写脚本驱动软件 |
| Cherry Studio | 多模型通用桌面客户端 | ⚠️ 靠上层封装 | ✅ | 自由切换各家模型，适合自己组装工作流 |
| Gemini App（谷歌桌面） | Google 桌面 Agent | ✅ 原生 Computer Use | ✅ | 谷歌生态配套，性价比高 |

### 2. 模型替换选择表

| 模型 | 适合场景 | Computer Use | MCP | 一句话特点 |
| --- | --- | --- | --- | --- |
| GPT 系列（GPT-6.3 等） | 综合全能、复杂多步骤软件控制 | ✅ | ✅ | 整体稳定，画面理解 + 结构化工具都很强，通用首选 |
| Claude 系列（Opus / Sonnet） | 长任务、GUI 操作、复杂 Agent 流程 | ✅ | ✅ | Computer Use 口碑很好，Claude Desktop 原生就是 Host |
| Gemini 系列 | 性价比、原生电脑使用能力 | ✅ | ✅ | 谷歌配套 Agent 生态成熟，成本优势明显 |
| DeepSeek 系列（R1 / V4） | 本地部署、DeepSeek Harness 配套 | ⚠️ 多模态识图，需要框架封装动作 | ✅ | 工具调用、代码强，适合自己搭 Harness 调度 |
| Qwen 通义千问（Qwen3 系列） | 国内可用、本地跑、中文任务 | ✅（多模态版） | ✅ | 国内最均衡，本地部署友好，中文理解好 |

### 3. 控制方式对比表

| 控制方式 | 原理 | 前提条件 | 优点 | 缺点 |
| --- | --- | --- | --- | --- |
| Computer Use（GUI） | 截图识别画面 + 模拟鼠标键盘操作 | 不需要软件做专门适配 | 通用性最强，几乎所有桌面软件都可以尝试 | 容错低；界面改动就容易失效，稳定性差 |
| MCP | LLM 将自然语言转为结构化工具请求，由 MCP Server 转发给底层能力 | 要有对应的 MCP Server 适配 | 结构化调用，稳定，方便大模型编排任务 | 需要提前开发、部署对应的 MCP 服务 |
| CLI | 调用软件原生自带的命令行参数 | 软件提供公开命令行入口 | 执行速度快，适合批量自动化脚本 | 能力范围仅限于软件预先开放的命令 |
| 原生脚本 API | 直接调用软件内置脚本接口（Python、JSX 等） | 软件开放脚本接口 | 灵活、功能深，能调用软件内部能力 | 需要学习对应软件的脚本，没有统一标准 |
| HTTP / 本地 Web API | 软件开启本地服务，通过 HTTP 请求下发指令 | 软件 / 插件提供本地 Web 服务 | 跨语言调用方便，容易对接 Agent | 需要服务持续运行，要看插件是否支持 |
| IPC 进程间通信 | 进程之间直接消息交互 | 软件提供 IPC 通道 | 速度快、延迟低 | 门槛高，大多是软件内部、插件专用，通用性差 |

### 4. 受控应用对比表

| 软件 | Computer Use | MCP | CLI / 脚本入口 | 简要说明 |
| --- | --- | --- | --- | --- |
| Blender | ✅ | ✅（大量社区 MCP 插件 / 桥接） | ✅ `blender --background` + bpy Python API | 3D 里生态最成熟，可后台跑脚本、渲染、场景操作 |
| 剪映（CapCut 国内版） | ✅ | ❌ 无官方；第三方桥接不稳定、非官方 | ❌ 没有公开 CLI | 只能靠画面模拟；没有开放结构化自动化接口；海外 CapCut 有早期实验性 MCP 尝试，不保证稳定 |
| DaVinci Resolve 达芬奇 | ✅ | ✅（社区 MCP Server / Filmit 等扩展） | ✅ Python API、脚本、部分渲染命令 | 专业剪辑调色，脚本能力很强，MCP 属于生态扩展，不是出厂自带 |
| Adobe After Effects | ✅ | ⚠️ 第三方扩展 MCP | ✅ `aerender` 命令行 + JSX 脚本 | `aerender` 专门用来批量渲染；原生没有 MCP，靠插件桥接 |
| Adobe Premiere Pro | ✅ | ⚠️ 第三方扩展 MCP | ⚠️ 脚本（CEP/UXP），没有统一官方 CLI | 脚本自动化成熟，MCP 是第三方插件实现 |
| Cinema 4D | ✅ | ✅ 官方内置 MCP Server | ✅ 脚本 + 命令行渲染 | Maxon 官方已经推出 MCP 支持，原生支持 AI 工具调用 |
| Autodesk Fusion 360 | ✅ | ✅ 官方 MCP Server | ✅ API、脚本 | 官方文档写明本地 MCP，适合参数化建模自动化 |
| Figma | ✅（桌面窗口捕捉） | ✅ 官方 MCP（远程 + 桌面版） | ❌ 传统 CLI，以 API 为主 | 设计类里官方 MCP 很完善，适合读取、修改设计稿 |
| Photoshop | ✅ | ⚠️ 第三方 DCC MCP 桥接 | ✅ Scripting（JS / Photoshop API） | 脚本历史很久，MCP 多为社区封装 |
| Maya | ✅ | ⚠️ 社区 DCC MCP 桥接 | ✅ Python / MEL 脚本、批处理 | 影视动画 DCC，自动化生态强，MCP 属于附加层 |
| Excalidraw | ✅ | ✅ 社区 MCP Server | ✅ 导出 / 渲染 CLI | 流程图白板，适合 Agent 生成示意图 |
| Notion | ✅（网页 / 桌面截图） | ✅ Notion 官方 MCP 集成 | ❌ CLI | 文档知识库，MCP 用来读写页面、组织内容 |
| Godot | ✅ | ⚠️ 社区 MCP 实验 | ✅ GDScript、命令行导出项目 | 游戏引擎，适合 Agent 生成场景、资源 |
| Unreal Engine | ✅ | ⚠️ 社区实验 MCP | ✅ Unreal Commandlet 命令行 + Python | 游戏引擎，批处理、资产自动化成熟 |

---

## 官方软件下载入口

:::link ChatGPT 桌面端下载（支持 Codex / GPT-6.3 Astra） | https://chatgpt.com/download | macOS 与 Windows 官方客户端下载页 :::

:::link Blender 官方下载页 | https://blender.org/download | 免费开源 3D 创作套件，支持 Apple Silicon、NVIDIA/AMD 显卡加速与 Python/MCP 自动化 :::
