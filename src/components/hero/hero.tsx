import React from "react";
import { useRef } from "react";
import useSplitTextAnimation from "../splittextAnimation/useSplitTextAnimation";
import useHeroArrival from "../useHeroArrival/useHeroArrival";
import shapeImg from "../../images/hero/shape.svg";
import { hero } from "../../config/media";
import line1 from "../../images/line-1.svg";
import line2 from "../../images/line-2.svg";
import line3 from "../../images/line-3.svg";
import line4 from "../../images/line-4.svg";

const HeroStatic: React.FC = () => {

  const ref = useRef<HTMLDivElement | null>(null);

  useSplitTextAnimation(ref);
  useHeroArrival(ref);

  return (
    <section className="wpo-hero-static" ref={ref} id="home">
      <div className="container-fluid">

        <div className="wpo-hero-wrap">

          {/* Poster masthead: the data a Swiss sheet always carries — who,
              where, status, year — set in mono caps on a hairline rule. */}
          <dl className="hero-meta">
            <div className="hero-meta-cell">
              <dt>Vai trò</dt>
              <dd>Kỹ sư phần mềm Full-Stack</dd>
            </div>
            <div className="hero-meta-cell">
              <dt>Cơ sở</dt>
              <dd>Hà Nội · Việt Nam</dd>
            </div>
            <div className="hero-meta-cell">
              <dt>Trạng thái</dt>
              <dd>
                <span className="hero-status-dot" aria-hidden="true" />
                Sẵn sàng nhận việc
              </dd>
            </div>
            <div className="hero-meta-cell">
              <dt>Hồ sơ</dt>
              <dd>2022 — 2026</dd>
            </div>
          </dl>

          <div className="hero-content">

            {/* Hairline column field — the grid made visible, very faint. */}
            <div className="hero-grid-field" aria-hidden="true">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} />
              ))}
            </div>

            <h1 className="poort-text poort-in-up">
              Minthep
            </h1>

            <div className="line-s1">
              <img src={line1} alt="line" />
            </div>

            <div className="line-s2">
              <img src={line2} alt="line" />
            </div>

            <div className="line-s3">
              <img src={line3} alt="line" />
            </div>

            <div className="line-s4">
              <img src={line4} alt="line" />
            </div>

          </div>

          {/* Poster foot: the masthead above is the mark, this band is the
              apparatus — where to go next on the left, the plate on the right.
              The template had no call to action anywhere in the hero. */}
          <div className="hero-foot">

            <div className="hero-foot-actions">
              <a className="hero-action" href="#portfolio">
                <span className="hero-action-idx" aria-hidden="true">01</span>
                <span className="hero-action-label">Xem dự án</span>
              </a>
              <a className="hero-action" href="#contact">
                <span className="hero-action-idx" aria-hidden="true">02</span>
                <span className="hero-action-label">Liên hệ</span>
              </a>
            </div>

            {/* LCP element — must not be lazy or deprioritised. Kept as
                `.hero-image` because the pointer-parallax hook selects on it. */}
            <figure className="hero-image">
              <img
                src={hero.portrait.src}
                width={hero.portrait.width}
                height={hero.portrait.height}
                alt={hero.portrait.alt}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <figcaption>Fig. 01 — Ảnh minh hoạ</figcaption>
            </figure>

          </div>

        </div>

      </div>

      <div className="shape">
        <img src={shapeImg} alt="shape" />
      </div>

    </section>
  );
};

export default HeroStatic;