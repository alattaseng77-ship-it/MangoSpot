## 2025-05-14 - Icon-only Button Accessibility
**Learning:** Icon-only interactive elements (links and buttons) across the repository lack `aria-label` attributes, making them inaccessible to screen readers.
**Action:** Always add `aria-label` to icon-only buttons and provide a `title` for visual tooltips.

## 2025-05-14 - User Interface Typos
**Learning:** Visible typos like "Forgote", "Priod", and "Charecter" reduce the perceived quality and professionalism of the interface.
**Action:** Perform a thorough check for common typos in user-facing labels and placeholders.

## 2025-05-14 - ID Synchronization Risk
**Learning:** Renaming IDs that are coupled with automated JavaScript logic (like `dist/js/controls.js` handling `form-*` IDs) can break functionality if not synchronized across HTML and JS.
**Action:** When fixing typos in IDs, ensure all references in the DOM and scripts are updated simultaneously.
