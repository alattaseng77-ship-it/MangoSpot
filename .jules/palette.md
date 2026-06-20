## 2025-05-10 - Improving accessibility for icon-only interactive elements
**Learning:** Icon-only interactive elements like "Refresh" buttons and "Navbar Toggles" are common in the dashboard but provide no context for screen readers. Adding both `aria-label` for screen readers and `title` for visual tooltips ensures a consistent and accessible experience for all users.
**Action:** Always check for icon-only buttons (often containing only `<i class="..."></i>`) and ensure they have descriptive `aria-label` and `title` attributes.
