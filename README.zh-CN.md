[English](README.md) · [简体中文](README.zh-CN.md)

# Matr1X Design Package

一个设计系统 skill 包，让 agent 的 UI 工作保持一致、正确路由、并经过验证 —— 网站、App、Dashboard 的统一入口。

![version](https://img.shields.io/github/v/tag/Matr111X/Matr1X-DesignPackage?sort=semver&label=version)
![license](https://img.shields.io/github/license/Matr111X/Matr1X-DesignPackage)
![last-commit](https://img.shields.io/github/last-commit/Matr111X/Matr1X-DesignPackage)

**亮点：** 意图优先路由 · 单一设计权威 · 设计 → 实现 → 验证 · 自包含 Web QA

## ✨ 特性

- **意图优先路由** —— 动手写代码前先对 UI 任务分类（新设计 / 局部修复 / 截图点评 / QA），避免范围漂移。
- **单一设计权威** —— 按界面选对厂商体系（Apple HIG、Material 3、Fluent 2、Carbon、Atlassian、Ant Design），拒绝混搭。
- **设计 → 实现 → 验证** —— 每次改动都经过设计契约、限定范围的实现、渲染 QA 关卡。
- **自包含 Web QA** —— 本地 runner 用 axe-core + Playwright 检查无障碍、响应式宽度和关键流程。
- **中性起始 tokens** —— CSS + JSON tokens 明确标注为「非厂商专属」。
- **诚实的归属声明** —— `CREDITS.md` 区分原创策略、转述的厂商指南和开源依赖。

## 🧭 工作原理

每个 UI 任务先按意图分类，再路由到单一设计权威，然后走三个阶段 —— 设计 → 实现 → 验证：

```mermaid
%%{init: {"theme": "base", "themeVariables": {"fontSize": "14px", "lineColor": "#64748b", "fontFamily": "ui-sans-serif, system-ui, sans-serif"}}}%%
flowchart TD
    A["UI task"] --> B{"Classify intent"}

    B -->|"new design / redesign"| C["Design stage"]
    B -->|"scoped fix"| D["Implement stage"]
    B -->|"screenshot critique"| E["Critique only"]
    B -->|"rendered QA"| F["Verify stage"]
    B -->|"pure backend"| G["No UI workflow"]

    C --> H{"Route · pick one<br/>primary authority"}

    H --> I["Apple HIG"]
    H --> J["Material 3"]
    H --> K["Fluent 2"]
    H --> L["IBM Carbon"]
    H --> M["Atlassian · local only"]
    H --> N["Ant Design"]
    H --> O["Brand / original"]

    I & J & K & L & M & N & O --> P["Design contract"]

    P --> D
    D --> F
    F --> Q["QA report<br/>pass / fail / untested"]

    classDef entry fill:#1754a5,stroke:#1754a5,color:#ffffff,font-weight:bold;
    classDef stage fill:#eef4ff,stroke:#1754a5,color:#182230;
    classDef decision fill:#fff7e6,stroke:#b45309,color:#182230;
    classDef system fill:#f5f7fa,stroke:#64748b,color:#182230;
    classDef terminal fill:#fef2f2,stroke:#b91c1c,color:#182230;
    classDef result fill:#ecfdf5,stroke:#047857,color:#182230;

    class A entry;
    class B,H decision;
    class C,D,F stage;
    class I,J,K,L,M,N,O system;
    class E,G terminal;
    class P,Q result;
```

## 📦 安装

需要 [Hermes Agent](https://hermes-agent.nousresearch.com/docs)。把 skill 装到你的 profile：

```bash
cp -R Matr1X-DesignPackage ~/.hermes/skills/matr1x-design
```

> 仓库不带 `scripts/node_modules/` —— 依赖在 `scripts/package.json` 里声明，按需安装。

## 🤖 Agent 安装提示词

在新电脑上，把下面这段贴给 Hermes 来安装并配置本包：

```text
帮我在新电脑上安装并配置我的 UI 设计规范 skill（Matr1X Design Package），装好后它就是所有界面工作的统一入口。

## 安装步骤

1. 克隆公开仓库到 skills 目录（去掉 .git，避免污染）：
   git clone https://github.com/Matr111X/Matr1X-DesignPackage /tmp/matr1x-design
   rsync -a --exclude='.git/' /tmp/matr1x-design/ ~/.hermes/skills/matr1x-design/
   rm -rf /tmp/matr1x-design

2. 安装 QA runner 依赖（需要 Node >= 20）：
   cd ~/.hermes/skills/matr1x-design/scripts && npm install

3. 验证安装：
   npm test
   预期 core.test.mjs 和 qa.test.mjs 两个文件都通过。

## 一个必须知道的点

- local-only 文件：references/atlassian.md 和 references/apple-hig.md 是故意不进公开仓库的（非开源许可原因）。装完后它们缺失是正常的；这台电脑若需要，就从旧电脑的 ~/.hermes/skills/matr1x-design/references/ 手动拷过来，不需要就跳过，不影响使用。

## 使用约定（以后长期生效）

- 所有网站 / App / Dashboard / 前端界面改动或评审，第一步只加载 matr1x-design 这一个 skill（skill_view(name='matr1x-design')），按它的 intent 分类表路由到对应阶段，不要在同一批预载其他 UI skill。
- 纯后端任务不触发这个 skill。

装完把验证结果告诉我。
```

## 🚀 快速开始

QA runner 对一个运行中的站点做多宽度检查并跑 axe-core 规则：

```bash
cd scripts && npm install
node audit.mjs --url http://localhost:3000 --widths 320,390,768,1024,1440
```

完整 runner 参考：`references/runner.md`。

## 🗂️ 结构

```
SKILL.md                     # 入口：intent 路由表 + 工作流
references/                  # 阶段指引 + 路由 + QA + 厂商摘要
templates/                   # design-contract、routing-policy、qa-report
assets/                      # 中性起始 tokens（CSS + JSON）
scripts/                     # web QA runner + 发布自动化
```

## 🔁 版本与发布

按 semver 版本化，同步维护在 `SKILL.md` frontmatter 和 `scripts/package.json`。迭代流程：

```bash
# 1. 编辑 live skill（~/.hermes/skills/matr1x-design/）
# 2. 拉到本仓库（保留 README/LICENSE/.gitignore，跳过 node_modules）
node scripts/sync.mjs
# 3. 检查 `git status`，然后一步完成 bump + tag + push
node scripts/bump.mjs patch|minor|major
```

- `patch` — 修复和小改动
- `minor` — 新增 reference、模板或功能
- `major` — 破坏性重构

## 🙏 致谢与归属

本包在第三方成果之上叠加原创策略。完整记录见 [`CREDITS.md`](CREDITS.md)。

**转述的设计系统**（`references/`，每个文件都注明来源）：

| 体系 | 版权 | 许可 |
|---|---|---|
| Ant Design | © 2015-present Ant UED | MIT |
| Fluent 2 / Fluent UI | © Microsoft Corporation | MIT |
| IBM Carbon | © 2015 IBM Corp. | Apache-2.0 |
| Material Design 3 | © Google Inc. | Apache-2.0 |
| Atlassian Design System | © Atlassian Pty Ltd | ADS 许可 · *仅本地* |
| Apple HIG | © Apple Inc. | 保留所有权利 · *仅本地* |

> Atlassian Design System 和 Apple HIG 是非开源的；它们的转述 **不发布** 在本仓库（仅存在于作者的本地 skill）。见 `CREDITS.md` §1。

**路由到的设计 skill**（外部，不内置 —— © Hermes skill 生态各自作者）：`swiftui-design`、`swiftui-ui-patterns`、`swiftui-expert`、`swiftui-pro`、`swiftui-view-refactor`、`swiftui-iphone-duo`、`liquid-glass`、`frontend-design`、`design-taste-frontend`（含 15 个 `taste-*` 子技能）、`popular-web-designs`、`ui-ux-pro-max`、`sketch`、`claude-design`、`design-md`、`dogfood`、`architecture-diagram`、`concept-diagrams`、`excalidraw`、`p5js`。

**运行时依赖**：`axe-core`（Deque Systems，MPL-2.0）、`playwright`（Microsoft，Apache-2.0）。

## 📄 许可

原创内容采用 MIT（`LICENSE`）。第三方转述和依赖保留各自权利 —— 见 `CREDITS.md`。
