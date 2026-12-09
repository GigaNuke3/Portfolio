import Sprite from "@/components/Sprite";
import { rooms } from "@/data/rooms";
import { PLAN_COLS, roomCell } from "@/lib/floorplan";

// The exhibition's plan, with the fresco's sprite standing in the current room. Every size scales from
// `cell` (22px on the floating plan), so the map sheet can draw the same building larger.
export default function PlanDrawing({ current, cell }: { current: number; cell: number }) {
  const door = (cell * 8) / 22; // doorway between consecutive rooms
  const spriteW = (cell * 14) / 22;
  const spriteH = (spriteW * 8) / 11;
  const cells = rooms.map((_, i) => roomCell(i));
  const at = cells[Math.max(current, 0)];
  const width = PLAN_COLS * cell + 1;
  const height = (Math.max(...cells.map((c) => c.row)) + 1) * cell + 1;

  // A doorway is a gap punched (in plaster colour) through the wall two consecutive rooms share.
  const doors = cells.slice(1).map((b, i) => {
    const a = cells[i];
    if (a.row === b.row) {
      const x = Math.max(a.col, b.col) * cell + 0.5;
      const y = a.row * cell + cell / 2;
      return { x1: x, y1: y - door / 2, x2: x, y2: y + door / 2 };
    }
    const x = a.col * cell + cell / 2;
    const y = Math.max(a.row, b.row) * cell + 0.5;
    return { x1: x - door / 2, y1: y, x2: x + door / 2, y2: y };
  });

  return (
    <div className="relative" style={{ width, height }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden className="block">
        {cells.map(({ col, row }, i) => (
          <g key={rooms[i].id}>
            <rect
              x={col * cell + 0.5}
              y={row * cell + 0.5}
              width={cell}
              height={cell}
              fill={i === current ? "var(--ink)" : "none"}
              stroke="var(--ink)"
            />
            {i !== current && (
              <text
                x={col * cell + cell / 2 + 0.5}
                y={row * cell + cell / 2 + (cell * 3) / 22}
                textAnchor="middle"
                fill="var(--ink)"
                className="font-mono"
                style={{ fontSize: (cell * 7) / 22 }}
              >
                {rooms[i].num}
              </text>
            )}
          </g>
        ))}
        {/* the entrance door, then a doorway between each room and the next */}
        {[{ x1: 0.5, y1: cell / 2 - door / 2, x2: 0.5, y2: cell / 2 + door / 2 }, ...doors].map((d, i) => (
          <line key={i} {...d} stroke="var(--plaster)" strokeWidth={2} />
        ))}
      </svg>

      {/* Mouse shortcuts over the drawing; the room list beside it is the accessible way in. */}
      {cells.map(({ col, row }, i) => (
        <a
          key={rooms[i].id}
          href={`#${rooms[i].id}`}
          tabIndex={-1}
          aria-hidden
          data-cursor="Walk"
          title={`Room ${rooms[i].num} · ${rooms[i].name}`}
          className="absolute"
          style={{ left: col * cell, top: row * cell, width: cell + 1, height: cell + 1 }}
        />
      ))}

      <div
        className="pointer-events-none absolute left-0 top-0 transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none"
        style={{
          width: spriteW,
          transform: `translate(${at.col * cell + (cell + 1 - spriteW) / 2}px, ${at.row * cell + (cell + 1 - spriteH) / 2}px)`,
        }}
      >
        {/* faces the way the tour walks: right along the top row, left along the bottom */}
        <Sprite className={`sprite-bob block w-full ${at.row === 0 ? "-scale-x-100" : ""}`} />
      </div>
    </div>
  );
}
