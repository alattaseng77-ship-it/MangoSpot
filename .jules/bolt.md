## 2025-01-24 - [Algorithm & DB Logic Optimization]
**Learning:** The `Tree` function was implemented using a recursive O(N^2) approach, and database parameter handling in `Connect.php` used an extremely inefficient JSON-based "dance".
**Action:** Always check recursive functions for O(N^2) bottlenecks and verify if database parameters are being handled through unnecessary intermediate formats like JSON strings.
