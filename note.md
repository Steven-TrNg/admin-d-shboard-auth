# Hướng dẫn Triển khai Môi trường Production (Production Deployment Notes)

Tài liệu này tóm tắt các thay đổi quan trọng và các biện pháp bảo mật cần thiết trước khi triển khai ứng dụng này lên môi trường Production. Hiện tại, ứng dụng đang chạy với dữ liệu giả lập (Mock Data) và cơ chế xác thực đơn giản để phục vụ mục đích phát triển.

## 1. Loại bỏ Dữ liệu Giả lập (Mock Data)
**Nguy cơ:** Dữ liệu nhạy cảm bị lộ trong mã nguồn và không có tính nhất quán.
- [ ] **Thay thế `mock-data.ts`:** Chuyển toàn bộ dữ liệu sang một cơ sở dữ liệu thực tế (ví dụ: Firebase Firestore, PostgreSQL, MongoDB).
- [ ] **Xóa file Mock:** Đảm bảo file `src/lib/mock-data.ts` không được đóng gói (bundle) vào bản build production.

## 2. Bảo mật Xác thực & Phân quyền (Authentication & Authorization)
**Nguy cơ:** Chiếm quyền điều khiển (Privilege Escalation) và truy cập trái phép.
- [ ] **Thay thế Mock Auth:** Sử dụng các dịch vụ xác thực chuyên nghiệp như Firebase Auth, Auth0, hoặc JWT với cơ chế lưu trữ Secure Cookie (HttpOnly).
- [ ] **Kiểm tra phía Server (Server-side Validation):** 
    - **QUAN TRỌNG:** Hiện tại logic `isRouteAllowed` đang chạy ở phía Client. Trong Production, **mọi API request** phải được kiểm tra quyền truy cập ở phía Server. 
    - Không bao giờ tin tưởng vào các check logic chỉ ở phía Frontend vì người dùng có thể can thiệp vào mã nguồn JavaScript.
- [ ] **Chống chiếm quyền (Privilege Escalation):**
    - Đảm bảo người dùng không thể tự thêm mình vào nhóm `Admins` thông qua các API update profile.
    - Kiểm tra kỹ các API cập nhật nhóm (`Group_info`, `user_in_group`). Chỉ những người có quyền Admin thực sự mới được phép gọi các API này.

## 3. Cấu hình Biến môi trường (Environment Variables)
- [ ] **Sử dụng `.env`:** Di chuyển tất cả các API Key, Database URL, Secret Key vào biến môi trường.
- [ ] **VITE_ Prefix:** Chỉ những biến cần thiết cho Frontend mới đặt tiền tố `VITE_`. Các secret key của Server tuyệt đối không được có tiền tố này để tránh bị lộ ra trình duyệt.

## 4. Tắt các Chế độ Debug & Logging
- [ ] **Console Logs:** Sử dụng các plugin như `babel-plugin-transform-remove-console` để tự động xóa các lệnh `console.log` khi build production.
- [ ] **Source Maps:** Tắt tính năng tạo Source Maps trong cấu hình build (`vite.config.ts`) để tránh việc người dùng có thể xem ngược lại mã nguồn gốc của ứng dụng.
- [ ] **Error Details:** Không hiển thị chi tiết lỗi hệ thống (stack trace) cho người dùng cuối. Chỉ hiển thị thông báo lỗi thân thiện.

## 5. Bảo mật Header & CORS
- [ ] **CORS Policy:** Cấu hình CORS chỉ cho phép các domain chính thức truy cập vào API. Không sử dụng `origin: '*'`.
- [ ] **Content Security Policy (CSP):** Thiết lập CSP để ngăn chặn các cuộc tấn công XSS (Cross-Site Scripting).
- [ ] **HSTS:** Kích hoạt HTTP Strict Transport Security để bắt buộc sử dụng HTTPS.

## 6. Chống Tấn công Phổ biến (Common Web Attacks)
- [ ] **Sanitization:** Sử dụng các thư viện như `dompurify` hoặc `xss` để làm sạch dữ liệu người dùng nhập vào trước khi hiển thị lên UI để chống XSS.
- [ ] **Rate Limiting:** Thiết lập giới hạn số lượng request từ một IP (Rate Limit) để chống tấn công Brute-force (dò mật khẩu) và DoS (Denial of Service).
- [ ] **Input Validation:** Luôn kiểm tra định dạng dữ liệu (email, độ dài chuỗi, kiểu số) ở cả Frontend và Backend.

## 7. Kiểm tra Logic Phân quyền Trang (Pages Access)
- [ ] **Deduplication Logic:** Đảm bảo logic gộp trang và xóa trùng lặp (đã cập nhật ở `getUserApps`) hoạt động chính xác để không hiển thị nhầm các trang nhạy cảm.
- [ ] **Active Status:** Luôn kiểm tra flag `is_active` của ứng dụng trước khi cho phép truy cập.

## 7. Giám sát & Nhật ký (Monitoring & Logging)
- [ ] **Audit Logs:** Chuyển `user_activity_logs` từ mảng local sang một bảng lưu trữ trong database để có thể truy vết khi có sự cố bảo mật.
- [ ] **Alerting:** Thiết lập cảnh báo khi có các hành vi bất thường (ví dụ: một user thử truy cập vào `/admin` nhiều lần thất bại).

---
**Lưu ý cuối cùng:** Bảo mật là một quá trình liên tục. Hãy thực hiện kiểm tra xâm nhập (Penetration Testing) cơ bản sau khi triển khai để đảm bảo không có lỗ hổng nào bị bỏ sót.
