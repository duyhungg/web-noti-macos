# DynamicNoti Web (`dynamic-noti-web`)

Website giới thiệu chính thức và kho lưu trữ phiên bản (Releases Archive) cho ứng dụng macOS **DynamicNoti**, xây dựng bằng **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion** và tối ưu sẵn cho **Vercel**.

## Tính năng chính

- **Trang chủ Showcase (`/`):** Giới thiệu toàn bộ tính năng DynamicNoti kèm **Interactive MacBook Dynamic Island Simulator** (chạy thử 16-segment Volume/Brightness HUD, Pin, AirPods Pro, VN/EN Input và các tab Media/Lyrics, Timer, Clips, Notes, Âm lịch, System ngay trên trình duyệt).
- **Kho Phiên Bản (`/releases`):** Cho phép người dùng tải bản ổn định mới nhất hoặc **chọn bất kỳ phiên bản nào** qua thanh chọn nhanh, bộ lọc kênh (`Stable` / `Beta`), ô tìm kiếm changelog và kiểm tra mã `SHA-256`.
- **Tự động đồng bộ GitHub Releases (ISR 5 phút):** Khi bạn phát hành bản mới trên GitHub Releases, trang web tự cập nhật mà không cần sửa code hay redeploy. Tự động fallback về `data/releases.json` nếu chưa cấu hình `GITHUB_REPO`.
- **Song ngữ Việt / Anh (`VI | EN`)** và hướng dẫn gỡ macOS Gatekeeper 1-click.

## Chạy Local

Yêu cầu **Node.js 20+**:

```bash
npm install
npm run dev
```

Mở `http://localhost:3000`.

## Biến môi trường trên Vercel

Khi import repo này vào Vercel, bạn có thể thêm các biến môi trường sau (tất cả đều tùy chọn):

| Biến | Mô tả |
| :--- | :--- |
| `GITHUB_REPO` | Tên repo chứa GitHub Releases của app macOS (vd: `username/dynamic-noti`). Nếu bỏ trống, web đọc từ `data/releases.json`. |
| `GITHUB_TOKEN` | GitHub Personal Access Token (chỉ cần quyền đọc public repo) để nâng giới hạn GitHub API từ 60 lên 5.000 req/giờ. |
| `REVALIDATE_SECRET` | Chuỗi bí mật để gọi `POST /api/revalidate` làm mới cache tức thì sau khi publish release mới. |
| `NEXT_PUBLIC_SITE_URL` | Domain chính thức của web (vd: `https://dynamic-noti.vercel.app`) cho SEO & Sitemap. |

## Cách thêm phiên bản mới

### Cách 1: Dùng GitHub Releases *(Khuyên dùng)*
1. Tại repo app `dynamic-noti`, đóng gói bản mới:
   ```bash
   ./scripts/package_release.sh 1.1.0
   shasum -a 256 build/DynamicNoti-1.1.0-macOS.zip
   ```
2. Tạo GitHub Release với tag `v1.1.0`, đính kèm file `.zip` và dán changelog + mã `SHA-256` vào mô tả.
3. Trong vòng 5 phút (hoặc ngay lập tức qua `/api/revalidate`), trang chủ và `/releases` tự cập nhật.

### Cách 2: Chỉnh trực tiếp `data/releases.json`
Thêm một object mới lên đầu mảng trong `data/releases.json`, đổi `isLatest: false` ở bản cũ rồi push lên GitHub — Vercel sẽ tự build lại.
# web-noti-macos
