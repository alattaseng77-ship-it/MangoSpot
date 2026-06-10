## 2026-01-07 - [Optimized Database Parameter Preparation]
**Learning:** Found an extremely inefficient pattern in the `Connect` class where the `Update`, `Change`, and `Delete` methods were building a JSON string from the input array and then `json_decode`-ing it back into an array to pass to PDO's `execute()`. This added significant overhead (approx. 5x slower for preparation) and was brittle to special characters in data.

**Action:** Refactor database methods to pass data arrays directly to PDO's `execute()` and fix bugs where prepared parameters were being ignored. Always check for redundant data transformations in hot paths like database layers.
