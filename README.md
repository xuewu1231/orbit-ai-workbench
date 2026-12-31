# Orbit · AI Workbench

个人 AI 工作台。把读到的材料、自己形成的判断、创作时用过的方法分开整理，再通过搜索和 AI 索引找回来。

## 从哪里开始

| 入口 | 用途 | 数据来源 |
| --- | --- | --- |
| 首页 `/` | 写感悟、新认知、方法论与复盘，回看旧文 | 提问来自 `content/catalog/workbench.json`。草稿仅存当前浏览器 |
| 沉淀系统 `/originals/` | 全部原创与专题阅读 | `content/originals/**/*.md` |
| 阅读系统 `/curated/`、`/podcasts/`、`/learning/` | 精选文章、帖子、播客、学习站点 | `content/curated/`、`content/seen/`、`content/podcasts/` 与收藏目录 |
| 创作系统 `/creator/` | 视听参考、选题、分镜、口播与文案 | `content/depot/`，预设选题与滑块评分仅供练习 |
| 收藏系统 `/ecosystem/`、`/vocabulary/`、`/kit/` | 设计、交互词典、Skill、工具和模板 | `content/catalog/`、`content/skills/` |
| 行动工具 `/products/`、`/mindmap/` | 待办与思维导图，沿用原链接 | 当前浏览器 |

## 保存与公开范围

仓库和 Pages 站点均公开。只有适合公开的材料才进入 `content/`。不要提交密钥、私人工作记录、未公开数据或未获授权的内容。

线上版无需登录。原创草稿、阅读进度、个人批注、听后笔记、待办和脑图按浏览器保存，不会自动写回仓库或跨设备同步。清除站点数据前请先导出。首页支持导出单篇或全部草稿为 Markdown，复制整理指令不会自动发送。待办截图另存于 IndexedDB，不包含在待办 JSON 备份里。收藏表单只生成供确认的草稿。

## 添加内容

- 原创以 Markdown 编写，包含 `slug`、`kind: original`、`title`、`subtitle`、`date`、`summary`。可加 `category`、`tags`、`relatedSlugs`。一般思考可放在 `content/originals/journal/`。省略 `portal` 时归入通用原创。两个专题沿用 `ai-coding` 与 `code-video`。
- 外部文章和帖子用 `content/catalog/added.json` 记录收录时间。播客待听列表在 `content/podcasts/queue.json`。
- 收藏目录为 `content/catalog/ecosystem.json`。维护 `vaultItems` 时同步 `vault-added.json`。历史产品构想保留在 `products` 字段。品牌配置位于 `content/site.json`。
- `/llms.txt` 是索引入口。`/vault.json` 提供原创、外部材料、词典和技能等结构化字段。按任务读取 `/context/` 下的文本或 `/skills/<slug>.md`。带 `demo` 标记的内容仅为示例。

## 构建与验证

使用 Node.js 22，无需安装第三方构建依赖。

```bash
npm run dev
BASE_PATH=/orbit-ai-workbench npm run build
BASE_PATH=/orbit-ai-workbench node scripts/check-pages.mjs
```

`server.mjs` 用于本地开发。GitHub Pages 只部署 `dist/` 的静态产物。合并到 `main` 后，`.github/workflows/pages.yml` 触发构建部署。
