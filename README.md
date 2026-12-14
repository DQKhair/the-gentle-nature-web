# Tiệm Mộc Lành - The Gentle Nature

Website bán sản phẩm chăm sóc cá nhân và gia đình từ thiên nhiên, kèm trang quản trị `/admin`.
Next.js 16 (App Router), TypeScript, Tailwind CSS 4, motion, Vitest.

Dữ liệu (sản phẩm, ảnh, câu hỏi chat, form tư vấn, đăng nhập admin) do API NestJS ở repo `the-gentle-nature-api` xử lý. Repo này lo giao diện, SEO và màn hình quản trị.

## Chạy khi phát triển

```bash
# 1. API và database (trong repo the-gentle-nature-api, xem README ở đó)
docker compose up -d db api
docker compose run --rm api npm run seed      # lần đầu

# 2. Website
npm install
cp .env.example .env.local   # điền giá trị thật
npm run dev                  # http://localhost:3000, quản trị ở http://localhost:3000/admin
```

Trên Windows PowerShell dùng `npm.cmd` thay cho `npm` nếu bị chặn script.

| Lệnh | Việc |
| --- | --- |
| `npm run dev` | Chạy môi trường phát triển |
| `npm run build` / `npm start` | Build và chạy bản production (cần API đang chạy để tạo sẵn trang) |
| `npm run lint`, `npx tsc --noEmit`, `npm test` | Kiểm tra code, kiểu dữ liệu, test |

## Chạy cả website bằng Docker (tự host)

Hai repo phải nằm cạnh nhau: `the-gentle-nature-web` và `the-gentle-nature-api`.

```bash
cp .env.example .env                                         # NEXT_PUBLIC_SITE_URL, fanpage
cp ../the-gentle-nature-api/.env.example ../the-gentle-nature-api/.env   # mật khẩu, token bot...
docker compose up -d --build
docker compose run --rm api npm run seed                     # lần đầu
```

Website chạy ở `http://localhost:3000`. Chỉ container `web` cần ra internet; API, database và ảnh nằm trong mạng nội bộ của Docker.

Đưa lên tên miền bằng Cloudflare Tunnel (không cần mở port trên router):

1. Chuyển nameserver của tên miền sang Cloudflare.
2. Cloudflare Zero Trust > Networks > Tunnels: tạo tunnel, thêm public hostname (ví dụ `tiemmoclanh.vn`) trỏ tới `http://web:3000`, chép token vào `CLOUDFLARE_TUNNEL_TOKEN` trong `.env`.
3. Trong `.env` của API đặt `TRUST_PROXY=loopback, uniquelocal` và `CLIENT_IP_HEADER=cf-connecting-ip` để giới hạn tần suất tính theo IP thật của khách.
4. `docker compose --profile tunnel up -d`

Khi `docker build` chạy, API thường chưa chạy, nên các trang được tạo lúc có người truy cập đầu tiên rồi lưu cache, thay vì tạo sẵn lúc build.

## Deploy lên Vercel

Đặt `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FACEBOOK_URL` và `API_URL` (địa chỉ công khai của API, ví dụ `https://api.tiemmoclanh.vn`). Vercel giới hạn mỗi request khoảng 4,5 MB, nên khi tải ảnh lên trong admin trên Vercel nên chọn ít ảnh mỗi lần.

## Biến môi trường

| Biến | Ý nghĩa |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Domain thật của web, dùng cho SEO, sitemap, canonical |
| `NEXT_PUBLIC_FACEBOOK_URL` | Link fanpage (bắt đầu bằng `https://`). Để trống thì ẩn nút Facebook |
| `API_URL` | Địa chỉ API NestJS, chỉ dùng phía server. Được đọc cả lúc build (rewrite `/api/chat`, `/api/consult`, `/uploads`) |

Biến `NEXT_PUBLIC_*` và `API_URL` được gắn vào lúc build: đổi xong phải build lại. Mật khẩu admin và token Telegram/Zalo nằm trong `.env` của API, không đặt ở đây.

## Quản trị

`/admin`: đăng nhập bằng tài khoản trong `.env` của API. Thêm, sửa, ẩn và hiện lại sản phẩm; tải ảnh, sắp xếp, sửa mô tả ảnh, xóa ảnh; quản lý câu hỏi của trợ lý chat. Thay đổi hiện trên website ở lần tải trang kế tiếp.

## Cấu trúc

Chi tiết ở `.kiro/steering/structure.md` (bản giống hệt ở `.agent/rules/` cho Antigravity). Quy tắc code ở `nextjs-best-practices.md`, quy tắc nội dung ở `product.md`.

```text
src/app/              Route, layout, SEO; (shop)/ cửa hàng, admin/ quản trị
src/features/shop/    Sản phẩm, trang chủ, trang chi tiết, yêu thích
src/features/chat/    Trợ lý chat
src/features/consult/ Form "Cần tư vấn"
src/features/admin/   Màn hình quản trị, Server Actions gọi API
src/lib/              Cấu hình chung, gọi API
Dockerfile, docker-compose.yml
```
