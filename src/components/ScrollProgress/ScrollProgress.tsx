import React, { useEffect, useRef } from "react";

/**
 * A single hairline across the top of the viewport that fills as the page
 * scrolls. Deliberately 1px and ink-coloured — it reads as a rule on a Swiss
 * sheet rather than a "loading bar".
 *
 * Written straight to a CSS custom property inside rAF so React never
 * re-renders on scroll; this stays off the main thread's critical path and
 * cannot fight Lenis for frame budget.
 */
const ScrollProgress: React.FC = () => {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let frame = 0;
    let queued = false;

    const update = () => {
      queued = false;
      const bar = barRef.current;
      if (!bar) return;

      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress-bar" ref={barRef} />
    </div>
  );
};

export default ScrollProgress;
