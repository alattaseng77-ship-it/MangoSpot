## 2025-01-24 - Optimized Tree function from O(N^2) to O(N)
**Learning:** The `Tree` function in `include/function.php` was implemented recursively, iterating over the full input array for every node, leading to $O(N^2)$ complexity. This caused measurable slowdowns as the number of menu items or hierarchical data grew.
**Action:** Use an iterative approach with a reference-based lookup table to build trees in linear time ($O(N)$). Always check for recursive patterns in utility functions that process arrays.
