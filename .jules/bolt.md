## 2025-05-14 - Optimized Database Parameter Preparation
**Learning:** Manual construction of JSON strings for database parameters is not only slow (causing ~2.6x to ~5.2x overhead) but also extremely brittle, as it fails if values contain characters that break JSON syntax (like double quotes).
**Action:** Always pass parameter arrays directly to PDO `execute()` instead of using interim serialization formats like JSON.
