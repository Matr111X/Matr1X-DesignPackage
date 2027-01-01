[English](README.md) · [简体中文](README.zh-CN.md)

# Matr1X Design Package

A design-system skill pack that keeps an agent's UI work consistent, correctly
routed, and verified — one entry point for websites, apps, and dashboards.

![version](https://img.shields.io/github/v/tag/Matr111X/Matr1X-DesignPackage?sort=semver&label=version)
![license](https://img.shields.io/github/license/Matr111X/Matr1X-DesignPackage)
![last-commit](https://img.shields.io/github/last-commit/Matr111X/Matr1X-DesignPackage)

**Highlights:** Intent-first routing · One primary design authority · Design → implement → verify · Self-contained web QA

## ✨ Features

- **Intent-first routing** — classify a UI task (new design / scoped fix / screenshot critique / QA) before touching code, so scope never drifts.
- **One primary design authority** — picks the right vendor system (Apple HIG, Material 3, Fluent 2, Carbon, Atlassian, Ant Design) per surface, and refuses to mix them.
- **Design → implement → verify** — every change flows through a design contract, scoped implementation, and a rendered-QA gate.
- **Self-contained web QA** — a local runner audits accessibility, responsive widths, and critical flows with axe-core + Playwright.
- **Neutral starter tokens** — CSS + JSON tokens explicitly marked as *not* vendor property.
- **Honest attribution** — a `CREDITS.md` separating original policy from paraphrased vendor guidance and open-source dependencies.

## 🧭 How it works

Every UI task is first classified by intent, then routed to a single design
authority, then carried through three stages — design → implement → verify:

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

## 📦 Installation

Requires [Hermes Agent](https://hermes-agent.nousresearch.com/docs). Install the skill into your profile:

```bash
cp -R Matr1X-DesignPackage ~/.hermes/skills/matr1x-design
```

> The repo ships without `scripts/node_modules/` — dependencies are declared
> in `scripts/package.json` and installed on demand.

## 🤖 Agent onboarding prompt

Paste this into Hermes on a new machine to install and configure the package:

```text
Install and configure my UI design-spec skill (Matr1X Design Package) on this machine. It becomes the single entry point for all UI work.

## Install

1. Clone the public repo into the skills dir (drop .git to avoid pollution):
   git clone https://github.com/Matr111X/Matr1X-DesignPackage /tmp/matr1x-design
   rsync -a --exclude='.git/' /tmp/matr1x-design/ ~/.hermes/skills/matr1x-design/
   rm -rf /tmp/matr1x-design

2. Install the QA runner deps (Node >= 20):
   cd ~/.hermes/skills/matr1x-design/scripts && npm install

3. Verify:
   npm test
   Both core.test.mjs and qa.test.mjs should pass.

## One thing to know

- Local-only files: references/atlassian.md and references/apple-hig.md are intentionally absent from the public repo (non-open-source licensing). Their absence after install is expected; copy them from the old machine's ~/.hermes/skills/matr1x-design/references/ only if needed, otherwise skip.

## Usage conventions (long-term)

- For any website / app / dashboard / frontend change or review, load only matr1x-design first (skill_view(name='matr1x-design')), route by its intent table, and do not preload other UI skills in the same batch.
- Pure backend tasks do not trigger this skill.

Report the verification result when done.
```

## 🚀 Quick Start

The QA runner audits a running site across widths and against axe-core rules:

```bash
cd scripts && npm install
node audit.mjs --url http://localhost:3000 --widths 320,390,768,1024,1440
```

Full runner reference: `references/runner.md`.

## 🗂️ Structure

```
SKILL.md                     # entry: intent routing table + workflow
references/                  # stage guidance + routing + QA + vendor summaries
templates/                   # design-contract, routing-policy, qa-report
assets/                      # neutral starter tokens (CSS + JSON)
scripts/                     # web QA runner + release automation
```

## 🔁 Versioning & Release

Versioned with semver, mirrored in `SKILL.md` frontmatter and
`scripts/package.json`. Iterate like this:

```bash
# 1. edit the live skill at ~/.hermes/skills/matr1x-design/
# 2. pull it into this repo (keeps README/LICENSE/.gitignore, skips node_modules)
node scripts/sync.mjs
# 3. review `git status`, then bump + tag + push in one step
node scripts/bump.mjs patch|minor|major
```

- `patch` — fixes and small edits
- `minor` — new references, templates, or features
- `major` — breaking restructure

## 🙏 Credits & Acknowledgments

This package layers original policy on top of third-party work. The full record
is in [`CREDITS.md`](CREDITS.md).

**Design systems paraphrased** (`references/`, each file cites its source):

| System | Copyright | License |
|---|---|---|
| Ant Design | © 2015-present Ant UED | MIT |
| Fluent 2 / Fluent UI | © Microsoft Corporation | MIT |
| IBM Carbon | © 2015 IBM Corp. | Apache-2.0 |
| Material Design 3 | © Google Inc. | Apache-2.0 |
| Atlassian Design System | © Atlassian Pty Ltd | ADS License · *local only* |
| Apple HIG | © Apple Inc. | All rights reserved · *local only* |

> Atlassian Design System and Apple HIG are non-open-source; their paraphrases
> are **not published** in this repository (kept in the author's local skill
> only). See `CREDITS.md` §1.

**Design skills routed to** (external, not bundled — © their respective authors
in the Hermes skill ecosystem): `swiftui-design`, `swiftui-ui-patterns`,
`swiftui-expert`, `swiftui-pro`, `swiftui-view-refactor`, `swiftui-iphone-duo`,
`liquid-glass`, `frontend-design`, `design-taste-frontend` (+ the 15 `taste-*`
sub-skills), `popular-web-designs`, `ui-ux-pro-max`, `sketch`, `claude-design`,
`design-md`, `dogfood`, `architecture-diagram`, `concept-diagrams`, `excalidraw`,
`p5js`.

**Runtime deps**: `axe-core` (Deque Systems, MPL-2.0), `playwright` (Microsoft,
Apache-2.0).

## 📄 License

Original content is MIT (`LICENSE`). Third-party paraphrases and dependencies
retain their own rights — see `CREDITS.md`.
