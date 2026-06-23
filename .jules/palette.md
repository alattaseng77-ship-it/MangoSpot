## 2026-06-23 - Accessibility and Micro-UX Enhancements
**Learning:** Icon-only interactive elements (links/buttons) without labels are inaccessible to screen reader users and can be confusing for sighted users if their purpose is not immediately obvious. Additionally, UI text with typos (like 'Forgote') reduces professional trust.
**Action:** Always include `aria-label` and `title` for icon-only buttons. Synchronize ID updates in HTML with corresponding JavaScript logic to prevent breaking automated behaviors (like modal handling or validation).
