## 2025-05-15 - Optimized core algorithms and database operations
**Learning:** Found O(N^2) bottlenecks in tree construction and array grouping, and a redundant "JSON dance" in database methods. Iterative tree construction with references and hash map lookups for grouping provided ~50x+ speedups. Removing manual JSON serialization in PDO methods improved both speed and robustness against special characters.
**Action:** Always check for linear scans (`in_array`, recursive scans) in utility functions and avoid manual string-based data transformations when native array handling is available.
