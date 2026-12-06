(function () {
  window.ROADMAP_META = {
    items: {
      /* Phase 0: Software Craft */
      "p0-01": { tier: "T1", slot: "light", core: false },
      "p0-02": {
        tier: "T2",
        slot: "deep",
        core: true,
        slices: [
          { id: "p0-02-s1", title: "Thread Safety, Race Conditions & Atomicity", minutes: 25 },
          { id: "p0-02-s2", title: "Visibility, volatile & Java Memory Model (JMM)", minutes: 25 },
          { id: "p0-02-s3", title: "Explicit Locks, CAS & Thread Pools (ExecutorService)", minutes: 25 },
          { id: "p0-02-s4", title: "Liveness Hazards: Deadlock, Starvation & Livelock", minutes: 25 }
        ]
      },
      "p0-03": { tier: "T1", slot: "light", core: false },
      "p0-04": { tier: "T1", slot: "light", core: false },

      /* Phase 1: System Design Foundations */
      "p1-01": { tier: "T1", slot: "light", core: false },
      "p1-02": { tier: "T1", slot: "light", core: true },
      "p1-03": {
        tier: "T2",
        slot: "deep",
        core: true,
        slices: [
          { id: "p1-03-s1", title: "RPC, REST & Network Latency Abstractions", minutes: 25 },
          { id: "p1-03-s2", title: "Consistency Spectrum (Strong vs Eventual)", minutes: 25 },
          { id: "p1-03-s3", title: "Failure Models & Consensus Intro (CAP / PACELC)", minutes: 25 }
        ]
      },
      "p1-04": {
        tier: "T2",
        slot: "deep",
        core: true,
        slices: [
          { id: "p1-04-s1", title: "Availability, Nines (SLA) & Fault Tolerance", minutes: 25 },
          { id: "p1-04-s2", title: "Scalability (Vertical vs Horizontal) & Reliability", minutes: 25 },
          { id: "p1-04-s3", title: "Latency (p95/p99) vs Throughput & Maintainability", minutes: 25 }
        ]
      },
      "p1-05": {
        tier: "T2",
        slot: "deep",
        core: true,
        slices: [
          { id: "p1-05-s1", title: "Powers of 2 & Latency Numbers Every Programmer Should Know", minutes: 25 },
          { id: "p1-05-s2", title: "QPS, Peak Load & Network Bandwidth Estimation", minutes: 25 },
          { id: "p1-05-s3", title: "Storage, Cache RAM & Server Count Estimation", minutes: 25 }
        ]
      },

      /* Phase 2: Core Building Blocks */
      "p2-01": { tier: "T1", slot: "light", core: false },
      "p2-02": {
        tier: "T2",
        slot: "deep",
        core: true,
        slices: [
          { id: "p2-02-s1", title: "Recursive vs Iterative DNS Resolution Flow", minutes: 25 },
          { id: "p2-02-s2", title: "DNS Caching, TTL Trade-offs & Propagation Lag", minutes: 25 },
          { id: "p2-02-s3", title: "GeoDNS, Anycast & DNS-based Load Balancing", minutes: 25 }
        ]
      },
      "p2-03": {
        tier: "T3",
        slot: "deep",
        core: true,
        slices: [
          { id: "p2-03-s1", title: "L4 (Transport) vs L7 (Application) Load Balancing", minutes: 25 },
          { id: "p2-03-s2", title: "Routing Algorithms (Round Robin, Least Conn, Consistent Hash) & Health Checks", minutes: 25 },
          { id: "p2-03-s3", title: "HA Active-Passive vs Active-Active & Failover", minutes: 25 }
        ]
      },
      "p2-04": {
        tier: "T2",
        slot: "deep",
        core: true,
        slices: [
          { id: "p2-04-s1", title: "Push vs Pull CDN & Cache Invalidation Strategies", minutes: 25 },
          { id: "p2-04-s2", title: "Edge Routing, Origin Shield & Dynamic Acceleration", minutes: 25 },
          { id: "p2-04-s3", title: "CDN Failure Modes & Cache Miss Storms", minutes: 25 }
        ]
      },
      "p2-05": {
        tier: "T2",
        slot: "deep",
        core: true,
        slices: [
          { id: "p2-05-s1", title: "Token Bucket vs Leaky Bucket vs Sliding Window", minutes: 25 },
          { id: "p2-05-s2", title: "Distributed Rate Limiting with Redis & Lua", minutes: 25 },
          { id: "p2-05-s3", title: "Race Conditions & Fail-Open vs Fail-Closed Trade-offs", minutes: 25 }
        ]
      },
      "p2-06": {
        tier: "T3",
        slot: "deep",
        core: true,
        slices: [
          { id: "p2-06-s1", title: "B-Tree vs LSM-Tree Indexing & Write Amplification", minutes: 25 },
          { id: "p2-06-s2", title: "Replication (Leader-Follower, Sync/Async & Replication Lag)", minutes: 25 },
          { id: "p2-06-s3", title: "Sharding Strategies, Consistent Hashing & Hot Partitions", minutes: 25 },
          { id: "p2-06-s4", title: "ACID vs BASE & Transaction Isolation Levels", minutes: 25 }
        ]
      },
      "p2-07": {
        tier: "T3",
        slot: "deep",
        core: true,
        slices: [
          { id: "p2-07-s1", title: "Consistent Hashing & Virtual Nodes (Ring Partitioning)", minutes: 25 },
          { id: "p2-07-s2", title: "Tunable Quorum Reads/Writes (N, W, R) & Sloppy Quorum", minutes: 25 },
          { id: "p2-07-s3", title: "Conflict Resolution (Vector Clocks) & Anti-Entropy (Merkle Trees)", minutes: 25 }
        ]
      },
      "p2-08": {
        tier: "T3",
        slot: "deep",
        core: true,
        slices: [
          { id: "p2-08-s1", title: "Cache-Aside vs Read/Write-Through vs Write-Back", minutes: 25 },
          { id: "p2-08-s2", title: "Eviction Policies (LRU, LFU), TTL & Memory Fragmentation", minutes: 25 },
          { id: "p2-08-s3", title: "Cache Stampede (Thundering Herd), Penetration & Avalanche", minutes: 25 }
        ]
      },
      "p2-09": { tier: "T2", slot: "jit", core: false },
      "p2-10": {
        tier: "T2",
        slot: "deep",
        core: true,
        slices: [
          { id: "p2-10-s1", title: "UUID vs DB Auto-Increment vs Snowflake 64-bit IDs", minutes: 25 },
          { id: "p2-10-s2", title: "NTP Clock Skew, Monotonicity & Worker ID Collision", minutes: 25 },
          { id: "p2-10-s3", title: "Multi-region ID Generation & High-Throughput Trade-offs", minutes: 25 }
        ]
      },
      "p2-11": {
        tier: "T3",
        slot: "deep",
        core: true,
        slices: [
          { id: "p2-11-s1", title: "Point-to-Point vs Log-based Queues (RabbitMQ vs Kafka model)", minutes: 25 },
          { id: "p2-11-s2", title: "At-Least-Once Delivery, Idempotency & Ordering", minutes: 25 },
          { id: "p2-11-s3", title: "Backpressure, Consumer Lag & Dead Letter Queues (DLQ)", minutes: 25 }
        ]
      },
      "p2-12": {
        tier: "T2",
        slot: "deep",
        core: true,
        slices: [
          { id: "p2-12-s1", title: "Topic Partitioning, Brokers & Consumer Groups", minutes: 25 },
          { id: "p2-12-s2", title: "Fan-out Delivery Semantics & Partition Ordering", minutes: 25 },
          { id: "p2-12-s3", title: "Slow Consumers, Poison Pills & Message Retention", minutes: 25 }
        ]
      },
      "p2-13": { tier: "T2", slot: "jit", core: false },
      "p2-14": { tier: "T2", slot: "jit", core: false },
      "p2-15": { tier: "T2", slot: "jit", core: false },
      "p2-16": { tier: "T2", slot: "jit", core: false },
      "p2-17": { tier: "T2", slot: "jit", core: false },
      "p2-18": { tier: "T2", slot: "jit", core: false },
      "p2-19": { tier: "T2", slot: "jit", core: false },
      "p2-20": { tier: "T1", slot: "light", core: false },

      /* Phase 3: Classic System Designs (Weekend 50/10) */
      "p3-01": {
        tier: "T3",
        slot: "weekend",
        core: true,
        slices: [
          { id: "p3-01-s1", title: "Chặng 1 (50p): Requirements, Estimation & High-Level Design", minutes: 50 },
          { id: "p3-01-s2", title: "Chặng 2 (50p): Deep Dive (Base62 vs Sequencer, Read Cache & 301/302)", minutes: 50 }
        ]
      },
      "p3-02": {
        tier: "T2",
        slot: "weekend",
        core: false,
        slices: [
          { id: "p3-02-s1", title: "Chặng 1 (50p): Requirements, Estimation & High-Level Design", minutes: 50 },
          { id: "p3-02-s2", title: "Chặng 2 (50p): Deep Dive (URL Frontier, Politeness, Dedup & Traps)", minutes: 50 }
        ]
      },
      "p3-03": {
        tier: "T2",
        slot: "weekend",
        core: false,
        slices: [
          { id: "p3-03-s1", title: "Chặng 1 (50p): Requirements, Estimation & High-Level Design", minutes: 50 },
          { id: "p3-03-s2", title: "Chặng 2 (50p): Deep Dive (Trie Storage, Top-K Caching & Sampling)", minutes: 50 }
        ]
      },
      "p3-04": {
        tier: "T3",
        slot: "weekend",
        core: true,
        slices: [
          { id: "p3-04-s1", title: "Chặng 1 (50p): Requirements, Estimation & High-Level Design", minutes: 50 },
          { id: "p3-04-s2", title: "Chặng 2 (50p): Deep Dive (Fan-out on Write vs Read & Celebrity Skew)", minutes: 50 }
        ]
      },
      "p3-05": {
        tier: "T3",
        slot: "weekend",
        core: true,
        slices: [
          { id: "p3-05-s1", title: "Chặng 1 (50p): Requirements, Estimation & High-Level Design", minutes: 50 },
          { id: "p3-05-s2", title: "Chặng 2 (50p): Deep Dive (Hybrid Timeline, Search & Trending Topics)", minutes: 50 }
        ]
      },
      "p3-06": {
        tier: "T2",
        slot: "weekend",
        core: false,
        slices: [
          { id: "p3-06-s1", title: "Chặng 1 (50p): Requirements, Estimation & High-Level Design", minutes: 50 },
          { id: "p3-06-s2", title: "Chặng 2 (50p): Deep Dive (Blob + CDN Media Pipeline & Feed Sharding)", minutes: 50 }
        ]
      },
      "p3-07": {
        tier: "T2",
        slot: "weekend",
        core: false,
        slices: [
          { id: "p3-07-s1", title: "Chặng 1 (50p): Requirements, Estimation & High-Level Design", minutes: 50 },
          { id: "p3-07-s2", title: "Chặng 2 (50p): Deep Dive (MySQL Sharding, Async ML Ranking & Cache)", minutes: 50 }
        ]
      },
      "p3-08": {
        tier: "T3",
        slot: "weekend",
        core: true,
        slices: [
          { id: "p3-08-s1", title: "Chặng 1 (50p): Requirements, Estimation & High-Level Design", minutes: 50 },
          { id: "p3-08-s2", title: "Chặng 2 (50p): Deep Dive (WebSockets, Presence, Group Fan-out & Offline Sync)", minutes: 50 }
        ]
      },
      "p3-09": {
        tier: "T3",
        slot: "weekend",
        core: true,
        slices: [
          { id: "p3-09-s1", title: "Chặng 1 (50p): Requirements, Estimation & High-Level Design", minutes: 50 },
          { id: "p3-09-s2", title: "Chặng 2 (50p): Deep Dive (DAG Transcoding, ABR HLS/DASH & CDN Tiering)", minutes: 50 }
        ]
      },

      /* Phase 4: Advanced Systems */
      "p4-01": {
        tier: "T2",
        slot: "weekend",
        core: false,
        slices: [
          { id: "p4-01-s1", title: "Chặng 1 (50p): Requirements, Estimation & High-Level Design", minutes: 50 },
          { id: "p4-01-s2", title: "Chặng 2 (50p): Deep Dive (Geohash vs QuadTree & Read-Heavy Caching)", minutes: 50 }
        ]
      },
      "p4-02": {
        tier: "T2",
        slot: "weekend",
        core: false,
        slices: [
          { id: "p4-02-s1", title: "Chặng 1 (50p): Requirements, Estimation & High-Level Design", minutes: 50 },
          { id: "p4-02-s2", title: "Chặng 2 (50p): Deep Dive (Road Graph Tiles, Routing & Live ETA)", minutes: 50 }
        ]
      },
      "p4-03": {
        tier: "T3",
        slot: "weekend",
        core: true,
        slices: [
          { id: "p4-03-s1", title: "Chặng 1 (50p): Requirements, Estimation & High-Level Design", minutes: 50 },
          { id: "p4-03-s2", title: "Chặng 2 (50p): Deep Dive (S2/H3 Spatial Index, Driver Location & Dispatch)", minutes: 50 }
        ]
      },
      "p4-04": {
        tier: "T2",
        slot: "weekend",
        core: false,
        slices: [
          { id: "p4-04-s1", title: "Chặng 1 (50p): Requirements, Estimation & High-Level Design", minutes: 50 },
          { id: "p4-04-s2", title: "Chặng 2 (50p): Deep Dive (OT vs CRDT Conflict Resolution & WebSockets)", minutes: 50 }
        ]
      },
      "p4-05": {
        tier: "T2",
        slot: "deep",
        core: true,
        slices: [
          { id: "p4-05-s1", title: "Service Discovery, API Gateway & Sidecar Proxy", minutes: 25 },
          { id: "p4-05-s2", title: "Distributed Transactions: Saga & Transactional Outbox Pattern", minutes: 25 },
          { id: "p4-05-s3", title: "Resilience: Circuit Breaker, Bulkhead & Retry Storms", minutes: 25 }
        ]
      },
      "p4-06": { tier: "T1", slot: "light", core: false },
      "p4-07": { tier: "T1", slot: "light", core: false },

      /* Phase 5 & Appendix */
      "p5-01": { tier: "T3", slot: "weekend", core: true },
      "app-01": { tier: "T1", slot: "light", core: false }
    },

    englishPrompts: [
      {
        id: "en-shadowing",
        label: "Luyện nói / Shadowing IT (20p)",
        title: "English 30% — Luyện nói & Phản xạ kỹ thuật",
        vi:
          "Hãy đóng vai Tech Lead người bản xứ luyện nói tiếng Anh kỹ thuật cùng mình trong 15–20 phút (mức nhẹ nhàng, không áp lực).\n" +
          "Chọn 1 chủ đề Backend/System Design đơn giản (VD: giải thích Cache hoặc Load Balancer bằng 3–4 câu ngắn).\n" +
          "Quy trình:\n" +
          "1. Đưa trước 1 đoạn mẫu tự nhiên dài 4–5 câu để mình đọc theo (Shadowing).\n" +
          "2. Đặt 1 câu hỏi ngắn như trong buổi Daily Standup / phỏng vấn.\n" +
          "3. Đợi mình trả lời bằng tiếng Anh, rồi sửa lỗi diễn đạt cho tự nhiên hơn (chỉ sửa tối đa 3 điểm quan trọng nhất).",
        en:
          "Act as a native-speaking Tech Lead helping me practice technical English speaking gently for 15–20 minutes.\n" +
          "Pick one simple Backend/System Design topic (e.g., explaining Caching or Load Balancing in 3–4 short sentences).\n" +
          "Steps:\n" +
          "1. Give me a natural 4–5 sentence model paragraph for shadowing.\n" +
          "2. Ask me 1 short standup or interview-style follow-up question.\n" +
          "3. Wait for my English reply, then suggest up to 3 high-impact phrasing improvements."
      },
      {
        id: "en-reading",
        label: "Đọc hiểu nhanh tài liệu IT (20p)",
        title: "English 30% — Đọc hiểu nhanh Engineering Blog",
        vi:
          "Giúp mình luyện đọc hiểu tiếng Anh kỹ thuật trong 15–20 phút:\n" +
          "1. Viết 1 đoạn ngắn (~120–150 từ) bằng tiếng Anh mô tả một tình huống thực tế về Distributed Systems hoặc Java Backend.\n" +
          "2. Gạch chân/liệt kê 5 cụm từ chuyên ngành hay gặp kèm nghĩa tiếng Việt ngắn gọn.\n" +
          "3. Đặt 2 câu hỏi đọc hiểu ngắn (đợi mình trả lời bằng tiếng Anh hoặc tiếng Việt rồi mới chấm).",
        en:
          "Help me practice fast technical English reading for 15–20 minutes:\n" +
          "1. Write a short (~120–150 word) engineering snippet about Distributed Systems or Java Backend.\n" +
          "2. Highlight 5 high-frequency engineering collocations with brief definitions.\n" +
          "3. Ask 2 short comprehension questions and wait for my answer before reviewing."
      },
      {
        id: "en-vocab",
        label: "Ôn 5 cụm từ & Flashcard IT (15p)",
        title: "English 30% — Ôn cụm từ & Flashcard kỹ thuật",
        vi:
          "Cho mình ôn 5 cụm động từ / thuật ngữ tiếng Anh hay dùng khi thảo luận kiến trúc phần mềm (VD: trade-off, bottleneck, single point of failure, eventual consistency, backpressure).\n" +
          "Với mỗi cụm: giải thích ngắn 1 câu + 1 ví dụ câu nói tự nhiên trong buổi họp kỹ thuật. Sau đó cho mình 3 câu điền từ / đặt câu nhanh để nhớ luôn.",
        en:
          "Help me review 5 practical English engineering terms/collocations used in architecture discussions (e.g., trade-off, bottleneck, single point of failure, eventual consistency, backpressure).\n" +
          "For each term: give a 1-sentence explanation + 1 natural meeting sentence, then quiz me with 3 quick fill-in-the-blank or sentence prompts."
      }
    ]
  };
})();
