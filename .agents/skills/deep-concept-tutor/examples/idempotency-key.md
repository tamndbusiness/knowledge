# Ví dụ chuẩn: Idempotency Key (Khóa chống trùng lặp giao dịch)

Tài liệu này là chuẩn mực chất lượng (reference benchmark) cho quy trình 6 bước trong `deep-concept-tutor`.

---

## 1. Truy nguyên vấn đề gốc (First Principles — "Tại sao nó tồn tại?")

Mạng internet không ổn định. Khi khách bấm thanh toán, server đã trừ tiền nhưng phản hồi bị rớt mạng, khiến app của khách tự gửi lại yêu cầu lần 2 và làm khách bị trừ tiền oan 2 lần.

---

## 2. Quy đổi về đời thường (Feynman & Mental Model — "Nó giống cái gì?")

Nó giống như **số seri trên một tờ séc ngân hàng**. Nếu bạn mang cùng một tờ séc số `#105` đến quầy hai lần, giao dịch viên kiểm tra sổ thấy `#105` đã chi tiền rồi thì chỉ in lại biên lai cũ chứ không rút thêm tiền từ tài khoản của bạn. Nhờ có mã định danh duy nhất gắn theo từng hành động, người xử lý phân biệt được đâu là "yêu cầu mới" và đâu là "yêu cầu gửi lại do sự cố đường truyền".

---

## 3. Bóc tách cơ chế cốt lõi (Core Mechanism — "Các bánh răng chính chạy ra sao?")

```mermaid
flowchart LR
    C["Client<br/>(Tạo UUID gắn vào header Idempotency-Key)"] --> S["API Server"]
    S --> K["Key Store (Redis / DB)"]
    K -- "Chưa tồn tại" --> P["Khóa key, trừ tiền & lưu kết quả"]
    K -- "Đã tồn tại" --> R["Trả về kết quả đã lưu (không trừ tiền lại)"]
```

**Luồng Happy Path 4 bước:**
1. **Client** tạo một mã ngẫu nhiên duy nhất (`UUID`) cho giao dịch đó và gắn vào header `Idempotency-Key`.
2. **Server** nhận request, kiểm tra mã này trong **Redis hoặc Database**.
3. **Nếu chưa có**: khóa mã lại, thực hiện trừ tiền, rồi lưu kết quả xử lý gắn với mã đó.
4. **Nếu đã có**: bỏ qua hoàn toàn bước trừ tiền và trả thẳng kết quả đã lưu trước đó về cho Client.

---

## 4. Cân đo đánh đổi và điểm gãy (Trade-offs & Failure Modes — "Cái giá phải trả là gì?")

- **Đánh đổi (Trade-offs)**:
  - **Tăng độ trễ nhẹ**: Mỗi request ghi (write) đều phải tốn thêm một vòng đọc/ghi kiểm tra khóa trước khi xử lý nghiệp vụ chính.
  - **Tốn bộ nhớ lưu trữ**: Phải lưu toàn bộ key và payload phản hồi trong một khoảng thời gian (TTL), làm tăng chi phí RAM (Redis) hoặc dung lượng DB.
- **Khi nào KHÔNG nên dùng**:
  - Với các thao tác chỉ đọc (`GET`) hoặc các thao tác tự nhiên đã có tính idempotent (như gán trực tiếp `SET status = 'PAID'` thay vì cộng/trừ `balance -= 100`).
- **Điểm gãy (Failure Modes)**:
  - **10x traffic / Race condition**: Nếu 2 request giống hệt nhau chạm server cùng một mili-giây, cả hai đều thấy key chưa tồn tại và cùng đi qua bước trừ tiền.
  - **Mạng rớt lâu / TTL quá ngắn**: Nếu đặt thời gian sống (`TTL`) của key quá ngắn (ví dụ 5 phút), khách mất mạng rồi retry muộn sau 10 phút sẽ vẫn bị trừ tiền lần 2.
  - **Key Store đầy RAM/ổ cứng hoặc mất kết nối**: Nếu Redis hết bộ nhớ (evict mất key cũ) hoặc rớt mạng giữa Server và Redis, hệ thống phải chọn giữa từ chối thanh toán (fail-closed) hoặc chấp nhận rủi ro trùng lặp (fail-open).

---

## 5. Tự tái tạo từ trang trắng (Active Recall & Micro-PoC — "Kiểm thử không nhìn tài liệu")

**Thử thách:** Gấp toàn bộ tài liệu lại. Từ trang trắng, hãy tự viết luồng xử lý bằng SQL hoặc Redis để **chặn triệt để trường hợp 2 request mang cùng `Idempotency-Key` đến cùng một mili-giây** (không được dùng `SELECT` rồi mới `INSERT` theo kiểu thông thường).

<details>
<summary>Gợi ý đối chiếu sau khi tự làm (chỉ mở khi đã tự viết xong hoặc bị khựng)</summary>

- **Cách dùng Redis (Atomic Lock)**: Dùng `SET idempotency:<key> "PROCESSING" NX EX 86400` để giành quyền xử lý duy nhất ở mức nguyên tử (atomic). Nếu `SET NX` trả về `null`, request thứ hai biết ngay có request đang chạy hoặc đã chạy.
- **Cách dùng SQL (Database Unique Constraint)**: Đặt `UNIQUE (user_id, idempotency_key)` trên bảng `idempotency_records`, dùng `INSERT ... ON CONFLICT DO NOTHING` (hoặc bắt lỗi `UniqueViolation`) bên trong cùng database transaction với lệnh trừ tiền.

</details>

---

## 6. Nén thành thẻ tình huống (Spaced Repetition — "Chống lãng quên dài hạn")

**Thẻ 1 — Race Condition khi kiểm tra Key**
- **Mặt trước (Q):** Tại sao chỉ dùng lệnh `SELECT` kiểm tra `Idempotency-Key` trước khi `INSERT` lại thất bại khi có 2 request đến đồng thời, và cách khắc phục là gì?
- **Mặt sau (A):** Vì xảy ra *race condition* (Time-of-Check to Time-of-Use): cả 2 request đều đọc thấy key chưa tồn tại cùng lúc rồi cùng trừ tiền. Khắc phục bằng thao tác nguyên tử (atomic): dùng `SET ... NX` trên Redis hoặc `UNIQUE constraint` (`INSERT ... ON CONFLICT`) trong cùng DB transaction.

**Thẻ 2 — Rủi ro đặt TTL quá ngắn**
- **Mặt trước (Q):** Nếu đặt `TTL` cho `Idempotency-Key` trong Redis quá ngắn (ví dụ 1 phút) để tiết kiệm RAM, sự cố gì sẽ xảy ra khi client bị rớt mạng lâu?
- **Mặt sau (A):** Key bị xóa trước khi client kịp retry (ví dụ client retry sau 5 phút). Server coi đó là request hoàn toàn mới và xử lý trừ tiền lần thứ 2. Cần chọn `TTL` lớn hơn thời gian retry tối đa của client (thường 24h) hoặc lưu key bền vững trong DB.

```tsv
Tại sao chỉ dùng lệnh SELECT kiểm tra Idempotency-Key trước khi INSERT lại thất bại khi có 2 request đến đồng thời, và cách khắc phục là gì?	Vì xảy ra race condition (cả 2 request cùng đọc thấy key chưa tồn tại và cùng trừ tiền). Khắc phục bằng thao tác nguyên tử: SET ... NX trên Redis hoặc UNIQUE constraint (INSERT ... ON CONFLICT) trong cùng DB transaction.	system-design idempotency failure-mode
Nếu đặt TTL cho Idempotency-Key trong Redis quá ngắn (ví dụ 1 phút) để tiết kiệm RAM, sự cố gì sẽ xảy ra khi client bị rớt mạng lâu?	Key bị xóa trước khi client kịp retry muộn, khiến server coi là giao dịch mới và trừ tiền lần 2. Cần đặt TTL dài hơn cửa sổ retry tối đa (thường 24h) hoặc lưu key bền vững trong DB.	system-design idempotency trade-off
```
