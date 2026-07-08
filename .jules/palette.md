## 2024-05-24 - [Legacy ID Coordination]
**Learning:** Renaming functional IDs in HTML templates (e.g., changing `add-forgote` to `add-forgot`) without synchronized updates in associated JavaScript files (like `dist/js/controls.js`) breaks automated modal handling and form validation in this legacy-style architecture.
**Action:** Prioritize fixing visible text typos over functional ID renames. If an ID must be changed for accessibility, verify all jQuery selectors in `dist/js/` that might target it.
