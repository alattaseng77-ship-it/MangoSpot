## 2025-05-14 - [Optimize Tree function to O(N)]
**Learning:** The `Tree` function used for building navigation menus was implemented recursively with O(N^2) complexity. By using a lookup table (hash map) and PHP references, it can be optimized to O(N). This is particularly important for large menu structures or deep trees.
**Action:** Always look for recursive tree-building patterns and consider if a reference-based iterative approach can achieve linear time complexity.
