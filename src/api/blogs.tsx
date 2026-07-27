import { journal } from "../config/media";

const blog1 = journal.lead.src;
const [blog2, blog3, blog4, blog5] = journal.items.map((i) => i.src);

/**
 * Bài viết thật trên StudyBlog — nền tảng chia sẻ kiến thức cá nhân đã chạy
 * từ 06/2022. Tiêu đề, mô tả và liên kết được lấy nguyên văn từ
 * https://thepkz.github.io/minthep-portfolio/blog/myblog.html
 *
 * Nguồn không có ngày đăng hay thời lượng đọc, nên các trường đó cố tình
 * không tồn tại — không suy đoán dữ liệu không có thật.
 */
const STUDY_BLOG = "https://thepkz.github.io/minthep-portfolio/blog";

export interface BlogItem {
  id: number;
  title: string;
  url: string;
  image: string;
  category: string;
  description: string;
  col?: string;
}

const blogs: BlogItem[] = [
  {
    id: 1,
    title: "Welcome to SWE201c",
    url: `${STUDY_BLOG}/textblog-5.html`,
    image: blog1,
    category: "Software Engineering",
    description: "Hướng dẫn học môn SWE201c cho những bạn đang học môn này.",
    col: "col col-lg-12 col-md-6 col-12",
  },
  {
    id: 2,
    title: "JPD113",
    url: `${STUDY_BLOG}/textblog-1.html`,
    image: blog2,
    category: "Tiếng Nhật",
    description:
      "Dành cho những bạn đang học môn JPD113, và đây là bước mở đầu để học tiếng Nhật.",
    col: "col col-lg-6 col-md-6 col-12",
  },
  {
    id: 3,
    title: "JPD123",
    url: `${STUDY_BLOG}/textblog-2.html`,
    image: blog3,
    category: "Tiếng Nhật",
    description:
      "Dành cho những bạn đang học môn JPD123, đây là phần tiếp theo của môn JPD113. Từ vựng và ngữ pháp khá nhiều nên lưu ý!",
    col: "col col-lg-6 col-md-6 col-12",
  },
  {
    id: 4,
    title: "Speaking JAPANESE 113 123",
    url: `${STUDY_BLOG}/Speaking.html`,
    image: blog4,
    category: "Speaking",
    description:
      "Hướng dẫn học môn Speaking JAPANESE 113 123 cho những bạn sắp khóc vì môn nhật.",
    col: "col col-lg-6 col-md-6 col-12",
  },
  {
    id: 5,
    title: "Welcome to Mas291",
    url: `${STUDY_BLOG}/textblog-3.html`,
    image: blog5,
    category: "Xác Suất Thống Kê",
    description: "Hướng dẫn học Xác Suất Thống Kê cho người đam mê 10 điểm.",
    col: "col col-lg-6 col-md-6 col-12",
  },
];

export default blogs;
