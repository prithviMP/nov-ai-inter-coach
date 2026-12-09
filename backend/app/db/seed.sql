INSERT INTO questions (
  id, category, subtopic, difficulty, type, title, body_markdown,
  options, correct_option_id, explanation_markdown, hints, expected_concepts
) VALUES
(
  'dsa-arrays-easy-1', 'dsa', 'arrays', 'easy', 'mcq',
  'Two Sum Lookup Structure',
  'Which data structure gives the best average-case time for the classic Two Sum problem when you need O(n) overall?',
  '[{"id":"A","text":"Balanced BST only"},{"id":"B","text":"Hash map from value to index"},{"id":"C","text":"Min-heap of all values"},{"id":"D","text":"Doubly linked list of indices"}]',
  'B',
  'A hash map stores each value as you scan so complement lookups are O(1) average, giving an O(n) solution.',
  '["You need fast lookups for target - nums[i].","Sorting first usually costs O(n log n)."]',
  '["Hash Map","Two Sum"]'
),
(
  'dsa-arrays-easy-2', 'dsa', 'arrays', 'easy', 'mcq',
  'Kadane Reset Rule',
  'In Kadane''s algorithm for maximum subarray sum, when do you reset the running sum?',
  '[{"id":"A","text":"Whenever the current element is negative"},{"id":"B","text":"Whenever the running sum becomes negative"},{"id":"C","text":"After every even index"},{"id":"D","text":"Only at the end of the array"}]',
  'B',
  'A negative running sum cannot help any future contiguous subarray, so it is reset before continuing.',
  '["Think about whether carrying a negative prefix can ever help."]',
  '["Kadane","Maximum Subarray"]'
),
(
  'dsa-arrays-medium-1', 'dsa', 'arrays', 'medium', 'mcq',
  'Product Except Self Extra Space',
  'For Product of Array Except Self without division, what is the typical extra space if the output array does not count as extra?',
  '[{"id":"A","text":"O(n) for two auxiliary arrays only"},{"id":"B","text":"O(1) using prefix then suffix multiplications into the output"},{"id":"C","text":"O(n log n) for sorting"},{"id":"D","text":"O(n^2) for nested products"}]',
  'B',
  'One forward pass writes prefixes into the answer; a backward pass multiplies suffixes in place, using O(1) extra memory.',
  '["You can reuse the output array for prefixes."]',
  '["Prefix Products","In-place"]'
),
(
  'dsa-strings-easy-1', 'dsa', 'strings', 'easy', 'mcq',
  'Valid Anagram Check',
  'What is the simplest correct way to test if two lowercase strings are anagrams?',
  '[{"id":"A","text":"Compare string lengths only"},{"id":"B","text":"Compare character frequency counts"},{"id":"C","text":"Compare the first and last characters"},{"id":"D","text":"Hash the concatenation of both strings"}]',
  'B',
  'Anagrams have identical character frequencies; counting or sorting both strings verifies that.',
  '["Lengths must match, but that is not enough."]',
  '["Counting","Anagrams"]'
),
(
  'dsa-strings-medium-1', 'dsa', 'strings', 'medium', 'mcq',
  'Longest Unique Substring Tool',
  'Which technique best solves Longest Substring Without Repeating Characters in O(n)?',
  '[{"id":"A","text":"Divide and conquer on midpoints"},{"id":"B","text":"Sliding window with last-seen indices"},{"id":"C","text":"Dijkstra on characters"},{"id":"D","text":"Union-Find on pairs of letters"}]',
  'B',
  'A sliding window expands right and jumps the left pointer past duplicates tracked in a map.',
  '["Duplicates force the left boundary forward."]',
  '["Sliding Window","Hash Map"]'
),
(
  'dsa-graphs-medium-1', 'dsa', 'graphs', 'medium', 'mcq',
  'Number of Islands Traversal',
  'Counting islands in a binary grid is best described as counting what?',
  '[{"id":"A","text":"Strongly connected components in a DAG"},{"id":"B","text":"Connected components of land cells"},{"id":"C","text":"Minimum spanning trees"},{"id":"D","text":"Eulerian paths through water"}]',
  'B',
  'Each flood fill / DFS / BFS from an unvisited land cell marks one connected component (island).',
  '["Land cells connected 4-way form one island."]',
  '["DFS","Connected Components"]'
),
(
  'dsa-graphs-hard-1', 'dsa', 'graphs', 'hard', 'mcq',
  'Word Ladder Search',
  'Why is BFS preferred over DFS for Word Ladder length?',
  '[{"id":"A","text":"DFS always uses less memory"},{"id":"B","text":"BFS finds the shortest path in an unweighted graph"},{"id":"C","text":"DFS guarantees lexicographically smallest words"},{"id":"D","text":"BFS avoids hashing word lists"}]',
  'B',
  'Each transformation is an unweighted edge; BFS explores level by level and yields the shortest sequence length.',
  '["Model one-letter changes as edges of weight 1."]',
  '["BFS","Shortest Path"]'
),
(
  'dsa-dp-medium-1', 'dsa', 'dynamic-programming', 'medium', 'mcq',
  'LIS State Definition',
  'In the O(n^2) Longest Increasing Subsequence DP, what does dp[i] usually mean?',
  '[{"id":"A","text":"Length of the LIS ending at index i"},{"id":"B","text":"Total sum of the array up to i"},{"id":"C","text":"Index of the global maximum"},{"id":"D","text":"Number of inversions involving i"}]',
  'A',
  'Each index stores the best increasing subsequence that ends there; the answer is the max over all i.',
  '["Subsequences are not required to be contiguous."]',
  '["1D DP","LIS"]'
),
(
  'dsa-dp-medium-2', 'dsa', 'dynamic-programming', 'medium', 'mcq',
  'Coin Change Pattern',
  'Fewest coins to make an amount is an example of which DP pattern?',
  '[{"id":"A","text":"0/1 knapsack with unique items only"},{"id":"B","text":"Unbounded knapsack / coin change"},{"id":"C","text":"Longest common subsequence"},{"id":"D","text":"Matrix chain ordering"}]',
  'B',
  'Each coin can be reused, so transitions resemble unbounded knapsack over amounts.',
  '["Coins may be chosen more than once."]',
  '["Unbounded Knapsack","DP"]'
),
(
  'dsa-dp-hard-1', 'dsa', 'dynamic-programming', 'hard', 'mcq',
  'Edit Distance Recurrence',
  'If word1[i-1] == word2[j-1], the edit-distance DP usually takes which transition?',
  '[{"id":"A","text":"1 + dp[i-1][j-1]"},{"id":"B","text":"dp[i-1][j-1] with no extra cost"},{"id":"C","text":"Always insert a character"},{"id":"D","text":"Reset the whole row to zero"}]',
  'B',
  'Matching characters need no edit, so the distance equals the diagonal predecessor.',
  '["Equal characters do not need insert/delete/replace."]',
  '["Edit Distance","2D DP"]'
),
(
  'dsa-trees-medium-1', 'dsa', 'trees', 'medium', 'mcq',
  'Level Order Tool',
  'Binary tree level order traversal is typically implemented with which structure?',
  '[{"id":"A","text":"Stack only"},{"id":"B","text":"Queue for BFS"},{"id":"C","text":"Priority queue keyed by value"},{"id":"D","text":"Disjoint-set forest"}]',
  'B',
  'BFS with a queue processes nodes level by level from left to right.',
  '["Level size = current queue length."]',
  '["BFS","Trees"]'
),
(
  'lld-oop-easy-1', 'lld', 'oop', 'easy', 'mcq',
  'Encapsulation Goal',
  'What is the main goal of encapsulation in OOP design?',
  '[{"id":"A","text":"Hide internal state and expose a controlled interface"},{"id":"B","text":"Force every field to be public"},{"id":"C","text":"Eliminate all inheritance"},{"id":"D","text":"Guarantee O(1) method calls"}]',
  'A',
  'Encapsulation protects invariants by keeping state private and mediating changes through methods.',
  '["Think about what callers should not mutate directly."]',
  '["Encapsulation","OOP"]'
),
(
  'lld-oop-medium-1', 'lld', 'oop', 'medium', 'mcq',
  'Library Copy Modeling',
  'In a library system, why separate Book from BookCopy?',
  '[{"id":"A","text":"SQL cannot store strings otherwise"},{"id":"B","text":"Catalog metadata differs from physical borrowable instances"},{"id":"C","text":"Inheritance is illegal in domain models"},{"id":"D","text":"Copies cannot have due dates"}]',
  'B',
  'A title''s metadata is shared, while each physical copy has its own availability and loan history.',
  '["Many copies can share one ISBN/title record."]',
  '["Domain Modeling","Cardinality"]'
),
(
  'lld-design-patterns-medium-1', 'lld', 'design-patterns', 'medium', 'mcq',
  'Rate Limiter Pattern',
  'Which pattern best fits swapping token-bucket vs sliding-window algorithms behind one API?',
  '[{"id":"A","text":"Singleton only"},{"id":"B","text":"Strategy"},{"id":"C","text":"Flyweight for HTTP verbs"},{"id":"D","text":"Interpreter"}]',
  'B',
  'Strategy lets the limiter API stay stable while the limiting algorithm varies.',
  '["Clients should call allow(user) regardless of algorithm."]',
  '["Strategy","Rate Limiting"]'
),
(
  'lld-design-patterns-hard-1', 'lld', 'design-patterns', 'hard', 'mcq',
  'Notification Channel Extensibility',
  'To add SMS and push without rewriting the orchestrator, which approach is preferred?',
  '[{"id":"A","text":"Giant switch on channel inside every caller"},{"id":"B","text":"Channel adapters/strategies selected by the service"},{"id":"C","text":"Hard-code email only"},{"id":"D","text":"Store HTML in the database primary key"}]',
  'B',
  'Adapters or strategies isolate transport details so new channels plug in cleanly.',
  '["Open/closed principle favors extension points."]',
  '["Adapter","Strategy"]'
),
(
  'lld-concurrency-hard-1', 'lld', 'concurrency', 'hard', 'mcq',
  'LRU Concurrent Structure',
  'A classic O(1) LRU cache pairs which structures?',
  '[{"id":"A","text":"Array and binary search only"},{"id":"B","text":"Hash map plus doubly linked list"},{"id":"C","text":"Bloom filter plus stack"},{"id":"D","text":"Trie plus counting sort"}]',
  'B',
  'The map finds nodes in O(1); the list maintains recency order for O(1) moves and eviction.',
  '["Eviction needs the least-recent node quickly."]',
  '["LRU","Concurrency"]'
),
(
  'lld-concurrency-medium-1', 'lld', 'concurrency', 'medium', 'mcq',
  'Bounded Queue Waiting',
  'In a bounded blocking queue, producers should wait when?',
  '[{"id":"A","text":"The queue is empty"},{"id":"B","text":"The queue is full"},{"id":"C","text":"Any consumer exists"},{"id":"D","text":"The mutex is unlocked"}]',
  'B',
  'Producers block on a not-full condition until space is available; consumers wait when empty.',
  '["Capacity limits enqueue."]',
  '["Monitors","Condition Variables"]'
),
(
  'hld-caching-easy-1', 'hld', 'caching', 'easy', 'mcq',
  'Cache Miss Behavior',
  'In a read-through cache, what happens on a miss?',
  '[{"id":"A","text":"Return null forever"},{"id":"B","text":"Load from the source of truth, populate the cache, then return"},{"id":"C","text":"Delete the database row"},{"id":"D","text":"Promote a random key"}]',
  'B',
  'Read-through loads the backing store, fills the cache, and serves the value.',
  '["Misses should still return correct data."]',
  '["Caching","Read-Through"]'
),
(
  'hld-caching-medium-1', 'hld', 'caching', 'medium', 'mcq',
  'Distributed Cache Partitioning',
  'Which technique commonly partitions keys across cache nodes with minimal remapping on scale-out?',
  '[{"id":"A","text":"Consistent hashing"},{"id":"B","text":"Round-robin DNS only"},{"id":"C","text":"CRC of the hostname alone"},{"id":"D","text":"Storing all keys on one primary"}]',
  'A',
  'Consistent hashing spreads keys and limits key movement when nodes join or leave.',
  '["Avoid reshuffling the entire keyspace."]',
  '["Consistent Hashing","Caching"]'
),
(
  'hld-url-shortener-medium-1', 'hld', 'url-shortener', 'medium', 'mcq',
  'URL Shortener Hot Path',
  'Which operation dominates a URL shortener at scale?',
  '[{"id":"A","text":"Creating custom analytics schemas"},{"id":"B","text":"Redirect reads for existing short codes"},{"id":"C","text":"Recomputing every code nightly"},{"id":"D","text":"Video transcoding"}]',
  'B',
  'Redirects are the hot read path; create traffic is comparatively smaller.',
  '["Think read-heavy workloads."]',
  '["Caching","Read-heavy Systems"]'
),
(
  'hld-chat-hard-1', 'hld', 'chat-system', 'hard', 'mcq',
  'Chat Delivery Channel',
  'For online users in a chat system, which connection style is most appropriate?',
  '[{"id":"A","text":"One new HTTP request per received message only"},{"id":"B","text":"Persistent connections such as WebSockets"},{"id":"C","text":"SMTP relays"},{"id":"D","text":"FTP uploads"}]',
  'B',
  'Persistent bidirectional connections let the server push messages with low latency.',
  '["Servers need to push without client polling."]',
  '["WebSockets","Messaging"]'
),
(
  'hld-feed-hard-1', 'hld', 'news-feed', 'hard', 'mcq',
  'Celebrity Fan-out',
  'Why do news-feed designs often pull for celebrity accounts instead of push fan-out?',
  '[{"id":"A","text":"Celebrities never post"},{"id":"B","text":"Pushing one post to millions of timelines is too expensive"},{"id":"C","text":"Pull deletes older posts automatically"},{"id":"D","text":"Push cannot store media"}]',
  'B',
  'Fan-out-on-write for huge follower counts creates write amplification; hybrid pull avoids that.',
  '["Cost scales with follower count on push."]',
  '["Fan-out","News Feed"]'
),
(
  'hld-rate-limiter-medium-1', 'hld', 'rate-limiting', 'medium', 'mcq',
  'Distributed Rate Limit Goal',
  'A global API rate limiter primarily needs to enforce what?',
  '[{"id":"A","text":"Per-key quotas across regions without becoming a bottleneck"},{"id":"B","text":"Exactly-once email delivery"},{"id":"C","text":"Pixel-perfect UI rendering"},{"id":"D","text":"Offline map tiles"}]',
  'A',
  'The limiter must approximate or enforce quotas globally while staying fast at the edge.',
  '["Hot keys and multi-region traffic matter."]',
  '["Rate Limiting","Distributed Systems"]'
),
(
  'core-os-easy-1', 'core', 'operating-systems', 'easy', 'mcq',
  'Process vs Thread',
  'What is a key difference between processes and threads?',
  '[{"id":"A","text":"Threads never share memory inside a process"},{"id":"B","text":"Processes typically have isolated address spaces; threads share one"},{"id":"C","text":"Processes cannot run in parallel"},{"id":"D","text":"Threads always survive process crashes independently"}]',
  'B',
  'Processes are isolated; threads share the same address space and are cheaper to create.',
  '["Isolation vs shared memory is the core trade-off."]',
  '["Processes","Threads"]'
),
(
  'core-os-medium-1', 'core', 'operating-systems', 'medium', 'mcq',
  'Page Fault Meaning',
  'A page fault usually means what?',
  '[{"id":"A","text":"The CPU cache line is warm"},{"id":"B","text":"The needed virtual page is not currently in physical memory"},{"id":"C","text":"The disk is permanently failed"},{"id":"D","text":"The process has no stack"}]',
  'B',
  'The MMU signals that the page is not resident; the OS may load it from disk and resume.',
  '["Virtual memory separates addresses from frames."]',
  '["Paging","Virtual Memory"]'
),
(
  'core-dbms-medium-1', 'core', 'databases', 'medium', 'mcq',
  'Dirty Read Prevention',
  'Which isolation level is the first that prevents dirty reads?',
  '[{"id":"A","text":"Read Uncommitted"},{"id":"B","text":"Read Committed"},{"id":"C","text":"Serializable only"},{"id":"D","text":"Chaos"}]',
  'B',
  'Read Committed ensures you only see committed data, blocking dirty reads.',
  '["Dirty reads see uncommitted writes."]',
  '["ACID","Isolation"]'
),
(
  'core-dbms-hard-1', 'core', 'databases', 'hard', 'mcq',
  'Index Selectivity',
  'When might a database prefer a sequential scan over an index?',
  '[{"id":"A","text":"When the predicate matches a large fraction of rows"},{"id":"B","text":"When selecting a single primary key"},{"id":"C","text":"When the table is empty"},{"id":"D","text":"When using only covering indexes with one row"}]',
  'A',
  'Low selectivity makes random index lookups more expensive than scanning the table once.',
  '["Think about how many rows the predicate returns."]',
  '["Query Planner","B-Tree"]'
),
(
  'core-networks-hard-1', 'core', 'networking', 'hard', 'mcq',
  'TCP Loss Signal',
  'In classic TCP, packet loss is primarily treated as a signal of what?',
  '[{"id":"A","text":"Application-layer auth failure"},{"id":"B","text":"Network congestion"},{"id":"C","text":"DNS misconfiguration"},{"id":"D","text":"TLS certificate expiry"}]',
  'B',
  'Loss-based congestion control reduces the congestion window when packets are dropped.',
  '["cwnd reacts to loss."]',
  '["TCP","Congestion Control"]'
),
(
  'core-networks-medium-1', 'core', 'networking', 'medium', 'mcq',
  'WebSockets Use Case',
  'When are WebSockets preferable to plain request/response HTTP?',
  '[{"id":"A","text":"One-shot file downloads only"},{"id":"B","text":"Frequent bidirectional real-time updates"},{"id":"C","text":"Static CDN asset caching"},{"id":"D","text":"Sending email"}]',
  'B',
  'Persistent sockets avoid repeated handshake overhead and allow server push.',
  '["Collaborative editors and chats need push."]',
  '["HTTP","WebSockets"]'
),
(
  'core-python-medium-1', 'core', 'python', 'medium', 'mcq',
  'GIL Impact',
  'Why do CPU-bound Python threads often fail to speed up on multiple cores in CPython?',
  '[{"id":"A","text":"Python cannot open files"},{"id":"B","text":"The GIL allows only one thread to execute bytecode at a time"},{"id":"C","text":"Lists are immutable"},{"id":"D","text":"Imports are banned in threads"}]',
  'B',
  'The Global Interpreter Lock serializes bytecode execution; use multiprocessing or native code for CPU parallelism.',
  '["I/O-bound threads can still help."]',
  '["GIL","Concurrency"]'
),
(
  'core-python-easy-1', 'core', 'python', 'easy', 'mcq',
  'Generator Benefit',
  'What is the main benefit of a generator over returning a full list?',
  '[{"id":"A","text":"Generators are always faster to index randomly"},{"id":"B","text":"Values are produced lazily, saving memory"},{"id":"C","text":"Generators support item assignment"},{"id":"D","text":"Generators ignore exceptions"}]',
  'B',
  'Generators yield one value at a time, which is ideal for large or streaming datasets.',
  '["Think about materializing millions of rows."]',
  '["Generators","Lazy Evaluation"]'
);
