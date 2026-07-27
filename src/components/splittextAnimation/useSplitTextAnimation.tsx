import { useEffect } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const useSplitTextAnimation = <T extends HTMLElement>(
  containerRef: RefObject<T | null>
): void => {
  useEffect(() => {
    if (!containerRef.current) return;

    let splits: SplitText[] = [];
    let rafId: number | null = null;
    let heroRafId: number | null = null;

    const hoverHandlers: {
      el: HTMLElement;
      enter: () => void;
      leave: () => void;
    }[] = [];

    const btnHandlers: {
      el: HTMLElement;
      move: (e: MouseEvent) => void;
      leave: () => void;
    }[] = [];

    const heroHandlers: {
      el: HTMLElement;
      move: (e: MouseEvent) => void;
      leave: () => void;
    }[] = [];

    let cancelled = false;
    let ctx: ReturnType<typeof gsap.context> | null = null;

    /* StrictMode mounts every effect twice. This used to read
         gsap.context(() => { (async () => { await document.fonts.ready; … })() })
       and the await was fatal: gsap.context only records animations created
       synchronously in its callback, so everything below the await landed
       outside it. `splits` was likewise still empty when cleanup ran. So the
       first run's teardown reverted nothing, and both runs went on to split
       the same nodes and animate them independently.

       Waiting for the fonts *before* opening the context keeps the whole body
       synchronous and properly tracked, and `cancelled` stops a run that has
       already been torn down from building anything at all. */
    document.fonts.ready.then(() => {

      if (cancelled || !containerRef.current) return;

      ctx = gsap.context(() => {

        /* =============================
        SPLITTEXT LINE ANIMATION
        ============================== */

        const splitTextLines =
          containerRef.current!.querySelectorAll<HTMLElement>(".splittext-line");

        splitTextLines.forEach((el) => {
          const split = new SplitText(el, { type: "lines" });
          splits.push(split);

          gsap.set(el, { perspective: 400 });

          gsap.from(split.lines, {
            duration: 1,
            delay: 0.5,
            opacity: 0,
            rotationX: -80,
            stagger: 0.1,
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              end: "bottom 60%",
            },
          });
        });


        /* =============================
        POORT TEXT ANIMATION
        ============================== */

        const poortText =
          containerRef.current!.querySelectorAll<HTMLElement>(".poort-text");

        poortText.forEach((el) => {

          const split = new SplitText(el, {
            type: "lines,words,chars",
            linesClass: "poort-line",
          });

          splits.push(split);

          gsap.set(el, { perspective: 600 });

          if (el.classList.contains("poort-in-right")) {
            gsap.set(split.chars, { opacity: 0, x: 100 });
          }

          if (el.classList.contains("poort-in-left")) {
            gsap.set(split.chars, { opacity: 0, x: -100 });
          }

          if (el.classList.contains("poort-in-up")) {
            gsap.set(split.chars, { opacity: 0, y: 80 });
          }

          if (el.classList.contains("poort-in-down")) {
            gsap.set(split.chars, { opacity: 0, y: -80 });
          }

          /* Anything already on screen when we initialise plays straight away.
             These splits are only built once `document.fonts.ready` resolves,
             so the hero masthead's trigger is created with its start line
             already behind the scroll position; letting it play directly
             drops that dependency on ScrollTrigger's post-hoc refresh, and
             the mark reveals on arrival rather than on a scroll event. Below
             the fold the ScrollTrigger is still the right tool. */
          const inView = el.getBoundingClientRect().top < window.innerHeight * 0.9;

          gsap.to(split.chars, {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.02,
            ...(inView
              ? { delay: 0.1 }
              : { scrollTrigger: { trigger: el, start: "top 90%" } }),
          });

        });

        /* =============================
        HERO MOUSE PARALLAX
        ============================== */

        const hero = containerRef.current!.classList.contains("wpo-hero-static")
          ? containerRef.current!
          : containerRef.current!.querySelector<HTMLElement>(".wpo-hero-static");

        const canUsePointerParallax =
          window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (hero && canUsePointerParallax) {
          const heroTitle = hero.querySelector<HTMLElement>(".hero-content h1");
          const heroImage = hero.querySelector<HTMLElement>(".hero-image img");
          const heroLines = Array.from(
            hero.querySelectorAll<HTMLElement>(".line-s1, .line-s2, .line-s3, .line-s4")
          );

          if (heroTitle && heroImage) {
            const parallaxNodes = [heroTitle, heroImage, ...heroLines];

            const titleX = gsap.quickTo(heroTitle, "x", {
              duration: 0.7,
              ease: "power3.out",
            });
            const titleY = gsap.quickTo(heroTitle, "y", {
              duration: 0.7,
              ease: "power3.out",
            });
            const imageX = gsap.quickTo(heroImage, "x", {
              duration: 0.85,
              ease: "power3.out",
            });
            const imageY = gsap.quickTo(heroImage, "y", {
              duration: 0.85,
              ease: "power3.out",
            });
            const lineX = heroLines.length
              ? gsap.quickTo(heroLines, "x", {
                duration: 0.9,
                ease: "power3.out",
              })
              : null;
            const lineY = heroLines.length
              ? gsap.quickTo(heroLines, "y", {
                duration: 0.9,
                ease: "power3.out",
              })
              : null;

            const handleHeroMove = (e: MouseEvent) => {
              if (heroRafId) cancelAnimationFrame(heroRafId);

              heroRafId = requestAnimationFrame(() => {
                const rect = hero.getBoundingClientRect();
                const relX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
                const relY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

                titleX(relX * -28);
                titleY(relY * -18);
                imageX(relX * 14);
                imageY(relY * 10);
                lineX?.(relX * -8);
                lineY?.(relY * -6);
              });
            };

            const handleHeroLeave = () => {
              titleX(0);
              titleY(0);
              imageX(0);
              imageY(0);
              lineX?.(0);
              lineY?.(0);
            };

            /* will-change used to be set once, up front, and never cleared —
               so six hero nodes held their own compositor layers for the whole
               life of the page whether or not a pointer ever entered the hero.
               It is only worth paying for while the parallax is running, and
               mouseenter is early enough: the hint has to land before the
               transform, and the first mousemove is a frame later. */
            let idleCall: gsap.core.Tween | null = null;

            const handleHeroEnter = () => {
              idleCall?.kill();
              gsap.set(parallaxNodes, { willChange: "transform" });
            };

            /* Deferred by a second: the quickTo tweens are still easing back to
               zero when mouseleave fires, and de-promoting a layer mid-tween is
               the one thing this hint exists to prevent. */
            const handleHeroIdle = () => {
              idleCall?.kill();
              idleCall = gsap.delayedCall(1, () =>
                gsap.set(parallaxNodes, { willChange: "auto" })
              );
            };

            hero.addEventListener("mouseenter", handleHeroEnter);
            hero.addEventListener("mouseleave", handleHeroIdle);

            hoverHandlers.push({
              el: hero,
              enter: handleHeroEnter,
              leave: handleHeroIdle,
            });

            hero.addEventListener("mousemove", handleHeroMove);
            hero.addEventListener("mouseleave", handleHeroLeave);

            heroHandlers.push({
              el: hero,
              move: handleHeroMove,
              leave: handleHeroLeave,
            });
          }
        }

        /* =============================
          ABOUT COLOR TEXT ANIMATION
          ============================= */

        const aboutTexts =
          containerRef.current!.querySelectorAll<HTMLElement>(
            ".about-text-color h2"
          );

        aboutTexts.forEach((el) => {
          const split = new SplitText(el, { type: "words,chars" });
          splits.push(split);

          // Initial state — darker base so text stays readable before reveal
          gsap.set(split.chars, {
            opacity: 1,
            color: "#9B9FA4",
          });

          // Scroll animation — start later (text well in view) and spread the
          // reveal across a longer scroll distance so it doesn't finish instantly
          gsap.to(split.chars, {
            color: "#2B2E33",
            stagger: 0.015,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 70%",
              end: "bottom 60%",
              scrub: true,
            },
          });
        });


        /* =============================
        ROLLING TEXT (NO innerHTML)
        ============================== */

        const rollingTexts =
          containerRef.current!.querySelectorAll<HTMLElement>(".rolling-text");

        rollingTexts.forEach((el) => {

          const wrapper = el.querySelector<HTMLElement>(".text-wrapper");
          if (!wrapper) return;

          const handleEnter = () => {
            gsap.to(wrapper, { yPercent: -50, duration: 0.4 });
          };

          const handleLeave = () => {
            gsap.to(wrapper, { yPercent: 0, duration: 0.4 });
          };

          el.addEventListener("mouseenter", handleEnter);
          el.addEventListener("mouseleave", handleLeave);

          hoverHandlers.push({ el, enter: handleEnter, leave: handleLeave });

        });


        /* =============================
        BTN PARALLAX (THROTTLED)
        ============================== */

        const allBtns =
          containerRef.current!.querySelectorAll<HTMLElement>(".btn-wrapper");

        const btnCircles =
          containerRef.current!.querySelectorAll<HTMLElement>(".btn-move");

        allBtns.forEach((btn, i) => {

          const circle = btnCircles[i];
          if (!circle) return;

          const handleMove = (e: MouseEvent) => {

            if (rafId) cancelAnimationFrame(rafId);

            rafId = requestAnimationFrame(() => {

              const rect = btn.getBoundingClientRect();
              const relX = e.clientX - rect.left;
              const relY = e.clientY - rect.top;

              const movement = 80;

              gsap.to(circle, {
                x: ((relX - rect.width / 2) / rect.width) * movement,
                y: ((relY - rect.height / 2) / rect.height) * movement,
                duration: 0.5,
                ease: "power2.out",
              });

            });
          };

          const handleLeave = () => {
            gsap.to(circle, {
              x: 0,
              y: 0,
              duration: 0.5,
              ease: "power2.out",
            });
          };

          btn.addEventListener("mousemove", handleMove);
          btn.addEventListener("mouseleave", handleLeave);

          btnHandlers.push({
            el: btn,
            move: handleMove,
            leave: handleLeave
          });

        });

      }, containerRef);

    });

    return () => {
      cancelled = true;
      splits.forEach((split) => split.revert());
      ctx?.revert();
      if (rafId) cancelAnimationFrame(rafId);
      if (heroRafId) cancelAnimationFrame(heroRafId);

      hoverHandlers.forEach(({ el, enter, leave }) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });

      btnHandlers.forEach(({ el, move, leave }) => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      });

      heroHandlers.forEach(({ el, move, leave }) => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      });
    };

  }, [containerRef]);
};

export default useSplitTextAnimation;
