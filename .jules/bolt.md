## 2025-01-24 - [Optimized Tree construction]
**Learning:** The `Tree` function used for menu generation was O(N^2) due to recursion and full array scanning on each call. This significantly slowed down with larger datasets.
**Action:** Switched to an iterative O(N) approach using reference-based lookup, achieving ~70x speedup for 2000 items.
