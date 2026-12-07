import test from "node:test";
import assert from "node:assert/strict";
import { kiemDauVao, taoBoGioiHan, xuLyLienHe, docCauHinhSmtp } from "./lien-he.mjs";

const hopLe = { name: "Nguyễn An", email: "an@example.com", phone: "0901 234 567", note: "Cần làm một trang web" };

test("nhận dữ liệu hợp lệ và bỏ ký tự xuống dòng trong tên", () => {
  const kq = kiemDauVao({ ...hopLe, name: "An\r\nBcc: x@y.z" });
  assert.equal(kq.duLieu.ten.includes("\n"), false);
});

test("chặn email sai và nội dung quá dài", () => {
  assert.ok(kiemDauVao({ ...hopLe, email: "a@b" }).truong.email);
  assert.ok(kiemDauVao({ ...hopLe, email: "a@b.c\nBcc:x@y.z" }).truong.email);
  assert.ok(kiemDauVao({ ...hopLe, note: "x".repeat(4001) }).truong.note);
  assert.ok(kiemDauVao(null).loi);
});

test("ô bẫy có chữ thì không gửi thư nhưng vẫn trả như đã nhận", async () => {
  let daGui = 0;
  const kq = await xuLyLienHe({ body: { ...hopLe, website: "spam.io" }, diaChi: "1", choPhep: () => true, gui: async () => daGui++ });
  assert.equal(kq.ma, 200);
  assert.equal(daGui, 0);
});

test("giới hạn số lần gửi theo địa chỉ và theo cả trang", () => {
  const choPhep = taoBoGioiHan({ moiDiaChi: 2, toanTrang: 3, cuaSoMs: 1000 });
  assert.equal(choPhep("a", 0), true);
  assert.equal(choPhep("a", 1), true);
  assert.equal(choPhep("a", 2), false);
  assert.equal(choPhep("b", 3), true);
  assert.equal(choPhep("c", 4), false);
  assert.equal(choPhep("a", 2000), true);
});

test("gửi lỗi thì trả 502, chưa cài hộp thư thì trả 503", async () => {
  const loi = await xuLyLienHe({ body: hopLe, diaChi: "1", choPhep: () => true, gui: async () => { throw new Error("x"); } });
  assert.equal(loi.ma, 502);
  const chuaCai = await xuLyLienHe({ body: hopLe, diaChi: "1", choPhep: () => true, gui: null });
  assert.equal(chuaCai.ma, 503);
  const vuot = await xuLyLienHe({ body: hopLe, diaChi: "1", choPhep: () => false, gui: async () => {} });
  assert.equal(vuot.ma, 429);
});

test("cấu hình chỉ đọc từ biến môi trường, báo thiếu biến", () => {
  assert.deepEqual(docCauHinhSmtp({}).thieu, ["SMTP_HOST", "MAIL_TO"]);
  const ch = docCauHinhSmtp({ SMTP_HOST: "h", SMTP_PORT: "465", MAIL_TO: "t@x.y" });
  assert.equal(ch.secure, true);
  assert.equal(ch.auth, undefined);
});
