import { projects } from "../config/media";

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
  /* Real technologies used, taken from the CV. This replaced a fabricated
     client quote on the detail page — a stack list is both verifiable and
     more useful to whoever is reading the case study. */
  stack: string[];
  slug: string;
  col: string;
}

const portfolio: PortfolioItem[] = [
  {
    id: 1,
    title: "Genkikoi",
    category: "Full-Stack",
    des1: "Nền tảng thú y full-stack.",
    description: "Dẫn dắt nhóm 4 người hoàn thành nền tảng thú y full-stack trong 3 tháng. Thiết kế RESTful API (Express + MongoDB) với hơn 5 module: tư vấn, kiểm tra bể cá, điều trị và quản lý bệnh. Xây frontend React/TypeScript kèm pipeline CI/CD qua GitHub Actions.",
    image: projects.genkikoi.cover.src,
    imageWidth: projects.genkikoi.cover.width,
    imageHeight: projects.genkikoi.cover.height,
    singleimage: projects.genkikoi.plate.src,
    singleimage2: projects.genkikoi.a.src,
    singleimage3: projects.genkikoi.b.src,
    singleimage4: projects.genkikoi.wide.src,
    stack: ["React", "TypeScript", "Express", "MongoDB", "GitHub Actions"],
    slug: "genkikoi",
    col: "col-lg-4 col-md-6 col-12",
  },
  {
    id: 2,
    title: "TrustFundMe",
    category: "Microservices",
    des1: "Hệ thống thiện nguyện minh bạch.",
    description: "Thiết kế hệ thống Microservices đầy đủ (8+ service: API Gateway, Identity...) dùng Spring Boot + Spring Cloud Eureka. Frontend Next.js (TypeScript) kèm CI/CD qua GitHub Actions. Tích hợp cổng thanh toán VietQR + Casso cho giao dịch quyên góp real-time với webhook, kèm app Flutter (iOS/Android) có chat thời gian thực.",
    image: projects.trustfundme.cover.src,
    imageWidth: projects.trustfundme.cover.width,
    imageHeight: projects.trustfundme.cover.height,
    singleimage: projects.trustfundme.plate.src,
    singleimage2: projects.trustfundme.a.src,
    singleimage3: projects.trustfundme.b.src,
    singleimage4: projects.trustfundme.wide.src,
    stack: ["Next.js", "Spring Boot", "Spring Cloud Eureka", "Flutter", "VietQR / Casso", "GitHub Actions"],
    slug: "trustfundme",
    col: "col-lg-8 col-md-6 col-12",
  },
  {
    id: 3,
    title: "Black Hole Magic",
    category: "Next.js · Migration",
    des1: "Nền tảng eSports & Gaming migrate lên Next.js 15.",
    description: "Migrate website eSports & Gaming quy mô lớn từ template HTML cũ sang kiến trúc Next.js 15 App Router. Refactor hơn 50 UI module thành component React/TypeScript tái sử dụng mà vẫn giữ nguyên hoạt ảnh và hành vi thị giác. Hoàn thiện 13 route production: Home, Game, Match, Team, News, Gallery, Pricing, Contact, FAQ... Tích hợp GSAP ScrollTrigger, SplitText, WOW.js và Swiper.js vào môi trường React, xử lý các vấn đề SSR và hydration.",
    image: projects["black-hole-magic"].cover.src,
    imageWidth: projects["black-hole-magic"].cover.width,
    imageHeight: projects["black-hole-magic"].cover.height,
    singleimage: projects["black-hole-magic"].plate.src,
    singleimage2: projects["black-hole-magic"].a.src,
    singleimage3: projects["black-hole-magic"].b.src,
    singleimage4: projects["black-hole-magic"].wide.src,
    stack: ["Next.js 15", "TypeScript", "Bootstrap 5", "GSAP", "Swiper.js", "Turbopack"],
    slug: "black-hole-magic",
    col: "col-lg-8 col-md-6 col-12",
  },
  {
    id: 4,
    title: "Jang Wonyoung Gallery",
    category: "Solo · Content",
    des1: "Trang danh sách ảnh về Jang Wonyoung.",
    description: "Với niềm đam mê thần tượng Hàn Quốc, tôi đã lập nên website với các hiệu ứng xịn xò cùng với những bức ảnh tuyệt đẹp của idol Hàn Quốc.",
    image: projects["jang-wonyoung-gallery"].cover.src,
    imageWidth: projects["jang-wonyoung-gallery"].cover.width,
    imageHeight: projects["jang-wonyoung-gallery"].cover.height,
    singleimage: projects["jang-wonyoung-gallery"].plate.src,
    singleimage2: projects["jang-wonyoung-gallery"].a.src,
    singleimage3: projects["jang-wonyoung-gallery"].b.src,
    singleimage4: projects["jang-wonyoung-gallery"].wide.src,
    stack: ["React", "TypeScript", "GSAP", "SCSS"],
    slug: "jang-wonyoung-gallery",
    col: "col-lg-4 col-md-6 col-12",
  },
];

export default portfolio;
