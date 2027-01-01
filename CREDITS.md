# Credits & Attribution

This repository (`Matr1X-DesignPackage`) is a design-system skill pack. Its content is **not** a single author's work — it layers original policy on top of third-party design systems and open-source dependencies. This file records exactly what is original, what is paraphrased from whom, and what is referenced but not included.

## 1 · Original content (© Matr1X)

Written for this package and covered by the repository `LICENSE` (MIT):

- `SKILL.md` — workflow and stage definitions
- `references/routing.md`, `references/decision-rules.md`, `references/design-stage.md`
- `references/implementation.md`, `references/conflicts.md`, `references/trigger-acceptance.md`
- `references/layout-patterns.md`, `references/tokens.md`, `references/ai-workflows.md`
- `references/qa-protocol.md`, `references/web-qa.md`, `references/native-qa.md`, `references/runner.md`
- `templates/design-contract.md`, `templates/profile-routing-policy.md`, `templates/qa-report.md`
- `assets/tokens.css`, `assets/tokens.json` (explicitly marked *"Original neutral starter, not official vendor tokens"*)
- `scripts/*.mjs` (the QA runner itself — but see §3 for its runtime dependencies)

## 2 · Paraphrased third-party design systems

The files below contain **paraphrased summaries** of each vendor's official guidance, written as reference material for routing decisions. They are **not** copies of the official documentation, and none of the vendors' branding, fonts, icons, or code is reproduced here. Each file cites its source URL and review date at the top.

| File | Source | Copyright / license |
|---|---|---|
| `references/ant-design.md` | [Ant Design](https://ant.design/) — layout | © 2015-present Ant UED · MIT |
| `references/fluent-2.md` | [Fluent 2 / Fluent UI](https://fluent2.microsoft.design/) — layout | © Microsoft Corporation · MIT |
| `references/carbon.md` | [IBM Carbon](https://www.carbondesignsystem.com/) — spacing | © IBM Corp. · Apache-2.0 (trademarks excluded) |
| `references/material-3.md` | [Material Design 3](https://m3.material.io/) — canonical layouts | © Google · Apache-2.0 (components) |
| `references/atlassian.md` | [Atlassian Design System](https://atlassian.design/) — spacing | © Atlassian Pty Ltd · limited, non-exclusive license (not open source) |
| `references/apple-hig.md` | [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/layout) — layout | © Apple Inc. · all rights reserved (not open source) |

> **Note on Atlassian and Apple:** these two are **not** open source. Their guidance is summarized here only as a personal design reference. If you reuse or republish this package in a product, review the upstream terms — Atlassian's design license carries an attribution requirement, and Apple's HIG and trademarks remain Apple's property.

## 3 · Runtime dependencies (not bundled in this repo)

The QA scripts import these npm packages. They are declared in `scripts/package.json` and installed via `npm install`; their source is **not** committed to this repository (`scripts/node_modules/` is git-ignored), and each package ships its own license.

| Package | Version | Author | License |
|---|---|---|---|
| `axe-core` | 4.14.1 | [Deque Systems](https://github.com/dequelabs/axe-core) | MPL-2.0 |
| `playwright` | 1.66.1 | [Microsoft](https://github.com/microsoft/playwright) | Apache-2.0 |

## 4 · External Hermes skills (referenced, not included)

`references/routing.md` routes certain tasks to skills that live in the Hermes agent ecosystem (Nous Research and the broader skill catalog). These are **pointers, not bundled content** — this package contains none of their text, and they remain the work of their respective authors:

- **Native / Apple:** `swiftui-design`, `swiftui-ui-patterns`, `swiftui-expert`, `swiftui-pro`, `swiftui-view-refactor`, `swiftui-iphone-duo`, `liquid-glass`
- **Web / craft:** `frontend-design`, `design-taste-frontend`, `popular-web-designs`, `ui-ux-pro-max`, `sketch`, `claude-design`, `design-md`, `dogfood`
- **Taste sub-skills:** `taste-brand-mark`, `taste-data-picture`, `taste-illustrate`, `taste-image-direction`, `taste-mascot`, `taste-style-character`, `taste-style-index`, `taste-style-objects`, `taste-style-operations`, `taste-style-photographic`, `taste-style-print`, `taste-style-signal`, `taste-style-space`, `taste-style-type`, `taste-style-workspace`
- **Diagram / medium:** `architecture-diagram`, `concept-diagrams`, `excalidraw`, `p5js`
- **Project / platform:** `hermes-agent`, `matr1x-voice-lab`, `matr1x-livecaption`, `macos-appearance-theming`

If you fork this package, keep this attribution intact.
