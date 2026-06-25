## 2025-05-14 - Decoupling Visible Text from Functional IDs
**Learning:** In this application, visible text typos (e.g., "Forgote") are often reflected in functional IDs and hrefs (e.g., id="form-forgote", href="#add-forgote") that are tightly coupled with the automated modal and validation logic in `dist/js/controls.js`.
**Action:** Always prioritize correcting visible labels while preserving the underlying legacy IDs to avoid breaking JavaScript triggers, unless a full synchronized refactor of the ID across all HTML and JS files is performed.

## 2025-05-14 - Accessibility for Actionable Icons
**Learning:** The dashboard and data tables rely heavily on icon-only interactive elements (e.g., .refresh, .refresh-tabel, and table action buttons). These elements lack text for screen readers and tooltips for visual clarity.
**Action:** Ensure all icon-only buttons and links have both `aria-label` for screen readers and `title` for visual tooltips to maintain accessibility and UX standards.
