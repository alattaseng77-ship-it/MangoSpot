## 2025-01-24 - Optimized Tree Construction in include/function.php
**Learning:** Switched from a recursive O(N^2) approach to an iterative O(N) reference-based approach for building hierarchical trees from flat arrays. This resulted in a ~60x performance improvement for 2000 items. Using references in PHP allows for building deep structures in a single pass without the overhead of recursion and redundant array traversals.
**Action:** Use reference-based iterative patterns for building parent-child structures from flat datasets instead of recursion when performance is critical.
