// Nhận form liên hệ và gửi một email về hộp thư chủ trang qua SMTP.
// Thông tin SMTP chỉ đọc từ biến môi trường, không bao giờ ghi ra nhật ký.
import nodemailer from "nodemailer";

const GIOI_HAN = { ten: 80, email: 120, dienThoai: 30, noiDung: 4000 };
const EMAIL_HOP_LE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/;

function chu(v) {
  return typeof v === "string" ? v.trim() : "";
}

// Bỏ ký tự điều khiển để không ai chèn được dòng tiêu đề mới vào thư.
function motDong(s) {
  return s.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
}

export function kiemDauVao(body) {
  if (!body || typeof body !== "object") return { loi: "Dữ liệu gửi lên không đúng." };
  const ten = motDong(chu(body.name));
  const email = motDong(chu(body.email));
  const dienThoai = motDong(chu(body.phone));
  const noiDung = chu(body.note).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
  const loi = {};
  if (ten.length < 2 || ten.length > GIOI_HAN.ten) loi.name = "Vui lòng nhập họ tên";
  if (!EMAIL_HOP_LE.test(email) || email.length > GIOI_HAN.email) loi.email = "Email không hợp lệ";
  if (!/^[0-9+().\s-]{6,}$/.test(dienThoai) || dienThoai.length > GIOI_HAN.dienThoai)
    loi.phone = "Số điện thoại không hợp lệ";
  if (noiDung.length < 5 || noiDung.length > GIOI_HAN.noiDung) loi.note = "Nội dung cần từ 5 tới 4000 ký tự";
  if (Object.keys(loi).length) return { loi: "Thông tin chưa đúng.", truong: loi };
  return { duLieu: { ten, email, dienThoai, noiDung } };
}

// Giới hạn số lần gửi theo địa chỉ, giữ trong bộ nhớ (đủ cho một máy chủ nhỏ).
export function taoBoGioiHan({ moiDiaChi = 5, toanTrang = 40, cuaSoMs = 15 * 60 * 1000 } = {}) {
  const theoDiaChi = new Map();
  let chung = [];
  return function choPhep(diaChi, bayGio = Date.now()) {
    const tu = bayGio - cuaSoMs;
    chung = chung.filter((t) => t > tu);
    const cu = (theoDiaChi.get(diaChi) || []).filter((t) => t > tu);
    if (cu.length >= moiDiaChi || chung.length >= toanTrang) {
      theoDiaChi.set(diaChi, cu);
      return false;
    }
    cu.push(bayGio);
    chung.push(bayGio);
    theoDiaChi.set(diaChi, cu);
    if (theoDiaChi.size > 5000) {
      for (const [k, v] of theoDiaChi) if (!v.some((t) => t > tu)) theoDiaChi.delete(k);
    }
    return true;
  };
}

export function docCauHinhSmtp(env = process.env) {
  const thieu = ["SMTP_HOST", "MAIL_TO"].filter((k) => !env[k]);
  if (thieu.length) return { thieu };
  const port = Number(env.SMTP_PORT || 587);
  return {
    host: env.SMTP_HOST,
    port,
    secure: env.SMTP_SECURE ? env.SMTP_SECURE === "true" : port === 465,
    auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS || "" } : undefined,
    from: env.MAIL_FROM || env.SMTP_USER || env.MAIL_TO,
    to: env.MAIL_TO,
  };
}

export function taoBoGui(cauHinh) {
  const vanChuyen = nodemailer.createTransport({
    host: cauHinh.host,
    port: cauHinh.port,
    secure: cauHinh.secure,
    auth: cauHinh.auth,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  return async function gui({ ten, email, dienThoai, noiDung }) {
    await vanChuyen.sendMail({
      from: { name: "Trang portfolio", address: cauHinh.from },
      to: cauHinh.to,
      replyTo: { name: ten, address: email },
      subject: `Liên hệ mới từ ${ten}`.slice(0, 120),
      text: `Họ tên: ${ten}\nEmail: ${email}\nĐiện thoại: ${dienThoai}\n\nNội dung:\n${noiDung}\n`,
    });
  };
}

// Xử lý một lượt gửi. Trả về { ma, body } để máy chủ trả cho trình duyệt.
export async function xuLyLienHe({ body, diaChi, choPhep, gui }) {
  // Ô ẩn "website" chỉ máy gửi tự động mới điền. Trả như đã nhận để nó không thử lại.
  if (body && typeof body === "object" && chu(body.website)) return { ma: 200, body: { ok: true } };
  const kq = kiemDauVao(body);
  if (kq.loi) return { ma: 400, body: { ok: false, loi: kq.loi, truong: kq.truong } };
  if (!choPhep(diaChi)) {
    return { ma: 429, body: { ok: false, loi: "Bạn đã gửi nhiều lần. Vui lòng thử lại sau ít phút." } };
  }
  if (!gui) return { ma: 503, body: { ok: false, loi: "Hộp thư chưa được cài. Vui lòng gửi email trực tiếp." } };
  try {
    await gui(kq.duLieu);
    return { ma: 200, body: { ok: true } };
  } catch (e) {
    // Chỉ ghi mã lỗi ngắn, không ghi nội dung thư hay cấu hình.
    console.error("Gửi thư lỗi:", e && (e.code || e.responseCode || e.name));
    return { ma: 502, body: { ok: false, loi: "Chưa gửi được. Vui lòng thử lại hoặc gửi email trực tiếp." } };
  }
}
