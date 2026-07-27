import React from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import Reveal from "../Reveal/Reveal";

import services from "../../api/services";

import arrow from "../../images/arrow.svg";
/* The template shipped a photograph of a cartoon plush charm on a cord here.
   It swung over the middle of the section headline — at 1440px it covered the
   "SẢN" of "SẢN PHẨM" — and a Sanrio character is not something this sheet can
   absorb. A plumb line does the same job the pendulum animation was written
   for, means something in a grid system, and hangs in the margin instead of
   through the type. */
import shape from "../../images/service/plumb-line.svg";

const ServiceSection: React.FC = () => {

  const settings = {
    infinite: true,
    autoplay: true,
    speed: 1500,
    autoplaySpeed: 3000,
    arrows: false,
    dots: true,
    loop: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  return (
    <section className="wpo-service-section" id="service">

      <div className="container">

        <div className="wpo-service-wrap">

          {/* TITLE */}
          <div className="wpo-section-title">

            <h3>
              <span>Kiến tạo</span>
            </h3>

            <h2 className="poort-text poort-in-right">
              Sản phẩm
            </h2>

            <div className="service-top">

              <div className="service-item-left">

                <div className="theme-btn">

                  <i className="icon">
                    <Link to="/service">
                      <img src={arrow} alt="arrow" />
                    </Link>
                  </i>

                  <i className="link-text">
                    <span>
                      <Link to="/service">Cùng</Link>
                    </span>
                    <span>
                      <Link to="/service">Hợp tác</Link>
                    </span>
                  </i>

                </div>

              </div>

              <div className="service-item-right">
                <h3><span className="text-item">Với</span></h3>
                <h3>Đối tác</h3>
              </div>

            </div>

          </div>

        </div>

        {/* SHAPE */}
        <div className="service-shape" aria-hidden="true">
          <div className="service-shape-image pendulum">
            <img src={shape} alt="" width={96} height={760} />
          </div>
        </div>

      </div>

      {/* SLIDER */}
      <div className="service-all-item">

        <Slider {...settings} className="service-slider">

          {services.map((service) => (

            <div key={service.id}>

              <Reveal>

                <Link
                  className="service-card"
                  to={`/service-single/${service.slug}`}
                >

                  <div className="service-image">
                    <img
                      src={service.image}
                      width={service.imageWidth}
                      height={service.imageHeight}
                      alt={service.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="service-content">

                    <div className="service-text">

                      <h3>{service.title}</h3>

                      <p>{service.description}</p>

                      <span className="service-detail-btn">
                        Xem chi tiết <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </span>

                    </div>

                  </div>

                </Link>

              </Reveal>

            </div>

          ))}

        </Slider>

      </div>

    </section>
  );
};

export default ServiceSection;