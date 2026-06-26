## 2025-01-24 - Accessibility and ID synchronization
**Learning:** Renaming HTML IDs (e.g., from `form-forgote` to `form-forgot`) for the sake of correctness must be done carefully in this codebase, as `dist/js/controls.js` uses prefix-based selectors (`form[id^=form-]`) and also relies on specific ID patterns for automated modal closing and toast notifications.
**Action:** When fixing typos in IDs, always perform a project-wide search to ensure all references (triggers, forms, and modals) are updated simultaneously to prevent regressions in automated UX logic.
