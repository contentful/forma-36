---
'@contentful/f36-modal': patch
---

DisplayModal: make `children` optional and only render the content and controls wrappers when `children` / `controls` are provided. Vertical spacing between Modal elements is no longer handled by individual components but by the containers flex gap property.
