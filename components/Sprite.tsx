import { SPRITE, spriteRects } from "@/lib/sprite";

const rects = spriteRects(SPRITE);
const toPath = (eye: boolean) =>
  rects
    .filter((r) => r.eye === eye)
    .map(({ x, y }) => `M${x} ${y}h1v1h-1z`)
    .join("");
const BODY = toPath(false);
const EYES = toPath(true);

// The fresco's sprite as crisp SVG pixels: two paths, no raster, scales to any size.
export default function Sprite({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox={`0 0 ${SPRITE[0].length} ${SPRITE.length}`}
      shapeRendering="crispEdges"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <path d={BODY} fill="#E4572E" />
      <path d={EYES} fill="#111" />
    </svg>
  );
}
