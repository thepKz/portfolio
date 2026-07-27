import React, { useEffect, useRef, useState } from "react";
import useSplitTextAnimation from "../splittextAnimation/useSplitTextAnimation";

/**
 * Metrics index.
 *
 * Replaces the template's testimonial block. Every figure here is traceable to
 * a real project or credential in `portfolio-content.md` — nothing is rounded
 * up, estimated, or invented. If a number cannot be sourced, it does not
 * belong in this list.
 */
interface Metric {
  /** Numeric portion, animated. `null` for non-numeric values. */
  value: number | null;
  /** Rendered verbatim when `value` is null (e.g. "B2 / TOPIK II"). */
  literal?: string;
  suffix?: string;
  /** Thousands separator for large counts. */
  group?: boolean;
  decimals?: number;
  label: string;
  note: string;
}

const metrics: Metric[] = [
  {
    value: 85000,
    suffix: "+",
    group: true,
    label: "Lượt đọc StudyBlog",
    note: "Tích luỹ từ 2023 · 5 bài viết",
  },
  {
    value: 8,
    suffix: "+",
    label: "Microservice vận hành",
    note: "TrustFundMe · Spring Cloud Eureka",
  },
  {
    value: 13,
    label: "Route production",
    note: "Black Hole Magic · Next.js App Router",
  },
  {
    value: 50,
    suffix: "+",
    label: "UI module chuyển đổi",
    note: "Sang React + TypeScript, giữ nguyên hành vi",
  },
  {
    value: 8.1,
    decimals: 1,
    suffix: "/10",
    label: "GPA — Kỹ thuật phần mềm",
    note: "FPT University · xếp loại Giỏi",
  },
  {
    value: 4,
    label: "Thành viên nhóm dẫn dắt",
    note: "Genkikoi và TrustFundMe · vai trò Team Lead",
  },
  {
    value: null,
    literal: "B2 · TOPIK II",
    label: "Anh và Hàn",
    note: "Làm việc trực tiếp với khách hàng Hàn Quốc",
  },
  {
    value: 2,
    label: "Kỳ tại FPT Software",
    note: "Intern 2024–2025 · Fresher 2026 · Bridge Engineer",
  },
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const format = (n: number, m: Metric) => {
  const fixed = n.toFixed(m.decimals ?? 0);
  return m.group ? Number(fixed).toLocaleString("en-US") : fixed;
};

/**
 * Counts a figure up once, the first time the list scrolls into view.
 * Skipped entirely when the visitor has asked for reduced motion — they get
 * the final value immediately.
 */
const useCountUp = (targets: Metric[]) => {
  const listRef = useRef<HTMLOListElement | null>(null);
  const [progress, setProgress] = useState(prefersReducedMotion() ? 1 : 0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const node = listRef.current;
    if (!node) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const DURATION = 1100;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / DURATION, 1);
          // easeOutExpo — fast settle, no bounce. Swiss, not springy.
          setProgress(t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      /* threshold: 0.25 was measured against the wrong box and it showed. The
         list is roughly two viewports tall, so a quarter of it is only visible
         once the reader is already level with row four — and until then every
         figure above sat at a literal "0". A metrics slab whose first
         impression is "0+ lượt đọc StudyBlog" argues against its own point.

         Firing on any intersection, pulled 12% up from the bottom edge, starts
         the count as the first row clears the fold, which is when a reader
         actually starts reading it. */
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [targets]);

  return { listRef, progress };
};

const MetricsSection: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  useSplitTextAnimation(ref);

  const { listRef, progress } = useCountUp(metrics);

  return (
    <section className="wpo-metrics-section" id="metrics" ref={ref}>
      <div className="container">
        <div className="metrics-wrap">

          <div className="metrics-head">
            <div className="wpo-section-title">
              <h2 className="poort-text poort-in-right">Số liệu</h2>
            </div>
            <p className="metrics-lede">
              Mọi con số dưới đây đều đến từ dự án đã ship hoặc hồ sơ có thể
              kiểm chứng. Không làm tròn, không ước lượng.
            </p>
          </div>

          <ol className="metrics-index" ref={listRef}>
            {metrics.map((m, i) => (
              <li className="metrics-row" key={m.label}>
                <span className="metrics-idx">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="metrics-value">
                  {m.value === null ? (
                    <span className="metrics-literal">{m.literal}</span>
                  ) : (
                    <>
                      {format(m.value * progress, m)}
                      {m.suffix && <span className="metrics-suffix">{m.suffix}</span>}
                    </>
                  )}
                </span>

                <span className="metrics-label">{m.label}</span>
                <span className="metrics-note">{m.note}</span>
              </li>
            ))}
          </ol>

        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
