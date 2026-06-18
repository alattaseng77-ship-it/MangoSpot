
## 2026-06-18 - Optimize Database Parameter Preparation
**Learning:** Manual JSON serialization for database parameters is not only slow but also brittle, causing failures when values contain double quotes. Passing associative arrays directly to PDO's `execute()` is significantly more efficient and robust.
**Action:** Always use native PDO parameter binding via associative arrays instead of manual string manipulation or intermediate serialization formats.
