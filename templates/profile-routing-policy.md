# Proposed startup rule · isolated test first

This file is an inert template. `install.py` does not apply it to memories, preferences, or configuration. To test, put only the policy below in the isolated profile's startup instructions (e.g. its `SOUL.md`), not in a test prompt. Do not preload the candidate or automatically load any specialist. For an eventual approved rollout, replace the old overlapping UI routing preference rather than appending a second one. Preserve unrelated profile instructions.

## Policy to copy

For work that may change or review a visible website, app, dashboard, or frontend UI, first call `skill_view` for `matr1x-design` **by itself**. Do not dispatch another UI Skill in that first tool batch. Read its result, pick the intent and platform, then load only the next Skill the chosen stage needs. A matching description makes a Skill a candidate, not a reason to load the whole family. When a downstream Skill mentions another stage or an optional sibling, follow the entry’s stage order rather than loading those Skills immediately. Do not reload a body already read in the session unless the task needs a changed version. A pure backend task does not load any UI Skill. A screenshot-only aesthetic critique does not load implementation or visual QA. User authorization, explicit requests for named Skills, and platform accessibility still take precedence. Do not change production files when the user is only reviewing or discussing a proposal.

## Rollout boundary

This is prompt-based routing, not an enforced tool restriction. Confirm it is actually present in the isolated launch context; then score real tool events rather than assuming it works. If the host has a higher-priority rule requiring all matching Skills up front, record the conflict instead of editing host-level rules or disabling Skills without permission.
