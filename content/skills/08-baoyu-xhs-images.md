---
id: baoyu-xhs-images
name: 宝玉小红书信息图卡片套件（baoyu-xhs-images）
trigger: 当需要把一篇长文或干货大纲一键拆解为 1~10 张风格统一的小红书系列信息图卡片（手绘/Notion/黑板报等）时挂载
version: "1.0"
scope: Creator · 开源封面与系列图 Skill（JimLiu/baoyu-skills）
cover: /skills/xhs-covers/01-sketch-notes.jpg
demo: false
---

# Source & Install（开源来源与安装）
- GitHub 仓库：`JimLiu/baoyu-skills`（核心技能：`baoyu-xhs-images`）
- 终端一行安装：`npx skills add JimLiu/baoyu-skills`
- 插件命令安装：`/plugin marketplace add JimLiu/baoyu-skills`

# Core Architecture（视觉风格 × 版式布局双维体系）
1. 12 种去 AI 味视觉风格：`sketch-notes`（手绘笔记）、`study-notes`（学霸手账）、`notion`（Notion 黑白极简）、`chalkboard`（黑板报）、`screen-print`（丝网版画）、`minimal`（极简）、`warm`（温暖）、`fresh`（清新）、`cute`（萌系）、`retro`（复古）、`pop`（波普）、`bold`（醒目粗体）。
2. 8 种信息版式：`sparse`（稀疏大留白封面首选）、`balanced`（平衡内容页）、`dense`（高密度知识卡）、`list`（清单排名）、`comparison`（左右/上下对比）、`flow`（流程时间线）、`mindmap`（思维导图）、`quadrant`（四象限）。
3. 黄金原则：Give each card one job（每张卡片只干一件事），封面强制大留白 + 单一视觉焦点，绝不堆砌密密麻麻的小字。

# Usage Examples（常用调用方式）
1. 全自动拆分出图：`/baoyu-xhs-images posts/my-article.md`
2. 强制指定手绘笔记风：`/baoyu-xhs-images posts/my-article.md --style sketch-notes`
3. 自然语言调用：「用 baoyu-xhs-images 技能，把这篇大纲拆成 5 张 3:4 小红书卡片，风格选 sketch-notes 或 notion，第一张做成高点击稀疏留白封面」。
