# Backend - Website quản lý và đặt lịch khám phòng khám (Node.js + SQL Server)

## Cài đặt
1. Cài Node.js (bản LTS), SQL Server và SSMS.
2. Mở SSMS, chạy toàn bộ file `schema.sql` (tạo CSDL `clinic`, các bảng và tài khoản `clinic_user`).
3. Bật chế độ đăng nhập SQL Server và TCP/IP (xem hướng dẫn bên dưới).
4. Sao chép `.env.example` thành `.env`. Nếu SQL Server là bản SQLEXPRESS thì điền `DB_INSTANCE=SQLEXPRESS` (và bật SQL Server Browser) hoặc bật TCP/IP port 1433 rồi để trống `DB_INSTANCE`.
5. Mở terminal tại thư mục dự án:
   ```
   npm install
   npm run seed     # tạo dữ liệu mẫu (chạy 1 lần)
   npm start        # chạy tại http://localhost:3000
   ```

## Bật đăng nhập SQL Server + TCP/IP
- SSMS: chuột phải tên server > Properties > Security > chọn "SQL Server and Windows Authentication mode" > OK, rồi khởi động lại dịch vụ SQL Server.
- Mở "SQL Server Configuration Manager" > SQL Server Network Configuration > Protocols for ... > bật TCP/IP > khởi động lại dịch vụ SQL Server.

## Tài khoản mẫu (mật khẩu 123456)
- Admin: admin@clinic.com
- Bác sĩ: bsan@clinic.com, bsbinh@clinic.com, bschau@clinic.com

## Danh sách API
| Method | Đường dẫn | Quyền | Mô tả |
|---|---|---|---|
| POST | /api/auth/register | công khai | Đăng ký bệnh nhân |
| POST | /api/auth/login | công khai | Đăng nhập, nhận token |
| GET/PUT | /api/auth/me | đã đăng nhập | Xem/sửa thông tin cá nhân |
| GET | /api/specialties | công khai | Danh sách chuyên khoa |
| GET | /api/doctors?specialty_id=&q= | công khai | Danh sách bác sĩ |
| GET | /api/doctors/:id/schedules?date= | công khai | Khung giờ trống |
| POST | /api/appointments | bệnh nhân | Đặt lịch |
| GET | /api/appointments/mine | bệnh nhân | Lịch hẹn + lịch sử khám |
| PATCH | /api/appointments/:id/cancel | bệnh nhân | Hủy lịch |
| GET | /api/appointments/doctor?date= | bác sĩ | Lịch hẹn của bác sĩ |
| PATCH | /api/appointments/:id/status | bác sĩ | Xác nhận/từ chối |
| POST | /api/appointments/:id/record | bác sĩ | Nhập kết quả khám |
| POST/PUT/DELETE | /api/admin/specialties | admin | Quản lý chuyên khoa |
| POST/DELETE | /api/admin/doctors | admin | Quản lý bác sĩ |
| POST/DELETE | /api/admin/schedules | admin | Quản lý khung giờ |
| GET | /api/admin/users, /appointments, /stats | admin | Danh sách và thống kê |

Gửi token trong header: `Authorization: Bearer <token>`

## Giao diện (thư mục public)
| Trang | Đường dẫn | Vai trò |
|---|---|---|
| Trang chủ, danh sách bác sĩ | /index.html | tất cả |
| Đăng nhập / Đăng ký | /login.html | tất cả |
| Đặt lịch khám | /book.html | bệnh nhân |
| Lịch hẹn và lịch sử khám | /my-appointments.html | bệnh nhân |
| Lịch khám, nhập kết quả | /doctor.html | bác sĩ |
| Quản trị và thống kê | /admin.html | admin |

## Tính năng mở rộng
- **Đánh giá bác sĩ:** bệnh nhân chấm sao + nhận xét sau khi khám xong (mỗi lịch 1 lần); điểm trung bình hiển thị ở danh sách và hồ sơ bác sĩ.
- **Kê đơn thuốc + kho thuốc:** bác sĩ chọn thuốc từ kho khi nhập kết quả khám, hệ thống kiểm tra và tự trừ tồn kho (có giao dịch, khóa dòng); sửa đơn thì hoàn kho rồi trừ lại. Admin quản lý danh mục thuốc, nhập kho, xem lịch sử xuất nhập. Có trang in đơn thuốc.
- **Thông báo + đổi lịch hẹn:** chuông thông báo trên menu (tự làm mới 30 giây); đặt, hủy, đổi lịch, xác nhận, kết quả khám đều sinh thông báo cho bên liên quan. Bệnh nhân đổi lịch sang khung giờ khác của cùng bác sĩ.
- **Gợi ý chuyên khoa theo triệu chứng:** trợ lý chat (rule-based, dựa trên từ khóa có trọng số) gợi ý chuyên khoa và bác sĩ, cảnh báo khi có dấu hiệu nguy hiểm.

| Method | Đường dẫn | Quyền | Mô tả |
|---|---|---|---|
| POST | /api/symptoms/suggest | công khai | Gợi ý chuyên khoa từ mô tả triệu chứng |
| GET | /api/doctors/:id, /api/doctors/:id/reviews | công khai | Hồ sơ và đánh giá của bác sĩ |
| POST | /api/reviews | bệnh nhân | Đánh giá bác sĩ |
| GET | /api/reviews/mine | bác sĩ | Đánh giá của tôi |
| PATCH | /api/appointments/:id/reschedule | bệnh nhân | Đổi lịch hẹn |
| GET | /api/appointments/:id/prescription | bệnh nhân/bác sĩ/admin | Kết quả khám + đơn thuốc |
| POST | /api/appointments/:id/record | bác sĩ | Nhập kết quả + kê đơn (trừ kho) |
| GET | /api/medicines | bác sĩ/admin | Danh mục thuốc và tồn kho |
| POST/PUT/DELETE | /api/admin/medicines, /:id/stock | admin | Quản lý thuốc, nhập kho |
| GET | /api/admin/stock-movements | admin | Lịch sử xuất nhập kho |
| GET/DELETE | /api/admin/reviews | admin | Quản lý đánh giá |
| GET/PATCH | /api/notifications | đã đăng nhập | Thông báo của tôi |

## Chatbot dùng AI thật (tùy chọn) và tải ảnh lên
- Mặc định chatbot dùng bộ luật từ khóa. Muốn dùng AI: thêm vào file `.env` hai dòng `AI_PROVIDER=gemini` (hoặc `claude`) và `AI_API_KEY=<khóa của bạn>`, rồi chạy lại server. Khóa chỉ nằm ở máy chủ.
- Khi AI lỗi, hết quota hoặc mất mạng, hệ thống tự dùng bộ luật. Cảnh báo dấu hiệu nguy hiểm luôn do bộ luật kiểm tra thêm.
- Có giới hạn số lần gọi AI (mỗi IP mỗi phút, và mỗi ngày) để tránh tốn quota. Chỉnh bằng `AI_PER_IP_PER_MIN`, `AI_DAILY_LIMIT`.
- Admin tải ảnh lên cho bài viết và thuốc ngay trong trang quản trị. Trình duyệt tự thu nhỏ ảnh về JPEG, máy chủ lưu vào `public/uploads/`.
