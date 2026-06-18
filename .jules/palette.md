## 2024-11-20 - Standardizing Icon-Only Button Accessibility
**Learning:** Icon-only interactive elements (links and buttons) across the repository consistently lack `aria-label` and `title` attributes, particularly for refresh and toggle actions. These elements are present in both static HTML templates and dynamic JavaScript-rendered rows (e.g., in DataTables).
**Action:** When adding or modifying icon-only buttons, always include `aria-label` for screen readers and `title` for visual tooltips. Ensure dynamic JS rendering logic also injects these attributes.
