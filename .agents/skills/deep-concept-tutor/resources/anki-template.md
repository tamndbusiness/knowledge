# Spaced Repetition Flashcard Template (Bước 6)

## Quy tắc viết thẻ (Bắt buộc)

1. **Tuyệt đối không** viết thẻ hỏi định nghĩa hoặc thuộc lòng cú pháp:
   - *Sai*: `Idempotency Key là gì?`
   - *Sai*: `Liệt kê 3 thành phần của cơ chế X?`
2. **Luôn viết thẻ tình huống / điểm gãy** lấy trực tiếp từ **Bước 4 (Trade-offs & Failure Modes)** và lỗ hổng ở **Bước 5 (Active Recall)**:
   - *Đúng*: `"Nếu sự cố Y xảy ra trong cơ chế X thì giải quyết thế nào?"`
   - *Đúng*: `"Tại sao cách làm ngây thơ A lại gãy khi tải tăng gấp 10 lần / mạng rớt / ổ cứng đầy, và phải đổi sang B như thế nào?"`
3. **Số lượng**: 2–3 thẻ chất lượng cao cho mỗi khái niệm (mỗi thẻ chỉ kiểm tra 1 điểm gãy hoặc 1 đánh đổi rõ ràng).
4. **Chu kỳ ôn tập giãn cách**: **Ngày 1 → Ngày 3 → Ngày 7 → Ngày 21**.

---

## Định dạng hiển thị trong bài học (Markdown)

```markdown
**Thẻ <N> — <Tên tình huống ngắn gọn>**
- **Mặt trước (Q):** <Mô tả tình huống cụ thể: điều kiện bất lợi / sự cố / đánh đổi + câu hỏi "tại sao gãy?" hoặc "xử lý ra sao?">
- **Mặt sau (A):** <Nguyên nhân gốc rễ (1 câu) + Giải pháp / quyết định kiến trúc đúng (1–2 câu)>
```

---

## Định dạng xuất ra Anki (Tab-Separated Values — `.tsv`)

Khi xuất block để người học import thẳng vào Anki (`File -> Import`, phân tách bằng `Tab`, trường thứ 3 là `Tags`), không dùng xuống dòng bên trong 1 thẻ (dùng `<br>` nếu cần ngắt dòng):

```tsv
<Mặt trước thẻ 1>	<Mặt sau thẻ 1>	<tag-1> <tag-2> failure-mode
<Mặt trước thẻ 2>	<Mặt sau thẻ 2>	<tag-1> <tag-2> trade-off
```
