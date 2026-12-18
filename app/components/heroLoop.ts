import gsap from "gsap";
import { hingePoint, setFlip, setSpin, type HingePoint } from "./shapeMath";

/* ------------------------------------------------------------------
   Hero, ongoing: the pieces keep turning and always land back in place.

   Two moves, both of which end exactly where they started, so the
   composition is whole again after every move:
   - flip: a coin-flip around the piece's own axis (two half turns, so
     even asymmetric pieces return un-mirrored);
   - spin: one full turn around the piece's right-angle hinge
     (small pieces only, so nothing sweeps across the headline).

   One piece moves at a time per cluster, in random order, with short
   rests in between, so the hero keeps breathing without getting busy.
   ------------------------------------------------------------------ */

type Piece = { el: SVGGraphicsElement; h: HingePoint; small: boolean };

const SMALL = 140; // svg units; pieces up to this size may spin around their hinge

export function startHeroLoop(clusters: SVGGraphicsElement[][]) {
  let alive = true;
  let paused = false;
  const running = new Set<gsap.core.Animation>();

  const loops = clusters
    .filter((c) => c.length)
    .map((shapes) => {
      // GSAP's intro transform is done; from here the loop owns the transform attribute.
      gsap.killTweensOf(shapes);
      gsap.set(shapes, { clearProps: "all" });
      return shapes.map<Piece>((el) => {
        el.removeAttribute("transform");
        el.removeAttribute("data-svg-origin");
        const h = hingePoint(el);
        return { el, h, small: h.size <= SMALL };
      });
    });

  const move = (p: Piece) => {
    const spin = p.small && p.h.corner && Math.random() < 0.5;
    const o = { t: 0 };
    const dir = Math.random() < 0.5 ? 1 : -1;
    return gsap.to(o, {
      t: 1,
      duration: spin ? 1.6 : 1.9,
      ease: "power2.inOut", // on-screen movement: ease-in-out
      onUpdate: () =>
        spin ? setSpin(p.el, p.h, dir * o.t * Math.PI * 2) : setFlip(p.el, p.h, Math.cos(o.t * Math.PI * 2)),
    });
  };

  loops.forEach((pieces, ci) => {
    let last = -1;
    const next = () => {
      if (!alive) return;
      running.forEach((a) => a.progress() === 1 && running.delete(a));
      if (paused) {
        track(gsap.delayedCall(0.4, next));
        return;
      }
      let i = Math.floor(Math.random() * pieces.length);
      if (pieces.length > 1 && i === last) i = (i + 1) % pieces.length;
      last = i;
      const tw = move(pieces[i]);
      tw.eventCallback("onComplete", () => {
        pieces[i].el.removeAttribute("transform");
        running.delete(tw);
        track(gsap.delayedCall(gsap.utils.random(0.5, 1.6), next));
      });
      track(tw);
    };
    // Offset the two clusters so they don't start in lockstep.
    track(gsap.delayedCall(0.6 + ci * 1.1, next));
  });

  function track(a: gsap.core.Animation) {
    running.add(a);
    a.eventCallback("onInterrupt", () => running.delete(a));
  }

  return {
    pause() {
      paused = true;
      running.forEach((a) => a.pause());
    },
    resume() {
      paused = false;
      running.forEach((a) => a.resume());
    },
    get paused() {
      return paused;
    },
    kill() {
      alive = false;
      running.forEach((a) => a.kill());
      running.clear();
      loops.flat().forEach((p) => p.el.removeAttribute("transform"));
    },
  };
}
