## 2026-06-29 - Tree function optimization
**Learning:** Recursive tree construction from a flat array using O(N^2) logic is a major bottleneck as the number of items grows. An iterative O(N) approach using a reference-based lookup map provides a ~70x speedup for 2000 items while maintaining functional parity.
**Action:** Always prefer iterative map-based approaches for building tree structures from flat relational data.
