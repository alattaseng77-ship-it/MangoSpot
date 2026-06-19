## 2025-05-14 - Optimized Recursive and O(N^2) Utility Functions
**Learning:** The `Tree` function was using a recursive O(N^2) approach to build hierarchical menus, causing significant latency for larger menu structures. Similarly, `array_group` used `in_array` inside a loop, resulting in unnecessary O(N^2) complexity.
**Action:** Replaced recursive `Tree` with an iterative O(N) implementation using references, and `array_group` with an O(N) hash-map lookup approach. These patterns should be applied to any data-transformation utilities handling potentially large datasets.
