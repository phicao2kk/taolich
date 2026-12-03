# 📅 Tạo Lịch — Đọc văn bản & Tạo nhắc lịch tự động

> Trích xuất mốc thời gian từ tài liệu hoặc tạo sự kiện nhanh không cần file, xuất file `.ics` chuẩn để đồng bộ trực tiếp vào lịch trên điện thoại và máy tính.

🔗 **Demo trực tuyến:** `https://taolich.vercel.app`

---

## ✨ Tính năng nổi bật

- **Đọc & trích xuất mốc thời gian từ file:** Hỗ trợ tải lên hoặc kéo thả các định dạng `DOCX`, `PDF`, `XLSX`, `CSV`, `TXT` (dung lượng tối đa `20 MB`).
- **Tạo sự kiện nhanh không cần file:** Nhập trực tiếp nội dung/thời gian để tạo sự kiện tức thì mà không cần chuẩn bị tài liệu.
- **Xuất file chuẩn `.ics`:** Tương thích với **Apple Calendar (iPhone/iPad/Mac)**, **Google Calendar (Android/Web)**, **Outlook** và hầu hết ứng dụng lịch mặc định.
- **Hỗ trợ nhắc nhở lặp lại mỗi ngày:** Tự động cấu hình thông báo nhắc nhở hằng ngày cho các sự kiện quan trọng.
- **Xử lý trực tiếp tại trình duyệt (Client-side):** Dữ liệu được xử lý ngay trên máy người dùng, đảm bảo tốc độ nhanh và riêng tư; có nút **Xóa dữ liệu** một chạm.
- **Giao diện hiện đại:** Hỗ trợ chuyển đổi Sáng/Tối (Dark/Light mode) và đa ngôn ngữ.

---

## 🚀 Cách hoạt động

1. **Chọn nguồn sự kiện:**
   - Chọn tab **Tải file văn bản** để chọn hoặc kéo thả file tài liệu vào vùng tải lên.
   - Hoặc chuyển sang tab **Tạo nhanh không cần file** để nhập thông tin sự kiện thủ công.
2. **Kiểm tra mốc thời gian:** Hệ thống tự động nhận diện văn bản và liệt kê các mốc thời gian sự kiện tìm được ở khung bên phải.
3. **Tạo & mở file lịch:** Kéo thanh trượt **Vuốt để tạo lịch** để tải về file `.ics`. Mở file này trên iPhone hoặc Android để thêm ngay vào ứng dụng Lịch.

---

## 🛠️ Công nghệ sử dụng

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla JS / Tailwind CSS)
- **Xử lý tài liệu & Lịch:** Đọc nội dung file trực tiếp trên trình duyệt & sinh định dạng iCalendar (`.ics`)
- **Triển khai (Deploy):** Vercel

---

## 💻 Chạy dự án ở máy cá nhân (Local)

```bash
# 1. Clone repository
git clone [https://github.com/username/ten-repo.git](https://github.com/username/ten-repo.git)

# 2. Di chuyển vào thư mục dự án
cd ten-repo

# 3. Mở trực tiếp file index.html trên trình duyệt hoặc dùng Live Server
