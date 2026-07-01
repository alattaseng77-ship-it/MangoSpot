## 2025-05-15 - [Iterative Tree Construction]
**Learning:** Recursive tree construction in PHP using O(N^2) search is a significant bottleneck. Switching to an iterative O(N) approach using references provides a ~30x-70x speedup for datasets of ~1000-2000 items.
**Action:** Always prefer reference-based iterative tree building over recursion for hierarchical data structures.
