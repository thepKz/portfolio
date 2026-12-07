import React, { useEffect, useRef, useState } from "react";
import "./style.css";
import Icon from "../Icon/Icon";

/**
 * Back to top.
 *
 * Three things were wrong with the previous version and all three showed:
 *
 *   It was visible at scroll position 0, floating over the hero with nowhere to
 *   go back to. It now appears only once a full viewport has been travelled.
 *
 *   It called window.scrollTo({behavior:"smooth"}), which is the native smooth
 *   scroll fighting Lenis for the same scrollTop every frame — the exact jank
 *   the comment in App.tsx warns about. It goes through Lenis now, and falls
 *   back to the native call only if Lenis is genuinely absent.
 *
 *   It was a dark round blob, the one circle on a page built entirely from
 *   rules and rectangles. It is a square with a hairline now, like everything
 *   else here.
 */
const Scrollbar: React.FC = () => {
  const [shown, setShown] = useState(false);
  const frame = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        setShown(window.scrollY > window.innerHeight);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  const scrollTop = () => {
    if (window.lenis) window.lenis.scrollTo(0, { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollTop}
      className={`scroll-top${shown ? " is-shown" : ""}`}
      aria-label="Về đầu trang"
      tabIndex={shown ? 0 : -1}
    >
      <Icon name="arrow-up" />
    </button>
  );
};

export default Scrollbar;
