import { projects, type ProjectSlug } from "../config/media";

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  description: string;
  des1: string;
  image: string;
  /* Intrinsic size of `image`, so the grid can reserve space before the
     bytes land. Without these the cards collapse and reflow on load. */
  imageWidth: number;
  imageHeight: number;
  singleimage: string;
  singleimage2: string;
  singleimage3: string;
  singleimage4: string;
  /* Real technologies used, taken from each project's own repo or the CV. */
  stack: string[];
  slug: string;
  col: string;
}

type NoiDung = Pick<PortfolioItem, "title" | "category" | "des1" | "description" | "stack" | "col"> & {
  slug: ProjectSlug;
};

// Nội dung chỉ lấy từ tài liệu của chính từng dự án (README, git log) và CV.
// Không ghi tên khách hay con số nào chưa có trong tài liệu.
const noiDung: NoiDung[] = [
  {
    title: "Khuyến nông số",
    slug: "khuyen-nong-so",
    category: "Web · Mobile · Bản đồ",
    des1: "Web quản trị và app di động cho Đề án 1 triệu héc‑ta lúa.",
    description:
      "Xây dựng hệ thống khuyến nông số phục vụ Đề án 1 triệu héc‑ta lúa chất lượng cao, phát thải thấp. Tôi làm chính phần web quản trị: bản đồ thửa ruộng vẽ và đo trực tiếp trên nền bản đồ, bảng số liệu, xuất Excel và PDF, phân quyền bốn vai trò từ cán bộ xã tới trung tâm khuyến nông. Tôi cũng làm app Flutter cho cán bộ xã và tổ khuyến nông cộng đồng, dùng được khi mất mạng rồi tự đồng bộ khi có mạng lại, và cùng nhóm xây backend lõi trên PostgreSQL có PostGIS với hơn 140 bài kiểm tự động.",
    stack: ["Next.js", "MapLibre", "ECharts", "Flutter", "NestJS", "PostgreSQL + PostGIS", "Playwright"],
    col: "col-lg-8 col-md-6 col-12",
  },
  {
    title: "Digital Twin toà nhà",
    slug: "digital-twin",
    category: "3D · IoT",
    des1: "Bản sao số toà nhà năm tầng, nối thiết bị thật.",
    description:
      "Tham gia xây dựng bản sao số của một toà nhà năm tầng: mô hình 3D trên web, bảng điều hành và máy chủ nhận dữ liệu thiết bị. Phần tôi làm là lớp hiển thị 3D, điều khiển thiết bị thông minh ở tầng một qua Tuya Cloud và các bản vá bảo mật. Tầng một chạy dữ liệu thật từ thiết bị và camera, các tầng còn lại đang dùng dữ liệu mô phỏng.",
    stack: ["React", "Three.js", "Vite", "GSAP", "Tuya Cloud", "pnpm monorepo"],
    col: "col-lg-4 col-md-6 col-12",
  },
  {
    title: "VR360",
    slug: "vr360",
    category: "3D · Trải nghiệm",
    des1: "Tham quan không gian thật ngay trên trình duyệt.",
    description:
      "Xây dựng trải nghiệm VR360: người xem xoay quanh và đi qua không gian thật ngay trên trình duyệt, trên cả máy tính và điện thoại, không cần cài thêm phần mềm.",
    stack: ["Three.js", "WebGL", "React", "TypeScript"],
    col: "col-lg-4 col-md-6 col-12",
  },
  {
    title: "Data Audit",
    slug: "data-audit",
    category: "Dữ liệu · Kiểm toán",
    des1: "Rà soát chất lượng và an toàn dữ liệu của tổ chức.",
    description:
      "Xây dựng giải pháp Data Audit: rà soát dữ liệu đang có của tổ chức để thấy chỗ thiếu, chỗ sai và chỗ chưa an toàn, rồi lập báo cáo kèm đề xuất xử lý. Phần giới thiệu sản phẩm nằm trên website của công ty do tôi dựng.",
    stack: ["Next.js", "PostgreSQL", "Python"],
    col: "col-lg-8 col-md-6 col-12",
  },
  {
    title: "Minte",
    slug: "minte",
    category: "AI Agent · Solo",
    des1: "Bàn điều phối trợ lý AI có trí nhớ công ty.",
    description:
      "Tự xây một mình nền tảng đứng sau Claude và ChatGPT để giao việc cho nhiều trợ lý AI cùng lúc. Minte giữ trí nhớ công ty kèm nguồn, chạy việc theo lịch, có cổng MCP từ xa đăng nhập bằng OAuth, có người chấm bài độc lập và cổng quét bí mật trước khi đẩy mã. Giao diện dựng bằng shadcn/ui, có bộ kiểm giao diện tự động chụp và đo từng màn.",
    stack: ["Node.js 24", "Express", "React", "shadcn/ui", "MCP", "OAuth"],
    col: "col-lg-4 col-md-6 col-12",
  },
  {
    title: "Website ICS",
    slug: "ics-website",
    category: "Next.js · Doanh nghiệp",
    des1: "Website năng lực an ninh mạng, dữ liệu và AI.",
    description:
      "Dựng phần lớn website giới thiệu năng lực của công ty về an ninh mạng, dữ liệu và AI, gồm các trang sản phẩm như Data Audit, Digital Twin, Data Quality và Pentest. Trang có hoạt ảnh cuộn, cảnh 3D, video dựng bằng mã và trình soạn bài viết cho người quản trị.",
    stack: ["Next.js", "GSAP", "Three.js", "Remotion", "Tiptap"],
    col: "col-lg-8 col-md-6 col-12",
  },
  {
    title: "TrustFundMe",
    slug: "trustfundme",
    category: "Microservices",
    des1: "Hệ thống thiện nguyện minh bạch.",
    description:
      "Dẫn dắt nhóm bốn người xây hệ thống thiện nguyện minh bạch theo kiến trúc microservices với hơn 8 service (API Gateway, Identity...) trên Spring Boot và Spring Cloud Eureka. Frontend Next.js có CI/CD qua GitHub Actions. Tích hợp VietQR và Casso để ghi nhận quyên góp theo thời gian thực qua webhook, kèm app Flutter có chat thời gian thực.",
    stack: ["Next.js", "Spring Boot", "Spring Cloud Eureka", "Flutter", "VietQR / Casso", "GitHub Actions"],
    col: "col-lg-8 col-md-6 col-12",
  },
  {
    title: "Genkikoi",
    slug: "genkikoi",
    category: "Full-Stack",
    des1: "Nền tảng chăm sóc và chữa bệnh cho cá Koi.",
    description:
      "Dẫn dắt nhóm bốn người hoàn thành nền tảng thú y cho cá Koi trong 3 tháng. Thiết kế RESTful API (Express và MongoDB) với hơn 5 module: tư vấn, kiểm tra bể cá, điều trị và quản lý bệnh. Xây frontend React và TypeScript kèm CI/CD qua GitHub Actions.",
    stack: ["React", "TypeScript", "Express", "MongoDB", "GitHub Actions"],
    col: "col-lg-4 col-md-6 col-12",
  },
  {
    title: "Jang Wonyoung Gallery",
    slug: "jang-wonyoung-gallery",
    category: "Solo · Content",
    des1: "Trang ảnh có hiệu ứng cuộn và chuyển cảnh.",
    description:
      "Dự án cá nhân: một trang ảnh về thần tượng Hàn Quốc, dùng để luyện hiệu ứng cuộn, chuyển cảnh và bố cục lưới ảnh.",
    stack: ["React", "TypeScript", "GSAP", "SCSS"],
    col: "col-lg-4 col-md-6 col-12",
  },
  {
    title: "Black Hole Magic",
    slug: "black-hole-magic",
    category: "Next.js · Migration",
    des1: "Website eSports chuyển lên Next.js 15.",
    description:
      "Chuyển website eSports và Gaming quy mô lớn từ template HTML cũ sang Next.js 15 App Router. Tách hơn 50 khối giao diện thành component React và TypeScript dùng lại được mà vẫn giữ nguyên hoạt ảnh. Hoàn thiện 13 trang chạy thật (Home, Game, Match, Team, News, Gallery, Pricing, Contact, FAQ...) và xử lý các lỗi khi đưa GSAP, Swiper và plugin jQuery vào môi trường dựng phía máy chủ.",
    stack: ["Next.js 15", "TypeScript", "Bootstrap 5", "GSAP", "Swiper.js", "Turbopack"],
    col: "col-lg-8 col-md-6 col-12",
  },
];

const portfolio: PortfolioItem[] = noiDung.map((d, i) => {
  const m = projects[d.slug];
  return {
    ...d,
    id: i + 1,
    image: m.cover.src,
    imageWidth: m.cover.width,
    imageHeight: m.cover.height,
    singleimage: m.plate.src,
    singleimage2: m.a.src,
    singleimage3: m.b.src,
    singleimage4: m.wide.src,
  };
});

export default portfolio;
