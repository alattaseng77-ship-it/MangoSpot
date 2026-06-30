## 2026-06-30 - Automated ID coupling in controls.js
**Learning:** The project uses automated jQuery logic in `dist/js/controls.js` that couples `form-*` IDs with `add-*` modal IDs. Renaming one without the other breaks automated modal closing and UI feedback headings (which use `ucword(id)`).
**Action:** When renaming forms or modals, always ensure the `form-` and `add-` prefixes are preserved and the suffixes match perfectly to maintain compatibility with `controls.js`.
