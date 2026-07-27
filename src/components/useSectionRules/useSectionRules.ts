import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * The accent rule above every section title.
 *
 * The page has fourteen sections stacked at an identical rhythm, and until now
 * nothing marked where one ended and the next began except a change of words.
 * A short rule that draws itself as the section arrives does two jobs at once:
 * it punctuates the stack, and it is where the Klein blue finally earns its
 * keep — before this the accent existed only in a 6px status dot and the scroll
 * bar, which is not a colour system, it is a rounding error.
 *
 * It animates a custom property rather than the pseudo-element directly,
 * because `::before` is not reachable from JavaScript. The rule defaults to
 * `--rule: 1` in the stylesheet, so with JS disabled or broken the rules are
 * simply present rather than the section headers being unmarked.
 */
export const useSectionRules = (): void => {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    /* Sections mount synchronously with the page, but layout is only settled
       after the browser has had a frame — batching before that measures every
       trigger against a half-built document. */
    const frame = requestAnimationFrame(() => {
      const titles = Array.from(
        document.querySelectorAll<HTMLElement>(".wpo-section-title")
      );
      if (!titles.length) return;

      gsap.set(titles, { "--rule": 0 });

      ScrollTrigger.batch(titles, {
        // Same clamp as Reveal: a start computed beyond the document's real
        // scroll range never fires, and an undrawn rule is a visible hole.
        start: "clamp(top 85%)",
        once: true,
        onEnter: (group) =>
          gsap.to(group, {
            "--rule": 1,
            duration: 0.85,
            ease: "expo.out",
            stagger: 0.08,
          }),
      });
    });

    return () => {
      cancelAnimationFrame(frame);
      document
        .querySelectorAll<HTMLElement>(".wpo-section-title")
        .forEach((el) => {
          ScrollTrigger.getAll().forEach((t) => {
            if (t.trigger === el) t.kill();
          });
          el.style.removeProperty("--rule");
        });
    };
  }, []);
};

export default useSectionRules;
