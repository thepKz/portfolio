import React, { useRef } from "react";
import { Link } from "react-router-dom";
import Reveal from "../Reveal/Reveal";

import useSplitTextAnimation from "../splittextAnimation/useSplitTextAnimation";

// images
import line1 from "../../images/line-1.svg";
import line2 from "../../images/line-2.svg";
import line3 from "../../images/line-3.svg";
import line4 from "../../images/line-4.svg";
import arrow from "../../images/arrow-2.svg";
import { sections } from "../../config/media";

const ctaImg = sections.cta;

const CTASection: React.FC = () => {

  const ref = useRef<HTMLDivElement | null>(null);
  useSplitTextAnimation(ref);

  return (
    <section className="wpo-cta-section" ref={ref}>

      <div className="container">

        <div className="wpo-cta-wrap">

          {/* LEFT BIG TEXT */}
          <div className="cta-content">

            <h1 className="poort-text poort-in-up">Bắt đầu</h1>

            <div className="line-s1">
              <img src={line1} alt="" />
            </div>

            <div className="line-s2">
              <img src={line2} alt="" />
            </div>

            <div className="line-s3">
              <img src={line3} alt="" />
            </div>

            <div className="line-s4">
              <img src={line4} alt="" />
            </div>

          </div>

          {/* TEXT + BUTTON */}
          <div className="cta-text">

            <div className="cta-item">

              <Reveal>
                <h2>
                  Biến ý tưởng của bạn thành sản phẩm phần mềm thật.
                </h2>
              </Reveal>

              <Reveal>
                <h2>
                  Dù là web, microservices hay mobile, tôi sẽ giúp bạn xây dựng và ship trọn vẹn.
                </h2>
              </Reveal>

            </div>

            <Reveal>

              <div className="theme-btn">

                <i className="icon">
                  <Link to="/service">
                    <img src={arrow} alt="" />
                  </Link>
                </i>

                <i className="link-text">
                  <span>
                    <Link to="/service">Bắt đầu</Link>
                  </span>
                  <span>
                    <Link to="/service">Dự án của bạn</Link>
                  </span>
                </i>

              </div>

            </Reveal>

          </div>

          {/* IMAGE */}
          {/* The class lands on the wrapper div Reveal renders, which is what
              the grid places. */}
          <Reveal className="cta-media">

            <div className="cta-image">
              <img
                src={ctaImg.src}
                width={ctaImg.width}
                height={ctaImg.height}
                alt={ctaImg.alt}
                loading="lazy"
                decoding="async"
              />
            </div>

          </Reveal>

        </div>

      </div>

    </section>
  );
};

export default CTASection;