---
'@contentful/f36-icon': patch
---

Fix Phosphor-based icons being unmounted and remounted on every render. The `as` component passed to `Icon` was recreated on each render, so any re-render (for example a `Tooltip` opening on an `IconButton`) replaced the `<svg>` node. When that happened between mousedown and mouseup, the browser did not dispatch `click` and the first click was lost.
