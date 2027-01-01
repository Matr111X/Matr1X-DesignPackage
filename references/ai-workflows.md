# Retrieval workflow
Prefer targeted source retrieval; keep an evidence log inside design notes. Local files are original paraphrases of reviewed layout/spacing guidance, not full official copies.

- Apple: https://developer.apple.com/design/human-interface-guidelines/layout.md (provided route, try then fallback HTML; raw route not independently confirmed).
- Ant: https://ant.design/llms.txt (index, documented by https://ant.design/docs/react/llms/); locate exact component or spec and load only that Markdown. Suggested layout route https://ant.design/docs/spec/layout.md not individually confirmed. Do not load llms-full by default.
- Carbon: https://www.carbondesignsystem.com/getting-started/carbon-mcp/overview and https://www.carbondesignsystem.com/getting-started/carbon-mcp/onboarding-and-setup reviewed. Official remote endpoint https://mcp.carbondesignsystem.com/mcp requires IBMid authentication. Use only if the user's Hermes profile already has an approved and working connection; discover its actual tools. No automatic config/credential changes. Hermes-specific compatibility and authentication are not verified; fallback to official web pages. Do not send project secrets to MCP.

If sources conflict, prefer the version matching the installed component library/platform. Cite page, version/date and which guidance is applied. Never claim the agent fetched a page it could not access.
