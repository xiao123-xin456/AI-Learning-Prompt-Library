# AI-Learning-Prompt-Library

<p align="center">
  <b>面向学生 & 编程学习者的高频 AI 提示词模板库</b><br>
  所有 Prompt 精选实用，支持 ChatGPT / Claude / Ollama 本地模型
</p>

<p align="center">
  <img src="https://img.shields.io/badge/分类-5-blueviolet" alt="分类">
  <img src="https://img.shields.io/badge/Prompt-30-brightgreen" alt="Prompt">
  <img src="https://img.shields.io/badge/离线可用-✅-orange" alt="离线">
  <img src="https://img.shields.io/badge/License-MIT-blue" alt="License">
</p>

---

## 这是什么？

一个专门为**编程学习者**整理的 AI Prompt 模板库。

区别于网上杂乱无章的通用提示词合集，本项目：

- **只聚焦学习场景** — 代码排错、源码解读、知识点讲解、项目构思、论文翻译（共 30 条）
- **每个模板都是完整工具** — 不是一句话咒语，而是包含使用场景、基础版、效果示例、变量版的四件套
- **智能搜索** — 支持多关键词空格分隔搜索、关键词标签匹配、搜索高亮、搜索建议
- **自定义模板** — 点击「+ 添加我的模板」创建个人专属 Prompt，保存在浏览器本地
- **每周自动更新** — 预置 60 条模板池，每周自动解锁 10 条新模板，无需手动更新
- **智能补充** — GitHub Actions 每月检查模板池余量，不足时自动提醒补充
- **开箱即用** — 复制粘贴就能发给任何 AI
- **可自由改造** — 变量版模板用 `{自定义参数}` 标记，按你需求随意修改

---

## 分类一览

| 分类 | 解决什么问题 | 模板数 |
|------|-------------|--------|
| 代码排错 | 报错看不懂、逻辑 Bug、环境配置、性能优化、Git冲突、单元测试 | 6 |
| 源码解读 | 别人代码看不懂、项目结构梳理、第三方库原理、设计模式、正则表达式 | 6 |
| 知识点讲解 | 概念抽象、易混淆、学习路线、算法讲解、面试速查、英文文档 | 6 |
| 项目构思 | 不知道做什么、技术选型、简历润色、选题分析、开源贡献、技术博客 | 6 |
| 论文翻译解读 | 英文论文读不懂、对比分析、图表解读、创新点评价、选题可行性 | 6 |

---

## 如何使用？

### 方式一：在线网页（推荐）

直接访问 GitHub Pages 在线页面，支持搜索、分类筛选、一键复制：

**👉 [点击打开在线版](https://你的用户名.github.io/AI-Learning-Prompt-Library/)**

> 首次使用需先部署 GitHub Pages，详见下方部署教程。

### 方式二：本地打开网页

不需要任何服务器，双击就能用：

```bash
# 1. 下载本仓库
git clone https://github.com/你的用户名/AI-Learning-Prompt-Library.git

# 2. 直接双击打开网页文件
# Windows: 双击 web/index.html
# macOS:   open web/index.html
# Linux:   xdg-open web/index.html
```

### 方式三：直接看 Markdown

所有 Prompt 内容也保存在 [Prompt-Library.md](Prompt-Library.md) 中，直接阅读或复制均可。

---

## 部署 GitHub Pages（零基础教程）

3 分钟让你的 Prompt 库变成一个在线网站，全世界都能访问。

### 第一步：创建 GitHub 仓库

1. 登录 [GitHub](https://github.com)
2. 点击右上角 **+** → **New repository**
3. 填写仓库名：`AI-Learning-Prompt-Library`
4. 选择 **Public**（公开）
5. 点击 **Create repository**

### 第二步：上传代码

**方式 A：网页直接上传（适合新手）**

1. 进入刚创建的仓库页面
2. 点击 **Add file** → **Upload files**
3. 把本项目的所有文件拖进去
4. 点击 **Commit changes**

**方式 B：Git 命令行上传**

```bash
cd AI-Learning-Prompt-Library
git init
git add .
git commit -m "init: AI Learning Prompt Library"
git branch -M main
git remote add origin https://github.com/你的用户名/AI-Learning-Prompt-Library.git
git push -u origin main
```

### 第三步：开启 GitHub Pages

1. 进入仓库页面 → 点击 **Settings**（设置）
2. 左侧菜单找到 **Pages**
3. **Source** 选择 `Deploy from a branch`
4. **Branch** 选择 `main`，文件夹选 `/web`
5. 点击 **Save**
6. 等待 1~2 分钟，页面上方会出现你的网站链接

格式为：`https://你的用户名.github.io/AI-Learning-Prompt-Library/`

---

## 本地开发

```bash
# 克隆仓库
git clone https://github.com/你的用户名/AI-Learning-Prompt-Library.git
cd AI-Learning-Prompt-Library

# 本地预览网页（任选一种）
# 方式1：直接双击 web/index.html
# 方式2：用 Python 起个本地服务
python -m http.server 8080
# 然后浏览器打开 http://localhost:8080/web/
```

---

## 项目结构

```
AI-Learning-Prompt-Library/
├── README.md               # 项目说明（本文件）
├── Prompt-Library.md       # 全部 Prompt 内容（Markdown 版）
├── .gitignore              # Git 忽略规则
├── web/
│   ├── index.html          # 带搜索和复制功能的网页
│   └── weekly-pool.js      # 每周更新模板池（60 条待上线模板）
└── .github/
    └── workflows/
        └── refill-pool.yml # GitHub Actions：每月检查模板池余量
```

---

## 贡献指南

欢迎提交 PR 来扩充 Prompt 模板库！

### 如何贡献

1. **Fork** 本仓库
2. 在 `Prompt-Library.md` 中对应分类下添加新模板（保持四件套格式）
3. 同步更新 `web/index.html` 中的 `PROMPT_DATA` 数据
4. 提交 PR，标题写清楚添加了什么

### 模板格式要求

每条 Prompt 必须包含以下 4 个部分：

```markdown
### X.X 标题

**使用场景：** 一句话说明

**基础版 Prompt：**
（可直接复制使用的完整提示词）

**效果示例：**
（AI 返回的参考样例）

**优化变量版：**
（带 {变量} 的可定制版本）
```

---

## 每周更新机制

本项目采用**前端日期驱动 + GitHub Actions 补充**的双重更新机制：

### 工作原理

1. **模板池**：`web/weekly-pool.js` 中预置 60 条高质量模板
2. **自动解锁**：前端根据当前日期，每周自动解锁 10 条新模板
3. **永久保留**：已解锁的模板保存在浏览器 localStorage，不会消失
4. **智能补充**：GitHub Actions 每月检查池余量，不足 20 条时自动创建 Issue 提醒

### 时间线

| 周数 | 解锁模板 | 累计 |
|------|---------|------|
| 第 1 周 | w1-1 ~ w1-10 | 10 条 |
| 第 2 周 | w2-1 ~ w2-10 | 20 条 |
| 第 3 周 | w3-1 ~ w3-10 | 30 条 |
| 第 4 周 | w4-1 ~ w4-10 | 40 条 |
| 第 5 周 | w5-1 ~ w5-10 | 50 条 |
| 第 6 周 | w6-1 ~ w6-10 | 60 条 |

### 补充模板

向模板池追加新模板只需编辑 `web/weekly-pool.js`，在 `WEEKLY_POOL` 数组末尾添加即可。

---

## 更新计划

- [ ] 补充更多细分场景模板（如算法刷题、面试准备、开源贡献）
- [ ] 添加英文版本 README 和 Prompt
- [ ] 支持 Prompt 模板在线编辑和导出
- [ ] 增加用户反馈和评分机制

---

## 开源协议

MIT License — 自由使用、修改、分发，注明出处即可。

---

## 致谢

感谢所有为编程教育贡献力量的开源社区。

> **一句话总结：** 把 AI 变成你最好的编程学习搭档，而不是替你写代码的拐杖。
