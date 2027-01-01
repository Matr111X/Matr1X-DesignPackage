# Routing · pick one primary authority

Explicit requirements and non-negotiable accessibility/safety → approved project system and applicable platform conventions → one selected primary authority → compatible secondary guidance → generic starter defaults. An existing system is not permission to break native conventions or accessibility. Record genuine conflicts instead of guessing.

| Project / task | Primary if project has none | Specialist only when needed |
|---|---|---|
| Native iOS, iPadOS, macOS | Apple HIG | `swiftui-design` for direction; `swiftui-ui-patterns` for platform-appropriate components; `swiftui-expert` for implementation; `swiftui-pro` for review; `swiftui-view-refactor` for scoped decomposition; `swiftui-iphone-duo` only for adaptive/foldable targets; `liquid-glass` for platform material work |
| Android-native | Material 3 | Project Compose/framework guidance; window classes matched to available space, not model names |
| Windows-native productivity | Fluent 2 | Existing Windows stack and platform controls |
| Enterprise analytics / operations Dashboard | Carbon when data density and enterprise tasks justify it | Taste data-picture/operations/workspace for specific composition or task design |
| Collaboration workflows | Atlassian when it fits team workflows | Workspace and recovery patterns from project or Taste |
| Form-heavy administration | Ant Design when the project needs dense forms and tables | Existing form primitives first |
| Marketing site, storefront, portfolio, editorial | Brand or original system; no forced vendor foundation | `frontend-design` for aesthetic critique; `design-taste-frontend` for full-site craft; `popular-web-designs` for research only |
| Cross-platform product | Existing shared system for brand; platform-native behavior per target | For a new project choose one shared system suited to the product; document platform-specific exceptions, not a hybrid token library |

## Close calls

1. **Classify the surface being changed before classifying the product.** In a native macOS app with an embedded Web Dashboard, follow Apple HIG for window, menus, and native controls; use the existing web product system for content inside the web view. Define the seam (focus, appearance, sizing, navigation); two surfaces retain their own authority, not a mixed component library in either surface.
2. **Existing Ant Design operations Dashboard:** keep Ant Design and its theme if coherent. Carbon may inform a specific analytics layout concept; do not import its components, type or tokens just because the page is a Dashboard.
3. **Brand marketing site and admin console in one repo:** shared approved brand tokens where the project already shares them; route layout and interaction by surface. A marketing page does not acquire enterprise tables and an admin action does not acquire a marketing hero.
4. **One SwiftUI label wraps incorrectly:** retain native behavior and project tokens, fix the affected view, verify long text, narrow/wide window and focus regressions. Do not open a full redesign or load a gallery of styles.

**Intent routing:** two or more quick options → `sketch`; single isolated HTML concept → `claude-design`; repository implementation → `references/implementation.md`; concrete typography/palette/UX lookup → `ui-ux-pro-max`; formal token spec requested → `design-md`; exploratory web testing → `dogfood`; systematic rendered QA → the bundled QA references. Use only the relevant Taste child for brand mark, photos, illustration, charts, typography or a specific style, not their whole catalog. Use diagrams/p5js only when the interface actually needs the medium. Browser work: isolated browser and local fixtures first; project tools before adding a runner. Passwords/identity and human checks are always the user’s action.

**Matr1X routing:** for Hub, consult `hermes-agent` → `references/desktop-plugins.md`; for Voice Lab use `matr1x-voice-lab`; for LiveCaption use `matr1x-livecaption`; for approved marks consult project files and `taste-brand-mark` only if needed. Keep app branding and system-level appearance distinct; `macos-appearance-theming` is for system appearance, not app theme. Compare authoritative design decisions with current code when notes are ambiguous; do not resolve an unstated brand decision by mixing competing versions.
