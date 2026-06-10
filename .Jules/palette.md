## 2025-05-14 - Icon-only Interactive Element Accessibility
**Learning:** Icon-only interactive elements (links and buttons) without text labels are inaccessible to screen reader users and provide poor UX for those relying on assistive technology.
**Action:** Always add `aria-label` attributes to icon-only buttons or links, such as refresh buttons and password visibility toggles, using descriptive labels like "Refresh table" or "Show password".

## 2025-05-14 - Typo Fixes vs. Functional IDs
**Learning:** Renaming functional IDs (like those used in modals and forms) to fix typos can break associated JavaScript or CSS selectors if they aren't also updated.
**Action:** When fixing typos in visible text, evaluate if renaming corresponding IDs is necessary and safe. Prefer keeping IDs stable if their references are widespread or unclear, or ensure all references are updated simultaneously.
