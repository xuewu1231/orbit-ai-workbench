# Orbit · 知识库

从一张知识星图进入六个系统。把读到的材料、自己形成的判断、创作时用过的方法分开整理，再通过搜索和 AI 索引找回来。

## 从哪里开始

| 入口 | 用途 | 数据来源 |
| --- | --- | --- |
| 首页 `/` | 选择星球、打开问题与互动实验 | `lib/atlas.mjs` 组织内容，`lib/sky.mjs` 绘制轨道与星球 |
| 沉淀系统 `/originals/` | 全部原创、主题筛选与专题阅读 | `content/originals/**/*.md` |
| 阅读系统 `/curated/`、`/podcasts/`、`/learning/` | 精选文章、帖子、播客、学习站点 | `content/curated/`、`content/seen/`、`content/podcasts/` 与收藏目录 |
| 创作系统 `/creator/` | 视听参考、选题、分镜、口播与文案 | `content/depot/`，预设选题与滑块评分仅供练习 |
| 收藏系统 `/ecosystem/`、`/vocabulary/`、`/kit/` | 设计、交互词典、Skill、工具和模板 | `content/catalog/`、`content/skills/` |
| 问题库 `/questions/` | 沿问题星轨串联文章、收藏和实验 | `lib/atlas.mjs` 中的公开问题与 `lib/question-orbits.mjs` 中的线索 |
| 个人实验室 `/lab/` | 双屏放映室、会变的文章、转场、复核用时与视觉层次 | `lib/studies.mjs` 生成互动实验，浏览器本地演示 |
| 顶栏工具 `/products/`、`/mindmap/`、`/drafts/` | 每日待办、思维导图、本机草稿 | 当前浏览器。旧链接 `/#capture` 跳转至草稿页 |

## 保存与公开范围

仓库和 Pages 站点均公开。只有适合公开的材料才进入 `content/`。不要提交密钥、私人工作记录、未公开数据或未获授权的内容。

线上版无需登录。原创草稿、阅读进度、个人批注、听后笔记、待办和脑图按浏览器保存，不会自动写回仓库或跨设备同步。清除站点数据前请先导出。本机草稿页支持导出单篇或全部草稿为 Markdown，复制整理指令不会自动发送。待办截图另存于 IndexedDB，不包含在待办 JSON 备份里。收藏表单只生成供确认的草稿。

## 添加内容

- 原创以 Markdown 编写，包含 `slug`、`kind: original`、`title`、`subtitle`、`date`、`summary`。可加 `category`、`tags`、`relatedSlugs`。一般思考可放在 `content/originals/journal/`。省略 `portal` 时归入通用原创。两个专题沿用 `ai-coding` 与 `code-video`。
- 同一篇原创可出现在多个主题。可以在 `tags` 中填写主题名，也能在 `lib/atlas.mjs` 通过 slug 归类。主题数量不可相加当作原创总数。站点构建只读取公开内容。
- 外部文章和帖子用 `content/catalog/added.json` 记录收录时间。播客待听列表在 `content/podcasts/queue.json`。
- 收藏目录为 `content/catalog/ecosystem.json`。维护 `vaultItems` 时同步 `vault-added.json`。历史产品构想保留在 `products` 字段。品牌配置位于 `content/site.json`。
- `/llms.txt` 是索引入口。`/vault.json` 提供原创、外部材料、词典和技能等结构化字段。按任务读取 `/context/` 下的文本或 `/skills/<slug>.md`。带 `demo` 标记的内容仅为示例。

## 首页和常用工具

- 顶栏直接进入每日待办 `/products/` 和思维导图 `/mindmap/`。本机草稿与音效开关在右侧的更多选项里。两个工具沿用原来的浏览器存储，预览站和正式站不共享数据。
- 首页和问题库按需加载 `public/planetarium.js`，用 WebGL 2 绘制球面和星环。关闭动画时保留静态光影，图形上下文不可用时沿用 `lib/sky.mjs` 的 SVG。所有交互入口都是普通按钮或链接。
- 首页右侧的具体阅读与实验入口在 `lib/atlas.mjs` 的 `startingPoints` 中维护。每个系统保留自己的分类和完整入口。

## 交互实验

- 问题库保留 `#cut`、`#product` 和 `#taste` 直达链接。每题的五条线索按沉淀、阅读、收藏、创作、实验排列。没有公开证据的创作反馈保留空心标记。
- 双屏放映室 `/lab/#cinema` 使用课堂假设。时间以百分之一秒计，两屏共用同一段时间轴。会变的文章 `/lab/#first-shot` 演示试片范围和手写笔迹的关系。
- 文章内通过 `articleStudy` 复用同一套实验。弹窗关闭时停止播放并把焦点还给文章。只有问题库、实验室和配套文章加载 `studies.js` 与 `studies.css`。实验不读写个人记录。

## 构建与验证

使用 Node.js 22，无需安装第三方构建依赖。

```bash
npm run dev
BASE_PATH=/orbit-ai-workbench npm run build
BASE_PATH=/orbit-ai-workbench node scripts/check-pages.mjs
```

`server.mjs` 用于本地开发。GitHub Pages 只部署 `dist/` 的静态产物。合并到 `main` 后，`.github/workflows/pages.yml` 触发构建部署。
