(function () {
  var LANG_KEY = "knowledge_prompt_lang_v1";
  var POMO_STATS_KEY = "knowledge_pomo_stats_v1";
  var POMO_SOUND_KEY = "knowledge_pomo_sound_v1";
  var POMO_PRESET_KEY = "knowledge_pomo_preset_v1";
  var SLICES_KEY = "knowledge_atomic_slices_v1";
  var EN_WEEK_KEY = "knowledge_english_week_v1";

  var META = window.ROADMAP_META || { items: {}, englishPrompts: [] };
  var META_ITEMS = META.items || {};
  var EN_PROMPTS = META.englishPrompts || [];

  function safeGet(key, fallback) {
    try {
      var val = window.localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (e) {
      /* Ignore storage restrictions under strict file:// policies */
    }
  }

  function loadJson(key, fallback) {
    try {
      var raw = safeGet(key, "");
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, obj) {
    try {
      safeSet(key, JSON.stringify(obj));
    } catch (e) {
      /* Ignore */
    }
  }

  /* ---------- Category & Template Definitions ---------- */
  var CATEGORY_MAP = {
    "p0-01": "craft",
    "p0-03": "craft",
    "p0-04": "craft",
    "p0-02": "concept",
    "p1-01": "concept",
    "p1-03": "concept",
    "p1-04": "concept",
    "p1-02": "sysdesign",
    "p1-05": "sysdesign",
    "p4-05": "concept",
    "p4-06": "postmortem",
    "p4-07": "concept",
    "p5-01": "sysdesign",
    "app-01": "ux"
  };

  function getCategory(id) {
    if (CATEGORY_MAP[id]) return CATEGORY_MAP[id];
    if (id.indexOf("p2-") === 0) return "concept";
    if (id.indexOf("p3-") === 0) return "sysdesign";
    if (id.indexOf("p4-") === 0) return "sysdesign";
    return "concept";
  }

  var TEMPLATES = {
    concept: [
      {
        key: "tutor",
        label: { vi: "Học sâu 6 bước (Tutor)", en: "6-Step Deep Tutor" },
        hint: {
          vi: "Học tương tác chống quá tải: đi từng bước, hỏi check-in và tự đoán điểm gãy trước khi xem đáp án.",
          en: "Interactive pedagogy: go phase-by-phase with check-ins and hypothesize failure modes before seeing answers."
        },
        build: {
          vi: function (ctx) {
            var scopeNote = ctx.sliceTitle
              ? "Tập trung đúng khái niệm nguyên tử này để học gọn trong 1 Pomodoro " + (ctx.minutes || 25) + " phút."
              : "Nếu chủ đề này rộng, hãy hỏi mình muốn chọn 1 khái niệm nguyên tử nào trước để học gọn trong 1 Pomodoro 25 phút.";
            return (
              "Hãy đóng vai Senior Engineer dạy mình về chủ đề \"" + ctx.title + "\" (thuộc " + ctx.phase + ").\n" +
              scopeNote + "\n\n" +
              "Dạy theo quy trình 6 bước tương tác (KHÔNG xả hết 6 bước một lúc để tránh lộ đáp án):\n" +
              "- Phase 1 (Bước 1–3): (1) First Principles (nếu không có nó, hệ thống gãy ở đâu? 1–2 câu), (2) Feynman & Mental Model đời thường (3–4 câu), (3) Core Mechanism — Happy Path (3–4 thành phần/bước chính + sơ đồ đơn giản). Kết thúc bằng 1 câu hỏi check-in.\n" +
              "- Phase 2 (Bước 4): Yêu cầu mình tự đoán ít nhất 1 đánh đổi hoặc điểm gãy (khi rớt mạng, đầy RAM/disk, traffic tăng 10x) trước khi bạn phân tích đầy đủ.\n" +
              "- Phase 3 (Bước 5): Ra 1 bài kiểm tra Active Recall / Micro-PoC từ trang trắng, đợi mình trả lời rồi mới chỉ ra lỗ hổng.\n" +
              "- Phase 4 (Bước 6): Nén thành 2–3 thẻ Anki dạng tình huống (không hỏi định nghĩa).\n\n" +
              "Bắt đầu với Phase 1 ngay bây giờ."
            );
          },
          en: function (ctx) {
            var scopeNote = ctx.sliceTitle
              ? "Stay tightly focused on this atomic concept so it fits inside one " + (ctx.minutes || 25) + "-minute Pomodoro."
              : "If this topic is broad, ask me to pick one atomic sub-concept first so it fits inside a single 25-minute Pomodoro.";
            return (
              "Act as a Senior Engineer teaching me \"" + ctx.title + "\" (" + ctx.phase + ").\n" +
              scopeNote + "\n\n" +
              "Guide me through this 6-step interactive loop (do NOT dump all 6 steps at once):\n" +
              "- Phase 1 (Steps 1–3): (1) First Principles (what breaks without it, 1–2 sentences), (2) Feynman mental model (3–4 sentences), (3) Core Mechanism happy path (3–4 components/steps). End with 1 check-in question.\n" +
              "- Phase 2 (Step 4): Ask me to hypothesize at least 1 trade-off or failure mode (network partition, disk/RAM exhaustion, 10x traffic spike) before revealing the full analysis.\n" +
              "- Phase 3 (Step 5): Give me 1 blank-slate Active Recall / Micro-PoC challenge and wait for my attempt before reviewing gaps.\n" +
              "- Phase 4 (Step 6): Synthesize 2–3 scenario-based Anki flashcards (no definition questions).\n\n" +
              "Start with Phase 1 now."
            );
          }
        }
      },
      {
        key: "lookup",
        label: { vi: "Tra cứu & Trade-offs", en: "Quick Lookup & Trade-offs" },
        hint: {
          vi: "Dùng khi đang đọc tài liệu mà bị rối chữ hoặc muốn tra nhanh cơ chế và đánh đổi.",
          en: "Use when reading gets dense or when you need a crisp mechanism + trade-offs summary."
        },
        build: {
          vi: function (ctx) {
            return (
              "Mình đang học \"" + ctx.title + "\" (" + ctx.phase + "). Hãy giải thích thật ngắn gọn để tránh quá tải nhận thức:\n" +
              "1. Vấn đề gốc nó giải quyết là gì? (1–2 câu)\n" +
              "2. Cơ chế hoạt động Happy Path gồm 3–4 bước chính.\n" +
              "3. 2 nhược điểm / chi phí phải đánh đổi và trường hợp KHÔNG nên dùng.\n" +
              "4. So sánh nhanh với phương án thay thế phổ biến nhất.\n" +
              "(Ghi chú thêm khái niệm cụ thể mình đang vướng bên dưới nếu có: [điền tại đây])"
            );
          },
          en: function (ctx) {
            return (
              "I am studying \"" + ctx.title + "\" (" + ctx.phase + "). Give me a concise, anti-overload breakdown:\n" +
              "1. Core problem it solves (1–2 sentences).\n" +
              "2. Happy-path mechanism in 3–4 steps.\n" +
              "3. Top 2 trade-offs/costs and when NOT to use it.\n" +
              "4. Quick comparison with the most common alternative.\n" +
              "(Specific sub-topic I am stuck on, if any: [insert here])"
            );
          }
        }
      },
      {
        key: "anki",
        label: { vi: "Thẻ Anki tình huống", en: "Scenario Anki Cards" },
        hint: {
          vi: "Tạo bộ thẻ ôn tập cuối phiên học để ôn theo chu kỳ Ngày 1 → 3 → 7 → 21 (hoặc Floor 20p).",
          en: "Generate scenario flashcards at the end of a session or during a 20-minute Floor review."
        },
        build: {
          vi: function (ctx) {
            return (
              "Từ chủ đề \"" + ctx.title + "\" (" + ctx.phase + "), hãy tạo giúp mình 3 thẻ flashcard dạng TÌNH HUỐNG để đưa vào Anki.\n" +
              "Yêu cầu:\n" +
              "- Tuyệt đối KHÔNG hỏi định nghĩa kiểu \"X là gì?\".\n" +
              "- Mặt trước (Front): Một tình huống sự cố hoặc quyết định thiết kế thực tế (VD: rớt mạng, nghẽn cổ chai, traffic tăng 10x).\n" +
              "- Mặt sau (Back): Nguyên nhân/cơ chế cốt lõi + hướng xử lý ngắn gọn (2–4 dòng) + đánh đổi cần lưu ý."
            );
          },
          en: function (ctx) {
            return (
              "For \"" + ctx.title + "\" (" + ctx.phase + "), generate 3 scenario-based Anki flashcards.\n" +
              "Rules:\n" +
              "- Do NOT write definition cards like \"What is X?\".\n" +
              "- Front: A realistic failure scenario or engineering trade-off decision.\n" +
              "- Back: Root mechanism + concise resolution (2–4 lines) + key trade-off."
            );
          }
        }
      }
    ],
    craft: [
      {
        key: "refactor",
        label: { vi: "Code Craft & Refactor", en: "Code Craft & Refactor" },
        hint: {
          vi: "Đi từ đoạn code có vấn đề → nguyên lý cốt lõi → Before/After → ranh giới tránh over-engineering.",
          en: "Go from smelly code → core principle → Before/After → boundary against over-engineering."
        },
        build: {
          vi: function (ctx) {
            return (
              "Hãy đóng vai Senior Java/Software Architect hướng dẫn mình một khái niệm/item cụ thể trong \"" + ctx.title + "\" (" + ctx.phase + ").\n" +
              "Hỏi mình muốn chọn Item/Pattern nào (hoặc tự đề xuất 1 mục quan trọng nhất) rồi trình bày gọn theo 4 phần:\n" +
              "1. Code có vấn đề (Anti-pattern): Một đoạn code ngắn dễ gặp ngoài thực tế.\n" +
              "2. Tại sao nó gây rắc rối khi bảo trì hoặc mở rộng?\n" +
              "3. Cách viết chuẩn (Before vs After) kèm giải thích ngắn gọn.\n" +
              "4. Ranh giới thực tế: Khi nào áp dụng là vừa đủ, khi nào là over-engineering?"
            );
          },
          en: function (ctx) {
            return (
              "Act as a Senior Software Architect coaching me on one specific item/pattern from \"" + ctx.title + "\" (" + ctx.phase + ").\n" +
              "Ask which item/pattern I want (or pick the highest-leverage one) and structure it in 4 concise parts:\n" +
              "1. Problematic code (anti-pattern) commonly seen in production.\n" +
              "2. Why it hurts maintainability or correctness.\n" +
              "3. Clean Refactor (Before vs After) with brief reasoning.\n" +
              "4. Pragmatic boundary: when it pays off vs when it becomes over-engineering."
            );
          }
        }
      },
      {
        key: "drill",
        label: { vi: "Bài tập tìm Smell", en: "Code Smell Drill" },
        hint: {
          vi: "Luyện phản xạ đọc code lỗi và tự refactor trong 1 Pomodoro 25 phút.",
          en: "Practice spotting smells and refactoring in one 25-minute Pomodoro."
        },
        build: {
          vi: function (ctx) {
            return (
              "Cho mình 1 bài tập thực hành nhỏ (làm trong 15 phút) dựa trên \"" + ctx.title + "\":\n" +
              "- Đưa 1 đoạn code (15–25 dòng) đang vi phạm nguyên lý hoặc có bug ngầm.\n" +
              "- CHƯA đưa lời giải ngay. Hãy đợi mình chỉ ra vấn đề và viết lại bản refactor, sau đó chấm điểm và nhận xét các edge-case mình bỏ sót."
            );
          },
          en: function (ctx) {
            return (
              "Give me a 15-minute hands-on drill based on \"" + ctx.title + "\":\n" +
              "- Provide a short snippet (15–25 lines) with subtle design smells or bugs.\n" +
              "- Do NOT reveal the solution yet. Wait for me to spot the issues and propose a refactor, then review my answer and point out missed edge cases."
            );
          }
        }
      }
    ],
    sysdesign: [
      {
        key: "mock",
        label: { vi: "Mock Interview (50p)", en: "Mock Interview (50m)" },
        hint: {
          vi: "Phù hợp cho phiên cuối tuần 50/10: chatbot đóng vai Interviewer hỏi ngược từng bước.",
          en: "Best for weekend 50/10 sessions: interactive mock interview step by step."
        },
        build: {
          vi: function (ctx) {
            return (
              "Hãy đóng vai Senior Staff Engineer phỏng vấn mình bài: \"" + ctx.title + "\" (" + ctx.phase + ").\n" +
              "Quy tắc:\n" +
              "- KHÔNG đưa thiết kế mẫu ngay. Hãy dẫn dắt lần lượt qua 4 chặng: (1) Làm rõ Requirements & Constraints → (2) Back-of-the-Envelope Estimation → (3) High-Level Design → (4) Deep Dive & Bottlenecks.\n" +
              "- Ở mỗi chặng, hãy để mình tự trả lời/đề xuất trước, rồi mới phản biện, hỏi xoáy thêm về scaling hoặc failure mode.\n" +
              "- Kết thúc buổi, chấm điểm theo rubric Senior và chỉ ra 2–3 điểm yếu nhất mình cần ôn lại.\n\n" +
              "Hãy ra đề bài mở đầu để mình bắt đầu hỏi làm rõ yêu cầu."
            );
          },
          en: function (ctx) {
            return (
              "Act as a Staff Engineer running a mock system design interview for: \"" + ctx.title + "\" (" + ctx.phase + ").\n" +
              "Rules:\n" +
              "- Do NOT show the solution upfront. Guide me step by step through: (1) Requirements & Constraints → (2) Back-of-the-Envelope Estimation → (3) High-Level Design → (4) Deep Dive & Bottlenecks.\n" +
              "- Wait for my answer at each stage before challenging my assumptions on scaling or failure modes.\n" +
              "- At the end, score my performance with a Senior rubric and list the top 2–3 gaps to review.\n\n" +
              "Give me the opening prompt so I can start clarifying requirements."
            );
          }
        }
      },
      {
        key: "walkthrough",
        label: { vi: "Guided Walkthrough", en: "Guided Walkthrough" },
        hint: {
          vi: "Khi mới học lần đầu: nắm kiến trúc chuẩn, luồng dữ liệu và bảng ước lượng nhanh.",
          en: "For first-time learning: grasp core architecture, data flow, and key numbers."
        },
        build: {
          vi: function (ctx) {
            return (
              "Hãy hướng dẫn mình hiểu kiến trúc cốt lõi của bài \"" + ctx.title + "\" (" + ctx.phase + ") thật súc tích để đọc trong 1 Pomodoro:\n" +
              "1. Functional & Non-functional Requirements cốt lõi nhất (3–4 gạch đầu dòng).\n" +
              "2. Ước lượng quy mô nhanh (QPS đọc/ghi, Storage, Bandwidth).\n" +
              "3. Kiến trúc High-Level (vẽ sơ đồ khối đơn giản + luồng Read/Write chính).\n" +
              "4. 2 điểm nghẽn (bottleneck) lớn nhất và cách xử lý chúng."
            );
          },
          en: function (ctx) {
            return (
              "Walk me through the core architecture of \"" + ctx.title + "\" (" + ctx.phase + ") concisely enough for one Pomodoro:\n" +
              "1. Core Functional & Non-functional Requirements (3–4 bullets).\n" +
              "2. Quick Back-of-the-Envelope numbers (Read/Write QPS, Storage, Bandwidth).\n" +
              "3. High-Level Architecture (simple block diagram + Read/Write paths).\n" +
              "4. Top 2 bottlenecks and how to mitigate them."
            );
          }
        }
      },
      {
        key: "deepdive",
        label: { vi: "Deep Dive & Scaling", en: "Deep Dive & Scaling" },
        hint: {
          vi: "Xoáy sâu vào 1 cơ chế khó hoặc kịch bản traffic tăng 10x / mất node.",
          en: "Zoom into one hard sub-problem, 10x load spikes, or node failures."
        },
        build: {
          vi: function (ctx) {
            return (
              "Trong bài thiết kế \"" + ctx.title + "\", mình đang muốn đào sâu vào kịch bản mở rộng và chịu lỗi:\n" +
              "1. Thành phần nào sẽ sập đầu tiên khi traffic tăng gấp 10 lần hoặc có hot-key/celebrity problem?\n" +
              "2. Nếu một region hoặc database primary bị rớt mạng, hệ thống đánh đổi Consistency vs Availability thế nào?\n" +
              "3. Liệt kê 2 quyết định kỹ thuật quan trọng nhất phân biệt thiết kế mức Junior và Senior trong bài này."
            );
          },
          en: function (ctx) {
            return (
              "For \"" + ctx.title + "\", help me deep-dive into scaling and failure handling:\n" +
              "1. Which component breaks first under a 10x traffic spike or hot-key/celebrity skew?\n" +
              "2. If a primary DB or region partitions, how does the design trade off Consistency vs Availability?\n" +
              "3. What 2 engineering decisions separate a Senior design from a Junior one here?"
            );
          }
        }
      }
    ],
    postmortem: [
      {
        key: "fivewhys",
        label: { vi: "Phân tích Postmortem (5 Whys)", en: "Postmortem (5 Whys)" },
        hint: {
          vi: "Mổ xẻ sự cố thật: triệu chứng → chuỗi domino → root cause → bài học kiến trúc.",
          en: "Dissect real outages: symptoms → cascade → root cause → architectural lessons."
        },
        build: {
          vi: function (ctx) {
            return (
              "Từ chủ đề \"" + ctx.title + "\", hãy chọn 1 sự cố hệ thống kinh điển (hoặc để mình nêu tên) và phân tích theo khung Postmortem:\n" +
              "1. Triệu chứng người dùng thấy bên ngoài.\n" +
              "2. Hiệu ứng domino: Vì sao một lỗi nhỏ lại lan ra làm sập toàn hệ thống?\n" +
              "3. Root Cause (5 Whys) ở tầng kiến trúc/vận hành.\n" +
              "4. Các cơ chế tự vệ (Circuit Breaker, Shed Load, Backpressure, Chaos Testing) để sự cố tương tự không lặp lại."
            );
          },
          en: function (ctx) {
            return (
              "From \"" + ctx.title + "\", pick one classic outage (or ask me to name one) and analyze it as a Blameless Postmortem:\n" +
              "1. External user-facing symptoms.\n" +
              "2. Cascading failure path: how did a small fault bring down the whole system?\n" +
              "3. Root Cause (5 Whys) at architecture/ops level.\n" +
              "4. Guardrails (Circuit Breakers, Load Shedding, Backpressure, Chaos Testing) to prevent recurrence."
            );
          }
        }
      },
      {
        key: "guardrails",
        label: { vi: "Checklist phòng ngừa", en: "Prevention Checklist" },
        hint: {
          vi: "Rút ra các nguyên tắc kiểm tra trước khi deploy lên production.",
          en: "Extract a pre-production reliability checklist."
        },
        build: {
          vi: function (ctx) {
            return (
              "Hãy đúc kết từ \"" + ctx.title + "\" thành một checklist 5 điểm mà kỹ sư Backend/System cần kiểm tra trước khi đưa dịch vụ lên production (liên quan tới retry storm, timeout, queue backlog, và rollback)."
            );
          },
          en: function (ctx) {
            return (
              "Distill \"" + ctx.title + "\" into a 5-point production readiness checklist covering retry storms, timeouts, queue backlogs, and safe rollbacks."
            );
          }
        }
      }
    ],
    ux: [
      {
        key: "norman",
        label: { vi: "Phân tích UX (Don Norman)", en: "UX Principles (Don Norman)" },
        hint: {
          vi: "Hiểu nhanh Affordance, Signifier, Feedback, Conceptual Model qua ví dụ đời thực.",
          en: "Grasp Affordance, Signifier, Feedback, and Conceptual Model with concrete examples."
        },
        build: {
          vi: function (ctx) {
            return (
              "Mình đang đọc \"" + ctx.title + "\". Hãy giải thích ngắn gọn bằng ví dụ phần mềm/đời thực:\n" +
              "1. Phân biệt rõ Affordance, Signifier, Mapping và Feedback.\n" +
              "2. Vì sao lỗi thao tác của người dùng (Human Error) thường thực chất là lỗi thiết kế (Design Error)?\n" +
              "3. Chọn 1 tính năng phần mềm phổ biến và chỉ ra cách cải thiện nó theo nguyên lý Don Norman."
            );
          },
          en: function (ctx) {
            return (
              "I am reading \"" + ctx.title + "\". Explain concisely with everyday and software examples:\n" +
              "1. Distinguish Affordance, Signifier, Mapping, and Feedback.\n" +
              "2. Why \"human error\" is usually a design error.\n" +
              "3. Pick one everyday software UI and show how Don Norman's principles would improve it."
            );
          }
        }
      },
      {
        key: "critique",
        label: { vi: "Đánh giá sản phẩm thực tế", en: "Real Product Critique" },
        hint: {
          vi: "Thực hành soi lỗi UX trên app hoặc website bạn dùng hằng ngày.",
          en: "Practice critiquing an app or website you use daily."
        },
        build: {
          vi: function (ctx) {
            return (
              "Hãy đóng vai UX Mentor cùng mình thực hành phân tích theo \"" + ctx.title + "\":\n" +
              "Đặt cho mình 3 câu hỏi gợi ý để mình tự mổ xẻ một màn hình/tính năng gây khó chịu trong ứng dụng [tên app bạn chọn], sau đó góp ý thêm góc nhìn chuyên sâu."
            );
          },
          en: function (ctx) {
            return (
              "Act as a UX Mentor helping me apply \"" + ctx.title + "\":\n" +
              "Give me 3 guiding questions to critique a frustrating flow in [app name], then review my analysis with deeper UX insights."
            );
          }
        }
      }
    ],
    english: [
      {
        key: "english",
        label: { vi: "Luồng 30% Tiếng Anh (T2/4/6)", en: "30% English Track (Mon/Wed/Fri)" },
        hint: {
          vi: "Phiên nhẹ 15–20 phút buổi tối ngày tập luyện — giữ đều phản xạ tiếng Anh kỹ thuật.",
          en: "Light 15–20 minute workout-day session to build technical English fluency."
        },
        build: {
          vi: function (ctx) {
            return ctx.customVi || "";
          },
          en: function (ctx) {
            return ctx.customEn || "";
          }
        }
      }
    ]
  };

  /* ---------- Toast ---------- */
  var toastEl = document.createElement("div");
  toastEl.className = "rt-toast";
  toastEl.setAttribute("role", "status");
  toastEl.setAttribute("aria-live", "polite");
  document.body.appendChild(toastEl);

  var toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2400);
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(okMsg);
        },
        function () {
          fallbackCopy(text, okMsg);
        }
      );
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(okMsg);
    } catch (e) {
      showToast("Không copy tự động được — hãy nhấn Ctrl+C.");
    }
    document.body.removeChild(ta);
  }

  /* ---------- Prompt Modal ---------- */
  var currentLang = safeGet(LANG_KEY, "vi") === "en" ? "en" : "vi";
  var currentCtx = null;
  var currentTabIdx = 0;

  var promptBackdrop = document.createElement("div");
  promptBackdrop.className = "rt-backdrop hidden";
  promptBackdrop.innerHTML =
    '<div class="rt-modal" role="dialog" aria-modal="true" aria-labelledby="rtPromptTitle">' +
    '  <div class="rt-modal-header">' +
    '    <div>' +
    '      <div id="rtPromptKicker" class="rt-modal-kicker"></div>' +
    '      <h2 id="rtPromptTitle" class="rt-modal-title"></h2>' +
    '    </div>' +
    '    <div class="rt-header-right">' +
    '      <div class="rt-lang-toggle" role="group" aria-label="Prompt language">' +
    '        <button type="button" class="rt-lang-btn" data-lang="vi">VI</button>' +
    '        <button type="button" class="rt-lang-btn" data-lang="en">EN</button>' +
    '      </div>' +
    '      <button type="button" class="rt-close-btn" data-close-modal aria-label="Đóng">&times;</button>' +
    '    </div>' +
    '  </div>' +
    '  <div class="rt-modal-body">' +
    '    <div id="rtPromptTabs" class="rt-tabs"></div>' +
    '    <p id="rtPromptHint" class="rt-hint"></p>' +
    '    <textarea id="rtPromptText" class="rt-textarea" spellcheck="false"></textarea>' +
    '    <div class="rt-actions">' +
    '      <button type="button" id="rtCopyPromptBtn" class="rt-primary-btn">Copy Prompt</button>' +
    '      <div class="rt-bot-links">' +
    '        <span class="rt-bot-label">Mở nhanh:</span>' +
    '        <button type="button" class="rt-secondary-btn" data-bot="chatgpt">ChatGPT</button>' +
    '        <button type="button" class="rt-secondary-btn" data-bot="claude">Claude</button>' +
    '        <button type="button" class="rt-secondary-btn" data-bot="gemini">Gemini</button>' +
    '        <button type="button" class="rt-secondary-btn" data-bot="perplexity">Perplexity</button>' +
    '      </div>' +
    '    </div>' +
    '  </div>' +
    '</div>';
  document.body.appendChild(promptBackdrop);

  var promptKicker = document.getElementById("rtPromptKicker");
  var promptTitle = document.getElementById("rtPromptTitle");
  var promptTabs = document.getElementById("rtPromptTabs");
  var promptHint = document.getElementById("rtPromptHint");
  var promptTextarea = document.getElementById("rtPromptText");
  var copyPromptBtn = document.getElementById("rtCopyPromptBtn");

  function renderPromptModal() {
    if (!currentCtx) return;
    var list = TEMPLATES[currentCtx.category] || TEMPLATES.concept;
    if (currentTabIdx >= list.length) currentTabIdx = 0;

    promptKicker.textContent = currentCtx.phase;
    promptTitle.textContent = currentCtx.title;

    var langBtns = promptBackdrop.querySelectorAll(".rt-lang-btn");
    langBtns.forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
    });

    promptTabs.innerHTML = "";
    list.forEach(function (tpl, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rt-tab-btn" + (idx === currentTabIdx ? " active" : "");
      btn.textContent = tpl.label[currentLang];
      btn.addEventListener("click", function () {
        currentTabIdx = idx;
        renderPromptModal();
      });
      promptTabs.appendChild(btn);
    });

    var activeTpl = list[currentTabIdx];
    promptHint.textContent = activeTpl.hint[currentLang];
    promptTextarea.value = activeTpl.build[currentLang](currentCtx);
  }

  function openPromptModal(ctx, initialTabKey) {
    currentCtx = ctx;
    var list = TEMPLATES[ctx.category] || TEMPLATES.concept;
    currentTabIdx = 0;
    if (initialTabKey) {
      for (var i = 0; i < list.length; i += 1) {
        if (list[i].key === initialTabKey) {
          currentTabIdx = i;
          break;
        }
      }
    }
    renderPromptModal();
    promptBackdrop.classList.remove("hidden");
    promptTextarea.focus();
  }

  function closePromptModal() {
    promptBackdrop.classList.add("hidden");
  }

  promptBackdrop.addEventListener("click", function (e) {
    if (e.target === promptBackdrop || e.target.hasAttribute("data-close-modal")) {
      closePromptModal();
    }
  });

  promptBackdrop.querySelectorAll(".rt-lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      currentLang = btn.getAttribute("data-lang");
      safeSet(LANG_KEY, currentLang);
      renderPromptModal();
    });
  });

  copyPromptBtn.addEventListener("click", function () {
    copyText(
      promptTextarea.value,
      currentLang === "vi" ? "Đã copy prompt vào clipboard!" : "Prompt copied to clipboard!"
    );
  });

  promptBackdrop.querySelectorAll("[data-bot]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var bot = btn.getAttribute("data-bot");
      var text = promptTextarea.value.trim();
      var encoded = encodeURIComponent(text);

      if (bot === "chatgpt") {
        window.open("https://chatgpt.com/?q=" + encoded, "_blank", "noopener");
      } else if (bot === "claude") {
        window.open("https://claude.ai/new?q=" + encoded, "_blank", "noopener");
      } else if (bot === "perplexity") {
        window.open("https://www.perplexity.ai/search?q=" + encoded, "_blank", "noopener");
      } else if (bot === "gemini") {
        copyText(text, "Đã copy prompt — nhấn Ctrl+V vào Gemini!");
        window.open("https://gemini.google.com/app", "_blank", "noopener");
      }
    });
  });

  /* ---------- Enrich Roadmap Items with Metadata, Badges, Slices & Prompt ---------- */
  var sliceState = loadJson(SLICES_KEY, {});
  var itemsRegistry = [];
  var checkboxes = Array.prototype.slice.call(
    document.querySelectorAll('li.item input[type="checkbox"][data-id]')
  );

  checkboxes.forEach(function (cb) {
    var li = cb.closest("li.item");
    if (!li) return;
    var id = cb.getAttribute("data-id");
    var mainLink = li.querySelector("a.main-link");
    var sec = li.closest("section.phase");
    var phaseTitleEl = sec ? sec.querySelector(".phase-title") : null;
    var meta = META_ITEMS[id] || { tier: "T2", slot: "deep", core: false };
    var parentTitle = mainLink ? mainLink.textContent.trim() : id;
    var phaseTitle = phaseTitleEl ? phaseTitleEl.textContent.trim() : "KNOWLEDGE";
    var category = getCategory(id);

    li.setAttribute("data-tier", meta.tier);
    li.setAttribute("data-slot", meta.slot);
    li.setAttribute("data-core", meta.core ? "1" : "0");

    /* Insert compact tier & core badges before main link */
    var badgeGroup = document.createElement("span");
    badgeGroup.className = "rt-badge-group";
    if (meta.core) {
      var coreBadge = document.createElement("span");
      coreBadge.className = "rt-tier-badge rt-tier-core";
      coreBadge.textContent = "CORE";
      coreBadge.title = "Khối ưu tiên cao theo Lát cắt dọc";
      badgeGroup.appendChild(coreBadge);
    }
    var tierBadge = document.createElement("span");
    tierBadge.className = "rt-tier-badge rt-tier-" + meta.tier.toLowerCase();
    tierBadge.textContent = meta.tier;
    tierBadge.title =
      meta.tier === "T1"
        ? "Tầng 1: Biết tên & mục đích (~60%)"
        : meta.tier === "T2"
          ? "Tầng 2: Cơ chế & Trade-offs (~30%)"
          : "Tầng 3: Tự vẽ từ trang trắng (~10%)";
    badgeGroup.appendChild(tierBadge);
    if (mainLink) {
      li.insertBefore(badgeGroup, mainLink);
    } else {
      li.appendChild(badgeGroup);
    }

    var actions = li.querySelector(".item-actions");
    if (!actions) {
      actions = document.createElement("span");
      actions.className = "item-actions";
      li.appendChild(actions);
    }

    /* Atomic Slices toggle + collapsible panel */
    var slices = Array.isArray(meta.slices) ? meta.slices : [];
    var sliceToggleBtn = null;
    var slicesPanel = null;

    function updateSliceSummary() {
      if (!sliceToggleBtn || slices.length === 0) return;
      var doneCount = 0;
      slices.forEach(function (s) {
        if (sliceState[s.id]) doneCount += 1;
      });
      var unitMin = slices[0].minutes || 25;
      sliceToggleBtn.textContent = doneCount + "/" + slices.length + " ý · " + unitMin + "p";
      sliceToggleBtn.classList.toggle("is-complete", doneCount === slices.length);
    }

    if (slices.length > 0) {
      sliceToggleBtn = document.createElement("button");
      sliceToggleBtn.type = "button";
      sliceToggleBtn.className = "rt-slice-toggle";
      sliceToggleBtn.title = "Mở danh sách khái niệm nguyên tử (" + (slices[0].minutes || 25) + "p/ý)";
      updateSliceSummary();
      actions.appendChild(sliceToggleBtn);

      slicesPanel = document.createElement("div");
      slicesPanel.className = "rt-slices-panel hidden";

      slices.forEach(function (sl) {
        var row = document.createElement("div");
        row.className = "rt-slice-row" + (sliceState[sl.id] ? " is-done" : "");

        var scb = document.createElement("input");
        scb.type = "checkbox";
        scb.checked = Boolean(sliceState[sl.id]);
        scb.setAttribute("aria-label", sl.title);
        scb.addEventListener("change", function () {
          if (scb.checked) {
            sliceState[sl.id] = true;
          } else {
            delete sliceState[sl.id];
          }
          row.classList.toggle("is-done", scb.checked);
          saveJson(SLICES_KEY, sliceState);
          updateSliceSummary();
          renderTodayFocus();
        });

        var stitle = document.createElement("span");
        stitle.className = "rt-slice-title";
        stitle.textContent = sl.title;

        var smin = document.createElement("span");
        smin.className = "rt-slice-min";
        smin.textContent = (sl.minutes || 25) + "p";

        var sprompt = document.createElement("button");
        sprompt.type = "button";
        sprompt.className = "prompt-pill";
        sprompt.textContent = "Prompt";
        sprompt.addEventListener("click", function () {
          openPromptModal({
            id: sl.id,
            category: category,
            title: sl.title + " — " + parentTitle,
            sliceTitle: sl.title,
            minutes: sl.minutes || 25,
            phase: phaseTitle
          });
        });

        row.appendChild(scb);
        row.appendChild(stitle);
        row.appendChild(smin);
        row.appendChild(sprompt);
        slicesPanel.appendChild(row);
      });

      sliceToggleBtn.addEventListener("click", function () {
        var willOpen = slicesPanel.classList.contains("hidden");
        slicesPanel.classList.toggle("hidden", !willOpen);
        sliceToggleBtn.classList.toggle("is-open", willOpen);
      });

      li.appendChild(slicesPanel);
    }

    var ctx = {
      id: id,
      category: category,
      title: parentTitle,
      phase: phaseTitle
    };

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "prompt-pill";
    btn.textContent = "Prompt";
    btn.title = "Mở prompt mẫu để học hoặc tra cứu với Chatbot";
    btn.addEventListener("click", function () {
      openPromptModal(ctx);
    });
    actions.appendChild(btn);

    itemsRegistry.push({
      id: id,
      li: li,
      cb: cb,
      href: mainLink ? mainLink.getAttribute("href") : "#",
      title: parentTitle,
      phase: phaseTitle,
      category: category,
      meta: meta,
      slices: slices
    });

    cb.addEventListener("change", function () {
      renderTodayFocus();
      if (activeChip === "todo") {
        applyCombinedFilter();
      }
    });
  });

  /* ---------- Today's Focus Panel + 30% English Track ---------- */
  var roadmapMain = document.getElementById("roadmap");
  var todayCard = document.createElement("section");
  todayCard.id = "rtTodayCard";
  todayCard.className = "rt-today-card";

  var filterBar = document.createElement("div");
  filterBar.id = "rtFilterBar";
  filterBar.className = "rt-filter-bar";

  if (roadmapMain) {
    roadmapMain.insertBefore(filterBar, roadmapMain.firstChild);
    roadmapMain.insertBefore(todayCard, filterBar);
  }

  function detectDefaultMode() {
    var d = new Date().getDay();
    if (d === 0 || d === 6) return "weekend";
    if (d === 2 || d === 4) return "deep";
    return "light";
  }

  function getDayLabel() {
    var labels = [
      "Chủ Nhật · Phiên sâu cuối tuần",
      "Thứ Hai · Ngày tập luyện (Nhẹ)",
      "Thứ Ba · Ngày học sâu",
      "Thứ Tư · Ngày tập luyện (Nhẹ)",
      "Thứ Năm · Ngày học sâu",
      "Thứ Sáu · Ngày tập luyện (Nhẹ)",
      "Thứ Bảy · Phiên cuối tuần"
    ];
    return labels[new Date().getDay()];
  }

  function getIsoWeekKey() {
    var d = new Date();
    var utc = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    var dayNum = utc.getUTCDay() || 7;
    utc.setUTCDate(utc.getUTCDate() + 4 - dayNum);
    var yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
    var weekNo = Math.ceil((((utc - yearStart) / 86400000) + 1) / 7);
    return utc.getUTCFullYear() + "-W" + String(weekNo).padStart(2, "0");
  }

  function loadEnglishWeek() {
    var wk = getIsoWeekKey();
    var saved = loadJson(EN_WEEK_KEY, null);
    if (!saved || saved.week !== wk) {
      return { week: wk, days: { t2: false, t4: false, t6: false } };
    }
    return saved;
  }

  var activeTodayMode = detectDefaultMode();

  function pickRecommendation(mode) {
    var i, item, j, sl;

    if (mode === "light") {
      for (i = 0; i < itemsRegistry.length; i += 1) {
        item = itemsRegistry[i];
        if (!item.cb.checked && item.meta.slot === "light") {
          return {
            item: item,
            slice: null,
            preset: "weekday",
            promptTab: null,
            sub: "Đọc lướt Tầng 1 (15–25p) hoặc kết hợp luồng 30% Tiếng Anh bên dưới."
          };
        }
      }
    }

    if (mode === "deep") {
      /* Prioritize core deep items with incomplete slices */
      for (i = 0; i < itemsRegistry.length; i += 1) {
        item = itemsRegistry[i];
        if (!item.cb.checked && item.meta.core && item.meta.slot === "deep") {
          for (j = 0; j < item.slices.length; j += 1) {
            sl = item.slices[j];
            if (!sliceState[sl.id]) {
              return {
                item: item,
                slice: sl,
                preset: "weekday",
                promptTab: "tutor",
                sub: "1 Pomodoro 25/5 · Khái niệm nguyên tử thuộc nhóm Core (T3/T5)."
              };
            }
          }
          return {
            item: item,
            slice: null,
            preset: "weekday",
            promptTab: "tutor",
            sub: "1 Pomodoro 25/5 · Tập trung hoàn thành 1 phần cốt lõi."
          };
        }
      }
      /* Fallback to any incomplete deep or jit item */
      for (i = 0; i < itemsRegistry.length; i += 1) {
        item = itemsRegistry[i];
        if (!item.cb.checked && (item.meta.slot === "deep" || item.meta.slot === "jit")) {
          return {
            item: item,
            slice: item.slices[0] || null,
            preset: "weekday",
            promptTab: "tutor",
            sub: "1 Pomodoro 25/5 · Đào sâu cơ chế và điểm gãy."
          };
        }
      }
    }

    if (mode === "weekend") {
      var pass;
      for (pass = 0; pass < 2; pass += 1) {
        for (i = 0; i < itemsRegistry.length; i += 1) {
          item = itemsRegistry[i];
          if (!item.cb.checked && item.meta.slot === "weekend" && (pass === 1 || item.meta.core)) {
            for (j = 0; j < item.slices.length; j += 1) {
              sl = item.slices[j];
              if (!sliceState[sl.id]) {
                return {
                  item: item,
                  slice: sl,
                  preset: "weekend",
                  promptTab: "mock",
                  sub: "Phiên sâu cuối tuần 50/10 · Giữ mạch thiết kế trọn vẹn, nghỉ 10p rời màn hình."
                };
              }
            }
            return {
              item: item,
              slice: null,
              preset: "weekend",
              promptTab: "mock",
              sub: "Phiên sâu cuối tuần 50/10 · Thực hành Mock Interview hoặc tự vẽ High-Level Design."
            };
          }
        }
      }
    }

    if (mode === "floor") {
      var reviewCandidate = null;
      for (i = itemsRegistry.length - 1; i >= 0; i -= 1) {
        if (itemsRegistry[i].cb.checked && itemsRegistry[i].meta.core) {
          reviewCandidate = itemsRegistry[i];
          break;
        }
      }
      if (!reviewCandidate) {
        for (i = 0; i < itemsRegistry.length; i += 1) {
          if (itemsRegistry[i].meta.core) {
            reviewCandidate = itemsRegistry[i];
            break;
          }
        }
      }
      if (reviewCandidate) {
        return {
          item: reviewCandidate,
          slice: null,
          preset: "floor",
          promptTab: reviewCandidate.category === "concept" ? "anki" : null,
          sub: "Floor Rule (20p): Ngày mệt chỉ ôn 2 câu tình huống rồi đi ngủ trước 22:30."
        };
      }
    }

    /* Final fallback if all items in mode are complete */
    for (i = 0; i < itemsRegistry.length; i += 1) {
      if (!itemsRegistry[i].cb.checked) {
        return {
          item: itemsRegistry[i],
          slice: itemsRegistry[i].slices[0] || null,
          preset: mode === "weekend" ? "weekend" : "weekday",
          promptTab: null,
          sub: "Mục tiếp theo chưa hoàn thành trên lộ trình."
        };
      }
    }

    return null;
  }

  function renderTodayFocus() {
    var rec = pickRecommendation(activeTodayMode);
    var modes = [
      { id: "light", label: "T2/4/6 Nhẹ" },
      { id: "deep", label: "T3/5 Sâu" },
      { id: "weekend", label: "Cuối tuần" },
      { id: "floor", label: "Floor 20p" }
    ];

    var html =
      '<div class="rt-today-top">' +
      '  <div class="rt-today-heading">' +
      '    <span class="rt-today-kicker">Phiên học hôm nay</span>' +
      '    <span class="rt-today-day">' + getDayLabel() + '</span>' +
      '  </div>' +
      '  <div class="rt-mode-switch" role="group" aria-label="Chế độ phiên học">';

    modes.forEach(function (m) {
      html +=
        '<button type="button" class="rt-mode-btn' +
        (m.id === activeTodayMode ? " active" : "") +
        '" data-today-mode="' + m.id + '">' +
        m.label +
        "</button>";
    });
    html += "  </div></div>";

    if (activeTodayMode === "light" && EN_PROMPTS.length > 0) {
      var enWeek = loadEnglishWeek();
      html += '<div class="rt-en-strip">';
      html += '  <div class="rt-en-left"><span class="rt-en-label">30% Tiếng Anh:</span>';
      EN_PROMPTS.forEach(function (ep, idx) {
        html +=
          '<button type="button" class="rt-secondary-btn" data-en-idx="' + idx + '">' +
          ep.label +
          "</button>";
      });
      html += "  </div>";
      html += '  <div class="rt-en-checks" title="Theo dõi 3 buổi Tiếng Anh nhẹ trong tuần">';
      ["t2", "t4", "t6"].forEach(function (dKey) {
        var checkedAttr = enWeek.days[dKey] ? " checked" : "";
        html +=
          '<label class="rt-en-check"><input type="checkbox" data-en-day="' +
          dKey +
          '"' +
          checkedAttr +
          "> " +
          dKey.toUpperCase() +
          "</label>";
      });
      html += "  </div></div>";
    }

    if (rec) {
      var displayTitle = rec.slice
        ? rec.slice.title
        : rec.item.title;
      var metaLine =
        rec.item.phase +
        " · " +
        rec.item.title +
        " · " +
        rec.item.meta.tier +
        (rec.item.meta.core ? " · CORE" : "");
      var pomoBtnLabel =
        rec.preset === "weekend"
          ? "Bắt đầu Pomo 50/10"
          : rec.preset === "floor"
            ? "Bắt đầu Pomo 20p"
            : "Bắt đầu Pomo 25/5";

      html +=
        '<div class="rt-today-body">' +
        '  <div class="rt-today-info">' +
        '    <div class="rt-today-meta">' + escapeHtml(metaLine) + "</div>" +
        '    <h2 class="rt-today-title"><a href="' + escapeHtml(rec.item.href) + '">' + escapeHtml(displayTitle) + "</a></h2>" +
        '    <p class="rt-today-sub">' + escapeHtml(rec.sub) + "</p>" +
        "  </div>" +
        '  <div class="rt-today-cta">' +
        '    <button type="button" class="rt-primary-btn" id="rtStartTodayPomo">' + pomoBtnLabel + "</button>" +
        '    <button type="button" class="rt-secondary-btn" id="rtOpenTodayPrompt">Mở Prompt</button>' +
        "  </div>" +
        "</div>";
    } else {
      html +=
        '<div class="rt-today-body">' +
        '  <div class="rt-today-info">' +
        '    <h2 class="rt-today-title">Bạn đã hoàn thành toàn bộ lộ trình hiện có!</h2>' +
        '    <p class="rt-today-sub">Chuyển sang chế độ Floor 20p để ôn lại các thẻ tình huống cũ.</p>' +
        "  </div>" +
        "</div>";
    }

    todayCard.innerHTML = html;

    todayCard.querySelectorAll("[data-today-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeTodayMode = btn.getAttribute("data-today-mode");
        renderTodayFocus();
      });
    });

    todayCard.querySelectorAll("[data-en-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-en-idx"));
        var ep = EN_PROMPTS[idx];
        if (!ep) return;
        openPromptModal({
          id: ep.id,
          category: "english",
          title: ep.title,
          phase: "30% Tiếng Anh · Ngày tập luyện (T2/T4/T6)",
          customVi: ep.vi,
          customEn: ep.en
        });
      });
    });

    todayCard.querySelectorAll("[data-en-day]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var wkObj = loadEnglishWeek();
        wkObj.days[cb.getAttribute("data-en-day")] = cb.checked;
        saveJson(EN_WEEK_KEY, wkObj);
      });
    });

    var startBtn = document.getElementById("rtStartTodayPomo");
    if (startBtn && rec) {
      startBtn.addEventListener("click", function () {
        startPomodoroPreset(rec.preset);
      });
    }

    var promptBtn = document.getElementById("rtOpenTodayPrompt");
    if (promptBtn && rec) {
      promptBtn.addEventListener("click", function () {
        openPromptModal(
          {
            id: rec.slice ? rec.slice.id : rec.item.id,
            category: rec.item.category,
            title: rec.slice ? rec.slice.title + " — " + rec.item.title : rec.item.title,
            sliceTitle: rec.slice ? rec.slice.title : null,
            minutes: rec.slice ? rec.slice.minutes : 25,
            phase: rec.item.phase
          },
          rec.promptTab
        );
      });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- Schedule & Tier Filter Bar ---------- */
  var activeChip = "all";
  var CHIPS = [
    { id: "all", label: "Tất cả (47)" },
    { id: "light", label: "T2/4/6 Nhẹ (T1)" },
    { id: "deep", label: "T3/5 Sâu (10 Core)" },
    { id: "weekend", label: "Cuối tuần (Design)" },
    { id: "jit", label: "Just-in-Time" },
    { id: "todo", label: "Chưa học" }
  ];

  function renderFilterBar() {
    var html = '<span class="rt-filter-label">Lọc theo nhịp:</span>';
    CHIPS.forEach(function (ch) {
      html +=
        '<button type="button" class="rt-chip' +
        (ch.id === activeChip ? " active" : "") +
        '" data-chip="' +
        ch.id +
        '">' +
        ch.label +
        "</button>";
    });
    filterBar.innerHTML = html;

    filterBar.querySelectorAll("[data-chip]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeChip = btn.getAttribute("data-chip");
        renderFilterBar();
        applyCombinedFilter();
      });
    });
  }

  var filterInput = document.getElementById("filterInput");
  var emptyState = document.getElementById("emptyState");
  var sections = Array.prototype.slice.call(document.querySelectorAll("section.phase"));

  function itemMatchesChip(item) {
    if (activeChip === "all") return true;
    var cb = item.querySelector('input[type="checkbox"][data-id]');
    if (!cb) return false;
    if (activeChip === "todo") return !cb.checked;
    return item.getAttribute("data-slot") === activeChip;
  }

  function applyCombinedFilter() {
    var q = filterInput ? filterInput.value.trim().toLowerCase() : "";
    var visibleSections = 0;

    sections.forEach(function (sec) {
      var items = Array.prototype.slice.call(sec.querySelectorAll("li.item"));
      var matchedInSection = 0;

      items.forEach(function (item) {
        var text = item.textContent.toLowerCase();
        var textMatch = !q || text.indexOf(q) !== -1;
        var chipMatch = itemMatchesChip(item);
        var match = textMatch && chipMatch;
        item.classList.toggle("hidden", !match);
        if (match) matchedInSection += 1;
      });

      var lists = Array.prototype.slice.call(sec.querySelectorAll("ul.item-list"));
      lists.forEach(function (ul) {
        var prev = ul.previousElementSibling;
        if (prev && prev.classList.contains("subgroup-title")) {
          var hasVisible = Boolean(ul.querySelector("li.item:not(.hidden)"));
          prev.classList.toggle("hidden", !hasVisible);
        }
      });

      var showSection = (!q && activeChip === "all") || matchedInSection > 0;
      sec.classList.toggle("hidden", !showSection);

      if ((q || activeChip !== "all") && matchedInSection > 0) {
        var det = sec.querySelector("details");
        if (det) det.open = true;
      }

      if (showSection) visibleSections += 1;
    });

    if (emptyState) {
      emptyState.classList.toggle("hidden", visibleSections > 0);
    }
  }

  if (filterInput) {
    filterInput.addEventListener("input", applyCombinedFilter);
  }

  var resetBtn = document.getElementById("resetBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      window.setTimeout(function () {
        renderTodayFocus();
        applyCombinedFilter();
      }, 0);
    });
  }

  /* ---------- Quick Schedule Modal ---------- */
  var scheduleBtn = document.getElementById("scheduleBtn");
  var scheduleBackdrop = document.createElement("div");
  scheduleBackdrop.className = "rt-backdrop hidden";
  scheduleBackdrop.innerHTML =
    '<div class="rt-modal rt-modal-wide" role="dialog" aria-modal="true" aria-labelledby="rtSchedTitle">' +
    '  <div class="rt-modal-header">' +
    '    <div>' +
    '      <div class="rt-modal-kicker">Nhịp học bền vững · ~8–10 giờ/tuần</div>' +
    '      <h2 id="rtSchedTitle" class="rt-modal-title">Lịch Học Chống Quá Tải &amp; Pomodoro Lai</h2>' +
    '    </div>' +
    '    <div class="rt-header-right">' +
    '      <button type="button" class="rt-close-btn" data-close-sched aria-label="Đóng">&times;</button>' +
    '    </div>' +
    '  </div>' +
    '  <div class="rt-modal-body">' +
    '    <table class="rt-schedule-grid">' +
    '      <thead>' +
    '        <tr>' +
    '          <th>Nhịp ngày</th>' +
    '          <th>Preset Pomodoro</th>' +
    '          <th>Nội dung (70% KNOWLEDGE · 30% Tiếng Anh)</th>' +
    '        </tr>' +
    '      </thead>' +
    '      <tbody>' +
    '        <tr>' +
    '          <td><strong>T2 – T4 – T6</strong><br><span class="rt-hint">Ngày tập luyện (19:35–20:20)</span></td>' +
    '          <td><strong>25 / 5</strong><br>(1–2 Pomo)</td>' +
    '          <td>Học nhẹ: Tiếng Anh (nghe/nói, flashcard) hoặc đọc lướt Tầng 1 (Item Phase 0 / Intro). Sau đó giải trí 60–70p.</td>' +
    '        </tr>' +
    '        <tr>' +
    '          <td><strong>T3 – T5</strong><br><span class="rt-hint">Ngày học sâu (19:35–21:05)</span></td>' +
    '          <td><strong>25 / 5</strong><br>(2–3 Pomo)</td>' +
    '          <td>Học sâu <strong>KNOWLEDGE</strong>: đúng <strong>1 khái niệm nguyên tử</strong> (Phase 1–2 hoặc Concurrency) bằng nút <code>Prompt</code>.</td>' +
    '        </tr>' +
    '        <tr>' +
    '          <td><strong>Chủ Nhật sáng</strong><br><span class="rt-hint">Ưu tiên #1 tuần</span></td>' +
    '          <td><strong>50 / 10</strong><br>(2 Pomo)</td>' +
    '          <td>1 bài <strong>System Design (Phase 3–4)</strong> kiểu Mock Interview hoặc Active Recall tổng hợp cả tuần.</td>' +
    '        </tr>' +
    '        <tr>' +
    '          <td><strong>Thứ Bảy chiều</strong><br><span class="rt-hint">Tùy sức</span></td>' +
    '          <td><strong>50 / 10</strong><br>(1–2 Pomo)</td>' +
    '          <td>Thực hành / đọc sâu bổ sung <em>hoặc nghỉ hoàn toàn</em> nếu trong tuần đã làm việc căng.</td>' +
    '        </tr>' +
    '      </tbody>' +
    '    </table>' +
    '    <div class="rt-rules-box">' +
    '      <strong>3 Quy tắc chống quá tải bắt buộc:</strong>' +
    '      <ul>' +
    '        <li><strong>Nghỉ 5p / 10p Không Màn Hình:</strong> Rời ghế uống nước, giãn cơ — không mở MXH/YouTube giữa các Pomodoro.</li>' +
    '        <li><strong>Trượt, không cắt ngủ:</strong> Ngày có việc gia đình đột xuất thì bỏ qua phiên học hôm đó, tuyệt đối ngủ trước 22:30.</li>' +
    '        <li><strong>Floor Rule (20 phút):</strong> Hôm nào kiệt sức chỉ bật preset <code>20p</code> ôn 2 câu tình huống cũ rồi nghỉ sớm.</li>' +
    '      </ul>' +
    '    </div>' +
    '    <div class="rt-actions">' +
    '      <a class="rt-secondary-btn" href="STUDY-SCHEDULE.md" target="_blank" rel="noopener">Mở toàn bộ STUDY-SCHEDULE.md</a>' +
    '      <button type="button" class="rt-primary-btn" data-close-sched>Đã hiểu</button>' +
    '    </div>' +
    '  </div>' +
    '</div>';
  document.body.appendChild(scheduleBackdrop);

  function closeScheduleModal() {
    scheduleBackdrop.classList.add("hidden");
  }

  if (scheduleBtn) {
    scheduleBtn.addEventListener("click", function () {
      scheduleBackdrop.classList.remove("hidden");
    });
  }

  scheduleBackdrop.addEventListener("click", function (e) {
    if (e.target === scheduleBackdrop || e.target.hasAttribute("data-close-sched")) {
      closeScheduleModal();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closePromptModal();
      closeScheduleModal();
    }
  });

  /* ---------- Hybrid Pomodoro Widget ---------- */
  var PRESETS = {
    weekday: { label: "25/5", focus: 25 * 60, brk: 5 * 60, desc: "Ngày thường (25/5)" },
    weekend: { label: "50/10", focus: 50 * 60, brk: 10 * 60, desc: "Cuối tuần (50/10)" },
    floor: { label: "20p", focus: 20 * 60, brk: 5 * 60, desc: "Floor Rule (20/5)" }
  };

  function todayKey() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function getTodayCount() {
    var obj = loadJson(POMO_STATS_KEY, {});
    return Number(obj[todayKey()] || 0);
  }

  function incrementTodayCount() {
    var obj = loadJson(POMO_STATS_KEY, {});
    var key = todayKey();
    obj[key] = Number(obj[key] || 0) + 1;
    saveJson(POMO_STATS_KEY, obj);
    return obj[key];
  }

  function playChime() {
    if (!soundOn) return;
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      var ctx = new AudioCtx();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.55);
    } catch (e) {
      /* Ignore audio restrictions */
    }
  }

  var savedPreset = safeGet(POMO_PRESET_KEY, "weekday");
  if (!PRESETS[savedPreset]) savedPreset = "weekday";
  var soundOn = safeGet(POMO_SOUND_KEY, "1") !== "0";

  var pomoState = {
    preset: savedPreset,
    phase: "focus",
    running: false,
    remaining: PRESETS[savedPreset].focus,
    intervalId: null,
    expanded: false
  };

  var pomoWrap = document.createElement("div");
  pomoWrap.className = "rt-pomo is-focus";
  pomoWrap.innerHTML =
    '<button type="button" class="rt-pomo-pill" id="rtPomoPill" title="Mở Hybrid Pomodoro">' +
    '  <span class="rt-pomo-dot"></span>' +
    '  <span id="rtPomoPillText">Pomo 25:00</span>' +
    "</button>" +
    '<div class="rt-pomo-card hidden" id="rtPomoCard">' +
    '  <div class="rt-pomo-head">' +
    '    <span class="rt-pomo-badge" id="rtPomoBadge">FOCUS · 25/5</span>' +
    '    <button type="button" class="rt-close-btn" id="rtPomoMinBtn" aria-label="Thu gọn">&minus;</button>' +
    "  </div>" +
    '  <div class="rt-pomo-presets">' +
    '    <button type="button" class="rt-preset-btn" data-preset="weekday">25/5</button>' +
    '    <button type="button" class="rt-preset-btn" data-preset="weekend">50/10</button>' +
    '    <button type="button" class="rt-preset-btn" data-preset="floor">20p Floor</button>' +
    "  </div>" +
    '  <div class="rt-pomo-clock" id="rtPomoClock">25:00</div>' +
    '  <div class="rt-pomo-sub" id="rtPomoSub">1 khái niệm nguyên tử · không tab giải trí</div>' +
    '  <div class="rt-pomo-controls">' +
    '    <button type="button" class="rt-primary-btn" id="rtPomoStartBtn">Bắt đầu</button>' +
    '    <button type="button" class="rt-secondary-btn" id="rtPomoResetBtn">Reset</button>' +
    '    <button type="button" class="rt-secondary-btn" id="rtPomoSkipBtn" title="Chuyển pha Focus/Nghỉ">Đổi pha</button>' +
    "  </div>" +
    '  <div class="rt-pomo-footer">' +
    '    <span id="rtPomoCount">Hôm nay: 0 phiên</span>' +
    '    <button type="button" class="rt-sound-btn" id="rtPomoSoundBtn">Chuông: Bật</button>' +
    "  </div>" +
    "</div>";
  document.body.appendChild(pomoWrap);

  var pomoPill = document.getElementById("rtPomoPill");
  var pomoPillText = document.getElementById("rtPomoPillText");
  var pomoCard = document.getElementById("rtPomoCard");
  var pomoMinBtn = document.getElementById("rtPomoMinBtn");
  var pomoBadge = document.getElementById("rtPomoBadge");
  var pomoClock = document.getElementById("rtPomoClock");
  var pomoSub = document.getElementById("rtPomoSub");
  var pomoStartBtn = document.getElementById("rtPomoStartBtn");
  var pomoResetBtn = document.getElementById("rtPomoResetBtn");
  var pomoSkipBtn = document.getElementById("rtPomoSkipBtn");
  var pomoCountEl = document.getElementById("rtPomoCount");
  var pomoSoundBtn = document.getElementById("rtPomoSoundBtn");

  function fmtTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function renderPomo() {
    var timeStr = fmtTime(pomoState.remaining);
    var presetInfo = PRESETS[pomoState.preset];

    pomoWrap.classList.toggle("is-running", pomoState.running);
    pomoWrap.classList.toggle("is-focus", pomoState.phase === "focus");
    pomoWrap.classList.toggle("is-break", pomoState.phase === "break");

    pomoPill.classList.toggle("hidden", pomoState.expanded);
    pomoCard.classList.toggle("hidden", !pomoState.expanded);

    pomoPillText.textContent =
      (pomoState.phase === "focus" ? "Focus " : "Nghỉ ") + timeStr;
    pomoBadge.textContent =
      (pomoState.phase === "focus" ? "FOCUS" : "NGHỈ KHÔNG MÀN HÌNH") +
      " · " +
      presetInfo.label;
    pomoClock.textContent = timeStr;
    pomoSub.textContent =
      pomoState.phase === "focus"
        ? presetInfo.desc
        : "Đứng dậy uống nước, giãn cơ, nhìn xa";
    pomoStartBtn.textContent = pomoState.running ? "Tạm dừng" : "Bắt đầu";
    pomoCountEl.textContent = "Hôm nay: " + getTodayCount() + " phiên";
    pomoSoundBtn.textContent = "Chuông: " + (soundOn ? "Bật" : "Tắt");

    pomoCard.querySelectorAll("[data-preset]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-preset") === pomoState.preset);
    });
  }

  function stopTimer() {
    if (pomoState.intervalId) {
      window.clearInterval(pomoState.intervalId);
      pomoState.intervalId = null;
    }
    pomoState.running = false;
  }

  function switchPhase(nextPhase) {
    pomoState.phase = nextPhase;
    pomoState.remaining =
      nextPhase === "focus"
        ? PRESETS[pomoState.preset].focus
        : PRESETS[pomoState.preset].brk;
  }

  function tick() {
    if (pomoState.remaining > 1) {
      pomoState.remaining -= 1;
      renderPomo();
      return;
    }
    stopTimer();
    playChime();
    if (pomoState.phase === "focus") {
      incrementTodayCount();
      switchPhase("break");
      showToast("Xong 1 Pomodoro! Đứng dậy nghỉ không màn hình.");
    } else {
      switchPhase("focus");
      showToast("Hết giờ nghỉ — sẵn sàng cho phiên tiếp theo!");
    }
    renderPomo();
  }

  function startPomodoroPreset(presetKey) {
    if (!PRESETS[presetKey]) presetKey = "weekday";
    stopTimer();
    pomoState.preset = presetKey;
    safeSet(POMO_PRESET_KEY, presetKey);
    switchPhase("focus");
    pomoState.expanded = true;
    pomoState.running = true;
    pomoState.intervalId = window.setInterval(tick, 1000);
    renderPomo();
    showToast("Đã bật Pomodoro " + PRESETS[presetKey].label + "!");
  }

  pomoPill.addEventListener("click", function () {
    pomoState.expanded = true;
    renderPomo();
  });

  pomoMinBtn.addEventListener("click", function () {
    pomoState.expanded = false;
    renderPomo();
  });

  pomoStartBtn.addEventListener("click", function () {
    if (pomoState.running) {
      stopTimer();
    } else {
      pomoState.running = true;
      pomoState.intervalId = window.setInterval(tick, 1000);
    }
    renderPomo();
  });

  pomoResetBtn.addEventListener("click", function () {
    stopTimer();
    switchPhase("focus");
    renderPomo();
  });

  pomoSkipBtn.addEventListener("click", function () {
    stopTimer();
    switchPhase(pomoState.phase === "focus" ? "break" : "focus");
    renderPomo();
  });

  pomoCard.querySelectorAll("[data-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-preset");
      if (!PRESETS[next]) return;
      stopTimer();
      pomoState.preset = next;
      safeSet(POMO_PRESET_KEY, next);
      switchPhase("focus");
      renderPomo();
    });
  });

  pomoSoundBtn.addEventListener("click", function () {
    soundOn = !soundOn;
    safeSet(POMO_SOUND_KEY, soundOn ? "1" : "0");
    renderPomo();
  });

  /* Initial render */
  renderFilterBar();
  renderTodayFocus();
  renderPomo();
})();
