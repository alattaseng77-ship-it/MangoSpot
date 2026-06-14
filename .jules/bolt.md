## 2026-06-14 - [Tree function optimization]
 **Learning:** Recursive implementations of tree-building functions often lead to O(N^2) complexity because they re-scan the source array at every level. An iterative approach using references can achieve O(N) complexity and significantly reduce execution time.
 **Action:** Prefer iterative reference-based tree construction for hierarchical data structures to avoid quadratic performance bottlenecks and potential stack overflow issues.
