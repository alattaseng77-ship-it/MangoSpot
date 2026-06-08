## 2025-05-14 - [Password Visibility Pattern]
**Learning:** This app uses a unique pattern for password visibility toggles where a checkbox with the classes `fa check-eye` is styled by custom CSS (`dist/css/style.css`) to appear as an icon (using `:before` and `:checked:before`). This pattern is used across multiple pages (`users.html`, `radius.html`, etc.).
**Action:** When implementing this pattern, ensure that accessibility is maintained by adding an `aria-label="Show password"` to the icon-only checkbox, as it is visually an icon but functionally a checkbox.
>>>>>>> REPLACE
