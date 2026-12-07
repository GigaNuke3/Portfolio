# The Eco Collection — museum upgrade (design)

Approved 2026-12-07: dates "2026 – Present", scope "Full museum upgrade".

## Intent

Eco's portfolio is a walkable museum ("The Eco Collection"). Three asks:
1. List the new role: **AI Evaluation Task Author at Cobalt** (the San Francisco AI data lab, not cobalt.io).
2. Make the site smooth and its pictures load fast ("use SVG").
3. Push the creativity to the max, inside the museum concept.

## Findings that shaped it

- The hero ships ~27 MB of raw PNGs through `<img>`; two are byte-identical, two are unused.
- Full-screen `filter: blur()` mist layers animate during the scroll — the main jank source.
- SVG fits flat art (logos, icons, maps, the pixel sprite). Painted art (fresco, clouds, birds)
  would get *bigger and slower* as SVG, so it becomes AVIF/WebP with SVG blur placeholders.

## Approaches considered

- **Deepen the museum (picked).** Keep every room and the custom art, add new exhibits and wayfinding.
- Polish only (Cobalt + speed + grain). Safe, but doesn't answer "max creativity".
- Reinvent the concept. Dropped: throws away the custom paintings and the last three commits of work.

## Goals

1. **Cobalt record** in Room IV as a "New Acquisition": SVG Cobalt mark, role, "2026 – Present",
   draft bullets, plus **The Examination**, an interactive demo of what an eval task author does:
   a sample task about the entrance fresco, a fictional model answer, a 3-line rubric that the
   visitor runs; SVG ticks/crosses draw in, the hallucinated date gets struck, a stamp reads the score.
   Labelled "illustrative — not Cobalt material".
2. **Images:** hero art re-encoded to WebP at display-appropriate sizes in `assets/`, statically
   imported into `next/image` (hashed immutable URLs, auto SVG-blur placeholder, srcset, AVIF+WebP).
   Project/portrait images move to `assets/` too. Unused/duplicate PNGs deleted.
3. **Smoothness:** Lenis inertial scroll driven by GSAP's ticker and synced to ScrollTrigger
   (off for reduced motion, native on touch); blur filters removed; nested scrollers opt out.
4. **Creative layer:**
   - *Admission ticket* intro over the hero while its first frame loads (min ~1.2 s, max ~3 s,
     once per session, CSS failsafe, skipped for reduced motion, click/key to skip).
   - *Floor plan* (SVG) replaces the room plaque: seven rooms, current room filled, the fresco's
     pixel sprite as "you are here", rooms clickable.
   - *The sprite* as one SVG component: favicon (`app/icon.svg` + regenerated `favicon.ico`),
     floor-plan marker, 404 page ("This room is closed for restoration").
   - Plaster grain (static SVG noise), typeset headline reveals (GSAP SplitText, already installed),
     museum-glass glare on tilted images, painting shown inside the exhibit dialog.
   - Metadata + generated OG share card; console learns `cobalt` / `exam`.
5. **Copy updates:** hero placard, About, skills drawer + marquee mention the Cobalt work.
6. **Light mode by default** (Eco, mid-build): the OS dark preference is no longer followed; the
   Dark Mode toggle still works and lasts for the visit (sessionStorage), so every new visit opens light.

## Non-goals / anti-goals

- No new routes beyond 404 and the OG image; no CMS, analytics, or audio.
- Never vectorize the paintings.
- Don't present the demo as real Cobalt work; don't invent metrics or achievements.
- Don't regress reduced motion, keyboard access, or no-JS (ticket must self-dismiss).
- The intro must not hold the page longer than the first frame needs (+ a short beat).

## Constraints

- Next.js 16.3.8 (read bundled docs): `priority` is deprecated → `loading="eager"`/`fetchPriority`;
  `images.qualities` defaults to `[75]`; on Vercel `metadataBase` falls back to the production URL.
- GSAP 3.15 includes SplitText/ScrollSmoother for free. Lenis chosen over ScrollSmoother because
  ScrollSmoother transforms the content and would break the sticky specimen panel and fixed UI.
- One new dependency: `lenis`.

## Left to the builder

Exact pixel grid of the sprite, ticket typography, floor-plan geometry, image quality settings
(verify visually), animation timings.

## Calls made without asking (check while reading)

- Archive goes newest-first (Cobalt, TESDA, Salesforce) — standard résumé order.
- Cobalt bullets and the new "Evaluation" skills are **drafts** in `data/` for Eco to correct.
- Org line reads "Cobalt · The Frontier AI Data Lab · Remote", no link (two companies share the name).
- `public/cobalt_logo_banner.png` (untracked) is redrawn as SVG and left in place, uncommitted.
