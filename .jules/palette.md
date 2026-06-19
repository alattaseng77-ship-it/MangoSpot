## 2025-01-24 - Accessibility for Icon-Only Elements
**Learning:** Icon-only interactive elements (links and buttons) across the repository lacked `aria-label` attributes for accessibility and `title` attributes for visual tooltips, making them difficult for screen reader users to identify and potentially confusing for sighted users.
**Action:** Always include both `aria-label` and `title` on icon-only buttons. For example, use `aria-label="Refresh table"` and `title="Refresh table"` for `.refresh-tabel` elements.
