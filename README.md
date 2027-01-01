# Todo App — 24521970

Bài thực hành cá nhân CI/CD bằng React, Vite, GitHub Actions và Vercel.
Sinh viên: Nguyễn Đỗ Bảo Uyên — 24521970.

## Khởi chạy

Yêu cầu Node.js 24 và Git.

```sh
npm ci
npm run dev
```

## Kiểm thử

```sh
npm test
npx playwright install chromium
npm run test:e2e
npm run build
```

Ứng dụng hỗ trợ thêm, đánh dấu, xóa, lọc, đếm công việc chưa xong và lưu vào localStorage (`todos`).
CI chạy hai job `unit-and-build` và `e2e` khi mở PR hoặc push lên main.
Báo cáo thực hành: [docs/BAO_CAO.md](docs/BAO_CAO.md).
