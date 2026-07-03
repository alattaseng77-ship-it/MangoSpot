## 2025-05-14 - Icon-only Button Accessibility Pattern
**Learning:** Icon-only interactive elements (links and buttons) across the repository consistently lack `aria-label` and `title` attributes, making them inaccessible to screen readers and lacking visual tooltips.
**Action:** Always check for `.refresh`, `.refresh-tabel`, and toggle buttons in navigation for missing labels.

## 2025-05-14 - Form Label Association Debt
**Learning:** Several forms in the application have broken `<label for="...">` associations due to mismatched IDs or typos (e.g., `for="value"` vs `id="passwd"`).
**Action:** Audit form groups to ensure the `for` attribute strictly matches the input `id`, especially in complex modals.
