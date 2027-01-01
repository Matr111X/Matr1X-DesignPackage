# Layout patterns (package recommendations)
| Pattern | Wide | Narrow |
|---|---|---|
| List-detail | Persistent list + selected item | One pane with clear back behavior; keep selection |
| Workbench | Main editor + inspector | Inspector via accessible drawer or dedicated view |
| Dashboard | Summary, primary chart, table | Prioritized metric list, stacked charts, scoped table scroll |
| Forms/calculators | Logical form groups, result next to input | Inputs then result; sticky action only if it doesn't hide content |
| Settings | Side navigation and content | Page navigation or grouped sections |
| Marketing | Editorial text/media composition | Readable single column; crop media intentionally |

Use content-driven breakpoints, not device labels. Define what changes and what must stay available. For grid/flex children use min-width:0 where appropriate, wrapping for long tokens, natural height for text, and meaningful alignment. Avoid absolute positioning for normal layout; overlay only with intentional stacking/focus. Check minimum supported width, breakpoint edges, zoom, keyboard, large text, RTL if supported; for native safe areas use native APIs. Use whitespace for hierarchy, not uniform gaps between everything.
