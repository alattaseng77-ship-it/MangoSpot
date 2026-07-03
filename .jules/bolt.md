## 2025-05-14 - Optimized Tree Construction O(N^2) to O(N)
**Learning:** The recursive `Tree` implementation was a major bottleneck (O(N^2)) as it scanned the entire dataset for every node. An iterative approach using a lookup table and PHP references (`&`) allows building the tree in a single pass (O(N)).
**Action:** Use lookup tables and references for tree structures instead of recursion when performance is critical.
