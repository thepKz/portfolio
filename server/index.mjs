// Máy chủ nhỏ cho trang portfolio:
//   POST /api/lien-he  nhận form và gửi thư
//   mọi đường khác     phục vụ tệp tĩnh trong dist/ (bỏ qua được nếu Caddy tự phục vụ)
// Không cần thư viện web nào, chỉ dùng node:http.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { docCauHinhSmtp, taoBoGioiHan, taoBoGui, xuLyLienHe } from "./lien-he.mjs";

const thuMucGoc = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.resolve(process.env.STATIC_DIR || path.join(thuMucGoc, "dist"));
const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || "127.0.0.1";
const TIN_PROXY = process.env.TRUST_PROXY === "1";
const NGUON_CHO_PHEP = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const TOI_DA_BYTE = 16 * 1024;

const cauHinh = docCauHinhSmtp();
const gui = cauHinh.thieu ? null : taoBoGui(cauHinh);
if (cauHinh.thieu) console.warn("Chưa đặt biến:", cauHinh.thieu.join(", "), "nên form sẽ báo chưa cài hộp thư.");
const choPhep = taoBoGioiHan();

const KIEU = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".mp4": "video/mp4",
  ".txt": "text/plain; charset=utf-8",
};

function traJson(res, ma, body) {
  res.writeHead(ma, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  res.end(JSON.stringify(body));
}

function diaChiNguoiGui(req) {
  if (TIN_PROXY) {
    const xff = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
    if (xff) return xff;
  }
  return req.socket.remoteAddress || "?";
}

function nguonHopLe(req) {
  const origin = req.headers.origin;
  if (!origin) return true; // không phải trình duyệt gửi chéo trang
  if (NGUON_CHO_PHEP.length) return NGUON_CHO_PHEP.includes(origin);
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

function docThan(req) {
  return new Promise((resolve, reject) => {
    let tong = 0;
    const manh = [];
    req.on("data", (c) => {
      tong += c.length;
      if (tong > TOI_DA_BYTE) {
        reject(Object.assign(new Error("qua-lon"), { ma: 413 }));
        req.destroy();
        return;
      }
      manh.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(manh).toString("utf8")));
    req.on("error", reject);
  });
}

async function apiLienHe(req, res) {
  if (req.method !== "POST") return traJson(res, 405, { ok: false, loi: "Chỉ nhận gửi form." });
  if (!nguonHopLe(req)) return traJson(res, 403, { ok: false, loi: "Không nhận form từ trang khác." });
  if (!String(req.headers["content-type"] || "").includes("application/json"))
    return traJson(res, 415, { ok: false, loi: "Dữ liệu gửi lên không đúng." });
  let body;
  try {
    body = JSON.parse(await docThan(req));
  } catch (e) {
    return traJson(res, e.ma || 400, { ok: false, loi: "Dữ liệu gửi lên không đúng." });
  }
  const kq = await xuLyLienHe({ body, diaChi: diaChiNguoiGui(req), choPhep, gui });
  traJson(res, kq.ma, kq.body);
}

function tinh(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405).end();
    return;
  }
  let duong;
  try {
    duong = decodeURIComponent(new URL(req.url, "http://x").pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  let tep = path.resolve(DIST, "." + duong);
  if (tep !== DIST && !tep.startsWith(DIST + path.sep)) {
    res.writeHead(403).end();
    return;
  }
  let thongTin = fs.statSync(tep, { throwIfNoEntry: false });
  if (thongTin?.isDirectory()) {
    tep = path.join(tep, "index.html");
    thongTin = fs.statSync(tep, { throwIfNoEntry: false });
  }
  if (!thongTin?.isFile()) {
    // Ứng dụng một trang: đường lạ thì trả index.html để bộ định tuyến phía trình duyệt lo.
    tep = path.join(DIST, "index.html");
    thongTin = fs.statSync(tep, { throwIfNoEntry: false });
    if (!thongTin) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" }).end("Chưa có bản dựng dist.");
      return;
    }
  }
  const coBam = tep.includes(`${path.sep}assets${path.sep}`);
  res.writeHead(200, {
    "content-type": KIEU[path.extname(tep).toLowerCase()] || "application/octet-stream",
    "content-length": thongTin.size,
    "cache-control": coBam ? "public, max-age=31536000, immutable" : "no-cache",
    "x-content-type-options": "nosniff",
  });
  if (req.method === "HEAD") return res.end();
  fs.createReadStream(tep).pipe(res);
}

const mayChu = http.createServer((req, res) => {
  const p = (req.url || "/").split("?")[0];
  if (p === "/api/lien-he") {
    apiLienHe(req, res).catch(() => traJson(res, 500, { ok: false, loi: "Có lỗi, vui lòng thử lại." }));
    return;
  }
  if (p === "/api/song") return traJson(res, 200, { ok: true, hopThu: Boolean(gui) });
  if (p.startsWith("/api/")) return traJson(res, 404, { ok: false });
  tinh(req, res);
});
mayChu.requestTimeout = 20000;
mayChu.headersTimeout = 10000;

mayChu.listen(PORT, HOST, () => console.log(`Portfolio chạy ở http://${HOST}:${PORT}`));
