## 2025-05-14 - Initial UX/Accessibility Assessment
**Learning:** The application uses several icon-only interactive elements (links and buttons) that lack `aria-label` attributes, making them inaccessible to screen readers. Additionally, several visible typos ("Forgote", "Priod", "Charecter") degrade the professional feel and usability. Form labels sometimes lack matching IDs on inputs, breaking accessibility associations.
**Action:** Consistently add `aria-label` to icon-only buttons. Synchronize `label for` with `input id`. Fix visible typos in UI text and form placeholders.
