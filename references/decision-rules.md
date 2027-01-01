# Design-system selection (package policy, not vendor rules)
Priority: explicit user constraints and accessibility/safety → platform conventions → existing product/library and brand → chosen primary system → supplementary principles → starter defaults. Resolve conflicts explicitly; don't replace working components just for stylistic consistency.

| Situation | Primary candidate | Supplemental guidance |
|---|---|---|
| Native iOS/iPadOS/macOS | Apple HIG | Fluent grouping for productivity, only as a principle |
| Android or adaptive multi-pane app | Material 3 | Apple safe-area concepts; no cross-platform token mixing |
| Windows / desktop productivity | Fluent 2 | Material pane behavior |
| Enterprise analytics | Carbon | Ant grid principles when needed |
| Collaboration/project management | Atlassian | Fluent responsive grouping |
| Complex administration/forms | Ant Design | Carbon spacing principles |
| Public marketing/e-commerce/editorial | Existing brand or original system | Relevant layout principles, not mandatory vendor styling |

If a project already uses one of these libraries, retain it unless incompatibility is demonstrated. Brand-neutral custom systems are legitimate. Choosing a reference does not require installing its component library, fonts, or icons. For supplemental guidance use concepts (grouping, reflow, safe areas), then translate to the primary token and component model. When exact values depend on version, inspect installed package or official docs.

Decision record:
- Context / user task / platform:
- Primary system and rationale:
- Supplemental source and non-conflicting concept:
- Source URL, status (live checked / dated summary / unavailable), version:
- Layout pattern, navigation changes and breakpoint rationale:
- Token ownership, exceptions, responsive/accessibility criteria:
