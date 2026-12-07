# Đưa trang lên VPS sau Caddy

Trang là tệp tĩnh (thư mục `dist`). Chỉ form liên hệ cần một máy chủ nhỏ (`dist-server/server.mjs`, một tệp, không cần `npm install` trên VPS). Máy chủ này ăn khoảng 40 tới 60 MB bộ nhớ.

Dựng ở máy mình, VPS chỉ chạy.

## 1. Dựng ở máy mình

```bash
npm ci
npm run build:all
```

Kết quả: `dist/` (trang) và `dist-server/server.mjs` (máy chủ gửi thư).

## 2. Chép lên VPS

```bash
rsync -av --delete dist dist-server user@vps:/srv/portfolio/
```

Trên VPS, tạo `/srv/portfolio/.env` từ `.env.example` và tự điền giá trị. Đặt quyền chỉ chủ đọc được:

```bash
chmod 600 /srv/portfolio/.env
```

Với Gmail: bật xác minh hai bước, tạo mật khẩu ứng dụng ở myaccount.google.com, mục Bảo mật, Mật khẩu ứng dụng. Điền `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER` là địa chỉ Gmail, `SMTP_PASS` là mật khẩu ứng dụng, `MAIL_TO` là hộp nhận. Thêm `TRUST_PROXY=1` và `ALLOWED_ORIGINS=https://minthep.com`.

Cần Node 20.6 trở lên (để có `--env-file`).

## 3. Chạy máy chủ gửi thư bằng systemd

`/etc/systemd/system/portfolio.service`:

```ini
[Unit]
Description=Portfolio contact form
After=network.target

[Service]
WorkingDirectory=/srv/portfolio
ExecStart=/usr/bin/node --env-file=/srv/portfolio/.env dist-server/server.mjs
Restart=on-failure
User=www-data
MemoryMax=120M
NoNewPrivileges=true

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now portfolio
```

Máy chủ nghe ở `127.0.0.1:PORT` (mặc định 8080, đổi trong `.env` nếu trùng với Minte hay Kesebal).

## 4. Caddy

Cách nhẹ nhất: Caddy tự phục vụ tệp tĩnh, chỉ chuyển `/api/*` sang máy chủ nhỏ.

```caddy
minthep.com {
    encode zstd gzip
    root * /srv/portfolio/dist

    handle /api/* {
        request_body {
            max_size 16KB
        }
        reverse_proxy 127.0.0.1:8080
    }

    handle {
        @assets path /assets/*
        header @assets Cache-Control "public, max-age=31536000, immutable"
        try_files {path} /index.html
        file_server
    }
}
```

Cách đơn giản hơn nếu không muốn cấu hình tệp tĩnh: chuyển hết sang máy chủ nhỏ, nó tự phục vụ `dist` luôn.

```caddy
minthep.com {
    encode zstd gzip
    reverse_proxy 127.0.0.1:8080
}
```

```bash
sudo systemctl reload caddy
```

## 5. Kiểm sau khi chạy

```bash
curl -s https://minthep.com/api/song
```

Phải thấy `"hopThu":true`. Nếu là `false` thì `.env` thiếu `SMTP_HOST` hoặc `MAIL_TO`. Gửi thử form trên trang và xem hộp thư.

Nhật ký: `journalctl -u portfolio -n 50`. Nhật ký chỉ ghi mã lỗi ngắn, không ghi nội dung thư hay mật khẩu.

## Cập nhật lần sau

Dựng lại ở máy, chạy lại lệnh `rsync`, rồi `sudo systemctl restart portfolio` (chỉ cần nếu `dist-server` đổi).

## Chặn gửi dồn

- Mỗi địa chỉ tối đa 5 lần trong 15 phút, cả trang tối đa 40 lần trong 15 phút.
- Ô ẩn bẫy máy gửi tự động: điền vào thì máy chủ trả như đã nhận nhưng không gửi thư.
- Chỉ nhận form gửi từ chính trang (kiểm `Origin`), thân tối đa 16 KB.
