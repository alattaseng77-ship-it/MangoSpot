## 2026-01-08 - Optimized Recursive Tree Construction
**Learning:** The recursive `Tree` function in `include/function.php` had O(N^2) complexity, causing significant performance degradation as the menu or data size grew. For 2000 items, it took ~0.12s, which is unacceptable for a core utility.
**Action:** Replaced recursion with an iterative O(N) reference-based approach. This achieved a ~100x speedup and improved scalability. Always look for O(N^2) recursive patterns in data structure transformations.

## 2026-01-08 - Database Parameter Construction Efficiency
**Learning:** The `Update`, `Change`, and `Delete` methods in `include/connect.php` used an inefficient pattern of building a JSON string and decoding it to create PDO parameters. Benchmarking showed a ~5x speedup by using direct array mapping.
**Action:** Implementation was deferred to maintain PR focus on a single optimization, but this represents significant technical debt and a potential bug source (due to manual JSON escaping issues).
