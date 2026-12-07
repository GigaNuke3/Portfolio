# Museum Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the Cobalt role as an interactive "New Acquisition", make the site fast and smooth, and add the museum's creative layer (ticket, floor plan, sprite, grain, typeset reveals, 404, share card).

**Architecture:** Next.js 16 App Router single page of "rooms" (`components/*`), copy in `data/*`, GSAP for motion. Images move to `assets/` as static imports into `next/image`; Lenis drives scrolling through GSAP's ticker; pure helpers in `lib/` carry `node:test` tests (Node 26 strips TS types natively — use relative imports in tested files).

**Tech Stack:** Next.js 16.3.8, React 19.2, Tailwind 4, GSAP 3.15 (+ScrollTrigger, SplitText), Lenis 1.3, ImageMagick 7 for one-off asset conversion.

**Spec:** `docs/superpowers/specs/2026-12-07-museum-upgrade-design.md`

## Global Constraints

- Only new dependency: `lenis`. No test framework: `node --test lib/` for pure helpers; `npm run build` + `npm run lint` must pass with 0 errors and 0 `no-img-element` warnings.
- `next/image`: no `priority` (deprecated) — use `loading="eager"` / `fetchPriority="high"`; default quality 75 only.
- Colours come from `var(--ink)` / `var(--plaster)` (dark mode + IR mode must keep working). Exceptions: Cobalt blue `#2134DB`, sprite red `#E4572E`, stamp red `#C8102E`.
- Every animation has a `prefers-reduced-motion: reduce` path that shows the final state.
- Cobalt copy: role "AI Evaluation Task Author", org "Cobalt · The Frontier AI Data Lab · Remote", period "2026 – Present". No links to Cobalt, no metrics.
- The Examination is labelled "Illustrative specimen — not Cobalt material."

## Review Focus

- Reduced motion: no ticket, no Lenis, hero shows final frame, split headings fully visible.
- Anchor jumps under Lenis (nav, exhibit dialog, floor plan, console `open`) land below the fixed header and still open `<details>` records.
- Slow or failed images: the ticket leaves within 3 s regardless; blur placeholders show; nothing stays invisible.
- Touch / small screens: native scroll, floor plan and hero paintings hidden (paintings not downloaded), ticket fits 320 px.
- Dark + IR modes: ticket, floor plan, examination, grain and Cobalt record stay legible.

---

### Task 1: Image pipeline

**Files:**
- Create: `assets/hero/{cloud-backdrop,cloud-veil,dove,flock,fresco}.webp`, `assets/paintings/{deepseek,chatgpt,grok,gemini}.webp`
- Move (git mv): `public/images/profile-ai-engineer.jpg` → `assets/portrait.jpg`; `public/images/projects/{callama,lmis}.jpg` → `assets/projects/`; `public/images/projects/axie-flash/*.jpg` → `assets/projects/axie-flash/`
- Delete: every PNG in `public/` except the untracked Cobalt banner, `public/fresco.jpg`, `public/images/projects/axie-flash.jpg` (unused)
- Modify: `next.config.ts`, `data/exhibits.ts`, `data/projects.ts`, `components/Hero.tsx`, `About.tsx`, `Projects.tsx`, `FeaturedProject.tsx`

**Interfaces:**
- Produces: `Exhibit.image: StaticImageData`; `Project.image: StaticImageData`; `FeaturedProject.images: StaticImageData[]`; hero backdrop `<Image>` carries `data-critical` (Task 6 waits on it).

- [ ] **Step 1: Encode** with `magick <src> -resize <w>x\> -quality <q> -define webp:method=6 <out>`:
  cloud_1_backdrop→cloud-backdrop 1536 q80 · cloud_2→cloud-veil 772 q80 · bird_2→dove 1440 q80 (alpha) · bird_group_1→flock 720 q80 (alpha) · fresco→fresco 1536 q85 · paintings 760 q80.
- [ ] **Step 2: Look** at each output next to its source (Read tool) — no banding on clouds, clean alpha edges on birds.
- [ ] **Step 3: Wire up.** `next.config.ts`: `images.formats = ["image/avif", "image/webp"]`. Static-import every image. Hero: backdrop `fill sizes="100vw" loading="eager" fetchPriority="high" placeholder="blur"`; veil `fill sizes="100vw" loading="eager"`; birds/flock width from class + `sizes` covering their GSAP max scale (dove `(min-width: 1235px) 720px, 60vw`, flock `440px`); fresco `className="h-auto w-auto max-h-full max-w-full"` `sizes="(min-width: 1024px) 60vw, 94vw"` `loading="eager"`; paintings `sizes="300px"` (lazy — hidden below `lg` so never fetched on mobile). Portrait/projects: `placeholder="blur"`.
- [ ] **Step 4: Remove** the three mist `filter: blur()`s; widen each gradient's fade to `transparent 78%`.
- [ ] **Step 5: Verify.** `npm run build && npm run lint` → pass, 0 `no-img-element`. `du -sh public assets` → under 3 MB total excluding `resume.pdf`. Browser: scroll the whole hero; clouds, birds, fresco zoom and paintings behave as before.
- [ ] **Step 6: Commit** "Serve the gallery's pictures as optimized static imports".

### Task 2: Smooth scroll

**Files:**
- Create: `components/SmoothScroll.tsx`, `lib/scroll.ts`
- Modify: `package.json` (lenis), `app/page.tsx`, `app/globals.css`, `components/ExhibitDialog.tsx`, `VisitorGuide.tsx`, `CuratorConsole.tsx`

**Interfaces:**
- Produces: `lib/scroll.ts` → `setLenis(l: Lenis | null): void`, `scrollToTarget(target: string | HTMLElement): boolean` (uses Lenis with header offset when live, else native `scrollIntoView`; respects reduced motion). `SmoothScroll` renders `null`.

- [ ] **Step 1:** `npm i lenis`; read `node_modules/lenis/dist/lenis.d.ts` for the 1.3 option names before writing.
- [ ] **Step 2:** `SmoothScroll`: skip if reduced motion; `new Lenis({ autoRaf: false, anchors: { offset: -<header height> } })`, `lenis.on("scroll", ScrollTrigger.update)`, drive from `gsap.ticker`, `lagSmoothing(0)`, destroy on unmount. Import `lenis/dist/lenis.css` once.
- [ ] **Step 3:** `data-lenis-prevent` on the exhibit dialog, visitor guide popover and console log. Console `goTo` → `scrollToTarget`.
- [ ] **Step 4: Verify** in browser: inertial wheel scroll; hero pin still scrubs both directions; every header link and `open callama` lands with the heading visible below the header and the record open; reduced-motion emulation → native scroll.
- [ ] **Step 5: Commit** "Glide through the exhibition with Lenis".

### Task 3: The sprite (favicon, 404)

**Files:**
- Create: `lib/sprite.ts`, `lib/sprite.test.ts`, `components/Sprite.tsx`, `app/icon.svg`, `app/not-found.tsx`
- Replace: `app/favicon.ico` (rasterized from `app/icon.svg`, 16/32/48)

**Interfaces:**
- Produces: `SPRITE: readonly string[]` (11×8 grid, `X` body, `E` eye, `.` empty), `spriteRects(grid): { x: number; y: number; eye: boolean }[]`, `<Sprite className? title? />` (inline SVG, `shape-rendering="crispEdges"`, body `#E4572E`, eyes `currentColor`-independent `#111`).

- [ ] **Step 1: Test** `lib/sprite.test.ts`: every row of `SPRITE` has length 11; `spriteRects(SPRITE)` count equals the number of non-`.` cells; exactly 2 rects have `eye: true`; `spriteRects(["X.", ".E"])` deep-equals `[{x:0,y:0,eye:false},{x:1,y:1,eye:true}]`.
- [ ] **Step 2:** `node --test lib/` → FAIL (module missing). Implement; → PASS.
- [ ] **Step 3:** Grid (sprite reaching left, legs trailing right, like the fresco):
  `...XXXXX...` `..XXXXXXX..` `XXXEXXXEXX.` `XXXXXXXXXXX` `..XXXXXXXXX` `..XX.XX.XX.` `...X..X..X.` `....X..X..X`
- [ ] **Step 4:** `app/icon.svg` = same grid on a 12×12 viewBox. `magick` it to `favicon.ico`. 404: "This room is closed for restoration." + sprite + link back to the Entrance, museum-sign styling.
- [ ] **Step 5: Verify** build; render `icon.svg` to PNG and look at it at 16 and 128 px; visit `/nope`.
- [ ] **Step 6: Commit** "Let the fresco's sprite out: favicon and 404".

### Task 4: The floor plan

**Files:**
- Create: `lib/floorplan.ts`, `lib/floorplan.test.ts`, `components/FloorPlan.tsx`
- Delete: `components/RoomPlaque.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `Sprite` (Task 3), `scrollToTarget` not needed (plain `<a href>`; Lenis anchors handle it).
- Produces: `roomCell(index: number): { col: number; row: number }` — snake: indices 0–3 → row 0, cols 0–3; indices 4–6 → row 1, cols 3,2,1.

- [ ] **Step 1: Test**: `roomCell(0)` → `{col:0,row:0}`, `roomCell(3)` → `{col:3,row:0}`, `roomCell(4)` → `{col:3,row:1}`, `roomCell(6)` → `{col:1,row:1}`.
- [ ] **Step 2:** fail → implement → pass.
- [ ] **Step 3:** `FloorPlan` reads `[data-room]` sections on mount (num, name, id), observes them like the old plaque, draws a 4×2 plan (cells with door gaps between consecutive rooms, entrance door on room I), fills the current room, moves the sprite marker with a CSS transform transition, each cell an `<a href="#id" aria-label="Room IV · The Archive">`. Collapsed: plaque text + mini plan; hover/focus-within: room names. Hidden in Room I and below `sm`, as before.
- [ ] **Step 4: Verify** in browser: marker follows scrolling through all 7 rooms; clicking a room walks there; keyboard Tab reaches each room link; dark + IR modes legible.
- [ ] **Step 5: Commit** "Replace the room plaque with a floor plan".

### Task 5: Cobalt — New Acquisition + The Examination

**Files:**
- Create: `components/CobaltMark.tsx`, `components/Examination.tsx`
- Modify: `data/experience.ts`, `components/Resume.tsx`, `data/skills.ts`, `components/Skills.tsx`, `components/Hero.tsx` (placard), `components/About.tsx`, `components/CuratorConsole.tsx`

**Interfaces:**
- Produces: `Experience.current?: boolean`, `Experience.id?: string`; Cobalt record rendered with `id="acquisition-cobalt"`; `Examination` has no props.

- [ ] **Step 1: Data.** Experience newest first: Cobalt, TESDA, Salesforce. Cobalt: mark "2026", accession "ACC. 2026-02", tech "Evaluation Design · Rubrics · Frontier Models", `current: true`, `id: "acquisition-cobalt"`, draft bullets:
  "Author original evaluation tasks designed to test the reasoning of frontier AI models." /
  "Write precise grading rubrics and reference answers so model responses are scored consistently." /
  "Check each task against current models so it is challenging, unambiguous and fair."
  Skills drawer `EVAL · AI Evaluation`: Evaluation Task Authoring, Rubric Design, Reference Answers, Model Output Review (each with `what`; first two `usedIn` → Cobalt record). Marquee adds "AI Evaluation", "Rubric Design".
- [ ] **Step 2: CobaltMark** — viewBox `-64 -64 128 128`, fill `#2134DB`: circles r 15.5 at (0,−25) (−26,0) (26,0) (0,25); ellipses rx 11.5 ry 8 at (±23,±43) and (±45,±21.5), each rotated to its position angle + 90°.
- [ ] **Step 3: Resume** renders `current` records as a framed "New Acquisition" (SVG stamp tag, Cobalt mark, role/org/period/tech, bullets open by default, then `<Examination />`); the ledger shows the rest.
- [ ] **Step 4: Examination** copy:
  Task — "Which painting does the fresco at this exhibition's entrance parody, and what has replaced the figure of God?"
  Model A — "It parodies Michelangelo's *The Creation of Adam* on the Sistine Chapel ceiling. God has been replaced by a red pixel-art sprite reaching toward Adam's hand. The fresco was finished in 1498."
  Rubric — ✓ "Identifies *The Creation of Adam* by Michelangelo" · ✓ "Notes the pixel sprite in place of God" · ✗ "Makes no unsupported claims — the ceiling dates to 1508–1512, not 1498".
  Run button → rubric lines resolve one by one (SVG tick/cross stroke draw), "1498" gets struck, stamp "2 / 3 · FAIL". `aria-live` result line; reduced motion → instant final state; re-run resets. Footer: "The job: write the exam, then write the answer key so strictly that a confident wrong answer can't slip through."
- [ ] **Step 5: Copy.** Hero placard third line "Now · AI Evaluation Task Author at Cobalt". About: one sentence on the Cobalt work. Console: `whoami` mentions it; `open cobalt` → `#acquisition-cobalt`; `exam` walks there and runs the examination (dispatch a `museum:examine` window event the component listens for); help updated.
- [ ] **Step 6: Verify** build/lint; browser: run, re-run, keyboard-only run, dark + IR, 375 px width; console `exam`.
- [ ] **Step 7: Commit** "Acquire the Cobalt record and its examination".

### Task 6: Admission ticket

**Files:**
- Create: `components/Admission.tsx`
- Modify: `app/layout.tsx` (pre-hydration script also sets `data-admitted` from `sessionStorage.admitted`), `app/globals.css`, `app/page.tsx`

**Interfaces:**
- Consumes: `[data-critical]` image (Task 1).

- [ ] **Step 1:** Server-rendered fixed overlay (`.admission`, z above everything but the cursor). CSS: hidden when `:root[data-admitted]` or reduced motion; failsafe `animation: admission-failsafe 0.4s 3.2s forwards` (fades + `visibility:hidden`) so no-JS / errors can't trap the page.
- [ ] **Step 2:** Ticket: "The Eco Collection" · "Admit One" · "Works of Edil Con L. Gorospe" · date + ticket no. filled after mount (no hydration mismatch) · 10-cell progress bar · perforation between ticket and stub.
- [ ] **Step 3:** Logic: lock wheel/touch/keys while shown; progress = critical images decoded; leave when all decoded and ≥1.2 s elapsed, or at 3 s; click / Enter / Space / Esc skips. Exit: "ADMITTED" stamp lands (SVG, `#C8102E`), stub and ticket tear apart, overlay fades, set `sessionStorage.admitted = "1"`, unmount.
- [ ] **Step 4: Verify:** first visit shows the ticket then the hero; reload in the same tab skips it with no flash; DevTools "Slow 3G" → leaves at ~3 s; JS disabled → gone at 3.2 s; reduced motion → never shown; 320 px wide fits.
- [ ] **Step 5: Commit** "Admit visitors with a ticket while the entrance loads".

### Task 7: Finishing layer

**Files:**
- Modify: `app/globals.css` (grain), `lib/scrollReveal.ts` + `components/RevealScope.tsx` (typeset), `components/Tilt.tsx` (glare), `components/ExhibitDialog.tsx` (painting), `app/layout.tsx` (metadata)
- Create: `app/opengraph-image.tsx`

- [ ] **Step 1: Grain:** fixed `body::before`, static SVG `feTurbulence` data URI, opacity ≈ 0.05, `pointer-events:none`, no blend mode, no animation.
- [ ] **Step 2: Typeset:** `typesetHeadings(scope)` — every room `h2` gets `SplitText` (`type: "lines,chars"`, `mask: "lines"`, `autoSplit`), chars rise from `yPercent: 100` with a small stagger on enter. Reduced motion → not split.
- [ ] **Step 3: Glare:** Tilt adds a decorative overlay whose gradient follows the pointer via CSS vars set in the existing handler; fades out on leave.
- [ ] **Step 4: Dialog** shows the painting above the plaque (`sizes="(min-width: 640px) 28rem, 90vw"`, blur placeholder).
- [ ] **Step 5: Metadata:** title "Edil Con L. Gorospe — The Eco Collection", description "AI Engineer & Web Developer, now an AI Evaluation Task Author at Cobalt. A portfolio exhibited as a walkable museum.", `openGraph` + `twitter` card `summary_large_image`. OG image 1200×630: museum placard (thick ink border, "The Eco Collection", name, roles, "Now · AI Evaluation Task Author at Cobalt", sprite drawn from `SPRITE`).
- [ ] **Step 6: Verify** build (OG route prerendered), open `/opengraph-image` and look at it; headings readable mid-animation and after resize; glare only on fine pointers.
- [ ] **Step 7: Commit** "Grain, typeset rooms, museum glass and a share card".

### Task 8: Final pass

- [ ] `node --test lib/`, `npm run build`, `npm run lint` → all pass.
- [ ] Browser walk-through at 1440 px and 375 px, light / dark / IR, reduced motion: every room, every interactive piece, console commands.
- [ ] Compare hero transfer size before/after in the Network panel and note it for the summary.
