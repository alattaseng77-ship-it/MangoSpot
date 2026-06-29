
## 2025-05-15 - Icon-only button accessibility and typo consistency
**Learning:** Icon-only interactive elements (links and buttons) for navigation toggles and dashboard actions frequently lack ARIA labels in this codebase, creating accessibility barriers. Additionally, minor typos in UI labels (e.g., "Priod", "Forgote") can be systemic and should be corrected alongside a11y improvements to maintain professional polish.
**Action:** Always check common structural elements like #navbar_toggle_btn and .refresh links for aria-label attributes. Ensure synchronized updates to IDs and their triggers when fixing typos in form-related elements (e.g., #form-forgot).
