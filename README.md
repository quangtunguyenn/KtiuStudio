# Ktiu Studio

Monorepo (npm workspaces) gồm 2 ứng dụng Next.js độc lập:

| Thư mục     | Vai trò                          | Port dev |
|-------------|----------------------------------|----------|
| `frontend/` | Giao diện web (App Router)       | 3000     |
| `backend/`  | API (Route Handlers `/api/*`)    | 4000     |

## Chạy local
```
npm install
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env.local
npm run dev
```
Kiểm tra: http://localhost:3000 (trang chủ gọi `GET /api/health` của backend).

## Deploy lên Vercel
Tạo **2 project Vercel** từ cùng một repo:
1. `frontend` — Root Directory = `frontend`. Env: `NEXT_PUBLIC_API_URL=https://<backend>.vercel.app`
2. `backend` — Root Directory = `backend`. Env: `ALLOWED_ORIGINS=https://<frontend>.vercel.app`

## Tích hợp backend sau này
- Thêm endpoint: `backend/app/api/<tên>/route.ts`, dùng `ok()/fail()` trong `backend/lib/http`.
- Logic nghiệp vụ/DB đặt trong `backend/lib/services` (route chỉ parse request + gọi service).
- Frontend gọi API qua `frontend/lib/api.ts` (một nơi duy nhất cấu hình base URL).
