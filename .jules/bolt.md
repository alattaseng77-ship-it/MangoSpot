## 2025-01-24 - [Optimized database preparation]
**Learning:** Manual JSON string construction followed by `json_decode` to create PDO parameter arrays is an anti-pattern that causes unnecessary CPU overhead and is fragile against special characters (like quotes).
**Action:** Always prefer direct array mapping when preparing parameters for database queries to ensure both speed and robustness.
