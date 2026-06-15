## 2025-01-24 - Accessibility for Icon-only Interactive Elements
**Learning:** Icon-only buttons (navigation toggles, refresh links, and password eyes) lack semantic context for screen readers. Standardizing ARIA labels across the application improves accessibility for users relying on assistive technologies.
**Action:** Always include `aria-label` attributes for icon-only interactive elements. Use descriptive labels like "Toggle navigation", "Refresh table", and "Show password".
