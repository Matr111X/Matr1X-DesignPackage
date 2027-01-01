# Evidence-based quality gate (package policy)
1. Function: critical tasks, errors/recovery, real state changes with safe fixtures.
2. Visual: coherent alignment, spacing, hierarchy, reading order, no unintended overlap/clipping or blank areas; inspect screenshots rather than guessing.
3. Responsive: test narrowest/widest and transition points; viewport overflow, zoom and text scaling; avoid losing primary actions.
4. Accessibility: target WCAG 2.2 AA for web where applicable; axe plus manual keyboard, focus visibility/order, screen reader labels/announcements, contrast, semantics, accessible target sizes and reduced motion. Official standard: https://www.w3.org/TR/WCAG22/ (consult when evaluating exact criteria).
5. States: loading, empty, error, success, disabled, permission, long localized text as relevant.
6. Result: P0 critical blocked flow/data risk; P1 major usability/accessibility or layout defect; P2 minor issue. Any unresolved P0/P1 blocks "ready". P2 can be disclosed and prioritized. Use issue log rather than subjective scoring.

Evidence record: route/state | viewport | screenshot/test | expected | observed | severity | fix | retest result. Mark not tested distinctly. Use native tools for native screens; browser tests only cover web content.
