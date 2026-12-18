import gsap from "gsap";

/* ------------------------------------------------------------------
   Hero, ongoing: a kinetic tile pattern.

   Every piece lives in its own cell (its bounding box). On each beat a
   random group of pieces turns *inside its cell*, around the cell's
   centre: 90° when the cell is square, 180° when it is not, so a piece
   never leaves its place and the pattern always fits together. The
   pieces settle, hold, and on every fourth beat the whole composition
   turns back into the original Bindell arrangement.

   Motion is snappy (strong in-out ease, short duration) with a hold
   between beats, like a mechanism clicking into its next state.
   ------------------------------------------------------------------ */

type Piece = { el: SVGGraphicsElement; step: number; turn: number };

const MOVE = 0.8; // seconds per turn
const HOLD = 1.5; // rest between beats
const HOLD_HOME = 2.6; // longer rest on the original composition
const EASE = "power4.inOut";

export function startHeroLoop(clusters: SVGGraphicsElement[][]) {
  let alive = true;
  let paused = false;
  let beat = 0;
  const running = new Set<gsap.core.Animation>();

  const shapes = clusters.flat();
  // The intro is done: drop its hinge-based transforms and work around each cell's centre.
  gsap.killTweensOf(shapes);
  gsap.set(shapes, { clearProps: "all" });

  const pieces: Piece[] = shapes.map((el) => {
    el.removeAttribute("transform");
    el.removeAttribute("data-svg-origin");
    const b = el.getBBox();
    const square = Math.abs(b.width - b.height) / Math.max(b.width, b.height) < 0.08;
    gsap.set(el, { transformOrigin: "50% 50%", rotation: 0 });
    return { el, step: square ? 90 : 180, turn: 0 };
  });

  const track = <T extends gsap.core.Animation>(a: T) => {
    running.add(a);
    return a;
  };

  const prune = () => running.forEach((a) => a.progress() === 1 && running.delete(a));

  const goHome = () => {
    const moving = pieces.filter((p) => p.turn % 360 !== 0);
    moving.forEach((p, i) => {
      // Take the shortest way back to an upright position.
      const target = Math.round(p.turn / 360) * 360;
      p.turn = 0;
      track(
        gsap.to(p.el, {
          rotation: target,
          duration: MOVE,
          ease: EASE,
          delay: i * 0.04,
          onComplete: () => gsap.set(p.el, { rotation: 0 }),
        })
      );
    });
    return moving.length;
  };

  const shuffleSome = () => {
    const pool = gsap.utils.shuffle([...pieces]);
    const count = Math.max(2, Math.round(pool.length * gsap.utils.random(0.35, 0.6)));
    pool.slice(0, count).forEach((p, i) => {
      const dir = Math.random() < 0.5 ? 1 : -1;
      p.turn += dir * p.step;
      track(gsap.to(p.el, { rotation: p.turn, duration: MOVE, ease: EASE, delay: i * 0.05 }));
    });
  };

  const next = () => {
    if (!alive) return;
    prune();
    if (paused) {
      track(gsap.delayedCall(0.4, next));
      return;
    }
    beat += 1;
    let hold = HOLD;
    if (beat % 4 === 0) {
      goHome();
      hold = HOLD_HOME;
    } else {
      shuffleSome();
    }
    track(gsap.delayedCall(MOVE + hold, next));
  };

  track(gsap.delayedCall(0.4, next));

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
      gsap.killTweensOf(shapes);
      gsap.set(shapes, { clearProps: "all" });
      shapes.forEach((el) => el.removeAttribute("transform"));
    },
  };
}
