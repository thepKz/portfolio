import React, { useRef } from "react";
import useSplitTextAnimation from "../splittextAnimation/useSplitTextAnimation";

const AboutSection: React.FC = () => {

  const sectionRef = useRef<HTMLDivElement>(null);

  useSplitTextAnimation(sectionRef);

  return (
    <section className="wpo-about-section" id="about" ref={sectionRef}>
      <div className="container">

        <div className="about-wrap">

          <div className="about-text-animation">

            <div className="about-text-color">
              <h2>
                Tôi là kỹ sư phần mềm full-stack. Tôi đã xây hệ thống khuyến
                nông số có bản đồ và app chạy khi mất mạng, bản sao số 3D của
                một toà nhà, và một bàn điều phối trợ lý AI. Tôi làm từ phân
                tích yêu cầu tới lúc sản phẩm chạy thật.
              </h2>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;