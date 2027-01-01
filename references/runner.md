# Optional browser audit runner
Node 20+, npm and Chromium installation required. The runner is separate from target app, does not alter its dependencies, and needs the preview already running. Run only for authorized targets; local by default. Scripts are original package code.

From the matr1x-design skill's scripts directory (or a trusted local copy):
```bash
npm ci
npx playwright install chromium
npm test
npm run test:browser
npm run qa -- --url http://localhost:3000 --routes /,/settings --widths 320,390,768,1024,1440 --out ./ui-qa-results
```
On Linux, browser runtime dependencies may be needed; consult https://playwright.dev/docs/browsers. Use the included lockfile with `npm ci` for reproducibility. No install is automatic on skill loading.

Options: --height defaults to 900; --routes is comma-separated absolute same-origin paths; --widths is comma-separated CSS pixels; --allow-remote is opt-in and requires authorization. Output is a new run folder containing full-page PNGs and JSON; may contain sensitive data. Keep local and review before sharing. Default unauthenticated snapshots; for login or interactive states use existing project fixtures and Playwright tests rather than embedding credentials. Browser navigation is restricted to the target origin but page subresources may use network normally.
Exit: 0 no flagged findings (not full pass); 1 scan findings, page/route errors or root overflow; 2 tool/setup/input failure. Incomplete axe rules need manual review. Root overflow threshold is 2px; intentionally scrollable regions and visual clipping require human/agent inspection. Screenshot, axe and page-error checks are not an interaction test. Extend with project-specific navigation, keyboard, error recovery and assertion-based flows. Do not use this generic runner for native SwiftUI controls or other non-web widgets.

Before relying on a newly installed or updated runner, exercise `npm run test:browser` on the target machine. It starts a loopback fixture and expects the clean page to exit 0 and the deliberately broken page to exit 1 with root overflow and an axe `button-name` violation. Check the generated PNGs and `report.json` in the printed evidence directory. Report the fixture width and scope separately from project acceptance: smoke-test success proves the runner can detect these issues, not that the project is responsive, accessible, or functionally correct. If a compatible installed Chromium is available, set QA_CHROMIUM_EXECUTABLE to its absolute executable path; compatibility is not guaranteed. No browser binary is distributed with this package.
