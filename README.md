# Matr1X-DesignPackage

A standalone design-system skill pack for websites, apps, dashboards, and
visible frontend changes. It classifies the intent of a UI task, routes to the
correct design authority, and enforces a design → implement → verify workflow.

The pack is a single Hermes skill (`matr1x-design`) plus its supporting
references, templates, and a self-contained web-QA runner.

## Structure

```
SKILL.md                     # entry: intent routing table + workflow
references/                  # stage guidance + routing + QA + vendor summaries
  routing.md                 # pick one primary design authority per surface
  design-stage.md            # design → contract workflow
  implementation.md          # scoped implementation rules
  qa-protocol.md             # verify stage
  web-qa.md / native-qa.md   # platform QA checklists
  runner.md                  # self-contained web QA scripts
  ant-design.md ...          # paraphrased vendor summaries (see CREDITS)
templates/                   # design-contract, routing-policy, qa-report
assets/                      # neutral starter tokens (CSS + JSON)
scripts/                     # web QA runner (axe-core + playwright)
```

## Usage

This is an Agent Skill. Install it into your Hermes profile's `skills/`
directory and invoke it for UI work. The QA runner:

```bash
cd scripts && npm install
node audit.mjs --url http://localhost:3000 [--routes /,/settings] [--widths 320,390,768,1024,1440]
```

## Attribution

This package layers original policy on top of third-party design systems and
open-source dependencies. It is **not** a single author's work — read
[`CREDITS.md`](CREDITS.md) for the full record of what is original, what is
paraphrased from whom, and what is referenced but not included.

## License

Original content: MIT (see [`LICENSE`](LICENSE)). Third-party paraphrases and
dependencies retain their own rights — see `CREDITS.md`.
