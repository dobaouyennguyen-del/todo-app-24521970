# BÁO CÁO THỰC HÀNH CI/CD

- Sinh viên: Nguyễn Đỗ Bảo Uyên
- MSSV: 24521970
- Repository: https://github.com/dobaouyennguyen-del/todo-app-24521970

## 1. Phát triển và kiểm thử

Ứng dụng Todo App sử dụng React và Vite, lưu dữ liệu trong localStorage với key `todos`. Các nghiệp vụ được tách thành hàm thuần trong `src/lib/todo.js`.

| Mã | Chức năng | Kiểm thử |
| --- | --- | --- |
| F1 | Thêm công việc, tên sau trim từ 1–100 ký tự | Unit giá trị biên, integration, E2E |
| F2 | Đánh dấu đã/chưa xong | Unit, integration, E2E |
| F3 | Xóa công việc | Unit, integration |
| F4 | Lọc tất cả/chưa xong/đã xong | Unit, integration, E2E |
| F5 | Đếm việc còn lại | Unit, integration, E2E |
| F6 | Lưu và khôi phục localStorage | Integration, E2E |

Kết quả chạy trên máy sinh viên: **chờ minh chứng thực tế**.

## 2. GitHub Actions

Workflow CI có hai job: `unit-and-build` (cài đặt, test, build) và `e2e` (chạy sau job thứ nhất). Workflow chạy khi có pull request và push lên main.

Kết quả CI và PR thử lỗi: **chờ xác nhận**.

## 3. Bảo vệ nhánh main

Cấu hình yêu cầu PR và hai status checks; thực nghiệm PR lỗi, push trực tiếp, và ít nhất ba PR chức năng: **chờ thực hiện/xác nhận**.

## 4. Vercel

Production URL, Preview URL và thời gian từ merge PR đến production: **chờ triển khai và đo thực tế**.

## Kết luận

Em sẽ cập nhật nhận xét sau khi hoàn tất kiểm thử và thu thập bằng chứng CI/CD thực tế.
