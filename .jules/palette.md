## 2026-06-14 - Icon-only Accessibility Pattern
**Learning:** Multiple interactive components in this application (navigation toggles, refresh buttons, and password eye toggles) are implemented using only icons without text or ARIA labels, making them inaccessible to screen readers.
**Action:** Always check for `aria-label` attributes on `#navbar_toggle_btn`, `.refresh`, `.refresh-tabel`, and `.check-eye` elements when modifying or creating new templates.
