# Portfolio thepKz (minthep.com)

Trang giới thiệu của Mai Tấn Thép. React, Vite, GSAP. Form liên hệ gửi thư thật qua SMTP.

## Chạy ở máy

```bash
npm ci
cp .env.example .env      # rồi tự điền SMTP_HOST, MAIL_TO, SMTP_USER, SMTP_PASS
npm start                 # máy chủ gửi thư, mặc định cổng 8080
npm run dev               # trang, gọi /api qua máy chủ trên (API_PORT nếu đổi cổng)
```

Chưa điền SMTP thì trang vẫn chạy, form báo chưa cài hộp thư.

## Lệnh

| Lệnh | Làm gì |
| --- | --- |
| `npm run dev` | Chạy trang để sửa |
| `npm start` | Chạy máy chủ nhỏ: gửi thư và phục vụ `dist` |
| `npm run build:all` | Dựng trang vào `dist` và máy chủ một tệp vào `dist-server` |
| `npm run test:server` | Kiểm phần nhận form |

## Đưa lên VPS

Xem [docs/TRIEN-KHAI-VPS.md](docs/TRIEN-KHAI-VPS.md): dựng ở máy, chép lên, Caddy https phía trước.

## Biến môi trường

Liệt kê trong [.env.example](.env.example). Không commit `.env`.
