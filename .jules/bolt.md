## 2026-06-23 - [Tree function optimization]
**Learning:** The original recursive Tree implementation had O(N^2) complexity because it scanned the entire elements array for every node to find its children. It also had a specific requirement to return an empty string ('') for the 'children' key when no children were found, rather than an empty array, which is critical for frontend parity.
**Action:** Use an iterative approach with a reference map for O(N) complexity while ensuring the 'children' initialization matches the expected frontend format.

## 2026-06-23 - [Connect class inefficiency]
**Learning:** The Connect class in include/connect.php uses a strange pattern of manually building JSON strings and then decoding them to create parameter arrays for PDO. This is inefficient and error-prone.
**Action:** In future optimizations, refactor these methods to use direct array mapping for PDO parameters.
