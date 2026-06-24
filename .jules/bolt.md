## 2024-06-24 - [Optimized Tree construction and Connect class database operations]
**Learning:** Recursive tree construction with $O(N^2)$ complexity is a major bottleneck as data grows. Iterative approaches using references provide $O(N)$ performance and significant speedup (~36x for 5000 items).
**Action:** Always prefer iterative, reference-based tree building over recursion for hierarchical data.

**Learning:** Building PDO parameters by manually constructing JSON strings and then decoding them is not only inefficient but also fragile and prone to bugs (as seen in the `Change` method which was using the wrong array for execution).
**Action:** Use direct array mapping for PDO parameters to ensure efficiency and correctness.
