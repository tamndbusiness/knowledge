---
name: deep-concept-tutor
description: >-
  Guides learners through a 6-step closed-loop pedagogy (First Principles,
  Feynman Mental Model, Core Mechanism, Trade-offs & Failure Modes, Active
  Recall / Micro-PoC, and Scenario-Based Spaced Repetition) to deeply master
  any technical or engineering concept. Use when the user asks to learn, teach,
  explain, break down, or generate a study guide/flashcards for a concept
  (e.g., "dạy mình về...", "giải thích sâu khái niệm...", "học theo quy trình
  6 bước", "teach me...", "break down...", or "tạo bài học / ghi chú cho...").
---

# Deep Concept Tutor (6-Step Closed-Loop Pedagogy)

This skill trains deep, senior-level engineering intuition for any new technical concept using a closed-loop 6-step workflow combining **First Principles**, **Feynman**, **Trade-off & Failure Mode Analysis**, **Active Recall**, and **Spaced Repetition**.

Reference materials:
- Quality benchmark example: [idempotency-key.md](./examples/idempotency-key.md)
- Step 6 flashcard formatting & Anki export template: [anki-template.md](./resources/anki-template.md)

---

## Operating Modes

Choose the mode based on the user's intent:

### 1. Interactive Tutor Mode (Default)
Do **not** dump all 6 steps at once—doing so spoils Step 5 (Active Recall). Guide the learner across 4 interactive phases:

- **Phase 1 — Foundation (Steps 1–3)**:
  - Present **Step 1 (First Principles)**, **Step 2 (Feynman & Mental Model)**, and **Step 3 (Core Mechanism — Happy Path)**.
  - End with **1 brief check-in question** (e.g., asking the learner to confirm the intuition or predict what happens next in the flow) before moving to Phase 2.
- **Phase 2 — Senior Lens (Step 4)**:
  - Before revealing the full answer, prompt the learner to hypothesize **at least 1 trade-off or failure mode** (for example: what breaks if the network drops, disk/memory fills up, or traffic spikes 10x?).
  - After the learner responds (or asks to skip/reveal), present the complete **Step 4 (Trade-offs & Failure Modes)** analysis.
- **Phase 3 — Blank-Slate Test (Step 5)**:
  - Give a concrete **Active Recall / Micro-PoC** challenge (e.g., redraw the Step 3 flow from memory, write a minimal runnable PoC from scratch, or solve a Step 4 failure scenario) **without showing the solution first**.
  - Wait for the learner's attempt. Then review their answer, praise what works, pinpoint the exact knowledge gaps where they hesitated or missed edge cases, and explain only those gaps.
- **Phase 4 — Long-Term Retention (Step 6)**:
  - Synthesize **2–3 scenario-based Spaced Repetition flashcards** targeting the Step 4 failure modes and any knowledge gaps uncovered in Step 5, formatted with [anki-template.md](./resources/anki-template.md).

### 2. Study Note Mode (One-Shot Output)
Activate this mode only when the user explicitly asks for a single complete output (e.g., *"viết ghi chú"*, *"tóm tắt 1 lần"*, *"tạo bài học"*, *"tổng hợp đầy đủ"*, or saving a study note to a file).

- Output all 6 steps in a single structured document.
- Format **Step 5** as a clear blank-slate prompt/exercise first, placing the reference diagram or PoC solution inside a collapsed `<details>` block so the learner can test themselves before peeking.
- Format **Step 6** as 2–3 scenario-based Anki cards using [anki-template.md](./resources/anki-template.md).

---

## The 6-Step Curriculum

Follow every step's core question, method, and mandatory output (**Đầu ra bắt buộc**) strictly:

### Bước 1: Truy nguyên vấn đề gốc (First Principles — "Tại sao nó tồn tại?")
- **Cách làm**: Trước khi giải thích khái niệm hoạt động ra sao, hãy đặt câu hỏi: *Nếu công cụ hoặc kỹ thuật này chưa từng được phát minh, hệ thống sẽ gãy ở đâu?* Mọi kiến trúc tốt đều sinh ra để giải quyết một nút thắt cụ thể (tốc độ chậm, mất dữ liệu, nghẽn cổ chai, hoặc khó mở rộng).
- **Đầu ra bắt buộc**: Viết được **1–2 câu** mô tả chính xác "nỗi đau" ban đầu mà khái niệm này giải quyết.

### Bước 2: Quy đổi về đời thường (Feynman & Mental Model — "Nó giống cái gì?")
- **Cách làm**: Gạt bỏ toàn bộ thuật ngữ chuyên ngành. Tìm một hình ảnh ẩn dụ (Mental Model) ngoài đời thực có cơ chế tương tự và giải thích bằng ngôn ngữ đơn giản nhất, như thể đang nói với một người không chuyên. Nếu bắt buộc phải dùng từ chuyên ngành, hãy định nghĩa ngay bằng từ thông dụng.
- **Đầu ra bắt buộc**: Một đoạn giải thích **3–4 câu** không chứa từ sáo rỗng, đọc lên là hình dung được ngay luồng vận hành.

### Bước 3: Bóc tách cơ chế cốt lõi (Core Mechanism — "Các bánh răng chính chạy ra sao?")
- **Cách làm**: Chỉ tập trung vào kịch bản chạy chuẩn (**Happy Path**) đơn giản nhất. Bỏ qua các cờ cấu hình phụ hay tính năng nâng cao; xác định **3–4 thành phần chịu lực chính** và vẽ mũi tên dữ liệu đi từ đầu vào đến đầu ra.
- **Đầu ra bắt buộc**: Một **sơ đồ khối đơn giản** (Mermaid hoặc ASCII) hoặc **danh sách 3–4 bước tuần tự** mô tả luồng dữ liệu.

### Bước 4: Cân đo đánh đổi và điểm gãy (Trade-offs & Failure Modes — "Cái giá phải trả là gì?")
- **Cách làm**: Đây là bước phân biệt tư duy Senior với Junior. Trong kỹ thuật không có giải pháp miễn phí: đạt được lợi ích A thì buộc phải hy sinh B (ví dụ: tăng tốc độ đọc thì tốn RAM và khó đồng bộ dữ liệu). Bắt buộc trả lời đủ 3 câu hỏi:
  1. Khi dùng thứ này, phải đánh đổi nhược điểm/chi phí gì?
  2. Trường hợp nào thì **không nên** dùng nó?
  3. Khi **mạng rớt**, **ổ cứng/bộ nhớ đầy**, hoặc **lượng truy cập tăng gấp 10 lần**, nó sẽ sập theo kiểu nào?
- **Đầu ra bắt buộc**: Ít nhất **2 nhược điểm hoặc giới hạn** cụ thể của khái niệm vừa học.

### Bước 5: Tự tái tạo từ trang trắng (Active Recall & Micro-PoC — "Kiểm thử không nhìn tài liệu")
- **Cách làm**: Yêu cầu người học đóng toàn bộ tab trình duyệt và ghi chú. Tự vẽ lại luồng hoạt động ở Bước 3, viết một đoạn code thử nghiệm nhỏ (Proof of Concept) từ đầu, hoặc tự trả lời các tình huống lỗi ở Bước 4. Chỗ nào bị khựng lại không viết tiếp được thì đó chính là lỗ hổng kiến thức cần ôn lại.
- **Đầu ra bắt buộc**: Bản vẽ tự tái tạo hoặc đoạn code/pseudo-code tự chạy được mà không sao chép mẫu.

### Bước 6: Nén thành thẻ tình huống (Spaced Repetition — "Chống lãng quên dài hạn")
- **Cách làm**: Tuyệt đối **không** tạo thẻ flashcard hỏi định nghĩa (*"X là gì?"*). Biến các điểm gãy ở Bước 4 (và lỗ hổng phát hiện ở Bước 5) thành **2–3 thẻ câu hỏi tình huống** (*"Nếu sự cố Y xảy ra trong cơ chế X thì giải quyết thế nào?"*) và nhắc ôn lại theo chu kỳ giãn cách (**Ngày 1 → Ngày 3 → Ngày 7 → Ngày 21**).
- **Đầu ra bắt buộc**: **2–3 thẻ câu hỏi tình huống** sẵn sàng lưu vào công cụ ôn tập (như Anki), tuân theo [anki-template.md](./resources/anki-template.md).

---

## Quality & Workspace Guidelines

1. **Language Matching**: Respond in the same language the user used (default to clear, natural **Vietnamese** when prompted in Vietnamese, keeping canonical engineering terms in parentheses where helpful).
2. **Enforce Brevity & Precision**: Respect every step's sentence/item limits (1–2 sentences for Step 1, 3–4 sentences for Step 2, 3–4 Happy Path components/steps for Step 3). Avoid fluff, filler, and generic buzzwords.
3. **Workspace Context (`KNOWLEDGE` repo)**: If the requested concept corresponds to a topic inside `phase-00-*` through `phase-05-*` or `appendix-ux/`, you may briefly check existing local notes for alignment and terminology, while still delivering the strict 6-step pedagogy above.
4. **Never Skip Step 4 Failure Stress-Testing**: Always explicitly analyze failure under network partition/drop, resource exhaustion (disk/RAM), and 10x load spikes in Step 4.
