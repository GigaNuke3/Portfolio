import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SPRITE, spriteRects } from "@/lib/sprite";

// The share card: the exhibition's placard, with the fresco's sprite. Rendered once at build time.
export const alt =
  "The Eco Collection — works of Edil Con L. Gorospe, AI Engineer and Web Developer, now an AI Evaluation Task Author at Cobalt";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// JetBrains Mono (SIL Open Font License 1.1; its copyright and licence notice travel inside the file).
const mono = await readFile(join(process.cwd(), "assets/fonts/JetBrainsMono-Bold.ttf"));

const INK = "#000000";
const PLASTER = "#ffffff";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: PLASTER, padding: 36, color: INK, fontFamily: "JetBrains Mono" }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: `12px solid ${INK}`,
            boxShadow: `14px 14px 0 ${INK}`,
            padding: "48px 56px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 24, letterSpacing: 9, textTransform: "uppercase" }}>The Eco Collection</div>
              <div style={{ marginTop: 10, fontSize: 18, letterSpacing: 3, color: "#555555" }}>
                A portfolio exhibited as a walkable museum
              </div>
            </div>
            <svg width={198} height={144} viewBox="0 0 11 8" shapeRendering="crispEdges">
              {spriteRects(SPRITE).map(({ x, y, eye }) => (
                <rect key={`${x},${y}`} x={x} y={y} width={1} height={1} fill={eye ? "#111111" : "#E4572E"} />
              ))}
            </svg>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, lineHeight: 1, letterSpacing: -2, textTransform: "uppercase" }}>Edil Con L. Gorospe</div>
            <div style={{ marginTop: 22, fontSize: 28, letterSpacing: 6, textTransform: "uppercase" }}>
              AI Engineer · Web Developer
            </div>
            <div
              style={{
                marginTop: 28,
                display: "flex",
                alignSelf: "flex-start",
                background: INK,
                color: PLASTER,
                padding: "12px 22px",
                fontSize: 24,
                letterSpacing: 4,
                textTransform: "uppercase",
              }}
            >
              Now · AI Evaluation Task Author at Cobalt
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "JetBrains Mono", data: mono, style: "normal", weight: 700 }] },
  );
}
