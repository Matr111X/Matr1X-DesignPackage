---
name: matr1x-design
description: Use for UI work. Classify intent before loading resources.
version: 1.2.2
---

# Matr1X Design

The standalone entry for websites, apps, dashboards, and visible frontend changes. Do not invoke it for pure backend work. Read this entry alone before choosing guidance. All core stages live inside this skill; read a selected file with `skill_view(name="matr1x-design", file_path="references/…")`. Do not load full adjacent skills or reread a body just because the index matches. The project’s platform conventions, accessibility and explicitly approved design outrank generic guidance.

| Intent | First relevant resource | Stop condition |
|---|---|---|
| New UI / redesign | `references/design-stage.md`; use `references/routing.md` when the primary system is unclear | Design only stops at the preview. Implement after authorization, then review actual output. |
| Scoped UI fix | `references/implementation.md`; preserve current design authority. A native specialist is optional, not required. | Verify only changed and adjacent behavior; do not turn it into a redesign. |
| Static screenshot critique | Use this entry and the supplied image; `references/design-stage.md` only if needed | No implementation, live QA, token generation, or writes. |
| Rendered QA, no implementation | `references/qa-protocol.md` plus `references/web-qa.md` or `references/native-qa.md` | Report findings; do not fix without authorization. |
| Pure backend | No UI resources | Do not keep following the UI workflow after the user changes scope. |

## 1 · Design
- Inspect the current surface, brand, stack, user task, window range, state and existing tokens. Pick one primary authority per independently designed surface; never mix component systems. Use `templates/design-contract.md` proportional to scope. The six bundled system references and starter tokens require no other Skill.
- If the user is discussing a proposal, show a preview and wait for permission to implement. An explicit request to implement authorizes its scope, not deployment, publishing or unrelated edits.

## 2 · Implement
- Read `references/implementation.md`. Before editing existing UI, capture a matched baseline if available and name the behaviors that must stay unchanged. Work in the project’s framework and use existing components, tokens and dependency manager. For native work use actual native components rather than a web mock.
- For iterative card polish, name the exact target before editing: page gutters, gaps between cards, card padding, and hover/selection bounds are separate. Default to the component already under discussion, not the page wrapper. When asked to widen a highlight without shifting aligned text, expand its bounds and compensate with equal inner padding; keep adjacent actions as separate hit targets with their own hover highlights and tooltips.
- When the user wants all information visible, improve hierarchy and spacing before hiding metadata behind hover. Reserve tooltips for action hints, not as the only way to read dates or amounts. In the model center, use the same in-app tooltip for currency switching and recharge: show it just below and to the right of the pointer, follow pointer movement across the full action area, and keep it from intercepting clicks. Name the destination currency, not the current one. Keep OpenAI API recharge on its own balance-row hit target rather than inheriting the currency action. Provide a stable anchor for keyboard focus. Verify hovering over text and blank padding, moving between adjacent targets, and clicking to switch currency; syntax checks cannot establish tooltip placement. When aligning across cards, identify the specific reference text line and keep the change scoped to cards that share a row.
- Optional specialists in `references/routing.md` are supplements, not dependencies. Consult only one when a concrete gap warrants it, after choosing a stage. Missing optional specialists do not block the core workflow. Use `references/conflicts.md` for actual conflicts.

## 3 · Verify
- After an interface change, inspect actual rendered screenshots, layouts at relevant sizes and adjacent breakpoints, critical workflows and applicable accessibility. Read `references/qa-protocol.md` and the platform QA checklist. Use the project's tests first; the self-contained Web QA scripts are explained in `references/runner.md`. They never replace native QA or a functional acceptance test.
- Fix in-scope issues and retest them. Use matched before/after conditions for edits. Report pass / fail / not tested with `templates/qa-report.md`; unresolved P0/P1 or untested critical checks block a ready claim. On login or human verification, stop for the user. Avoid screenshots containing secrets.
- For follow-up scope changes, reclassify intent without rereading the entry if already loaded. Respect explicit user requests for named optional Skills when applicable.
