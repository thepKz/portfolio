import { services as serviceMedia } from "../config/media";

export interface Service {
  id: number;
  title: string;
  slug: string;
  description: string;
  image: string;
  /* Intrinsic size of `image` — reserves the card's slot before load. */
  imageWidth: number;
  imageHeight: number;
  singleimage: string;
}

const services: Service[] = [
  {
    id: 1,
    title: "Phát triển Web Full-Stack",
    slug: "fullstack-web",
    description: "React/Next.js kết hợp Node.js/Spring Boot, xây sản phẩm hoàn chỉnh từ đầu đến cuối.",
    image: serviceMedia["fullstack-web"].plate.src,
    imageWidth: serviceMedia["fullstack-web"].plate.width,
    imageHeight: serviceMedia["fullstack-web"].plate.height,
    singleimage: serviceMedia["fullstack-web"].detail.src,
  },
  {
    id: 2,
    title: "Backend & Microservices",
    slug: "backend-microservices",
    description: "API Gateway, Spring Cloud, kiến trúc dịch vụ mở rộng và đáng tin cậy.",
    image: serviceMedia["backend-microservices"].plate.src,
    imageWidth: serviceMedia["backend-microservices"].plate.width,
    imageHeight: serviceMedia["backend-microservices"].plate.height,
    singleimage: serviceMedia["backend-microservices"].detail.src,
  },
  {
    id: 3,
    title: "Phát triển Mobile (Flutter)",
    slug: "mobile-flutter",
    description: "Ứng dụng iOS/Android với chat thời gian thực và quản lý nghiệp vụ.",
    image: serviceMedia["mobile-flutter"].plate.src,
    imageWidth: serviceMedia["mobile-flutter"].plate.width,
    imageHeight: serviceMedia["mobile-flutter"].plate.height,
    singleimage: serviceMedia["mobile-flutter"].detail.src,
  },
  {
    id: 4,
    title: "Phân tích & Tư vấn giải pháp",
    slug: "business-analysis",
    description: "Phân tích yêu cầu, tư vấn giải pháp và đồng hành cùng khách hàng từ ý tưởng tới sản phẩm.",
    image: serviceMedia["business-analysis"].plate.src,
    imageWidth: serviceMedia["business-analysis"].plate.width,
    imageHeight: serviceMedia["business-analysis"].plate.height,
    singleimage: serviceMedia["business-analysis"].detail.src,
  },
];

export default services;
