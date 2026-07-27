import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    lenis?: Lenis;
  }
}

/**
 * One clock for the whole page.
 *
 * Before this, Lenis ran its own requestAnimationFrame loop and GSAP ran the
 * ticker, so smoothed scroll position and every ScrollTrigger were advanced by
 * two independent callbacks in an order the browser picks. ScrollTrigger was
 * left to notice movement through the native scroll event, which fires *after*
 * Lenis has already written the new scrollTop — so a pinned or scrubbed element
 * was always reacting to the previous frame's position. On a fast flick that is
 * the shear you see between a heading and the rule it is supposed to sit on.
 *
 * The fix is the documented Lenis + GSAP wiring, and it is three facts:
 *
 *   1. gsap.ticker drives lenis.raf, so there is exactly one rAF callback and
 *      Lenis is guaranteed to run before any tween in the same frame.
 *      The ticker reports SECONDS; Lenis wants milliseconds.
 *   2. lenis.on("scroll", ScrollTrigger.update) pushes the update synchronously
 *      from inside that same callback, so triggers read the position Lenis just
 *      wrote rather than last frame's.
 *   3. lagSmoothing(0) stops GSAP from fabricating a catch-up jump after a long
 *      frame. With scrub tied to scroll position, that catch-up is a visible
 *      lurch, not a recovery.
 */
export const useScrollEngine = () => {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      // 1.05s reads as "weighted" without the floaty overshoot 1.2 had; the
      // difference is only felt on short flicks, which is most of them.
      duration: reduced ? 0 : 1.05,
      // expo-out: nearly all the distance is covered in the first third, so the
      // page answers the wheel immediately and then settles instead of gliding.
      easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      smoothWheel: !reduced,
      touchMultiplier: 1.6,
    });

    window.lenis = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    /* Every trigger's start and end is a scroll position measured once, from
       whatever the layout happened to be at the moment it was created. This
       page does not stop moving for a while after it is interactive — measured
       on a cold load, document height goes:

           227ms   900     (shell only)
           571ms   19430   (sections mounted)
           779ms   18463   (webfonts swapped in, text reflows tighter)
           867ms   18067   (settles)

       That is a 1.3k-pixel shrink, and it lands AFTER both `load` and
       `fonts.ready` resolve — so refreshing on those two events, which is the
       usual advice, still leaves every trigger measured against a taller page.
       It is not a subtle error: a reveal near the bottom ended up with a start
       of 17579 on a document whose maximum scroll is 17167, i.e. unreachable,
       so that element stayed at opacity 0 permanently.

       Watching the body for size changes catches all of it — fonts, late
       images, carousels, anything — with no guessing about which event wins.
       Guarded on real height change and debounced, because refresh() is not
       free and pinned triggers can themselves alter layout. */
    let lastHeight = 0;
    let debounce = 0;
    const refresh = () => {
      const h = document.documentElement.scrollHeight;
      if (h === lastHeight) return;
      lastHeight = h;
      window.clearTimeout(debounce);
      debounce = window.setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      }, 120);
    };

    const observer = new ResizeObserver(refresh);
    observer.observe(document.body);
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      observer.disconnect();
      window.clearTimeout(debounce);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      delete window.lenis;
    };
  }, []);
};

export default useScrollEngine;
