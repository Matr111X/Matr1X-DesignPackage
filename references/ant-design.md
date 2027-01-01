# Ant Design — layout
Official sources reviewed 2027-01-01:
- https://ant.design/docs/spec/layout/
- https://ant.design/components/grid/
- https://ant.design/docs/react/llms/
Additional supplied endpoints: https://ant.design/docs/spec/layout-cn/ and https://ant.design/docs/spec/layout.md (exact endpoint not individually verified).

## Official guidance, paraphrased
- The design grid uses an 8-unit rhythm and 24 proportional columns.
- Gutter is held constant within a given responsive range while column widths adapt.
- Row/Col implementation uses a 24-span model; overflowing rows wrap.

## Package application
For a large admin screen, choose deliberate content spans and gutters, not 24 individual visible columns. Stack form fields and summaries when width no longer fits; allow dense tables to scroll inside a labeled region instead of creating whole-page overflow. Use installed Ant theme and Layout/Grid components when appropriate. Check component-specific docs for actual breakpoints and APIs.
