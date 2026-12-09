INSERT INTO questions (
  id, category, subtopic, difficulty, type, title, body_markdown,
  constraints, examples, hints, reference_answer_markdown,
  time_complexity, space_complexity, discussion_points, follow_ups, expected_concepts
) VALUES
(
  'dsa-arrays-easy-1', 'dsa', 'arrays', 'easy', 'coding',
  'Two Sum',
  'Given an array of integers `nums` and an integer `target`, return the indices of the two numbers that add up to `target`.

You may assume that each input has exactly one solution, and you may not use the same element twice.',
  '["2 <= nums.length <= 10^4","-10^9 <= nums[i] <= 10^9","-10^9 <= target <= 10^9"]',
  '[{"input":"nums = [2,7,11,15], target = 9","output":"[0,1]","explanation":"nums[0] + nums[1] == 9"},{"input":"nums = [3,2,4], target = 6","output":"[1,2]","explanation":"nums[1] + nums[2] == 6"}]',
  '["A nested loop works but is slow.","Store each value and its index in a hash map as you scan."]',
  'Scan once while storing complements in a hash map. When the complement exists, return both indices.',
  'O(n)', 'O(n)', '[]',
  '["What if duplicates are allowed?","Can you solve it if the array is sorted without extra memory?"]',
  '["Hash Map","One-pass Scan"]'
),
(
  'dsa-arrays-easy-2', 'dsa', 'arrays', 'easy', 'coding',
  'Best Time to Buy and Sell Stock',
  'You are given an array `prices` where `prices[i]` is the price of a given stock on the `i`th day.

Find the maximum profit you can achieve from one buy and one sell. If no profit is possible, return 0.',
  '["1 <= prices.length <= 10^5","0 <= prices[i] <= 10^4"]',
  '[{"input":"prices = [7,1,5,3,6,4]","output":"5","explanation":"Buy on day 2 (price 1) and sell on day 5 (price 6)."}]',
  '["Track the minimum price seen so far.","Profit is current price minus that minimum."]',
  'Iterate once, keep the lowest buy price, and update max profit whenever selling today improves it.',
  'O(n)', 'O(1)', '[]',
  '["How would multiple transactions change the approach?"]',
  '["Greedy","Running Minimum"]'
),
(
  'dsa-arrays-medium-1', 'dsa', 'arrays', 'medium', 'coding',
  'Maximum Subarray',
  'Given an integer array `nums`, find the contiguous subarray with the largest sum and return that sum.',
  '["1 <= nums.length <= 10^5","-10^4 <= nums[i] <= 10^4"]',
  '[{"input":"nums = [-2,1,-3,4,-1,2,1,-5,4]","output":"6","explanation":"[4,-1,2,1] has sum 6"}]',
  '["Track the best sum ending at the current index.","Reset the running sum when it becomes negative."]',
  'Use Kadane''s algorithm: keep a running sum, reset when negative, and track the global maximum.',
  'O(n)', 'O(1)', '[]',
  '["How would you also return the start and end indices?"]',
  '["Kadane Algorithm","Dynamic Programming"]'
),
(
  'dsa-arrays-medium-2', 'dsa', 'arrays', 'medium', 'coding',
  'Product of Array Except Self',
  'Given an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all elements of `nums` except `nums[i]`.

Solve it without using division and in O(n) time.',
  '["2 <= nums.length <= 10^5","-30 <= nums[i] <= 30"]',
  '[{"input":"nums = [1,2,3,4]","output":"[24,12,8,6]","explanation":"Prefix and suffix products"}]',
  '["Build prefix products left to right.","Then multiply by suffix products right to left."]',
  'First pass fills prefix products into the output. Second pass multiplies running suffix products.',
  'O(n)', 'O(1)', '[]',
  '["How do zeros in the array affect correctness?"]',
  '["Prefix Products","Suffix Products"]'
),
(
  'dsa-strings-easy-1', 'dsa', 'strings', 'easy', 'coding',
  'Valid Anagram',
  'Given two strings `s` and `t`, return true if `t` is an anagram of `s`, and false otherwise.',
  '["1 <= s.length, t.length <= 5 * 10^4","s and t consist of lowercase English letters"]',
  '[{"input":"s = \"anagram\", t = \"nagaram\"","output":"true","explanation":"Same character counts"},{"input":"s = \"rat\", t = \"car\"","output":"false","explanation":"Counts differ"}]',
  '["Compare character frequencies.","Sorting both strings also works."]',
  'Count characters in `s`, decrement with `t`, and ensure all counts end at zero.',
  'O(n)', 'O(1)', '[]',
  '["How would Unicode change the solution?"]',
  '["Hash Map","Counting Sort"]'
),
(
  'dsa-strings-medium-1', 'dsa', 'strings', 'medium', 'coding',
  'Longest Substring Without Repeating Characters',
  'Given a string `s`, find the length of the longest substring without repeating characters.',
  '["0 <= s.length <= 5 * 10^4"]',
  '[{"input":"s = \"abcabcbb\"","output":"3","explanation":"\"abc\""},{"input":"s = \"bbbbb\"","output":"1","explanation":"\"b\""}]',
  '["Use a sliding window.","Move the left pointer when a duplicate appears."]',
  'Maintain a window with a map of last seen indices. Expand right, and jump left past duplicates.',
  'O(n)', 'O(min(n, alphabet))', '[]',
  '["Can you solve it with a fixed-size alphabet array?"]',
  '["Sliding Window","Hash Map"]'
),
(
  'dsa-graphs-medium-1', 'dsa', 'graphs', 'medium', 'coding',
  'Number of Islands',
  'Given an `m x n` 2D binary grid of `''1''` (land) and `''0''` (water), return the number of islands.',
  '["1 <= m, n <= 300","grid[i][j] is ''0'' or ''1''"]',
  '[{"input":"grid = [[\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\"],[\"0\",\"0\",\"1\"]]","output":"2","explanation":"Two components"}]',
  '["Flood fill from each unvisited land cell.","Mark visited cells so you do not recount them."]',
  'Iterate every cell. On land, increment the count and DFS/BFS the connected component.',
  'O(m * n)', 'O(m * n)', '[]',
  '["Can you solve it with Union-Find?"]',
  '["DFS","BFS","Connected Components"]'
),
(
  'dsa-graphs-hard-1', 'dsa', 'graphs', 'hard', 'coding',
  'Word Ladder',
  'Given `beginWord`, `endWord`, and a dictionary `wordList`, return the length of the shortest transformation sequence from `beginWord` to `endWord`, or 0 if none exists.

Each step may change only one letter and must land on a word in the list.',
  '["1 <= beginWord.length <= 10","1 <= wordList.length <= 5000"]',
  '[{"input":"beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]","output":"5","explanation":"hit -> hot -> dot -> dog -> cog"}]',
  '["Model one-letter differences as graph edges.","BFS finds the shortest path."]',
  'Run BFS from `beginWord`, generating neighbors by changing one character at a time, until `endWord` is reached.',
  'O(n * m^2)', 'O(n * m)', '[]',
  '["How would bidirectional BFS help?"]',
  '["BFS","Implicit Graph"]'
),
(
  'dsa-dp-medium-1', 'dsa', 'dynamic-programming', 'medium', 'coding',
  'Longest Increasing Subsequence',
  'Given an integer array `nums`, return the length of the longest strictly increasing subsequence.',
  '["1 <= nums.length <= 2500","-10^4 <= nums[i] <= 10^4"]',
  '[{"input":"nums = [10,9,2,5,3,7,101,18]","output":"4","explanation":"[2,3,7,101]"}]',
  '["Define dp[i] as LIS ending at i.","There is also an O(n log n) patience-sorting approach."]',
  'Quadratic DP compares each pair; optimized version keeps tails of active increasing subsequences and binary-searches updates.',
  'O(n^2)', 'O(n)', '[]',
  '["Can you reduce time complexity to O(n log n)?"]',
  '["1D DP","Binary Search"]'
),
(
  'dsa-dp-medium-2', 'dsa', 'dynamic-programming', 'medium', 'coding',
  'Coin Change',
  'You are given coins of different denominations and an amount. Return the fewest number of coins needed to make that amount, or -1 if impossible.',
  '["1 <= coins.length <= 12","1 <= amount <= 10^4"]',
  '[{"input":"coins = [1,2,5], amount = 11","output":"3","explanation":"5 + 5 + 1"}]',
  '["Think bottom-up over amounts 0..amount.","Reuse previously computed sub-amounts."]',
  'Let dp[x] be the fewest coins for amount x. Transition over each coin and take the minimum.',
  'O(amount * n)', 'O(amount)', '[]',
  '["How does this relate to the unbounded knapsack pattern?"]',
  '["Unbounded Knapsack","Bottom-up DP"]'
),
(
  'dsa-dp-hard-1', 'dsa', 'dynamic-programming', 'hard', 'coding',
  'Edit Distance',
  'Given two strings `word1` and `word2`, return the minimum number of operations required to convert `word1` to `word2`.

Operations are insert, delete, or replace a character.',
  '["0 <= word1.length, word2.length <= 500"]',
  '[{"input":"word1 = \"horse\", word2 = \"ros\"","output":"3","explanation":"horse -> rorse -> rose -> ros"}]',
  '["dp[i][j] is distance between prefixes.","Consider the three edit operations at each cell."]',
  'Build a 2D DP table over prefixes. Matching characters copy diagonally; otherwise take 1 + min of insert, delete, replace.',
  'O(m * n)', 'O(m * n)', '[]',
  '["Can you reduce the space to O(min(m, n))?"]',
  '["2D DP","String Alignment"]'
),
(
  'dsa-trees-medium-1', 'dsa', 'trees', 'medium', 'coding',
  'Binary Tree Level Order Traversal',
  'Given the root of a binary tree, return the level order traversal of its nodes'' values (left to right, level by level).',
  '["The number of nodes is in the range [0, 2000]"]',
  '[{"input":"root = [3,9,20,null,null,15,7]","output":"[[3],[9,20],[15,7]]","explanation":"BFS by level"}]',
  '["Use a queue for BFS.","Process nodes level by level using queue size."]',
  'Standard BFS: for each level, drain the current queue size into a list and enqueue children.',
  'O(n)', 'O(n)', '[]',
  '["How would zigzag level order change this?"]',
  '["BFS","Queue"]'
),
(
  'lld-oop-easy-1', 'lld', 'oop', 'easy', 'design',
  'Design a Parking Spot Class Hierarchy',
  'Design a simple object model for a parking lot that supports car and motorcycle spots.

Focus on clear classes, responsibilities, and how a vehicle is assigned to a spot.',
  '["Support at least Car and Motorcycle","A spot holds at most one vehicle","Expose park and leave operations"]',
  '[]',
  '["Start with Vehicle, ParkingSpot, and ParkingLot.","Think about size constraints before deep inheritance."]',
  'Introduce Vehicle subtypes, ParkingSpot with size, and ParkingLot that finds a free compatible spot.',
  NULL, NULL,
  '["Which fields belong on Vehicle vs ParkingSpot?","How do you prevent double-booking?"]',
  '["How would you add electric charging spots?"]',
  '["OOP","Encapsulation","Responsibility Assignment"]'
),
(
  'lld-oop-medium-1', 'lld', 'oop', 'medium', 'design',
  'Design a Library Management System',
  'Design classes for a library that can catalog books, issue and return copies, and track members with due dates.',
  '["Support multiple copies of a title","Members may borrow a limited number of books","Track overdue status"]',
  '[]',
  '["Separate Book, BookCopy, Member, and Loan.","Think about search vs mutation boundaries."]',
  'Model catalog entries separately from physical copies. Loans bind a member to a copy with dates and status transitions.',
  NULL, NULL,
  '["Where do reservations fit?","How do you avoid issuing the same copy twice?"]',
  '["What happens when a member is suspended?"]',
  '["Domain Modeling","State Transitions"]'
),
(
  'lld-design-patterns-medium-1', 'lld', 'design-patterns', 'medium', 'design',
  'Design a Rate Limiter',
  'Design a rate limiter that allows at most `N` requests per user in a sliding window of `W` seconds.

Describe core classes, data structures, and the public API.',
  '["Support per-user limits","Thread-safe in a single process","Reject excess requests"]',
  '[]',
  '["Compare fixed window, sliding log, and token bucket.","Decide what state you store per user key."]',
  'Expose allow(user_id) -> bool. Store timestamps or tokens in a concurrent map and prune stale entries.',
  NULL, NULL,
  '["Why is a naive fixed window inaccurate at boundaries?"]',
  '["How would this change in a distributed system?"]',
  '["Token Bucket","Sliding Window","Concurrency"]'
),
(
  'lld-design-patterns-hard-1', 'lld', 'design-patterns', 'hard', 'design',
  'Design a Notification System',
  'Design an extensible notification service that can send email, SMS, and push notifications with retries and template rendering.',
  '["Support multiple channels","Failed sends retry with backoff","Templates are versioned"]',
  '[]',
  '["Strategy or adapter per channel helps.","Decouple orchestration from transport."]',
  'A NotificationService accepts a request, renders a template, selects channel strategies, and enqueues delivery with retry policies.',
  NULL, NULL,
  '["Where do you put idempotency keys?","How do you avoid duplicate pushes?"]',
  '["How would priority queues change latency?"]',
  '["Strategy Pattern","Retry","Template Method"]'
),
(
  'lld-concurrency-hard-1', 'lld', 'concurrency', 'hard', 'design',
  'Design a Thread-Safe LRU Cache',
  'Design an LRU cache that supports get and put in average O(1) time and is safe for concurrent readers and writers in one process.',
  '["Capacity is fixed and positive","Evict least recently used on overflow","get and put are thread-safe"]',
  '[]',
  '["Hash map plus doubly linked list is classic.","Decide between a single lock and finer-grained locking."]',
  'Map keys to nodes in a doubly linked list ordered by recency. Protect mutations with a mutex; move on get; evict from the tail on overflow.',
  NULL, NULL,
  '["What makes an entry recently used?","What if capacity is 1?"]',
  '["How would you shard to reduce contention?"]',
  '["LRU","Linked Hash Map","Mutex"]'
),
(
  'lld-concurrency-medium-1', 'lld', 'concurrency', 'medium', 'design',
  'Design a Bounded Blocking Queue',
  'Design a thread-safe bounded queue with enqueue and dequeue that block when full or empty.',
  '["Fixed capacity","Multiple producers and consumers","No busy waiting"]',
  '[]',
  '["Condition variables pair with a mutex.","Signal the opposite waiters on state change."]',
  'Protect a circular buffer with a lock and two conditions: not_full and not_empty. Wait/signal around capacity edges.',
  NULL, NULL,
  '["How do you avoid lost wakeups?","Should enqueue be fair?"]',
  '["What changes for a timeout-based offer?"]',
  '["Monitors","Condition Variables"]'
),
(
  'hld-caching-easy-1', 'hld', 'caching', 'easy', 'design',
  'Design a Read-Through Cache for a Product Catalog',
  'Design a caching layer in front of a product catalog database for a small e-commerce site.

Explain what you cache, how misses are handled, and how stale data is refreshed.',
  '["Reads dominate writes","Eventual consistency of a few seconds is fine","Single region"]',
  '[]',
  '["Compare cache-aside vs read-through.","Call out TTL and invalidation on updates."]',
  'Serve reads from cache; on miss load DB and populate with TTL. Invalidate or overwrite keys on product updates.',
  NULL, NULL,
  '["What is the cache key?","How do you avoid thundering herds?"]',
  '["How would you observe hit rate?"]',
  '["Cache-Aside","TTL","Invalidation"]'
),
(
  'hld-caching-medium-1', 'hld', 'caching', 'medium', 'design',
  'Design a Distributed Cache',
  'Design a distributed in-memory cache used by many application servers. Cover partitioning, replication, and failure handling.',
  '["Multi-node deployment","Hot keys are possible","Data can be reconstructed from a source of truth"]',
  '[]',
  '["Consistent hashing is a common partition strategy.","Decide between client-side and proxy routing."]',
  'Partition keys with consistent hashing, replicate for availability, and define eviction plus rebuild-from-origin behavior on node loss.',
  NULL, NULL,
  '["How do you handle hotspot keys?","What consistency do reads see?"]',
  '["Where does a cache stampede happen?"]',
  '["Consistent Hashing","Replication","Eviction"]'
),
(
  'hld-url-shortener-medium-1', 'hld', 'url-shortener', 'medium', 'design',
  'Design a URL Shortener',
  'Design a service like bit.ly that creates short links and redirects when opened.

Cover API design, data model, ID generation, and scale assumptions.',
  '["100M new URLs per month","Read-heavy redirects","Short codes should be hard to guess"]',
  '[]',
  '["Separate create from redirect.","Discuss base62 encoding of a unique id."]',
  'POST creates mappings; GET redirects. Generate ids via counter or Snowflake-style ids, store code to URL, and cache hot redirects.',
  NULL, NULL,
  '["How long should codes be?","SQL vs NoSQL for the mapping?"]',
  '["How would analytics work without slowing redirects?"]',
  '["ID Generation","Caching","Read-heavy Workloads"]'
),
(
  'hld-chat-hard-1', 'hld', 'chat-system', 'hard', 'design',
  'Design a WhatsApp-like Messaging System',
  'Design one-to-one and group messaging with low latency delivery and durable history.

Discuss connections, fan-out, storage, and delivery guarantees.',
  '["Online and offline recipients","Per-conversation ordering","Groups can have hundreds of members"]',
  '[]',
  '["WebSockets for online clients.","Decide fan-out on write vs read for groups."]',
  'Gateways hold connections. A message service persists, then fans out to inboxes. Use conversation ids and sequence numbers for order.',
  NULL, NULL,
  '["At-least-once vs exactly-once in practice?","Where is group membership stored?"]',
  '["How would E2E encryption change storage?"]',
  '["Fan-out","Presence","Ordered Delivery"]'
),
(
  'hld-feed-hard-1', 'hld', 'news-feed', 'hard', 'design',
  'Design a News Feed',
  'Design a social news feed that shows recent posts from people a user follows, ranked for relevance.',
  '["Hundreds of millions of users","Celebrity accounts exist","Feed should feel fresh within seconds"]',
  '[]',
  '["Push vs pull fan-out is the core trade-off.","Ranking can be a separate stage."]',
  'Hybrid fan-out: push for normal users, pull for celebrities. Store timelines, then rank candidate posts before serving.',
  NULL, NULL,
  '["How do you invalidate ranked caches?","What is your freshness SLA?"]',
  '["How do ads fit into the ranking pipeline?"]',
  '["Fan-out","Ranking","Timeline Storage"]'
),
(
  'hld-rate-limiter-medium-1', 'hld', 'rate-limiting', 'medium', 'design',
  'Design a Global Distributed Rate Limiter',
  'Design a rate-limiting service that enforces per-API-key quotas across multiple regions with low overhead.',
  '["Multi-region traffic","Approximate limits are acceptable","Must not become a single bottleneck"]',
  '[]',
  '["Local tokens plus async reconciliation is common.","Consider Redis or a dedicated limiter fleet."]',
  'Edge proxies check local/near caches of remaining quota, with a central or regional store reconciling counts asynchronously.',
  NULL, NULL,
  '["What happens during a region partition?","How do you avoid hot API keys?"]',
  '["Where do you place the limiter relative to auth?"]',
  '["Distributed Counters","Edge Enforcement"]'
),
(
  'core-os-easy-1', 'core', 'operating-systems', 'easy', 'concept',
  'Process vs Thread',
  'Explain the difference between a process and a thread. When would you choose multiple processes over multiple threads?',
  '[]', '[]',
  '["Think about memory isolation vs shared address space.","Consider crash isolation and IPC cost."]',
  'A process owns an isolated address space. Threads share memory inside a process and are cheaper to create. Prefer processes for isolation; threads for lightweight shared-memory concurrency.',
  NULL, NULL, '[]',
  '["What is the practical cost of a context switch?"]',
  '["Processes","Threads","IPC"]'
),
(
  'core-os-medium-1', 'core', 'operating-systems', 'medium', 'concept',
  'Virtual Memory and Paging',
  'Explain virtual memory and how paging lets processes use more address space than physical RAM. What is a page fault?',
  '[]', '[]',
  '["Separate virtual addresses from physical frames.","The OS handles faults by loading pages from disk."]',
  'Virtual addresses map through page tables to frames. A page fault occurs when the needed page is not resident; the OS loads it and resumes the process.',
  NULL, NULL, '[]',
  '["How do TLBs fit into the translation path?"]',
  '["Paging","Page Faults","Address Translation"]'
),
(
  'core-dbms-medium-1', 'core', 'databases', 'medium', 'concept',
  'ACID and Isolation Levels',
  'Explain ACID properties. Then describe how Read Committed and Repeatable Read differ, with one anomaly each prevents or still allows.',
  '[]', '[]',
  '["Map each ACID letter to an example.","Dirty reads, non-repeatable reads, and phantoms help."]',
  'ACID is Atomicity, Consistency, Isolation, Durability. Read Committed blocks dirty reads but allows non-repeatable reads. Repeatable Read keeps read rows stable and may still allow phantoms depending on the engine.',
  NULL, NULL, '[]',
  '["Where does Snapshot Isolation fit?"]',
  '["ACID","Isolation Levels"]'
),
(
  'core-dbms-hard-1', 'core', 'databases', 'hard', 'concept',
  'Indexing and Query Plans',
  'Explain how a B-tree index speeds lookups and why the wrong index can still produce a slow query. What should you look for in a query plan?',
  '[]', '[]',
  '["Think about selectivity and covering indexes.","Sequential scans can beat indexes on large fractions of a table."]',
  'B-trees keep keys ordered for logarithmic seek and range scans. Planners choose indexes based on statistics; low selectivity or missing include columns can force lookups or scans. Check estimated rows, join order, and whether an index-only scan is used.',
  NULL, NULL, '[]',
  '["When would a hash index be preferable?"]',
  '["B-Tree","Query Planner","Selectivity"]'
),
(
  'core-networks-hard-1', 'core', 'networking', 'hard', 'concept',
  'TCP Congestion Control Basics',
  'Explain how TCP detects congestion and how slow start and congestion avoidance roughly work. Why does packet loss matter on high-latency links?',
  '[]', '[]',
  '["Congestion window is the key variable.","Classic TCP treats loss as a congestion signal."]',
  'TCP grows cwnd exponentially in slow start, then linearly in congestion avoidance. Loss reduces the window. On high BDP links, loss-based collapse can leave throughput far below capacity while the window rebuilds.',
  NULL, NULL, '[]',
  '["How do modern variants like BBR differ?"]',
  '["Congestion Window","Slow Start","Bandwidth-Delay Product"]'
),
(
  'core-networks-medium-1', 'core', 'networking', 'medium', 'concept',
  'HTTP vs WebSockets',
  'Compare HTTP request/response with WebSockets for a real-time collaborative editor. When is each appropriate?',
  '[]', '[]',
  '["Think about connection overhead and server push.","Polling is a middle ground."]',
  'HTTP is simple and cacheable for discrete requests. WebSockets keep a bidirectional channel for frequent server-initiated updates. Use HTTP for CRUD and auth bootstrapping; use WebSockets or SSE when latency and push matter.',
  NULL, NULL, '[]',
  '["How do proxies and load balancers affect sticky WebSocket connections?"]',
  '["HTTP","WebSockets","Real-time Sync"]'
),
(
  'core-python-medium-1', 'core', 'python', 'medium', 'concept',
  'GIL and CPU-bound Work',
  'What is the Python Global Interpreter Lock (GIL)? Why can threads fail to speed up CPU-bound Python code, and what alternatives exist?',
  '[]', '[]',
  '["Separate CPU-bound from I/O-bound work.","multiprocessing and native extensions are common escapes."]',
  'The GIL allows one thread to execute Python bytecode at a time in CPython. CPU-bound threads contend on it. Use multiprocessing, subprocesses, or extensions that release the GIL; threads remain useful for I/O.',
  NULL, NULL, '[]',
  '["How does asyncio change the picture for I/O?"]',
  '["GIL","Multiprocessing","Concurrency"]'
),
(
  'core-python-easy-1', 'core', 'python', 'easy', 'concept',
  'List vs Generator',
  'Explain the difference between returning a list and yielding from a generator in Python. When would you prefer a generator?',
  '[]', '[]',
  '["Think about memory and laziness.","Generators are single-pass iterators."]',
  'A list materializes all values in memory. A generator produces values lazily as you iterate. Prefer generators for large or infinite sequences and pipelines where you only need one pass.',
  NULL, NULL, '[]',
  '["What happens if you iterate a generator twice?"]',
  '["Iterators","Lazy Evaluation","Memory"]'
);
