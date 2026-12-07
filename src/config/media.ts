/**
 * Central media registry
 * ======================
 *
 * Every image the site renders is resolved through this one file. Nothing else
 * should import from `../images/...` directly.
 *
 * WHY: the imagery below is *placeholder* art direction — structural
 * photography and generated Swiss system plates standing in for real product
 * screenshots. When you have the real captures, you only edit this file:
 * drop your file into `src/images/`, change the `import` at the top, and the
 * whole site updates. No component changes, no hunting through JSX.
 *
 * TO SWAP IN A REAL SCREENSHOT
 * ----------------------------
 *   1. Export at 2x the display size listed in the comment beside each slot.
 *   2. Convert it:  cwebp -q 82 -m 6 shot.png -o src/images/media/shot.webp
 *   3. Change that slot's import path here. Done.
 *
 * Slot dimensions are the *rendered* size; assets ship at 2x for retina.
 * `width`/`height` are published alongside each asset so <img> can reserve
 * layout space and avoid cumulative layout shift.
 */

/* ---------------------------------------------------------------- brand -- */
import heroDesk from "../images/media/hero-desk.webp";

/* ------------------------------------------- project cards (real shots) -- */
import shotGenkikoi from "../images/portfolio/image-1.webp";
import shotTrustFundMe from "../images/portfolio/image-2.webp";
import shotBlackHole from "../images/portfolio/image-3.webp";
import shotStudyBlog from "../images/portfolio/image-4.webp";

/* ------------------------------------------- system plates (generated) -- */
import plateGenkikoi from "../images/plates/arch-genkikoi.svg";
import plateTrustFundMe from "../images/plates/arch-trustfundme.svg";
import plateBlackHole from "../images/plates/arch-blackhole.svg";
import plateStudyBlog from "../images/plates/arch-studyblog.svg";
import plateFullstack from "../images/plates/service-fullstack.svg";
import plateMicroservices from "../images/plates/service-microservices.svg";
import plateMobile from "../images/plates/service-mobile.svg";
import plateAnalysis from "../images/plates/service-analysis.svg";
import plateCta from "../images/plates/cta-poster.svg";
import plateNotFound from "../images/plates/plate-404.svg";

/* --------------------------------------------- structural photography --- */
/* Real colour, one house grade across the whole set — see media/CREDITS.md
   for the per-file provenance and the reasoning behind the grade. */
import photoStructure from "../images/media/why-structure.webp";

import caseWideSkyline from "../images/media/case-wide-skyline.webp";
import caseWideTower from "../images/media/case-wide-tower.webp";
import caseWideFlow from "../images/media/case-wide-flow.webp";
import caseParts from "../images/media/case-parts.webp";
import caseFins from "../images/media/case-fins.webp";
import caseFacade from "../images/media/case-facade.webp";
import caseCables from "../images/media/case-cables.webp";
import caseTruss from "../images/media/case-truss.webp";
import caseHall from "../images/media/case-hall.webp";

import craftTruss from "../images/media/craft-truss.webp";
import craftCables from "../images/media/craft-cables.webp";
import craftFins from "../images/media/craft-fins.webp";
import craftFacade from "../images/media/craft-facade.webp";
import craftAperture from "../images/media/craft-aperture.webp";

import journalGrid from "../images/media/journal-grid.webp";
import journalParts from "../images/media/journal-parts.webp";
import journalDesk from "../images/media/journal-desk.webp";
import journalTools from "../images/media/journal-tools.webp";
import journalRows from "../images/media/journal-rows.webp";
import journalPlatform from "../images/media/journal-platform.webp";
import journalFrames from "../images/media/journal-frames.webp";
import journalBench from "../images/media/journal-bench.webp";

/** A single image slot: source plus intrinsic size for CLS-free rendering. */
export interface MediaAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

const asset = (
  src: string,
  width: number,
  height: number,
  alt: string,
): MediaAsset => ({ src, width, height, alt });

/* ========================================================================= */
/*  HERO                                                                     */
/* ========================================================================= */
export const hero = {
  // Not a portrait — the template shipped this stock frame here and the alt
  // text claimed it was one. It keeps its alpha cut-out so the hands sit
  // directly on the paper with no plate behind them.
  portrait: asset(heroDesk, 627, 754, "Bàn tay cầm laptop — ảnh minh hoạ chủ đề lập trình"),
};

/* ========================================================================= */
/*  PROJECTS                                                                 */
/*  `cover`  — card in the work grid (real screenshot)                       */
/*  `plate`  — architecture diagram on the case-study page                   */
/*  `wide`   — full-bleed band       (1294 × 721)                            */
/*  `a` `b`  — paired detail frames  (634 × 562)                             */
/* ========================================================================= */
export const projects = {
  genkikoi: {
    cover: asset(shotGenkikoi, 727, 587, "Genkikoi — giao diện nền tảng thú y"),
    plate: asset(plateGenkikoi, 1292, 721, "Sơ đồ kiến trúc Genkikoi"),
    wide: asset(caseWideSkyline, 1294, 721, "Genkikoi — ảnh bối cảnh"),
    a: asset(caseParts, 634, 562, "Genkikoi — chi tiết module"),
    b: asset(caseFacade, 634, 562, "Genkikoi — chi tiết giao diện"),
  },
  trustfundme: {
    cover: asset(shotTrustFundMe, 1281, 852, "TrustFundMe — giao diện nền tảng thiện nguyện"),
    plate: asset(plateTrustFundMe, 1292, 721, "Sơ đồ kiến trúc microservices TrustFundMe"),
    wide: asset(caseWideFlow, 1294, 721, "TrustFundMe — ảnh bối cảnh"),
    a: asset(caseFins, 634, 562, "TrustFundMe — chi tiết luồng thanh toán"),
    b: asset(caseCables, 634, 562, "TrustFundMe — chi tiết hạ tầng"),
  },
  "black-hole-magic": {
    cover: asset(shotBlackHole, 1340, 897, "Black Hole Magic — giao diện website eSports"),
    plate: asset(plateBlackHole, 1292, 721, "Bản đồ route Black Hole Magic"),
    wide: asset(caseWideTower, 1294, 721, "Black Hole Magic — ảnh bối cảnh"),
    a: asset(caseTruss, 634, 562, "Black Hole Magic — chi tiết hoạt ảnh"),
    b: asset(caseHall, 634, 562, "Black Hole Magic — chi tiết bố cục"),
  },
  // This card used to carry the slug `studyblog`, which sent /portfolio-single/
  // studyblog to a photo gallery. They are two different projects: StudyBlog is
  // the writing platform (85,000+ views) in portfolio-content.md, and this is
  // the Jang Wonyoung gallery — the cover is a real screenshot of it. The slug
  // now matches the project. Deliberately does NOT use `plateStudyBlog`: a
  // readership chart on a photo gallery would be a false claim.
  "jang-wonyoung-gallery": {
    cover: asset(shotStudyBlog, 638, 722, "Jang Wonyoung Gallery — giao diện trang ảnh"),
    plate: asset(caseFins, 1292, 721, "Jang Wonyoung Gallery — kết cấu lặp"),
    wide: asset(caseWideSkyline, 1294, 721, "Jang Wonyoung Gallery — ảnh bối cảnh"),
    a: asset(caseHall, 634, 562, "Jang Wonyoung Gallery — chi tiết bố cục"),
    b: asset(caseParts, 634, 562, "Jang Wonyoung Gallery — chi tiết lưới ảnh"),
  },
  /* Dự án ở ICS và Minte: chưa có ảnh chụp được phép công khai, nên dùng
     ảnh minh hoạ chung của trang. Có ảnh thật thì thay đúng dòng ở đây. */
  "khuyen-nong-so": {
    cover: asset(journalGrid, 1302, 720, "Ruộng lúa xếp hàng nhìn từ trên cao, ảnh minh hoạ"),
    plate: asset(plateMobile, 746, 473, "Sơ đồ ứng dụng web và di động"),
    wide: asset(journalPlatform, 640, 650, "Ảnh minh hoạ"),
    a: asset(journalRows, 640, 650, "Ảnh minh hoạ"),
    b: asset(journalTools, 640, 650, "Ảnh minh hoạ"),
  },
  "digital-twin": {
    cover: asset(caseWideTower, 1294, 721, "Toà nhà cao tầng, ảnh minh hoạ"),
    plate: asset(plateMicroservices, 746, 473, "Sơ đồ các khối dịch vụ"),
    wide: asset(caseWideSkyline, 1294, 721, "Ảnh minh hoạ"),
    a: asset(caseTruss, 634, 562, "Ảnh minh hoạ"),
    b: asset(caseCables, 634, 562, "Ảnh minh hoạ"),
  },
  vr360: {
    cover: asset(journalPlatform, 640, 650, "Đường ray giữa vòm cây, ảnh minh hoạ"),
    plate: asset(plateFullstack, 746, 473, "Sơ đồ tầng kiến trúc web"),
    wide: asset(caseWideFlow, 1294, 721, "Ảnh minh hoạ"),
    a: asset(caseHall, 634, 562, "Ảnh minh hoạ"),
    b: asset(caseFacade, 634, 562, "Ảnh minh hoạ"),
  },
  "data-audit": {
    cover: asset(journalGrid, 1302, 720, "Lưới xếp hàng nhìn từ trên cao, ảnh minh hoạ"),
    plate: asset(plateAnalysis, 746, 473, "Sơ đồ quy trình"),
    wide: asset(caseWideSkyline, 1294, 721, "Ảnh minh hoạ"),
    a: asset(caseParts, 634, 562, "Ảnh minh hoạ"),
    b: asset(caseTruss, 634, 562, "Ảnh minh hoạ"),
  },
  minte: {
    cover: asset(journalParts, 640, 650, "Linh kiện xếp theo lưới, ảnh minh hoạ"),
    plate: asset(plateAnalysis, 746, 473, "Sơ đồ quy trình"),
    wide: asset(caseWideFlow, 1294, 721, "Ảnh minh hoạ"),
    a: asset(caseParts, 634, 562, "Ảnh minh hoạ"),
    b: asset(caseHall, 634, 562, "Ảnh minh hoạ"),
  },
  "ics-website": {
    cover: asset(caseWideSkyline, 1294, 721, "Đường chân trời thành phố, ảnh minh hoạ"),
    plate: asset(plateFullstack, 746, 473, "Sơ đồ tầng kiến trúc web"),
    wide: asset(caseWideTower, 1294, 721, "Ảnh minh hoạ"),
    a: asset(caseFacade, 634, 562, "Ảnh minh hoạ"),
    b: asset(caseFins, 634, 562, "Ảnh minh hoạ"),
  },
} as const;

/**
 * StudyBlog's readership plate. StudyBlog is documented in portfolio-content.md
 * (85,000+ views since 2023, 5 articles) but has no portfolio card yet — there
 * is no screenshot of it. The figure is already surfaced in the metrics index;
 * this plate is ready the moment a real card is added.
 */
export const studyBlogPlate = asset(
  plateStudyBlog, 1292, 721, "Biểu đồ lượt đọc StudyBlog",
);

export type ProjectSlug = keyof typeof projects;

/* ========================================================================= */
/*  SERVICES — card plate + detail photography                               */
/* ========================================================================= */
export const services = {
  "fullstack-web": {
    plate: asset(plateFullstack, 746, 473, "Sơ đồ tầng kiến trúc full-stack"),
    detail: asset(craftTruss, 636, 721, "Kết cấu giàn thép"),
  },
  "backend-microservices": {
    plate: asset(plateMicroservices, 746, 473, "Sơ đồ topology microservices"),
    detail: asset(craftCables, 636, 721, "Hệ dây cáp cầu treo"),
  },
  "mobile-flutter": {
    plate: asset(plateMobile, 746, 473, "Sơ đồ ứng dụng di động đa nền tảng"),
    detail: asset(craftFins, 636, 721, "Mặt đứng sọc ngang đỏ vàng với dải lam chắn nắng"),
  },
  "business-analysis": {
    plate: asset(plateAnalysis, 746, 473, "Sơ đồ swimlane quy trình phân tích"),
    detail: asset(craftFacade, 636, 721, "Mặt đứng công trình đối xứng"),
  },
} as const;

/** Fallback for any service detail page without its own frame. */
export const serviceDetailFallback = asset(
  craftAperture, 636, 721, "Kết cấu vòm hội tụ",
);

/* ========================================================================= */
/*  JOURNAL                                                                  */
/* ========================================================================= */
export const journal = {
  lead: asset(journalGrid, 1302, 720, "Luống cây xếp hàng chéo nhìn từ trên cao"),
  items: [
    asset(journalParts, 640, 650, "Linh kiện thiết bị sắp xếp theo lưới"),
    asset(journalDesk, 640, 650, "Mặt gỗ ghép từ những thanh ván ngang"),
    asset(journalTools, 640, 650, "Dụng cụ sắp xếp theo hàng"),
    asset(journalRows, 640, 650, "Không gian nội thất theo nhịp lặp"),
    asset(journalPlatform, 640, 650, "Đường ray chạy thẳng giữa vòm cây xanh"),
  ],
  detail: {
    lead: asset(journalPlatform, 636, 470, "Đường ray chạy thẳng giữa vòm cây xanh"),
    a: asset(journalFrames, 306, 411, "Loạt khung tranh treo tường"),
    b: asset(journalBench, 306, 411, "Băng ghế trên nền tường phẳng"),
  },
};

/* ========================================================================= */
/*  SECTION FURNITURE                                                        */
/* ========================================================================= */
/**
 * NOTE — `contact-space.webp` is deliberately absent from this registry.
 * It is the contact band's full-bleed ground, painted by a CSS
 * `background-image` in `sass/page/_home-default.scss`, not by an <img>.
 * It used to be listed here as `contact: asset(photoSpace, 731, 922, …)`,
 * which no component ever read and whose dimensions were wrong by more than
 * 2x — a registry entry that lies is worse than no entry. If that band ever
 * becomes an <img>, add it back with the real size and delete the CSS rule.
 */
export const sections = {
  approach: asset(photoStructure, 509, 698, "Mặt đứng chung cư dạng lưới"),
  cta: asset(plateCta, 446, 578, "Áp phích: sẵn sàng nhận việc"),
  notFound: asset(plateNotFound, 701, 290, "404 — không tìm thấy trang"),
};
