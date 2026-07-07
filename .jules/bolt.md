## 2025-05-15 - Tree construction optimization
**Learning:** The recursive Tree implementation in include/function.php used an O(N^2) approach by scanning the entire elements array for each parent-child relationship. This is a significant bottleneck as the number of menu items or hierarchical data grows.
**Action:** Replace recursive lookups with a single-pass iterative approach using a reference-based lookup table to achieve O(N) complexity.
