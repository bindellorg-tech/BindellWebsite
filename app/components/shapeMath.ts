/**
 * Geometry helpers for Bindell's modular shapes (quarter circles, quarter rings).
 * Coordinates are in each SVG's own user space.
 */

export type HingePoint = {
  x: number;
  y: number;
  /** true when a real right-angle corner was found (vs. falling back to the centre) */
  corner: boolean;
};

/** Fraction of the way from (x0,y0) to (x1,y1) before we hit the shape's fill. */
function emptyRun(shape: SVGGeometryElement, svg: SVGSVGElement, x0: number, y0: number, x1: number, y1: number) {
  const p = svg.createSVGPoint();
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    p.x = x0 + (x1 - x0) * t;
    p.y = y0 + (y1 - y0) * t;
    if (shape.isPointInFill(p)) return t;
  }
  return 1;
}

/**
 * The corner a shape hinges on.
 * Quarter circle: the corner opposite its single empty corner (the curve).
 * Quarter ring: the empty corner holding the most empty space (the ring's centre).
 * Anything else: its own centre.
 */
export function hingePoint(shape: SVGGraphicsElement): HingePoint {
  const b = shape.getBBox();
  const cx = b.x + b.width / 2;
  const cy = b.y + b.height / 2;
  const centre: HingePoint = { x: cx, y: cy, corner: false };

  const svg = shape.ownerSVGElement;
  if (!svg || !(shape instanceof SVGGeometryElement) || shape instanceof SVGRectElement) return centre;

  const corners: [number, number][] = [
    [b.x, b.y],
    [b.x + b.width, b.y],
    [b.x + b.width, b.y + b.height],
    [b.x, b.y + b.height],
  ];
  const runs = corners.map(([x, y]) => emptyRun(shape, svg, x + (cx - x) * 0.03, y + (cy - y) * 0.03, cx, cy));
  const empty = runs.flatMap((r, i) => (r > 0 ? [i] : []));

  let pick = -1;
  if (empty.length === 1) pick = (empty[0] + 2) % 4;
  else if (empty.length === 2 && (empty[0] + 2) % 4 === empty[1]) {
    pick = runs[empty[0]] >= runs[empty[1]] ? empty[0] : empty[1];
  }
  if (pick < 0) return centre;

  const [x, y] = corners[pick];
  return { x, y, corner: true };
}
