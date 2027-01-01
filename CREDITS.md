# Third-Party Notices & Attribution

Copyright and license information for every third-party component referenced,
paraphrased, or depended upon by **Matr1X-DesignPackage**. Where a standard
[SPDX](https://spdx.org/licenses/) identifier exists it is used; vendor terms
without an SPDX entry use a `LicenseRef-` identifier.

This file is the complete list: anything not named here is original to this
package and covered by the repository `LICENSE` (MIT).

## 1 · Design systems (paraphrased reference material)

The `references/` files named below are **original paraphrases** of each
vendor's published guidance — condensed for routing decisions, not copies of
the vendors' documentation, branding, fonts, icons, or code. Each file cites
its source URL and review date at the top. The paraphrases are **unmodified**
from their first publication in this package.

### In this repository (open source)

| File | System | Copyright | License (SPDX) | License text | Source |
|---|---|---|---|---|---|
| `references/ant-design.md` | Ant Design | Copyright (c) 2015-present Ant UED, https://xtech.antfin.com/ | MIT | https://opensource.org/licenses/MIT | https://ant.design/docs/spec/layout/ |
| `references/fluent-2.md` | Fluent 2 / Fluent UI | Copyright (c) Microsoft Corporation | MIT | https://opensource.org/licenses/MIT | https://fluent2.microsoft.design/layout |
| `references/carbon.md` | IBM Carbon | Copyright 2015 IBM Corp. | Apache-2.0 | https://www.apache.org/licenses/LICENSE-2.0 | https://www.carbondesignsystem.com/ |
| `references/material-3.md` | Material Design 3 | Copyright Google Inc. | Apache-2.0 | https://www.apache.org/licenses/LICENSE-2.0 | https://m3.material.io/ |

### Local-only (not in this repository)

The following two references paraphrase **non-open-source** guidance and are
**kept out of this public repository** for licensing reasons. They exist only
in the author's local skill copy
(`~/.hermes/skills/matr1x-design/references/`) and are excluded by
`scripts/sync.mjs` and `.gitignore`.

| File | System | Copyright | License (SPDX) | License text | Source |
|---|---|---|---|---|---|
| `references/atlassian.md` | Atlassian Design System | © Atlassian Pty Ltd | LicenseRef-Atlassian-Design-System | https://atlassian.design/license | https://atlassian.design/foundations/spacing/ |
| `references/apple-hig.md` | Apple Human Interface Guidelines | © Apple Inc. | LicenseRef-Apple-HIG (all rights reserved) | https://developer.apple.com/design/human-interface-guidelines/ | https://developer.apple.com/design/human-interface-guidelines/layout |

**Why local-only:** the *Atlassian Design System License Agreement*
(https://atlassian.design/license) authorizes use only for Add-Ons that
interoperate with Atlassian software, and it **prohibits modification,
derivative works, and redistribution**. Apple's Human Interface Guidelines and
trademarks remain © Apple Inc., all rights reserved, governed by Apple's site
terms. These two summaries are personal references, so they are not published.

## 2 · Runtime dependencies (npm)

Declared in `scripts/package.json`, installed via `npm install`. Their source
is **not committed** to this repository (`scripts/node_modules/` is
git-ignored), so the license texts are **not reproduced here**; each package
ships its own `LICENSE` (and `NOTICE`/`THIRD-PARTY-NOTICES` where applicable)
on install.

| Package | Version | Copyright | License (SPDX) | License text |
|---|---|---|---|---|
| `axe-core` | 4.14.1 | Copyright (c) Deque Systems, Inc. | MPL-2.0 | https://www.mozilla.org/MPL/2.0/ |
| `playwright` | 1.66.1 | Portions Copyright (c) Microsoft Corporation; Portions Copyright 2017 Google Inc. | Apache-2.0 | https://www.apache.org/licenses/LICENSE-2.0 |

## 3 · External skills (referenced, not bundled)

`references/routing.md` routes tasks to skills in the Hermes agent ecosystem
(Nous Research and the broader skill catalog). These are pointers only — this
package contains none of their content, and each remains the work of its
respective authors:

- **Native / Apple:** `swiftui-design`, `swiftui-ui-patterns`, `swiftui-expert`, `swiftui-pro`, `swiftui-view-refactor`, `swiftui-iphone-duo`, `liquid-glass`
- **Web / craft:** `frontend-design`, `design-taste-frontend`, `popular-web-designs`, `ui-ux-pro-max`, `sketch`, `claude-design`, `design-md`, `dogfood`
- **Taste sub-skills:** `taste-brand-mark`, `taste-data-picture`, `taste-illustrate`, `taste-image-direction`, `taste-mascot`, `taste-style-character`, `taste-style-index`, `taste-style-objects`, `taste-style-operations`, `taste-style-photographic`, `taste-style-print`, `taste-style-signal`, `taste-style-space`, `taste-style-type`, `taste-style-workspace`
- **Diagram / medium:** `architecture-diagram`, `concept-diagrams`, `excalidraw`, `p5js`
- **Project / platform:** `hermes-agent`, `matr1x-voice-lab`, `matr1x-livecaption`, `macos-appearance-theming`

## 4 · Original content

Everything not named above — the `SKILL.md` workflow, `references/routing.md`
and the routing/decision/QA/implementation references, `templates/`, the
neutral starter tokens in `assets/`, and the QA scripts in `scripts/*.mjs` —
is original to this package and covered by the repository `LICENSE` (MIT).

If you fork this package, keep this attribution intact.
