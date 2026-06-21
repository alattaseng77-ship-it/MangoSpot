## 2025-01-24 - Accessibility and Identifier Patterns

**Learning:** Icon-only interactive elements (links and buttons) across the repository frequently lack accessibility descriptors. Additionally, many HTML IDs (e.g., `#add-forgote`, `#form-forgote`) are tightly coupled with automated modal-hiding and validation logic in `dist/js/controls.js`.

**Action:**
- Always add `aria-label` attributes to icon-only buttons for screen readers.
- Add `title` attributes to provide visual tooltips for these same elements.
- When correcting typos in visible UI text, carefully check if the corresponding `id` or `href` is used in `dist/js/controls.js` or other scripts before renaming identifiers to avoid breaking application logic.
