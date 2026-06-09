## 2025-05-15 - [Redundant JSON Encoding/Decoding in DB methods]
**Learning:** Found a pattern in `include/connect.php` where associative arrays were manually converted to JSON strings and then immediately `json_decode`'d back to arrays before being passed to `PDOStatement::execute()`. This added unnecessary overhead and was brittle (broke on double quotes in values).
**Action:** Always check if intermediate data transformations (like JSON encoding) are actually necessary, especially when using standard libraries like PDO that already handle the data types correctly.
