import { useLayoutEffect } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero arrival.
 *
 * The hero used to paint fully formed and then animate exactly one thing: the
 * wordmark's characters, and only once `document.fonts.ready` had resolved —
 * measured at 570–780ms on a cold load. So the first half-second of the site
 * was a finished, motionless poster, and the single piece of motion that did
 * happen arrived late and alone. Nothing about that reads as authored.
 *
 * This plays the sheet being printed instead, in the order a printer would lay
 * it down: the grid rules first, then the masthead band drawing across, then
 * the metadata, the diagonals, and finally the apparatus at the foot. The
 * wordmark lands in the middle of that sequence on its own font-gated timer,
 * so the mark reads as the thing the structure was built to carry.
 *
 * Two constraints shaped it:
 *
 *   The hero photograph is deliberately NOT in this timeline. It is the LCP
 *   element (724ms measured), and every way of hiding it first — opacity,
 *   clip-path, transform — risks pushing that number out by however long the
 *   entrance lasts. The plate is fixed and the apparatus assembles around it.
 *
 *   The timeline is not gated on fonts.ready, unlike the wordmark. None of
 *   these elements care about a font swap (a rule that wipes and a cell that
 *   rises look identical either way), so gating them would cost ~500ms of dead
 *   time for no fidelity. Structure first, mark second, and the gap between
 *   them is the sequencing rather than an accident of load order.
 */
export const useHeroArrival = <T extends HTMLElement>(
  heroRef: RefObject<T | null>
): void => {
  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const q = <E extends HTMLElement>(sel: string) =>
      Array.from(hero.querySelectorAll<E>(sel));

    const columns = q(".hero-grid-field span");
    const meta = hero.querySelector<HTMLElement>(".hero-meta");
    const cells = q(".hero-meta-cell");
    const lines = q(".line-s1, .line-s2, .line-s3, .line-s4");
    const actions = q(".hero-action");
    const caption = hero.querySelector<HTMLElement>(".hero-image figcaption");
    const figure = hero.querySelector<HTMLElement>(".hero-image");

    const ctx = gsap.context(() => {
      /* Hidden state is written here, synchronously, before the browser has
         painted once — the only place it can go without a flash of the
         assembled poster. It is JS rather than CSS on purpose: if the bundle
         fails to execute, the hero renders complete instead of blank. */
      if (columns.length) {
        gsap.set(columns, { scaleY: 0, transformOrigin: "50% 0%" });
      }
      if (meta) gsap.set(meta, { clipPath: "inset(0 100% 0 0)" });
      if (cells.length) gsap.set(cells, { opacity: 0, y: 10 });
      if (lines.length) gsap.set(lines, { clipPath: "inset(0 100% 0 0)" });
      if (actions.length) gsap.set(actions, { opacity: 0, y: 16 });
      if (caption) gsap.set(caption, { opacity: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        /* Nothing here is transform-critical after it settles, and leaving
           will-change on a dozen nodes keeps a dozen compositor layers alive
           for the life of the page. */
        onComplete: () => {
          gsap.set([...columns, ...cells, ...actions], {
            clearProps: "willChange,transform",
          });
        },
      });

      if (columns.length) {
        tl.to(columns, {
          scaleY: 1,
          duration: 0.75,
          stagger: { each: 0.035, from: "start" },
        });
      }

      /* The band wipes rather than fades, so its top rule draws across the
         page like a printed line being pulled. expo is the right curve: almost
         the whole width in the first third, then it settles. */
      if (meta) {
        tl.to(meta, { clipPath: "inset(0 0% 0 0)", duration: 1, ease: "expo.out" }, 0.12);
      }

      if (cells.length) {
        tl.to(cells, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06 }, 0.34);
      }

      if (lines.length) {
        tl.to(
          lines,
          { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "expo.out", stagger: 0.07 },
          0.5
        );
      }

      if (actions.length) {
        tl.to(actions, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.66);
      }

      if (caption) {
        tl.to(caption, { opacity: 1, duration: 0.5 }, 0.8);
      }

      /* Depth on the way out. The photograph leaves the viewport slower than
         the type does, which is the whole of the effect — no blur, no scale,
         nothing that costs a repaint. Scrubbed against the hero's own travel
         so it is finished exactly as the hero clears the top. */
      if (figure) {
        gsap.to(figure, {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      /* The grid field drifts the other way, a third as far. Two planes moving
         at different rates is what separates "a page that scrolls" from "a
         page with a camera in front of it". */
      if (columns.length) {
        gsap.to(".hero-grid-field", {
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, hero);

    return () => ctx.revert();
  }, [heroRef]);
};

export default useHeroArrival;
