# date-picker

SAP UDEX date picker (`<udex-date-picker>`). Dispatches a `date-picker-change` event
(`detail: { from, to }`, `yyyy-mm-dd` or `null`) that bubbles to its section. An
`event-grid` in the same section listens to it and shows only the events whose dates
overlap the selection, combined with the `event-tabs` region filter.

The UDEX bundle (about 1 MB, built from `tools/udex` into
`scripts/vendor/udex/v<version>/`) loads only when the block nears the viewport, so
pages without this block don't load it. The weekly UDEX workflow updates
`UDEX_VERSION` in `date-picker.js` when it opens an update PR.

## Authoring (Document Authoring)

Model: `standalone` (key | value rows, all optional)

| Date Picker |                      |
| ----------- | -------------------- |
| Label       | Filter by event date |
| Selection   | range                |
| Min         | 2027-01-01           |
| Max         | 2027-12-31           |

- **Label**: visible field label (default `Date`).
- **Selection**: `single` (default) or `range`.
- **Min** / **Max**: earliest and latest selectable date, `yyyy-mm-dd`.

Place it in the same section as the `event-grid` it should filter.

## Supported variations

No variations.
