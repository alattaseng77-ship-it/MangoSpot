# Palette's UX Journal

## 2026-06-11 - [Accessibility] Missing ARIA labels on icon-only buttons
**Learning:** The application extensively uses icon-only interactive elements (links and buttons) without descriptive text or ARIA labels, making them inaccessible to screen readers. Specifically, the `.refresh-tabel` links and `.check-eye` password toggles were found across almost all management pages.
**Action:** When working on management pages, ensure all icon-only buttons have an `aria-label`. Use `aria-label="Refresh table"` for `.refresh-tabel` and `aria-label="Show password"` for `.check-eye`.
