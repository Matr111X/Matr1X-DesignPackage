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

## 📦 Installation

Requires [Hermes Agent](https://hermes-agent.nousresearch.com/docs). Install the skill into your profile:

```bash
cp -R Matr1X-DesignPackage ~/.hermes/skills/matr1x-design
```

> The repo ships without `scripts/node_modules/` — dependencies are declared
> in `scripts/package.json` and installed on demand.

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

## 📄 License & Acknowledgments

Original content is MIT (`LICENSE`). Third-party design-system paraphrases and
runtime dependencies retain their own rights — see `CREDITS.md` for the full
attribution.
