# Tiệm Mộc Lành - The Gentle Nature

Website bán mỹ phẩm thiên nhiên (dầu gội, sữa tắm, sữa rửa mặt, tẩy tế bào chết, kem mụn, kem chống nắng).
Next.js 16 (App Router), TypeScript, Tailwind CSS 4, motion, Vitest.

## Chạy dự án

```bash
npm install
cp .env.example .env.local   # rồi điền giá trị thật
npm run dev                  # http://localhost:3000
```

Trên Windows PowerShell dùng `npm.cmd` thay cho `npm` nếu bị chặn script.

| Lệnh | Việc |
| --- | --- |
| `npm run dev` | Chạy môi trường phát triển |
| `npm run build` / `npm start` | Build và chạy bản production |
| `npm run lint`, `npx tsc --noEmit`, `npm test` | Kiểm tra code, kiểu dữ liệu, test |
| `npm run data:build` | Đọc `data/products.xlsx`, kiểm tra và ghi `src/data/*.json` |

## Biến môi trường

| Biến | Ý nghĩa |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Domain thật của web, dùng cho SEO, sitemap, canonical |
| `NEXT_PUBLIC_FACEBOOK_URL` | Link fanpage (bắt đầu bằng `https://`). Để trống thì ẩn nút Facebook |
| `API_URL` | Địa chỉ backend NestJS sau này |

Biến `NEXT_PUBLIC_*` được gắn vào lúc build: đổi xong phải chạy lại dev server hoặc build lại.

## Dữ liệu (tạm dùng Excel thay database)

File `data/products.xlsx` gồm 3 sheet:

- `products`: sản phẩm. Cột `images` ghi mỗi dòng một ảnh trong `public/images/products/<slug>/`, ảnh đầu là ảnh chính.
- `chat`: câu hỏi và câu trả lời cho trợ lý chat Mộc Lành.
- `guide`: giải thích từng cột.

Sửa Excel xong chạy `npm run data:build`. Script báo lỗi theo từng dòng nếu dữ liệu sai (trùng id, sai danh mục, thiếu ảnh...).

API giả lập backend: `GET /api/products`, `GET /api/products/[slug]`, `POST /api/chat`.
Khi có NestJS chỉ cần sửa `src/features/shop/api/products.ts` và `src/features/chat/api/chatData.ts`.

## Cấu trúc

Chi tiết ở `.kiro/steering/structure.md` (bản giống hệt ở `.agent/rules/` cho Antigravity). Quy tắc code ở `nextjs-best-practices.md`, quy tắc nội dung ở `product.md`.

```text
data/                 Excel (database tạm)
scripts/              excel-to-json.mts
public/images/        Ảnh sản phẩm
src/app/              Route, layout, API, SEO
src/features/shop/    Sản phẩm, giỏ hàng, trang chủ, trang chi tiết
src/features/chat/    Trợ lý chat
src/data/             JSON sinh từ Excel (không sửa tay)
src/lib/site.ts       Cấu hình chung
```
