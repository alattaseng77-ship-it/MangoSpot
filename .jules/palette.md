## 2025-01-24 - Accessibility and Copy Improvements

**Learning:** Micro-UX improvements like correcting typos ("Forgote" -> "Forgot") and adding ARIA labels to icon-only buttons significantly improve the professionalism and accessibility of the interface. In this codebase, many interactive elements (sidebar toggles, refresh buttons, table actions) lacked descriptive labels for screen readers.

**Action:** Always check for `aria-label` and `title` on icon-only buttons and links. Ensure visible UI text is free of typos in both templates and dynamically generated content in JS.

## 2025-01-24 - ID Coupling in `controls.js`

**Learning:** This application uses automated form handling in `dist/js/controls.js` based on ID prefixes (e.g., `form-`). Renaming these IDs to fix typos (like `form-forgote` to `form-forgot`) is safe *only* if all coupled elements (like the trigger link `href="#add-forgot"`) are updated simultaneously, as the JS logic dynamically constructs modal and form selectors.

**Action:** Before renaming IDs, grep the codebase for partial matches (e.g., just the ID suffix) to identify automated JS logic that might be dynamically constructing the full ID.
