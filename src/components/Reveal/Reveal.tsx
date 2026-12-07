import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * The page's single entrance grammar.
 *
 * This replaces react-awesome-reveal's <Fade>, which was used 16 times. Two
 * reasons, and the second is the one that shows on screen:
 *
 *   Weight — Fade dragged in @emotion/react, react-intersection-observer and
 *   react-is to do a fade-up the site already had a GSAP implementation of.
 *
 *   Timing — Fade's delay is a fixed timer that starts when an element crosses
 *   the viewport. Written as `delay={index * 100}`, the sixth card in a grid
 *   sits blank for 600ms after it is already fully on screen. Scroll quickly
 *   and you watch an empty grid fill itself in; that is what made the page feel
 *   slower than it measures. ScrollTrigger.batch instead staggers only the
 *   elements that crossed the line *together*, so the stagger is always short
 *   and always relative to what you can actually see.
 *
 * The initial hidden state is written in useLayoutEffect, before paint, and
 * only ever by JavaScript. Putting it in the stylesheet would mean a failed or
 * blocked bundle leaves the page permanently blank.
 */

type Variant = "up" | "mask";

const HIDDEN: Record<Variant, gsap.TweenVars> = {
  // 18px, not the customary 30. A short rise under a long ease reads as weight;
  // a long rise reads as a slide, and Swiss layouts do not slide.
  up: { opacity: 0, y: 18 },
  mask: { clipPath: "inset(0 0 100% 0)", opacity: 1 },
};

const SHOWN: Record<Variant, gsap.TweenVars> = {
  up: { opacity: 1, y: 0 },
  mask: { clipPath: "inset(0 0 0% 0)", opacity: 1 },
};

let queue: { el: HTMLElement; variant: Variant }[] = [];
let frame = 0;

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function flush() {
  frame = 0;
  const batchItems = queue;
  queue = [];
  if (!batchItems.length) return;

  // Group by variant so one batch never mixes two entrance shapes.
  for (const variant of ["up", "mask"] as Variant[]) {
    const els = batchItems.filter((q) => q.variant === variant).map((q) => q.el);
    if (!els.length) continue;

    ScrollTrigger.batch(els, {
      // clamp() keeps the computed start inside the document's real scroll
      // range. Without it, anything close enough to the bottom can be assigned
      // a start beyond max scroll and then never fires — see useScrollEngine
      // for the measurement. The ResizeObserver there is the actual fix; this
      // is the guard that makes a stale measurement degrade to "reveals a
      // little early" instead of "never reveals".
      start: "clamp(top 88%)",
      once: true,
      onEnter: (group) =>
        gsap.to(group, {
          ...SHOWN[variant],
          duration: variant === "mask" ? 1 : 0.85,
          ease: "power3.out",
          stagger: { each: 0.06, from: "start" },
          overwrite: true,
          clearProps: "willChange",
        }),
    });
  }
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
}

const Reveal: React.FC<RevealProps> = ({ children, className, variant = "up" }) => {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;

    gsap.set(el, HIDDEN[variant]);
    queue.push({ el, variant });
    if (!frame) frame = requestAnimationFrame(flush);

    return () => {
      queue = queue.filter((q) => q.el !== el);
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill();
      });
      gsap.set(el, { clearProps: "opacity,transform,clipPath" });
    };
  }, [variant]);

  // data-reveal is for verification, not styling: it makes "did every wrapper
  // finish at opacity 1" a one-line query in a headless pass.
  return (
    <div ref={ref} className={className} data-reveal={variant}>
      {children}
    </div>
  );
};

export default Reveal;
