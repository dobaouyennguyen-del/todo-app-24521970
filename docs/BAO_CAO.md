# BÁO CÁO THỰC HÀNH CI/CD

**Sinh viên:** Nguyễn Đỗ Bảo Uyên  
**MSSV:** 24521970  
**Bài thực hành:** GitHub Actions – Vercel – Todo App

## Thông tin dự án

- Repository: [todo-app-24521970](https://github.com/dobaouyennguyen-del/todo-app-24521970)
- Production: [todo-app-24521970.vercel.app](https://todo-app-24521970.vercel.app)
- Preview của PR #4: [bản xem trước theo nhánh](https://todo-app-24521970-git-feat-search-tasks-viec-hoc.vercel.app) · [link deployment theo phiên bản](https://todo-app-24521970-3o3j0pw0x-viec-hoc.vercel.app)
- Vercel: [Project dashboard](https://vercel.com/viec-hoc/todo-app-24521970)

## 1. Xây dựng Todo App và kiểm thử

### 1.1. Công nghệ và cấu trúc mã nguồn

Ứng dụng sử dụng React (giao diện), Vite (phát triển và build) và localStorage (lưu danh sách công việc trong trình duyệt với khóa `todos`). Không cần cơ sở dữ liệu hay máy chủ riêng. Các chức năng nghiệp vụ được tách thành hàm thuần để dễ kiểm thử và tái sử dụng.

| Tệp | Vai trò |
| --- | --- |
| `src/App.jsx` | Giao diện và quản lý trạng thái công việc, bộ lọc, thông báo lỗi |
| `src/lib/todo.js` | Hàm thêm, đánh dấu, xóa, lọc, đếm và các nghiệp vụ bổ sung |
| `src/lib/storage.js` | Đọc và lưu danh sách vào localStorage |
| `src/lib/todo.test.js` | Unit test các hàm xử lý |
| `src/App.test.jsx` | Integration test giao diện và nghiệp vụ |
| `e2e/todo.spec.js` | E2E test trên trình duyệt Chromium |
| `.github/workflows/ci.yml` | Cấu hình pipeline GitHub Actions |

### 1.2. Chức năng bắt buộc

| Mã | Chức năng | Kiểm thử |
| --- | --- | --- |
| F1 | Thêm công việc; tên sau trim dài từ 1–100 ký tự, tên sai hiển thị lỗi và không được thêm | Unit giá trị biên 0/1/100/101 và khoảng trắng; integration, E2E |
| F2 | Đánh dấu đã/chưa xong | Unit, integration, E2E |
| F3 | Xóa công việc | Unit, integration |
| F4 | Lọc tất cả, chưa xong và đã xong | Unit, integration, E2E |
| F5 | Đếm và hiển thị số việc chưa xong | Unit, integration, E2E |
| F6 | Dữ liệu còn nguyên khi tải lại | Integration, E2E |

### 1.3. Chuẩn bị môi trường và chạy thử

Môi trường máy cá nhân: Windows PowerShell 5.1, Node.js v24.15.0, Git 2.49.0. Tải dự án qua `git clone`, cài đặt các thư viện khóa phiên bản bằng `npm ci`, rồi cài Chromium bằng `npx playwright install chromium`. Kết quả cài đặt hiển thị 0 lỗ hổng trong báo cáo npm audit tại thời điểm chạy.

![Chuẩn bị môi trường, clone và cài đặt](images/01-setup-local.webp)

*Hình 1. Chuẩn bị môi trường trên máy cá nhân.*

### 1.4. Kết quả kiểm thử trên máy cá nhân

| Loại kiểm thử | Công cụ | Kết quả phiên bản ban đầu |
| --- | --- | --- |
| Unit | Vitest | 10/10 đạt |
| Integration | React Testing Library + Vitest | 4/4 đạt |
| End-to-End | Playwright, Chromium | 2/2 đạt |
| **Tổng** | | **16/16 đạt** |

- `npm test`: 14 kiểm thử, 2 tệp thành công, thời gian 3,10 giây.
- `npm run test:e2e`: 2 kiểm thử thành công, thời gian 8,6 giây.

![Kết quả kiểm thử trên PowerShell](images/02-tests-local.webp)

*Hình 2. Cả hai lệnh kiểm thử thành công trên máy cá nhân.*

Unit Test giúp em phát hiện lỗi của từng hàm nghiệp vụ riêng lẻ. Integration Test kiểm tra sự phối hợp giữa giao diện, trạng thái và hàm xử lý. E2E mô phỏng thao tác thực tế như thêm, hoàn thành, lọc và tải lại trang.

## 2. Tự động hóa CI với GitHub Actions

### 2.1. Workflow

Workflow `CI` chạy khi mở/cập nhật Pull Request hoặc push lên `main`. Hai job:

1. `unit-and-build`: checkout, setup Node.js 24, `npm ci`, `npm test`, `npm run build`.
2. `e2e`: phụ thuộc job thứ nhất, cài Chromium cùng các thư viện hệ thống và chạy `npm run test:e2e`.

Pipeline không tiếp tục chạy E2E khi unit-and-build thất bại. Tệp `package-lock.json` được commit để bảo đảm phiên bản phụ thuộc nhất quán.

### 2.2. Kiểm tra lần chạy thành công

[CI lần 1](https://github.com/dobaouyennguyen-del/todo-app-24521970/actions/runs/53184105536) trên commit ban đầu `895e57f`: cả `unit-and-build` và `e2e` đều thành công.

![Workflow CI xanh với cả hai job](images/09-ci-success.webp)

*Hình 3. GitHub Actions báo Success và hai job thành công.*

### 2.3. Kiểm tra lần chạy thất bại

Tạo nhánh `thu-loi` và [PR #1](https://github.com/dobaouyennguyen-del/todo-app-24521970/pull/1). Trong tệp `src/lib/thu-loi.test.js`, cố ý đặt kỳ vọng sai: `expect(countRemaining([])).toBe(1)`. Trên thực tế danh sách rỗng có 0 việc chưa hoàn thành.

- [CI lỗi – lần 2](https://github.com/dobaouyennguyen-del/todo-app-24521970/actions/runs/53184277084).
- Kết quả bước `npm test`: 14 đạt, 1 thất bại; thông báo `AssertionError: expected +0 to be 1`.
- `unit-and-build` thất bại, `e2e` bị bỏ qua (skipped).
- PR thử lỗi đã được đóng, không merge vào `main`.

![Log npm test chỉ rõ assertion cố ý sai](images/10-ci-failure-log.webp)

*Hình 4. Unit-and-build thất bại; log cho thấy kết quả thực tế là 0, kỳ vọng sai là 1.*

## 3. Bảo vệ nhánh main và quy trình Pull Request

### 3.1. Branch Protection

Em tạo quy tắc bảo vệ nhánh `main` trong **Settings → Branches**:

- Require a pull request before merging.
- Require status checks to pass before merging, thêm `unit-and-build` và `e2e` (GitHub Actions).
- Require branches to be up to date before merging.
- Do not allow bypassing the above settings.
- Không bắt buộc người khác duyệt PR vì đây là bài thực hành cá nhân.

![Hai required status checks và không cho phép bypass](images/03-required-checks.webp)

*Hình 5. Cấu hình bắt buộc hai job CI thành công.*

![GitHub xác nhận đã tạo branch protection rule](images/04-branch-protection-created.webp)

*Hình 6. Quy tắc bảo vệ áp dụng cho main.*

### 3.2. Kiểm chứng chặn push trực tiếp

Em tạo commit rỗng bằng `git commit --allow-empty -m "Test branch protection"` và thử `git push origin main`. GitHub trả về `GH006: Protected branch update failed`, yêu cầu thay đổi qua pull request và hai status checks. Kết quả thực tế đúng mong đợi: push bị từ chối, mã nguồn chính không thay đổi.

![PowerShell báo lỗi khi push trực tiếp](images/05-direct-push-rejected.webp)

*Hình 7. Thử push trực tiếp lên main bị GitHub chặn.*

### 3.3. Kiểm chứng chặn PR lỗi

[PR #1](https://github.com/dobaouyennguyen-del/todo-app-24521970/pull/1) có kiểm thử sai nên không thỏa mãn các required checks. Ảnh cho thấy unit-and-build bị lỗi, e2e bị bỏ qua; cả hai đều được đánh dấu Required. Do main đã nhận thêm các PR hợp lệ, nhánh thử lỗi cũng không còn cập nhật với main. Nút Merge pull request bị vô hiệu hóa. Sau khi chụp minh chứng, PR #1 được đóng **không merge**.

![PR lỗi không thể merge](images/11-pr-blocked.webp)

*Hình 8. Required checks không đạt và nút merge bị khóa.*

### 3.4. Các Pull Request chức năng đã merge

| PR | Nội dung thay đổi | Kết quả CI trước merge |
| --- | --- | --- |
| [#2 – feat/edit-task](https://github.com/dobaouyennguyen-del/todo-app-24521970/pull/2) | Sửa tên công việc, giữ ID và trạng thái, kiểm tra quy tắc 1–100 ký tự | [CI #3](https://github.com/dobaouyennguyen-del/todo-app-24521970/actions/runs/53186916715): 17 Vitest, 2 E2E; hai job xanh |
| [#3 – feat/clear-completed](https://github.com/dobaouyennguyen-del/todo-app-24521970/pull/3) | Xóa hàng loạt các việc đã hoàn thành, không xóa việc đang làm | [CI #6](https://github.com/dobaouyennguyen-del/todo-app-24521970/actions/runs/53187318338): 19 Vitest, 3 E2E; hai job xanh |
| [#4 – feat/search-tasks](https://github.com/dobaouyennguyen-del/todo-app-24521970/pull/4) | Tìm kiếm không phân biệt hoa thường/dấu tiếng Việt, kết hợp với bộ lọc và đổi tiêu đề | [CI #8](https://github.com/dobaouyennguyen-del/todo-app-24521970/actions/runs/53187555723): 21 Vitest, 4 E2E; hai job xanh |

Cả ba PR đều có mô tả thay đổi và nội dung kiểm thử. Các PR chỉ được merge khi cả hai job CI thành công.

**Tình huống kiểm thử hồi quy:** Trong lần CI đầu của PR #3, Playwright báo lỗi strict mode vì bộ chọn nút “Đã xong” đồng thời khớp nút “Xóa tất cả đã xong”. [CI #5](https://github.com/dobaouyennguyen-del/todo-app-24521970/actions/runs/53187114265) bị thất bại ở E2E. Em sửa bộ chọn bằng `exact: true`, bổ sung E2E kiểm tra chức năng xóa hàng loạt rồi chạy lại. CI #6 thành công trước khi merge. Tình huống này cho thấy CI giúp phát hiện lỗi test hồi quy phát sinh khi bổ sung tính năng.

## 4. Triển khai liên tục với Vercel

### 4.1. Cấu hình

Kết nối repository GitHub với project Vercel, thiết lập Framework Preset Vite, Node.js 24.x, lệnh cài `npm ci`, lệnh build `npm run build` và thư mục output `dist`.

- **Production:** bản chính thức từ main.
- **Preview:** bản triển khai riêng cho nhánh PR, cho phép đánh giá thay đổi trước khi merge.

### 4.2. So sánh trước khi merge PR #4

![Preview có tiêu đề và ô tìm kiếm mới](images/06-preview-before-merge.webp)

*Hình 9. Preview trước merge: tiêu đề Todo App – Công việc của tôi, có ô Tìm công việc.*

![Production trước merge giữ tiêu đề cũ](images/07-production-before-merge.webp)

*Hình 10. Production trước merge: tiêu đề Todo App, chưa có ô tìm kiếm.*

### 4.3. Đo thời gian triển khai sau merge

PR #4 đã hoàn tất hai job CI và được merge với commit `d1ca32ff1500dfb0d5dc4d5b4c5914ddd9f06431`.

| Mốc | Thời điểm (GMT+7, ngày 02/01/2027) |
| --- | --- |
| GitHub ghi nhận PR #4 merged | 02:33:39 |
| Vercel tạo deployment Production | 02:33:42,170 |
| Vercel ghi nhận trạng thái READY | 02:33:50,635 |
| **Từ merge đến READY** | **11,635 giây (xấp xỉ 11,6 giây)** |

Nguồn: [PR #4](https://github.com/dobaouyennguyen-del/todo-app-24521970/pull/4) và [Vercel deployment](https://vercel.com/viec-hoc/todo-app-24521970/G65djbnP1nGhRgdaX1kaVXchrGLv). Thời gian được tính từ timestamp merge của GitHub đến timestamp READY của Vercel, không phải thời gian bấm refresh bằng tay.

Production đã phục vụ bản JavaScript mới (HTTP 200, có tiêu đề mới và ô tìm kiếm).

![Production đã cập nhật tiêu đề và chức năng tìm kiếm](images/08-production-after-merge.webp)

*Hình 11. Website chính thức sau merge có tiêu đề mới và ô Tìm công việc.*

## 5. Kết quả và kết luận

Sau khi hoàn thành các PR chức năng, phiên bản cuối có 14 unit test, 7 integration test và 4 E2E test. [CI #8](https://github.com/dobaouyennguyen-del/todo-app-24521970/actions/runs/53187555723) xác nhận 21/21 Vitest và 4/4 E2E đều thành công.

Qua bài thực hành, em hiểu rõ hơn cách tổ chức mã nguồn theo nhánh và vai trò của từng loại kiểm thử. Trước đây em có thể đẩy trực tiếp thay đổi lên nhánh main; qua thực nghiệm, em nhận thấy việc bảo vệ nhánh và yêu cầu CI thành công giúp hạn chế đưa mã lỗi lên website chính thức. Em cũng hiểu được Preview và Production là hai môi trường khác nhau: Preview giúp xem thử thay đổi, còn Production chỉ cập nhật sau khi thay đổi hợp lệ được merge. Việc quan sát CI thất bại và sửa lại test trong PR #3 giúp em thấy rõ lợi ích của kiểm thử tự động khi phát triển chức năng mới.

Phạm vi báo cáo: phần bắt buộc Todo App, CI, branch protection và Vercel. Chưa triển khai hoặc ghi nhận kết quả Firebase trong báo cáo này.
