import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

import logo from "../../images/logo.png";
import arrow from "../../images/arrow-2.svg";
import MobileMenu from "../MobileMenu/MobileMenu";
import Icon from "../Icon/Icon";

gsap.registerPlugin(ScrollToPlugin);

interface MenuItem {
  id: number;
  title: string;
  link: string;
}

const menus: MenuItem[] = [
  { id: 1, title: "Giới thiệu", link: "#about" },
  { id: 2, title: "Kỹ năng", link: "#skills" },
  { id: 3, title: "Dự án", link: "#portfolio" },
  { id: 4, title: "Số liệu", link: "#metrics" },
  { id: 5, title: "Kinh nghiệm", link: "#experience" },
  { id: 6, title: "Dịch vụ", link: "#service" },
  { id: 7, title: "Liên hệ", link: "#contact" },
];

const Header: React.FC = () => {

  const headerRef = useRef<HTMLDivElement | null>(null);
  const placeholderRef = useRef<HTMLDivElement | null>(null);
  const isSticky = useRef(false);
  const isHidden = useRef(false);
  const lastScrollY = useRef(0);
  const currentTween = useRef<gsap.core.Tween | null>(null);
  const [activeId, setActiveId] = useState<string>("");

  const stickyThreshold = 600;

  /* =========================
     STICKY + HIDE-ON-SCROLL-DOWN HEADER
     - Cuộn xuống: ẩn header
     - Cuộn lên: hiện lại
  ========================== */
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const show = () => {
      currentTween.current?.kill();
      currentTween.current = gsap.to(header, {
        y: 0,
        duration: 0.35,
        ease: "power2.out",
      });
      isHidden.current = false;
    };

    const hide = () => {
      currentTween.current?.kill();
      currentTween.current = gsap.to(header, {
        y: -header.offsetHeight,
        duration: 0.35,
        ease: "power2.in",
      });
      isHidden.current = true;
    };

    const enterSticky = () => {
      isSticky.current = true;

      if (!placeholderRef.current) {
        const placeholder = document.createElement("div");
        placeholder.style.height = header.offsetHeight + "px";
        header.parentNode?.insertBefore(placeholder, header.nextSibling);
        placeholderRef.current = placeholder;
      }

      header.classList.add("sticky");
      currentTween.current?.kill();
      currentTween.current = gsap.fromTo(
        header,
        { y: -header.offsetHeight },
        { y: 0, duration: 0.4, ease: "power2.out" }
      );
      isHidden.current = false;
    };

    const exitSticky = () => {
      isSticky.current = false;
      currentTween.current?.kill();
      currentTween.current = gsap.to(header, {
        y: -header.offsetHeight,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          header.classList.remove("sticky");
          placeholderRef.current?.remove();
          placeholderRef.current = null;
          gsap.set(header, { y: 0 });
        },
      });
    };

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const goingDown = scrollTop > lastScrollY.current;
      const delta = Math.abs(scrollTop - lastScrollY.current);

      if (scrollTop > stickyThreshold) {
        if (!isSticky.current) {
          enterSticky();
        } else if (delta > 6) {
          // chỉ phản ứng khi cuộn đủ rõ để tránh giật
          if (goingDown && !isHidden.current) {
            hide();
          } else if (!goingDown && isHidden.current) {
            show();
          }
        }
      } else if (scrollTop <= stickyThreshold && isSticky.current) {
        exitSticky();
      }

      lastScrollY.current = scrollTop;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      currentTween.current?.kill();
    };
  }, []);

  /* =========================
     ACTIVE SECTION
     Marks the nav entry for whichever section currently owns the upper
     third of the viewport, so the index always says where you are.
  ========================== */
  useEffect(() => {
    const ids = menus
      .filter((m) => m.link.startsWith("#"))
      .map((m) => m.link.slice(1));

    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((n): n is HTMLElement => n !== null);

    if (!nodes.length) return;

    // The observer callback only receives sections whose intersection state
    // CHANGED, never the full set. Ranking that batch alone marked the wrong
    // entry whenever a section left the band on its own (the batch then holds
    // one non-intersecting entry, nothing is set, and the previous id sticks —
    // "07 Liên hệ" stayed lit while the About intro was on screen). So keep the
    // live set outside the callback and rank that.
    const live = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) live.add(e.target.id);
          else live.delete(e.target.id);
        });

        // Rank by GREATEST top, i.e. the section that entered the band most
        // recently. Ranking by smallest top instead reads as "whichever section
        // started highest up the page", and the one you are leaving always
        // started higher than the one you are entering — it still spans the
        // band from above with a large negative top, so it wins forever and the
        // index lags a full section behind (measured: at #skills it said
        // "01 Giới thiệu", at #portfolio "02 Kỹ năng"). Positions are read here
        // rather than taken from the entry snapshots, which are frames stale.
        const current = nodes
          .filter((n) => live.has(n.id))
          .sort(
            (a, b) =>
              b.getBoundingClientRect().top - a.getBoundingClientRect().top,
          )[0];

        setActiveId(current ? current.id : "");
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  /* =========================
     SMOOTH SCROLL
  ========================== */
  const handleScroll = (target: string) => (e: React.MouseEvent) => {
    e.preventDefault();

    const element = document.querySelector(target);
    if (!element) return;

    gsap.to(window, {
      duration: 1,
      scrollTo: {
        y: element,
        offsetY: 110,
      },
      ease: "power2.out",
    });
  };

  return (
    <header id="header">
      <div className="wpo-site-header" ref={headerRef}>

        <nav className="navigation navbar navbar-expand-lg navbar-light">
          <div className="container-fluid">

            <div className="row align-items-center">

              {/* Mobile */}
              <div className="col-lg-3 col-md-2 col-3 d-lg-none dl-block">
                <div className="mobail-menu">
                  <MobileMenu />
                </div>
              </div>

              {/* Logo */}
              <div className="col-lg-2 col-md-6 col-5">
                <div className="navbar-header">
                  <Link to="#home" className="navbar-brand">
                    <img src={logo} alt="logo" />
                  </Link>
                </div>
              </div>

              {/* Info */}
              <div className="col-lg-3 col-md-3 col-3">
                <div className="header-right">
                  <div className="close-form">
                    <p>Kỹ sư phần mềm Full-Stack</p>
                    <p>Ha Noi, Viet Nam</p>
                    <Link to={'/#contact'} className="icon">
                      <img src={arrow} alt="arrow" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Nav */}
              {/* Navigation */}
              <div className="col-lg-7 col-md-1 col-1">
                <div
                  id="navbar"
                  className="collapse navbar-collapse navigation-holder"
                >

                  <button className="menu-close">
                    <Icon name="close" />
                  </button>

                  <ul className="nav navbar-nav mb-2 mb-lg-0">

                    {menus.map((item, index) => {
                      const isActive = item.link === `#${activeId}`;
                      const num = String(index + 1).padStart(2, "0");

                      return (
                        <li key={item.id}>

                          {/* If it's section link → use GSAP */}
                          {item.link.startsWith("#") ? (

                            <a
                              href={item.link}
                              onClick={handleScroll(item.link)}
                              aria-current={isActive ? "true" : undefined}
                              className={[
                                "menu-link",
                                item.link === "#contact" ? "hire-me" : "",
                                isActive ? "is-active" : "",
                              ].filter(Boolean).join(" ")}
                            >
                              <span className="menu-num" aria-hidden="true">{num}</span>
                              <span className="menu-label">{item.title}</span>
                            </a>

                          ) : (

                            <Link to={item.link} className="menu-link">
                              <span className="menu-num" aria-hidden="true">{num}</span>
                              <span className="menu-label">{item.title}</span>
                            </Link>

                          )}

                        </li>
                      );
                    })}

                  </ul>

                </div>
              </div>

            </div>

          </div>
        </nav>

      </div>
    </header>
  );
};

export default Header;