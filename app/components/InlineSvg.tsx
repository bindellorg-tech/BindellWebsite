import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Inlines an SVG from /public/images at build time so its individual shapes
 * can be animated (an <img> would keep them out of reach of CSS/JS).
 */
export default function InlineSvg({
  name,
  className,
  label,
  seal = false,
}: {
  name: string;
  className?: string;
  label?: string;
  /** Hairline stroke in each shape's own colour: hides anti-aliasing seams where tiles meet. */
  seal?: boolean;
}) {
  let raw = readFileSync(path.join(process.cwd(), "public", "images", name), "utf8");
  if (seal) {
    raw = raw.replace(
      /<(path|rect)([^>]*?)\sfill="(#[0-9A-Fa-f]{3,6})"/g,
      '<$1$2 fill="$3" stroke="$3" stroke-width="1.4" stroke-linejoin="round"'
    );
  }
  raw = raw
    .replace(/<svg([^>]*?)\swidth="[^"]*"\sheight="[^"]*"/, "<svg$1")
    .replace(
      "<svg",
      label ? `<svg role="img" aria-label="${label}"` : `<svg aria-hidden="true" focusable="false"`
    );

  return <span className={className} dangerouslySetInnerHTML={{ __html: raw }} />;
}
