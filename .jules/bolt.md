## 2026-06-27 - [Database Parameter Handling Anti-pattern]
**Learning:** The codebase used a highly inefficient pattern for PDO parameter preparation: concatenating keys and values into a manual JSON string, then decoding it back into an array. This is not only slow due to string/JSON overhead but also brittle if values contain quotes.
**Action:** Always refactor database methods to use direct array mapping for PDO parameters to gain performance (~4.5x speedup) and improve reliability.

## 2026-06-27 - [Recursive Tree Anti-pattern]
**Learning:** Hierarchical data (like navigation menus) was processed using a recursive O(N^2) approach, which scales poorly as the number of elements grows.
**Action:** Use an iterative, reference-based O(N) approach for tree construction to achieve massive speedups (up to 100x for 2000 items) and prevent potential stack overflow on deep hierarchies.
