## 2024-05-23 - Consistency in password visibility toggles
**Learning:** Providing password visibility toggles on authentication pages (login, forgot password) improves user confidence and reduces input errors, especially on mobile devices.
**Action:** Always implement the `.check-eye` pattern for password fields across all core authentication and management templates.

## 2024-05-23 - Coupling of IDs and automated logic
**Learning:** In this project, form IDs like `form-forgot` and modal IDs like `add-forgot` are often targeted by generic logic in `dist/js/controls.js`. Renaming them requires careful synchronization between HTML and JS to avoid breaking automated validation and submission.
**Action:** When refactoring IDs, always grep for their usage in `dist/js/` to ensure all references are updated.
