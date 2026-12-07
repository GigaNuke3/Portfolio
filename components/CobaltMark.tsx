// Cobalt's mark, redrawn as SVG from their banner: four dots ringed by eight petals.
// Centres, radii and petal angles were measured from the banner's pixels (image moments).
const DOTS = [
  [0, -25],
  [-26, 0],
  [26, 0],
  [0, 25],
] as const;
// [x, y, rotation°]
const PETALS = [
  [-22.4, -43.1, -33.5],
  [22.4, -43.1, 33.5],
  [-45, -21.5, -51.5],
  [45, -21.5, 51.5],
  [-45, 21.5, 51.5],
  [45, 21.5, -51.5],
  [-22.4, 43.1, 33.5],
  [22.4, 43.1, -33.5],
] as const;

export default function CobaltMark({ className }: { className?: string }) {
  return (
    <svg viewBox="-60 -60 120 120" className={className} role="img" aria-label="Cobalt">
      <g fill="#2134DB">
        {DOTS.map(([x, y]) => (
          <circle key={`${x},${y}`} cx={x} cy={y} r={15.5} />
        ))}
        {PETALS.map(([x, y, rotate]) => (
          <ellipse key={`${x},${y}`} cx={x} cy={y} rx={13.4} ry={9.3} transform={`rotate(${rotate} ${x} ${y})`} />
        ))}
      </g>
    </svg>
  );
}
