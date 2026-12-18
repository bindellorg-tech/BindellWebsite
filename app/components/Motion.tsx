"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { hingePoint } from "./shapeMath";
import { startHeroLoop } from "./heroLoop";

gsap.registerPlugin(ScrollTrigger, SplitText);

/* ------------------------------------------------------------------
   Motion language
   Bindell's identity is built from modular pieces: quarter circles,
   arcs and squares. So pieces don't fade in, they *assemble*: each
   shape unfolds from its own right-angle corner, like a hinge, and
   clicks into the grid. Text rises out of a mask. Everything enters
   with expo.out (fast start, soft landing) and only animates
   transform, opacity and clip-path.
   ------------------------------------------------------------------ */

const out = "expo.out";
const soft = "power3.out";

/** GSAP origin for unfolding a shape from its hinge corner (or its centre). */
function hingeFor(shape: SVGGraphicsElement) {
  const h = hingePoint(shape);
  return h.corner ? { svgOrigin: `${h.x} ${h.y}` } : { transformOrigin: "50% 50%" };
}

/** Put shapes in their folded state; returns them for a timeline to unfold. */
function fold(shapes: SVGGraphicsElement[]) {
  shapes.forEach((s) => gsap.set(s, { ...hingeFor(s), scale: 0 }));
  return shapes;
}

function svgShapes(scope: Element | null) {
  return scope ? gsap.utils.toArray<SVGGraphicsElement>(scope.querySelectorAll("path, rect, ellipse")) : [];
}

const fmt = (n: number) => Math.round(n).toLocaleString("de-DE");

export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();
    let cancelled = false;

    mm.add("(prefers-reduced-motion: no-preference)", (ctx) => {
      const cleanups: (() => void)[] = [];

      /* ---------------- Hero: the world assembles ---------------- */
      const heroTitle = document.querySelector<HTMLElement>(".hero__title");
      const heroLead = document.querySelector(".hero__lead");
      const heroBtn = document.querySelector(".hero .btn");
      const headerItems = gsap.utils.toArray<HTMLElement>("[data-hero-in]");
      const logoLetters = svgShapes(document.querySelector(".header__logo"));
      const left = svgShapes(document.querySelector(".hero__shape--left"));
      const right = svgShapes(document.querySelector(".hero__shape--right"));

      const startHero = () => {
        if (cancelled || !heroTitle) return;
        const split = SplitText.create(heroTitle, { type: "lines", mask: "lines" });
        cleanups.push(() => split.revert());

        gsap.set(split.lines, { yPercent: 110 });
        gsap.set(heroTitle, { autoAlpha: 1 });
        gsap.set(headerItems, { y: -14, autoAlpha: 0 });
        gsap.set(logoLetters, { y: 26, autoAlpha: 0 });
        gsap.set([heroLead, heroBtn], { y: 18, autoAlpha: 0 });
        fold([...left, ...right]);
        gsap.set([".hero__shape", ".header__logo"], { autoAlpha: 1 });

        root.classList.remove("m");
        (window as unknown as { __m: boolean }).__m = true;

        const tl = gsap.timeline({
          defaults: { ease: out },
          onComplete: () => {
            split.revert();
            gsap.delayedCall(0.8, startLoop);
          },
        });
        tl.to(logoLetters, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.045 }, 0)
          .to(headerItems, { y: 0, autoAlpha: 1, duration: 0.8, ease: soft, stagger: 0.06 }, 0.15);
        left.forEach((s, i) => tl.to(s, { scale: 1, duration: 1.25 }, 0.05 + i * 0.09));
        right.forEach((s, i) => tl.to(s, { scale: 1, duration: 1.25 }, 0.2 + i * 0.09));
        tl.to(split.lines, { yPercent: 0, duration: 1.15, stagger: 0.1 }, 0.3)
          .to(heroLead, { y: 0, autoAlpha: 1, duration: 0.9, ease: soft }, 0.8)
          .to(heroBtn, { y: 0, autoAlpha: 1, duration: 0.9, ease: soft }, 0.9);

        // ?motion-t=1.2 freezes the intro at that second (for visual QA screenshots)
        const freeze = new URLSearchParams(location.search).get("motion-t");
        if (freeze !== null) {
          tl.eventCallback("onComplete", null);
          tl.pause(parseFloat(freeze));
        }

        // Depth: the two shape clusters drift apart at different speeds as you leave the hero.
        gsap.to(".hero__shape--left", {
          yPercent: -14,
          ease: "none",
          scrollTrigger: { trigger: ".top", start: "top top", end: "bottom top", scrub: 0.6 },
        });
        gsap.to(".hero__shape--right", {
          yPercent: -26,
          ease: "none",
          scrollTrigger: { trigger: ".top", start: "top top", end: "bottom top", scrub: 0.6 },
        });
      };

      /* ---------------- Hero, ongoing: pieces keep turning (heroLoop.ts) ---------------- */
      // Same kinetic loop drives the hero and the About mark. One shared pause
      // state (any pause button stops all of them); each loop also rests while
      // its own section is off screen or the tab is hidden.
      type Loop = {
        run: ReturnType<typeof startHeroLoop> | null;
        offscreen: boolean;
        button: HTMLButtonElement | null;
      };
      const loops: Loop[] = [];
      let userPaused = false;
      const sync = () => {
        for (const l of loops) {
          if (!l.run) continue;
          if (userPaused || l.offscreen || document.hidden) l.run.pause();
          else l.run.resume();
        }
      };
      const makeLoop = (trigger: Element, start: string, end: string, button: HTMLButtonElement | null) => {
        const l: Loop = { run: null, offscreen: true, button };
        loops.push(l);
        ScrollTrigger.create({
          trigger,
          start,
          end,
          onToggle: (self) => {
            l.offscreen = !self.isActive;
            sync();
          },
        });
        return (clusters: SVGGraphicsElement[][]) => {
          if (cancelled || l.run) return;
          l.offscreen = !ScrollTrigger.isInViewport(trigger);
          l.run = startHeroLoop(clusters);
          if (l.button) l.button.hidden = false;
          sync();
        };
      };
      const onTogglePause = () => {
        userPaused = !userPaused;
        for (const l of loops) {
          l.button?.setAttribute("aria-pressed", String(userPaused));
          l.button?.setAttribute("aria-label", userPaused ? "Play background animation" : "Pause background animation");
        }
        sync();
      };
      const pauseBtns = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-hero-pause]"));
      pauseBtns.forEach((b) => b.addEventListener("click", onTogglePause));
      document.addEventListener("visibilitychange", sync);

      const heroTop = document.querySelector(".top");
      const startHeroRun = heroTop
        ? makeLoop(heroTop, "top top", "bottom top", heroTop.querySelector<HTMLButtonElement>("[data-hero-pause]"))
        : () => {};
      const startLoop = () => startHeroRun([left, right]);

      cleanups.push(() => {
        for (const l of loops) {
          l.run?.kill();
          l.run = null;
          if (l.button) l.button.hidden = true;
        }
        pauseBtns.forEach((b) => b.removeEventListener("click", onTogglePause));
        document.removeEventListener("visibilitychange", sync);
      });

      document.fonts.ready.then(() => ctx.add(startHero));

      /* ---------------- Shared: headings rise out of a mask ---------------- */
      gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((el) => {
        gsap.from(el.querySelectorAll(".ln__in"), {
          yPercent: 108,
          duration: 1.1,
          ease: out,
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });

      /* ---------------- Shared: quiet supporting copy ---------------- */
      gsap.set("[data-reveal]", { y: 26, autoAlpha: 0 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.9, ease: soft, stagger: 0.08, overwrite: true }),
      });

      /* ---------------- Meet Pilot: the product wakes up ---------------- */
      const pilot = document.querySelector("[data-pilot-visual]");
      if (pilot) {
        const bars = pilot.querySelectorAll(".app__graph span");
        const counters = gsap.utils.toArray<HTMLElement>(pilot.querySelectorAll("[data-count]"));
        const features = document.querySelectorAll("[data-pilot-features] .feature");

        gsap.set(".pilot__bg", { clipPath: "inset(0% 0% 0% 100%)" });
        gsap.set(".pilot__arc", { rotate: -70, autoAlpha: 0, transformOrigin: "54.6% 100%" });
        gsap.set(".pilot__arc-mint", { scale: 0, transformOrigin: "100% 100%" });
        gsap.set("[data-app]", { y: 70, autoAlpha: 0 });
        gsap.set(features, { y: 24, autoAlpha: 0 });
        gsap.set(bars, { scaleY: 0, transformOrigin: "50% 100%" });
        counters.forEach((el) => (el.textContent = "0" + (el.dataset.suffix ?? "")));

        const tl = gsap.timeline({
          defaults: { ease: out },
          scrollTrigger: { trigger: pilot, start: "top 78%", once: true },
        });
        tl.to(".pilot__bg", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4 }, 0)
          .to(".pilot__arc", { rotate: 0, autoAlpha: 1, duration: 1.6 }, 0.1)
          .to(features, { y: 0, autoAlpha: 1, duration: 0.9, ease: soft, stagger: 0.09 }, 0.1)
          .to("[data-app]", { y: 0, autoAlpha: 1, duration: 1.2 }, 0.25)
          .to(bars, { scaleY: 1, duration: 0.9, stagger: 0.05, clearProps: "transform" }, 0.6)
          .to(".pilot__arc-mint", { scale: 1, duration: 1 }, 0.75);
        counters.forEach((el) => {
          const end = Number(el.dataset.count);
          const suffix = el.dataset.suffix ?? "";
          const o = { v: 0 };
          tl.to(
            o,
            { v: end, duration: 1.6, ease: "power2.out", onUpdate: () => (el.textContent = fmt(o.v) + suffix) },
            0.55
          );
        });
      }

      /* ---------------- Solutions: quarter-circle wipes ---------------- */
      const cards = gsap.utils.toArray<HTMLElement>(".solution");
      if (cards.length) {
        gsap.set(".solution__media", { clipPath: "circle(0% at 100% 100%)" });
        gsap.set(".solution__media img", { scale: 1.3 });
        gsap.set(".solution__label", { xPercent: 40, autoAlpha: 0 });
        const tl = gsap.timeline({
          defaults: { ease: out },
          scrollTrigger: { trigger: ".solutions__cards", start: "top 80%", once: true },
        });
        cards.forEach((card, i) => {
          const at = i * 0.14;
          tl.to(card.querySelector(".solution__media"), { clipPath: "circle(142% at 100% 100%)", duration: 1.4, clearProps: "clipPath" }, at)
            .to(card.querySelector(".solution__media img"), { scale: 1, duration: 1.8, clearProps: "transform" }, at)
            .to(card.querySelector(".solution__label"), { xPercent: 0, autoAlpha: 1, duration: 1 }, at + 0.35);
        });
      }

      /* ---------------- Philosophy: the panel opens, principles draw ---------------- */
      const box = document.querySelector(".philosophy__box");
      if (box) {
        const rings = box.querySelectorAll(".philosophy__icon path");
        const blobs = svgShapes(box.querySelector(".philosophy__shape")).filter((s) => s.tagName === "ellipse");
        gsap.set(box, { clipPath: "inset(0% 50% 0% 50% round 64px)" });
        gsap.set(".philosophy__divider", { scaleY: 0, transformOrigin: "50% 0%" });
        gsap.set(rings, { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(".philosophy__list strong, .philosophy__list li > span:last-child", { y: 16, autoAlpha: 0 });
        gsap.set(blobs, { scale: 0, transformOrigin: "50% 50%" });

        gsap
          .timeline({ defaults: { ease: out }, scrollTrigger: { trigger: box, start: "top 80%", once: true } })
          .to(box, { clipPath: "inset(0% 0% 0% 0% round 64px)", duration: 1.3, clearProps: "clipPath" }, 0)
          .to(blobs, { scale: 1, duration: 1.4, stagger: 0.15 }, 0.35)
          .to(".philosophy__divider", { scaleY: 1, duration: 1 }, 0.6)
          .to(rings, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut", stagger: 0.16 }, 0.7)
          .to(".philosophy__list strong, .philosophy__list li > span:last-child", { y: 0, autoAlpha: 1, duration: 0.8, ease: soft, stagger: 0.06 }, 0.95);
      }

      /* ---------------- Spotlight: the story slides into frame ---------------- */
      const spot = document.querySelector(".spotlight");
      if (spot) {
        const parts = spot.querySelectorAll(".spotlight__content > *");
        gsap.set(".spotlight__panel", { clipPath: "inset(0% 100% 0% 0%)" });
        gsap.set(".spotlight__photo", { clipPath: "inset(0% 100% 0% 0%)", scale: 1.12, transformOrigin: "0% 100%" });
        gsap.set(parts, { y: 22, autoAlpha: 0 });
        gsap.set(".spotlight__divider", { scaleY: 0, transformOrigin: "50% 0%" });
        gsap.set(".spotlight__quote", { y: 22, autoAlpha: 0 });

        gsap
          .timeline({ defaults: { ease: out }, scrollTrigger: { trigger: spot, start: "top 76%", once: true } })
          .to(".spotlight__panel", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5 }, 0)
          .to(".spotlight__photo", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3 }, 0.15)
          .to(".spotlight__photo", { scale: 1, duration: 1.8 }, 0.15)
          .to(parts, { y: 0, autoAlpha: 1, duration: 0.9, ease: soft, stagger: 0.08 }, 0.4)
          .to(".spotlight__divider", { scaleY: 1, duration: 1 }, 0.6)
          .to(".spotlight__quote", { y: 0, autoAlpha: 1, duration: 1, ease: soft }, 0.7);
      }

      /* ---------------- About: the mark builds itself ---------------- */
      const about = document.querySelector(".about__visual");
      if (about) {
        const pieces = svgShapes(about);
        const star = pieces[pieces.length - 1];
        const tiles = fold(pieces.slice(0, -1));
        gsap.set(star, { scale: 0, rotate: -180, transformOrigin: "50% 50%" });
        const order = gsap.utils.shuffle([...tiles]);
        const tl = gsap.timeline({
          defaults: { ease: out },
          scrollTrigger: { trigger: about, start: "top 82%", once: true },
        });
        order.forEach((s, i) => tl.to(s, { scale: 1, duration: 1.1 }, i * 0.07));
        tl.to(star, { scale: 1, rotate: 0, duration: 1.1, ease: "back.out(1.6)" }, ">-0.5");
        // Once built, the tiles keep turning in their cells like the hero (star stays put).
        const art = about.closest(".about__art") ?? about;
        const startAboutRun = makeLoop(art, "top bottom", "bottom top", art.querySelector<HTMLButtonElement>("[data-hero-pause]"));
        tl.eventCallback("onComplete", () => gsap.delayedCall(0.6, () => startAboutRun([tiles])));
      }

      /* ---------------- Footer: the wordmark settles ---------------- */
      const footLetters = svgShapes(document.querySelector(".footer__logo"));
      if (footLetters.length) {
        gsap.set(footLetters, { y: 34, autoAlpha: 0 });
        gsap.to(footLetters, {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: out,
          stagger: 0.05,
          scrollTrigger: { trigger: ".footer", start: "top 88%", once: true },
        });
      }

      return () => cleanups.forEach((fn) => fn());
    });

    // Reduced motion: nothing is hidden, nothing moves.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      root.classList.remove("m");
    });

    return () => {
      cancelled = true;
      mm.revert();
    };
  }, []);

  return null;
}
