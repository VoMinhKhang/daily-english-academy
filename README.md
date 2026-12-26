# DAILY ENGLISH ACADEMY

**Listen. Speak. Practice. Improve.** Gia sư AI luyện **giao tiếp tiếng Anh hằng ngày** cho người Việt.

Hướng dẫn bằng tiếng Việt, thực hành bằng tiếng Anh.

App dùng chung bộ máy với RTM English Academy:
- vòng lặp AI đọc → bạn nói → AI sửa lỗi → AI đọc lại → bạn nói lại;
- Gemini miễn phí;
- có bản chạy trên điện thoại.

## Nội dung

- **10 module**, mỗi module có 8 từ vựng (kèm IPA, nghĩa, ví dụ) và 4 câu mẫu (kèm IPA, dịch, giải thích):
  1. Chào hỏi
  2. Nói chuyện phiếm
  3. Mua sắm
  4. Ăn uống
  5. Hỏi đường
  6. Gọi điện
  7. Sức khỏe
  8. Du lịch
  9. Mời & hẹn
  10. Nêu ý kiến & giải quyết vấn đề
- **6 bài nghe**, chia 3 cấp độ, mỗi bài học theo 6 bước:
  - quán cà phê, gặp hàng xóm;
  - hỏi đường, nhà thuốc;
  - sự cố khách sạn, lên kế hoạch du lịch.
- **30 tình huống roleplay**, chia 4 nhóm: Gặp gỡ & xã giao, Mua sắm & dịch vụ, Du lịch & đi lại, Sức khỏe & đời sống.
- **Hội thoại với AI** theo 3 mức: Beginner, Normal, Advanced.
- **Luyện tập 30 phút mỗi ngày.**
- **Lộ trình 90 ngày**, có bài kiểm tra đầu vào và đầu ra.
- **Theo dõi tiến độ.**

## Học trên điện thoại

Link: **https://vominhkhang.github.io/daily-english-academy/**

Lần đầu mở:
1. Vào **Settings**, dán **Gemini API key** (lấy tại https://aistudio.google.com/apikey). Key chỉ lưu trên điện thoại đó.
2. Cho phép **Microphone** khi trình duyệt hỏi.

## Chạy trên máy tính

1. Nhấp đúp `start.bat`. App mở tại `http://localhost:8788`.
   - Cổng 8788 khác cổng của RTM English Academy, nên chạy song song được.
2. Mở file `.env` và điền `GEMINI_API_KEY=` (miễn phí). Các key khác không bắt buộc:
   - OpenAI: giọng đọc tự nhiên hơn, nhận diện chính xác hơn.
   - Azure Speech: chấm điểm phát âm.

Cấu hình chi tiết, kiến trúc và giới hạn: xem README của RTM English Academy, vì hai app dùng chung bộ máy.

## Thử nhanh vòng lặp sửa lỗi

1. Vào **AI Speaking Coach**. AI đọc mẫu *"Yesterday I went to the market and bought two apples."*
2. Bạn cố tình nói sai: *"Yesterday I go to the market and buy two apple."*
3. AI chỉ ra lỗi:
   - go → went, buy → bought (có "yesterday" nên dùng thì quá khứ);
   - apple → apples (số nhiều).
4. AI đọc lại câu đúng và yêu cầu bạn nói lại.

## Lưu ý

- Chỉ chấm điểm phát âm khi có Azure Speech. Văn bản nhận diện không được dùng thay cho điểm phát âm.
- Tiến độ học lưu riêng trên từng thiết bị và tách biệt với app RTM.
- Không đưa file `.env` lên GitHub. File này đã nằm trong `.gitignore`.

## Cách đếm ngày học

- Học ngày nào tính ngày đó. Một ngày được tính khi có ít nhất một hoạt động học: nói hoặc gõ một câu để AI phân tích, làm bài nghe/kiểm tra, hoặc ôn thẻ từ. Chỉ mở app thì không tính.
- Lộ trình 90 ngày đi theo số ngày đã học, không theo lịch. Nghỉ bao lâu cũng học tiếp đúng ngày đang dừng.
- Đủ 5 phần của bài luyện thì ngày đó được đánh dấu hoàn thành trên Lộ trình.
- Lộ trình có nút "Học lại từ ngày 1". Từ đã thuộc, lỗi đã lưu và lịch ngày học vẫn giữ nguyên.
