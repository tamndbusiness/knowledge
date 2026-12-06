# Lịch Học Chống Quá Tải Nhận Thức (Hybrid Pomodoro Playbook)

Tài liệu này thiết kế một nhịp học **bền vững (~8–10 giờ/tuần)** cho người đi làm toàn thời gian: tách bạch rõ **ngày tập luyện**, **ngày học sâu**, và **cuối tuần phục hồi**, kết hợp **Pomodoro Lai (Hybrid)** và **Prompt mẫu** trên [index.html](./index.html) để tra cứu nhanh với chatbot bên ngoài mà không bị quá tải nhận thức.

---

## 1. Nhịp Tuần Bền Vững (~8–10 giờ/tuần · Tỷ lệ 70% `KNOWLEDGE` / 30% Tiếng Anh)

| Khung giờ / Buổi | Ngày tập luyện (T2 – T4 – T6) | Ngày học sâu (T3 – T5) | Cuối tuần (T7 & CN) |
| :--- | :--- | :--- | :--- |
| **06:00 – 07:30** | Dậy cố định, vệ sinh cá nhân, ăn sáng nhẹ | Giữ cố định giờ dậy ổn định nhịp sinh học | **T7 sáng:** Đi bộ/chạy bộ (1–1,5h) + gom việc vặt tháng<br>**CN sáng (Ưu tiên #1):** `2 Pomo (50/10)` (~110p) cho **1 bài System Design (Phase 3–4)** hoặc **Active Recall tổng hợp tuần** |
| **08:00 – 17:15** | Làm việc chính thức. Tận dụng **30–45p rảnh** đọc lướt Tầng 1 hoặc nghe Tiếng Anh thụ động; trưa chợp mắt 20–30p | Tương tự (tuyệt đối không ép học sâu ở công ty) | **Trưa T7 & CN:** Ăn trưa gia đình + **ngủ bù 1–1,5 giờ** |
| **17:45 – 19:35** | **Tập Calisthenics** (45–50p) + tắm rửa + ăn tối gia đình (không điện thoại) | Nghỉ không màn hình (20p), phụ việc nhà, tắm rửa + ăn tối gia đình | **T7 chiều (tùy sức):** `1–2 Pomo (50/10)` thực hành/đọc sâu **hoặc nghỉ hoàn toàn** nếu tuần căng<br>**CN chiều:** Tập Calisthenics buổi 4 / đi bộ nhẹ + giải trí tự do (2–3h) |
| **19:35 – 21:05** | **19:35 – 20:20 (30–45p nhẹ · `1–2 Pomo 25/5`):** Tiếng Anh (nghe/nói, flashcard) hoặc đọc lướt Tầng 1 (1 Item Phase 0 / bài Intro)<br>**20:20 – 21:30:** Giải trí tự do (60–70p) không áy náy | **19:35 – 21:05 (60–90p khóa cứng · `2–3 Pomo 25/5`):** Học sâu **`KNOWLEDGE`** — đúng **1 khái niệm nguyên tử** (Phase 1–2 hoặc Concurrency). Tắt toàn bộ tab giải trí | **Tối T7:** Gặp gỡ bạn bè / giải trí dài<br>**Tối CN:** Ăn tối gia đình, **rà soát lịch tuần tới (15p)** |
| **21:35 – 22:30** | Gọi điện buổi tối (30–45p), cất thiết bị | Giải trí nhẹ 30p (21:05–21:35) → Gọi điện, cất thiết bị | Gọi điện, cất thiết bị trước 22:20 |
| **22:30 – 06:00** | **Ngủ đủ 7,5 giờ** | **Ngủ đủ 7,5 giờ** | **Ngủ đúng 22:30 tối CN** để sáng T2 tỉnh táo |

**Phân bổ quỹ học thực tế (~8–10 giờ/tuần):**
- **~70% (`KNOWLEDGE` — 5,5–7 giờ):** Tập trung vào tối T3/T5 (`2–3 Pomo 25/5`) + Chủ Nhật sáng (`2 Pomo 50/10`) + (tùy chọn) T7 chiều.
- **~30% (Tiếng Anh & đọc nhẹ — 2,5–3 giờ):** Tập trung vào tối T2/T4/T6 (`1–2 Pomo 25/5`) + giờ rảnh ngắn ở công ty.

---

## 2. Chiến Lược Pomodoro Lai (Hybrid) & Luật Nghỉ Không Màn Hình

```mermaid
flowchart LR
  A["Ngày thường (T2-T6)"] --> B["Preset 25/5"]
  B --> B1["T2/T4/T6: 1-2 Pomo (Tiếng Anh / Đọc nhẹ)"]
  B --> B2["T3/T5: 2-3 Pomo (1 Khái niệm KNOWLEDGE)"]
  C["Cuối tuần (T7/CN)"] --> D["Preset 50/10"]
  D --> D1["2 Pomo: System Design / Active Recall tuần"]
  E["Ngày kiệt sức"] --> F["Floor Rule: 1 Pomo 20p"]
  F --> F1["Ôn 2 câu tình huống với Chatbot rồi nghỉ sớm"]
```

### 3 Preset sử dụng trên Roadmap (`index.html`)
1. **`25/5` (Ngày thường — 25p học / 5p nghỉ):** Sau 8 tiếng làm việc + di chuyển, ngưỡng chịu tải của não thấp; block 25 phút giúp vào guồng ngay mà không ngán.
2. **`50/10` (Cuối tuần — 50p học / 10p nghỉ):** Đủ dài để giữ mạch tư duy liên tục khi vẽ sơ đồ System Design hoặc giải bài toán kiến trúc mà không bị cắt ngang giữa chừng.
3. **`20p` (Floor Rule — 20p học / 5p nghỉ):** Dùng riêng cho ngày công việc căng thẳng hoặc thiếu ngủ.

### Luật nghỉ 5 phút / 10 phút "Không Màn Hình"
- Hết chuông là **đứng dậy khỏi ghế ngay**: uống nước, giãn cổ vai gáy, nhìn ra xa.
- **Tuyệt đối không mở mạng xã hội, YouTube hay đọc tin** trong giờ nghỉ 5–10p — lướt feed khiến vỏ não trước trán không xả được tải, vào Pomodoro tiếp theo sẽ kiệt sức nhanh gấp đôi.

### Kịch bản bên trong từng Pomodoro
- **1 Pomodoro `25p` cho Building Block / Concept (T3, T5):**
  - `00–12p`: Đọc tài liệu hoặc bấm nút **`Prompt`** trên `index.html` chọn tab *Học sâu 6 bước* / *Tra cứu* để nắm **First Principles + Mental Model + Happy Path**.
  - `12–20p`: Hỏi Chatbot về **Trade-offs & Điểm gãy** (rớt mạng, đầy RAM/disk, 10x traffic).
  - `20–25p`: Đóng tab tài liệu/chatbot, tự gõ ra **3 dòng tóm tắt từ trí nhớ** rồi dừng.
- **2 Pomodoro `50/10` cho System Design (Chủ Nhật sáng):**
  - **Pomo 1 (50p):** Chốt Requirements → Back-of-the-envelope Estimation → Vẽ High-Level Design từ trang trắng.
  - **Nghỉ 10p:** Rời màn hình hoàn toàn.
  - **Pomo 2 (50p):** Deep Dive các bottleneck chính + dùng tab *Mock Interview* / *Deep Dive* nhờ Chatbot phản biện và chỉ ra lỗ hổng.

---

## 3. Chiến Lược Đi Trên Roadmap `KNOWLEDGE` (Chống Quá Tải)

### Nguyên tắc 1: Đi theo "Lát cắt dọc" (Vertical Slice)
- **Không chờ học hết 100% Phase 0** mới sang Phase 1–2. Coi `Effective Java`, `GoF`, `Clean Architecture` là bài đọc nhẹ kèm theo hằng tuần.
- Đi nhanh qua **Phase 1** → nắm chắc **8–10 Building Blocks lõi của Phase 2** → sang ngay **Phase 3** làm 2–3 bài kinh điển để có "khung treo" thực tế.

### Nguyên tắc 2: Chia 3 tầng độ sâu (Không học mọi mục ngang nhau)
| Tầng độ sâu | Tỷ lệ | Áp dụng cho | Mục tiêu đạt được |
| :--- | :--- | :--- | :--- |
| **Tầng 1 — Biết tên & mục đích** | ~60% | Bài Intro/Conclusion, GoF ít dùng, Item Java phụ, Appendix UX | Đọc lướt 10–15p, biết nó giải quyết vấn đề gì để khi cần biết chỗ tra |
| **Tầng 2 — Hiểu cơ chế & Trade-offs** | ~30% | Building Blocks Phase 2, Concurrency cơ bản, Microservices | Trả lời được luồng chạy + 2 nhược điểm + khi nào không nên dùng |
| **Tầng 3 — Tự vẽ từ trang trắng** | ~10% | 8–10 khối lõi & các bài System Design trọng tâm | Tự thiết kế end-to-end hoặc viết PoC không nhìn tài liệu |

### 10 Building Blocks lõi của Phase 2 nên ưu tiên trước
1. `02-dns` (DNS)
2. `03-load-balancers` (Load Balancers)
3. `04-cdn` (CDN)
4. `05-rate-limiter` (Rate Limiter)
5. `06-databases` (Databases — Indexing, Replication, Sharding)
6. `07-key-value-store` (Key-value Store)
7. `08-distributed-cache` (Distributed Cache)
8. `10-sequencer` (Sequencer / Unique ID Generator)
9. `11-distributed-messaging-queue` (Distributed Messaging Queue)
10. `12-pub-sub` (Pub-sub)

*(Các khối còn lại như Search, Task Scheduler, Sharded Counters, Monitoring, Logging học theo kiểu **Just-in-Time**: khi bài System Design ở Phase 3–4 cần tới mới mở ra học sâu.)*

---

## 4. Quy Tắc Vận Hành Thực Tế (Bảo Vệ Giấc Ngủ & Nhịp Dài Hạn)

1. **Cắt đứt "vùng xám" ngồi bàn 3–4 tiếng:** Phiên tối T3/T5 khóa cứng 60–90p; ngồi vào bàn là bật Pomodoro học ngay, hết giờ mới mở giải trí. Không vừa học vừa xem video.
2. **Quy tắc "Trượt, không cắt ngủ":** Những ngày phát sinh việc gia đình đột xuất (như đưa đón hoặc hỗ trợ người thân khám bệnh, vào thuốc theo chu kỳ), **bỏ qua ngay khối học hoặc buổi tập hôm đó** và dời phần quan trọng sang cuối tuần. Tuyệt đối không thức quá **22:30** để học bù.
3. **Floor Rule (20 phút):** Hôm nào đi làm về kiệt sức, bật preset `20p` trên widget Pomodoro, ôn 2 câu hỏi tình huống cũ với Chatbot rồi đi nghỉ sớm. Duy trì nhịp **80% đều đặn trong 6 tháng** luôn thắng việc gồng 100% rồi bỏ cuộc sau 2 tuần.
