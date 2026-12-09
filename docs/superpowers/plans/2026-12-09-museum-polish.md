# The Eco Collection: museum polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the museum broader, more defined and more polished. That means:
- wayfinding named after the rooms;
- one wall label for every object;
- one source for each fact;
- a finishing pass;
- the Exhibition Catalogue at `/catalogue`;
- commission notes that start themselves;
- a guided tour.

**Architecture:**
- **Pages.** The site stays a single App Router page made of seven `<section data-room>` rooms. It gains one prerendered route, `/catalogue`.
- **Shared data.** Shared facts move into `data/` (rooms, artist, works). The rooms, the console, the tour and the catalogue all read from there.
- **Logic and checks.** Logic with rules lives in small pure helpers in `lib/`, unit-tested with `node:test`. Behaviour in the page is checked with Playwright scripts against a local server.

**Tech Stack:**
- Already in use: Next.js 16.3.8 (App Router), React 19.2, Tailwind 4, GSAP 3.15 and Lenis 1.3.
- Unit tests: `node:test` (Node 26 strips TypeScript types).
- QA only, never project dependencies: playwright-core with the system Chromium 158 (`/usr/bin/chromium`); poppler (`pdftotext`, `pdfinfo`, `pdftoppm`); ImageMagick 7 (`magick`).

**Spec:** `docs/superpowers/specs/2026-12-09-museum-polish-design.md`

## Global Constraints

**Dependencies and Next.js**
- No new dependencies in `package.json`.
  - QA tools live in `.qa/`, which is git-ignored through `.git/info/exclude`.
  - Install them with `npm i --prefix .qa playwright-core`.
- Before writing route or config code, read the matching page in `node_modules/next/dist/docs/`.
  - New page: `01-app/01-getting-started/` (layouts and pages).
  - Redirect: `01-app/03-api-reference/05-config/01-next-config-js/redirects.md`.
  - Redirects run before `/public` files.

**Ids, names and wording**
- Ids never change:
  - sections: `home`, `about`, `projects`, `experience`, `skills`, `services`, `contact`;
  - other targets: `artifact-<slug>`, `acquisition-cobalt|tesda|salesforce`, `examination`.
- Room names, short names and plain words are exactly the register in Task 2.
- The artist's title is the string `AI Engineer · Web Developer`, everywhere.
- The Cobalt bullets in `data/experience.ts` and the EVAL drawer in `data/skills.ts` keep their exact wording, including the `DRAFT` comments.

**Facts and claims**
- No invented facts. Copy comes only from:
  - the site;
  - the old résumé (`public/resume.pdf`; read it before Task 7 deletes it);
  - this plan.
- The Examination is never presented as real Cobalt work.

**Behaviour**
- Scroll only through `lib/scroll.ts`.
- After any change that moves the layout, call `ScrollTrigger.refresh()`.
- Reduced motion, keyboard use and no-JS keep working.
  - The menu, map, catalogue and commission link work without JS.
  - Tour UI renders only after hydration.

**QA and files**
- QA never submits the contact form, because it sends a real email.
  - Every Playwright script that loads `/` fails if a request to `/api/contact` is made.
- These untracked files stay untracked:
  - `Salesforce-certificate.pdf`;
  - `TESDA-LOGO.webp`;
  - `public/cobalt_logo_banner.png`;
  - `salesforce-logo.webp`;
  - `salesforce_picture.png`.

**Git**
- Work on the local branch `museum-polish` and commit after each task.
- Never push. A push to `main` is a production deploy, and Eco gives the go-ahead after reviewing the work locally.
- Every commit message ends with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Smallest phones and landscape phones** (320×568 and 568×320). The header stays on one line, nothing scrolls sideways, and the map sheet scrolls to its last room. Tested in Task 3, step 6.
2. **A tour started from the very top of the page, or with the Cobalt frame minimized.** Every stop still lands at its scroll margin, and a minimized frame unfolds first. Tested in Task 9, step 7.
3. **Typing in the Desk's note while the tour is open.** Arrow keys and Space move the cursor in the note, not the tour. Tested in Task 9, step 7.
4. **Printing with Lights off or infrared on.** The PDF is still black text on white. Tested in Task 7, step 6.
5. **No JavaScript.**
   - The map sheet opens and closes.
   - "Commission this" reaches the Desk.
   - The catalogue reads in full.
   - No tour button shows.

   Tested in Task 3 step 6, Task 7 step 6, Task 8 step 6 and Task 9 step 7.

---

### Task 1: Branch, QA harness, faint rules fixed at the root

**Files:**
- Modify: `app/globals.css:29-31` (the global border-colour rule)
- Modify: `components/Examination.tsx:113-116` (the stamp's `!` and its comment)
- Create (ignored): `.qa/lib.mjs`, `.qa/borders.mjs`
- Modify (outside the repo): `/home/eco/.claude/projects/-home-eco-Portfolio/memory/border-color-gotcha.md`

**Interfaces:**
- Produces: `.qa/lib.mjs`, used by every later QA script.
  - `launch()` starts `/usr/bin/chromium` headless.
  - `visit(browser, path, { width = 1280, height = 800, js = true, reducedMotion = false, theme })` returns a page.
    - It always sets `sessionStorage.admitted`, so the admission ticket is skipped.
    - `theme: "dark"` sets `sessionStorage.theme`.
    - The page fails on any request to `/api/contact`.
  - `noSideways(page)` asserts `scrollWidth <= innerWidth`.
  - `topOf(page, selector)` returns the target's `getBoundingClientRect().top`.
  - `BASE` defaults to `http://localhost:3000`.

- [x] **Step 1: Start the branch, and commit the design and plan.** This was done when the plan was saved.

```bash
git switch -c museum-polish
git add docs/superpowers/specs/2026-12-09-museum-polish-design.md docs/superpowers/plans/2026-12-09-museum-polish.md
git commit -m "Plan the museum polish: design and implementation plan" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

- [ ] **Step 2: Install the QA tools, and start the dev server**

Run: `npm i --prefix .qa playwright-core`

Then run `npm run dev` in the background.

Expected: http://localhost:3000 serves the site.

- [ ] **Step 3: Write the failing check `.qa/borders.mjs`**

The check makes three assertions:
- About's plaque list (`#about ul.divide-y`) has a computed `border-top-color` alpha of 0.3 ± 0.01. Parse `oklab(… / a)` and `rgba(…, a)`; anything else counts as alpha 1.
- The floor plan's room list rule has alpha 0.3, read with the plan's group hovered.
- The Examination stamp (`#examination [class*="C8102E"]` with the border class) has a computed `border-top-color` of `rgb(200, 16, 46)`.

- [ ] **Step 4: Run it to make sure it fails**

Run: `node .qa/borders.mjs`

Expected: FAIL, because About's alpha reads 1.

- [ ] **Step 5: Move the rule into `@layer base`, and drop the stamp's `!` and its comment**

```css
@layer base {
  * {
    border-color: var(--ink);
  }
}
```

- [ ] **Step 6: Run the check and lint**

Run: `node .qa/borders.mjs && npm run lint`

Expected: PASS, and lint is clean.

- [ ] **Step 7: Rewrite the memory note `border-color-gotcha.md`**

It should now say:
- The global rule lives in `@layer base`, so Tailwind border colours win.
- `!` is no longer needed.
- The fix was made on 2026-12-09.

Keep its frontmatter, and keep its line in `MEMORY.md` accurate.

- [ ] **Step 8: Commit**

```bash
git add app/globals.css components/Examination.tsx
git commit -m "Let Tailwind border colours win over the global ink rule" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: The room register and room openings

**Files:**
- Create: `data/rooms.ts`
- Test: `lib/rooms.test.ts`
- Modify: `components/RoomLabel.tsx`
- Modify the section tag in each room file (`<section …>`, plus the header block where noted):
  - `components/Hero.tsx:207-213`
  - `components/About.tsx:35-49`
  - `components/Projects.tsx:11-24`
  - `components/Resume.tsx:163-176`
  - `components/SkillsSection.tsx:17-32`
  - `components/Commissions.tsx:39-53`
  - `components/Contact.tsx:33-48`

**Interfaces:**
- Produces:

```ts
// data/rooms.ts: no imports, so lib tests can load it
export type RoomId = "home" | "about" | "projects" | "experience" | "skills" | "services" | "contact";
export type Room = { num: string; name: string; short: string; plain: string; id: RoomId };
export const rooms: Room[];
export function roomAttrs(id: RoomId): { id: RoomId; "data-room": string; "data-room-name": string };
// components/RoomLabel.tsx
export default function RoomLabel({ id }: { id: RoomId }); // renders "Room {num} · {name}"
```

- [ ] **Step 1: Write the failing test `lib/rooms.test.ts`**

```ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { rooms, roomAttrs } from "../data/rooms.ts";

test("seven rooms, numbered I–VII in tour order", () => {
  assert.deepEqual(rooms.map((r) => r.num), ["I", "II", "III", "IV", "V", "VI", "VII"]);
  assert.deepEqual(rooms.map((r) => r.id), ["home", "about", "projects", "experience", "skills", "services", "contact"]);
});

test("museum names, menu names and plain words", () => {
  assert.deepEqual(rooms.map((r) => r.name), ["Entrance", "The Artist", "The Works", "The Archive", "The Collection", "Commissions", "The Desk"]);
  assert.deepEqual(rooms.map((r) => r.short), ["Entrance", "Artist", "Works", "Archive", "Collection", "Commissions", "Desk"]);
  assert.deepEqual(rooms.map((r) => r.plain), ["Home", "About", "Projects", "Experience & education", "Skills", "Services", "Contact"]);
});

test("roomAttrs gives a section its id and room attributes", () => {
  assert.deepEqual(roomAttrs("experience"), { id: "experience", "data-room": "IV", "data-room-name": "The Archive" });
});
```

- [ ] **Step 2: Run it to make sure it fails**

Run: `npm test`

Expected: FAIL. The module `../data/rooms.ts` is not found.

- [ ] **Step 3: Implement `data/rooms.ts` and `RoomLabel({ id })`, then use them in every room**

Every room's `<section>` spreads `roomAttrs(…)` in place of its hand-written `id`, `data-room` and `data-room-name`.

Room openings follow one pattern: `<RoomLabel id=…/>`, then the h2, then one intro line. The changes:

| Room | h2 | Intro line (exact) | Remove |
|------|----|--------------------|--------|
| II | The Artist | About me: who I am, what I build, and how I work. | the "Biography" span |
| III | The Works | Projects: the software and AI tools I've built. | the "Exhibition 01 — Digital Works" and "Software & AI artifacts" lines |
| IV | The Archive | Experience · Education (unchanged) | n/a |
| V | The Collection | My skills, catalogued. Hover or select one to read what it is, how I use it, and where it appears in the works. | n/a |
| VI | Commissions | Services: work open for commission. Each notice describes what I can build for you. | n/a |
| VII | Leave a note at the desk. (unchanged) | Contact me: leave a note, or take the catalogue. | the "Let's build something · …" line |

- [ ] **Step 4: Run the tests and lint**

Run: `npm test && npm run lint`

Expected: PASS. All 11 tests pass (8 old and 3 new).

- [ ] **Step 5: Add the browser check `.qa/rooms.mjs`, and run it**

The check asserts, for each `rooms[i]`:
- the matching section's label reads `Room ${num} · ${name}`;
- its h2 text equals `name` (contact excepted);
- the floating floor plan lists the new names.

Run: `node .qa/rooms.mjs`

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add data/rooms.ts lib/rooms.test.ts components/RoomLabel.tsx components/Hero.tsx components/About.tsx components/Projects.tsx components/Resume.tsx components/SkillsSection.tsx components/Commissions.tsx components/Contact.tsx
git commit -m "Name every room from one register, each opening the same way" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3: Menu bar, museum map and Lights

**Files:**
- Create:
  - `lib/useCurrentRoom.ts`
  - `components/PlanDrawing.tsx`
  - `components/RoomMenu.tsx`
  - `components/MapSheet.tsx`
- Modify:
  - `components/FloorPlan.tsx`
  - `components/Header.tsx`
  - `components/ThemeToggle.tsx:27`
  - offsets, only if the header height changes: `scroll-mt-32` and `components/SkillsSection.tsx:37` (`top-[7.5rem]`)

**Interfaces:**
- Consumes: `rooms`, `RoomId` (Task 2), and `roomCell`/`PLAN_COLS` (`lib/floorplan.ts`).
- Produces:

```ts
// lib/useCurrentRoom.ts ("use client" hook)
export function useCurrentRoom(): number; // index into rooms of the room crossing the viewport's middle line, -1 until known
// components/PlanDrawing.tsx: the floor plan's SVG, room hit areas and sprite, lifted out of FloorPlan
export default function PlanDrawing({ current, cell }: { current: number; cell: number });
```

**What each piece does:**
- **`useCurrentRoom`.** Takes over FloorPlan's IntersectionObserver unchanged (rootMargin `-50% 0px -50% 0px`), mapping each section's id to an index in `rooms`.
- **`PlanDrawing`.** Scales the door gap and the sprite from `cell`, at FloorPlan's current ratios: door = cell × 8/22, sprite = cell × 14/22.
- **`FloorPlan`.** Renders from `rooms` plus `useCurrentRoom()` plus `PlanDrawing` at `cell={22}`. Its behaviour doesn't change.
- **`RoomMenu`.**
  - `<nav aria-label="Rooms" className="hidden xl:flex …">`.
  - One link per room, reading `{num} {short}` and pointing to `#{id}`.
  - The current room gets `aria-current="location"`, styled inverted.
- **`MapSheet`.**
  - A button reading `Map` (`xl:hidden`, `popoverTarget="museum-map"`).
  - The sheet is `<div id="museum-map" popover="auto" data-lenis-prevent>`, full screen and scrollable, holding:
    - the eyebrow "The Eco Collection" and the heading "Floor plan";
    - `PlanDrawing` at `cell={44}`;
    - an `<ol>` of rooms, each showing `{num} · {name}` with its plain words beneath and `aria-current` on the current room;
    - a "Close ×" button (`popoverTargetAction="hide"`).
  - One `onClick` on the sheet hides it whenever the click lands on an `<a>`.
- **`Header`.**
  - Layout: `EcoLogo` on the left; on the right, `RoomMenu`, `MapSheet`, `ThemeToggle` and `VisitorGuide`.
  - It no longer has a sideways-scrolling nav.
  - Lights stays in the header at every width (it fits at 320px), so there is a single toggle and the map doesn't repeat it.
- **`ThemeToggle`.** Its labels become `Lights off` (in light mode) and `Lights on` (in dark mode).

- [ ] **Step 1: Write the failing check `.qa/menu.mjs`**

At 1280×800:
- The menu bar shows 7 links with the texts `I Entrance`, `II Artist`, `III Works`, `IV Archive`, `V Collection`, `VI Commissions`, `VII Desk`.
- The Map button is hidden.
- After `walk("#experience")`, the `IV Archive` link has `aria-current="location"`.

At 1279, 1024, 768 and 375 wide:
- The menu bar is hidden and the Map button is visible.
- The header's first row is at most 72px tall.
- `noSideways` passes.

- [ ] **Step 2: Run it to make sure it fails**

Run: `node .qa/menu.mjs`

Expected: FAIL. The menu links read "Home", ….

- [ ] **Step 3: Implement the five pieces above**

- [ ] **Step 4: Measure the header, and fix the offsets if its height changed**

Run: `console open cobalt` (through `.qa/menu.mjs` or by hand).

Expected: the Cobalt frame's top lands within ±8px of its scroll margin (128px). The sticky specimen panel sits just under the header.

If the header height changed, update `scroll-mt-32` and `top-[7.5rem]` to match.

- [ ] **Step 5: Run the check and lint**

Run: `node .qa/menu.mjs && npm run lint`

Expected: PASS.

- [ ] **Step 6: Extend `.qa/menu.mjs` with the map, the small screens and no-JS, then run it**

Add these checks.

The map at 375×667:
- The Map button opens the sheet.
- The sheet shows 7 rooms, each with its plain words, with the current one marked.
- Choosing "V · The Collection" closes the sheet, and `#skills` lands at its scroll margin ±8px.
- Esc closes the sheet.

The small screens (Review Focus 1):
- At 320×568 and 568×320, the header row is one line and `noSideways` passes.
- In the sheet, the last room scrolls into view.

No-JS (Review Focus 5), with `visit(…, { js: false })`:
- The Map button opens the sheet.
- "Close ×" closes it.

Run: `node .qa/menu.mjs`

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add lib/useCurrentRoom.ts components/PlanDrawing.tsx components/RoomMenu.tsx components/MapSheet.tsx components/FloorPlan.tsx components/Header.tsx components/ThemeToggle.tsx components/SkillsSection.tsx
git commit -m "Signpost the rooms: a menu bar in room names, a museum map on small screens, Lights" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4: The artist on one card (identity, title, ticker)

**Files:**
- Create: `data/artist.ts`
- Modify:
  - `components/Hero.tsx:331-336` (the placard's name and title)
  - `components/Contact.tsx:51-78` (GitHub, LinkedIn and email links)
  - `components/CuratorConsole.tsx:60-65,80-81` (`whoami`, `contact`)
  - `app/layout.tsx:11` (the title)
  - `components/Skills.tsx` (the ticker)

**Interfaces:**
- Produces:

```ts
// data/artist.ts: no imports
export const artist: {
  name: "Edil Con L. Gorospe"; nickname: "Eco"; title: "AI Engineer · Web Developer";
  location: "Pinamalayan, Philippines";
  email: string;    // the address in Contact.tsx's mailto
  phone: string;    // the old résumé's number in +63 form: drop the 11-digit local number's leading 0
  github: "https://github.com/GigaNuke3";
  linkedin: "https://www.linkedin.com/in/edil-con-l-gorospe-383a8a303/";
  site: "https://portfolio-tnc7.vercel.app";
  summary: string;  // exact copy below
};
```

- **Summary, exact copy** (a draft for Eco to check):

  > AI engineer and web developer. AI Evaluation Task Author at Cobalt, writing the tasks and grading rubrics used to test frontier AI models. Builds RAG pipelines with Python, LangChain, Chroma and Ollama, and full-stack web applications with PHP, Laravel and MySQL.

- **The console's `whoami` returns:**

  ```
  `${artist.name} — “${artist.nickname}”.`
  `${artist.title} · ${artist.location}.`
  ```

  followed by the existing "Now: …" line.

- **The console's `contact` returns** `[artist.email, "or: open desk"]`.

- **The ticker** shows each Collection specimen name once, from `skillCategories`. Its loop duration scales so the speed stays as it is today: 30 s for 24 items, which is 1.25 s per item.

- [ ] **Step 1: Write the failing check**

Run: `grep -rn "Web Developer · AI Engineer\|linkedin.com/in/\|github.com/GigaNuke3\|gmail.com" components app data | grep -v "^data/artist.ts"`

Expected now: matches in `components/Hero.tsx`, `components/Contact.tsx`, `components/CuratorConsole.tsx` and `data/skills.ts`. After this task, the only match left is `data/skills.ts`'s GitHub specimen.

- [ ] **Step 2: Implement `data/artist.ts`, and point every consumer listed above at it**

- [ ] **Step 3: Run the check, the tests and lint**

Run the Step 1 grep.

Expected: one match, `data/skills.ts:135`.

Then run: `npm test && npm run lint`

Expected: PASS.

- [ ] **Step 4: Run the browser check `.qa/artist.mjs`**

The check asserts:
- The placard reads `AI Engineer · Web Developer`.
- The ticker's first half has no repeated text, and its item count is twice the number of unique specimen names.
- The console's `whoami` prints the name line.

Run: `node .qa/artist.mjs`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add data/artist.ts components/Hero.tsx components/Contact.tsx components/CuratorConsole.tsx app/layout.tsx components/Skills.tsx
git commit -m "Keep the artist's name, title and links on one card" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5: The wall label, the Works and Commissions

**Files:**
- Create: `components/WallLabel.tsx`
- Modify:
  - `data/projects.ts`
  - `components/FeaturedProject.tsx`
  - `components/Projects.tsx`
  - `components/About.tsx:18-31,119-137`
  - `components/CuratorConsole.tsx:66-67` (`ls`)
  - `components/Commissions.tsx`

**Interfaces:**
- Produces:

```tsx
// components/WallLabel.tsx: a server component, no hooks
export default function WallLabel(props: {
  number?: string;            // "ACC. 2026-04" · "AI·01" · "No. 01" · "Exhibit 02"
  title: React.ReactNode;
  object?: React.ReactNode;   // what it is · date
  medium?: string;            // rendered "Medium · {medium}"
  size?: "lg" | "md" | "sm";  // default "md"
  as?: "h2" | "h3" | "h4" | "span"; // the title's element, default "h3"
  children?: React.ReactNode; // the description under the label
  className?: string;
});
```

```ts
// data/projects.ts
export type Project = {
  slug: string; accession: string; year: string; status: string; title: string; kind: string;
  description: string; highlights: string[]; stack: string[]; image: StaticImageData; link?: string; // real links only
};
export const featuredProject: Project & { images: StaticImageData[] };
export const projects: Project[]; // the supporting works, as today
export const works: Project[];    // [featuredProject, ...projects]
```

**WallLabel rules:**
- **Root.** It has `data-wall-label`.
- **Number placement.** The number sits on the title's line from `sm` up, and above the title on phones.
- **Long titles** wrap and never overflow at 320px.
- **Styles.** One set of type classes per size, defined only in this file.
- **Inside a button.** With `as="span"` it renders only span elements (display `block`), so it can sit inside a `<button>`.

**Work values** (fields not listed keep their current values; `stack` takes the old `techStack`):

| slug | accession | kind | description | link |
|------|-----------|------|-------------|------|
| axie-flash | ACC. 2026-03 | Mobile Application · AI | (unchanged) | none |
| callama | ACC. 2026-04 | Offline AI Desktop Assistant | A local AI assistant with subject-based memory that runs local models, so private data never leaves the machine. | none |
| e-lib | ACC. 2026-05 | Library Management Information System | A live library management system with appointments, automated fines, SMS and email notifications, and Excel reporting. | https://e-librari.online |

**Highlights:**
- Axie Flash keeps its current six highlights.
- Callama and E-LIB take the old résumé's bullets, word for word:
  - Callama:
    1. "Built an offline-first Electron desktop app integrating local LLMs via Ollama, including a full memory/RAG system using nomic-embed-text embeddings and cosine-similarity retrieval scoped across chat topics."
    2. "Diagnosed and fixed 5+ production-grade concurrency and context-window bugs (race conditions in shared chat memory, token-budget overflow) using systematic diagnostic logging rather than guesswork."
    3. "Packaged and shipped a working Windows installer (electron-builder/NSIS) with automated Ollama installation."
  - E-LIB:
    1. "Developed and deployed a full-stack Library Management Information System in native PHP/MySQL, live in production on Hostinger."
    2. "Built an admin-only document storage and archiving module with database-backed uploads and automated Excel-export reporting."
    3. "Authored complete end-user documentation (35 appendices) for formal capstone submission."

**Where the label goes:**
- **Every work**, featured or card, uses one label:

  ```
  WallLabel number={accession} title={title} object={`${kind} · ${year}`} medium={stack.join(" · ")}
  ```

  with `description` as its children.
  - The featured work uses `size="lg"`, under a "Featured work" eyebrow.
  - The "Artifact NN / …" eyebrows go.
- **Under each work:**
  - the record keeps Status, plus Links only when `link` is set;
  - `Examine` holds the highlights as bullets.
- **Room II's "Selected Projects"** maps `projects`.
  - Each entry shows its title, kind and description.
  - Each entry links to `#artifact-{slug}`, reading "See it in Room III →".
- **The console's `ls`** prints one aligned line per work: `NN  slug  kind  year`.
- **Each commission notice** uses:

  ```
  WallLabel number={`No. ${no}`} title={title} medium={medium}
  ```

  with `scope` as its children. "Commission this →" stays.

- [ ] **Step 1: Write the failing check `.qa/works.mjs`**

The check asserts:
- The three works each contain a `[data-wall-label]` whose number matches `ACC. 2026-03`, `ACC. 2026-04` and `ACC. 2026-05`, in order.
- There are no `a[href="#"]` links on the page.
- Only E-LIB has a Links row.
- Room II's project links point to `#artifact-callama` and `#artifact-e-lib`.
- Five commission notices have labels numbered `No. 01`–`No. 05`.
- At 320px, `noSideways` passes.

- [ ] **Step 2: Run it to make sure it fails**

Run: `node .qa/works.mjs`

Expected: FAIL, with no `[data-wall-label]` found.

- [ ] **Step 3: Implement `WallLabel` and the data changes, and update every consumer listed above**

- [ ] **Step 4: Run the check, the tests and lint**

Run: `node .qa/works.mjs && npm test && npm run lint`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add components/WallLabel.tsx data/projects.ts components/FeaturedProject.tsx components/Projects.tsx components/About.tsx components/CuratorConsole.tsx components/Commissions.tsx
git commit -m "Hang every work and notice under one wall label; describe each work once" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 6: The wall label in the Archive, the Collection and the Entrance

**Files:**
- Modify:
  - `components/Resume.tsx` (`Catalogue`, the minimized caption, `Ledger`)
  - `data/experience.ts:92` (the education period)
  - `components/SkillsSection.tsx` (the specimen panel)
  - `components/Hero.tsx:46-72` (the painting hover labels)
  - `components/ExhibitDialog.tsx:35-45` (the plaque)

**Interfaces:**
- Consumes: `WallLabel` (Task 5).

**What changes, piece by piece:**
- **Archive frames.**
  - `Catalogue`'s rows become:

    ```
    WallLabel size="lg" number={accession} title={role} object={`${org} · ${period}`} medium={tech}
    ```

  - The bullets and specimen stay below it.
  - The minimized caption becomes the logo beside:

    ```
    WallLabel size="sm" title={role} object={`${org.split(" · ")[0]} · ${period}`}
    ```

- **Education ledger.**
  - Each entry is a `WallLabel` with the same fields, plus `summary`.
  - The education period becomes `Graduated 2026`.
- **Specimen panel.**
  - Active state also carries the drawer's `category`.
  - The panel opens with:

    ```
    WallLabel number={id} title={name} object={category}
    ```

  - The What, How and Used-in rows stay.
- **Painting hover labels.**
  - Each becomes:

    ```
    WallLabel size="sm" as="span" number={`Exhibit ${no}`} title={title} object={after}
    ```

    with `meaning` as its children.
  - The button's `aria-label` stays.
- **Exhibit dialog.**
  - The plaque opens with:

    ```
    WallLabel number={`Exhibit ${no}`} title={title} object={after} medium={medium}
    ```

  - The meaning and plaque paragraphs follow.
  - The separate Medium `<dl>` goes.

- [ ] **Step 1: Write the failing check `.qa/labels.mjs`**

The check asserts:
- Each Archive frame has a `[data-wall-label]` showing its accession number and role.
- A minimized frame's caption is a `[data-wall-label]`, and the minimized height is still at most 140px at 1280 wide.
- The ledger shows `Graduated 2026`.
- The specimen panel shows `AI·09` and `AI Engineering`.
- Hovering the first painting shows `Exhibit 02`.
- The dialog plaque has a `[data-wall-label]` showing `Medium ·`.
- `document.querySelectorAll("button div").length === 0`.

- [ ] **Step 2: Run it to make sure it fails**

Run: `node .qa/labels.mjs`

Expected: FAIL.

- [ ] **Step 3: Implement the five changes above**

- [ ] **Step 4: Run the check, the tests and lint, and re-run the regression check**

Run: `node .qa/labels.mjs && node .qa/works.mjs && npm test && npm run lint`

Expected: PASS. `works.mjs` is re-run as a regression check on the label.

- [ ] **Step 5: Commit**

```bash
git add components/Resume.tsx data/experience.ts components/SkillsSection.tsx components/Hero.tsx components/ExhibitDialog.tsx
git commit -m "Label the archive, the specimens and the paintings the same way" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 7: The Exhibition Catalogue

**Files:**
- Create:
  - `app/catalogue/page.tsx`
  - `app/catalogue/MuseumEdition.tsx`
  - `app/catalogue/PlainEdition.tsx`
  - `components/PrintButton.tsx`
- Modify:
  - `app/globals.css` (print rules)
  - `next.config.ts` (the redirect)
  - `components/Resume.tsx:177-183` (the exit)
  - `components/CuratorConsole.tsx:34,77-79` (`resume`, `catalogue`, HELP)
- Delete: `public/resume.pdf` (with `git rm`)

**Interfaces:**
- Consumes:
  - `artist` (Task 4);
  - `works` and `WallLabel` (Task 5);
  - `experience` (`data/experience.ts`);
  - `skillCategories` (`data/skills.ts`).
- Produces: the route `/catalogue`, linked from Task 8's Desk exit and Task 9's last tour stop.

**What the catalogue is made of:**
- **`page.tsx`**
  - Metadata title: `${artist.name} — Résumé`. That's also Chrome's suggested PDF filename.
  - Description: "The Eco Collection's exhibition catalogue: experience, works and skills. Print it for a plain résumé."
  - Renders `<MuseumEdition className="print:hidden"/>` and then `<PlainEdition className="hidden print:block"/>`.
- **`MuseumEdition`** (on screen).
  - A cover reading "The Eco Collection · Exhibition Catalogue", with `artist.name` and `artist.title`.
  - Sections, in this order:

    | Section | Content |
    |---------|---------|
    | The Artist | the summary |
    | Records of Practice | roles, with WallLabel and bullets |
    | The Works | WallLabel, description and highlights |
    | The Collection | one line per drawer |
    | Records of Study | education |
    | Provenance | certificate captions |

  - "← Back to the museum" links to `/`.
  - `PrintButton` is a button reading "Save as PDF" that calls `window.print()`.
  - No images.
- **`PlainEdition`** (in print). In order:
  1. An h1 with the name, the title line, and one contact line: location · email (`mailto:`) · phone (`tel:`) · the LinkedIn, GitHub and site URLs without `https://` or `www.`.
  2. h2 sections, exactly and in this order: `Summary`, `Experience`, `Projects`, `Skills`, `Education`, `Certifications`.
- **What goes in each print section:**
  - **Experience.** Each `type === "experience"` record, newest first: `role — org`, `period`, then the bullets (Cobalt's draft included).
  - **Projects.** Each work: `title — kind`, `year · status · stack`, then the highlights. E-LIB's link is shown as text.
  - **Skills.** `category: name, name, …` per drawer, every drawer included.
  - **Education.** `role — org`, `period`.
  - **Certifications.** Each `certificate.caption`, once.
- **Print typography.** Arial or Helvetica, 10–10.5pt, black on white.
- **Print length.** At most 2 pages on Letter and on A4. Aim for 1.
- **Print CSS, pinned** (this behaviour was checked in Chromium 158):

```css
@page {
  margin: 0.5in;
  /* defining any margin box switches off the browser's own date/URL header and footer */
  @top-center { content: ""; }
  @bottom-center { content: ""; }
}
@media print {
  body::before, :root[data-ir] body::after { display: none; }
  :root, :root[data-theme="dark"], :root[data-ir] { --plaster: #fff; --ink: #000; }
}
```

- **Exits.**
  - The Archive's "Download Resume" becomes a link to `/catalogue` reading "Take the catalogue", without `download`.
  - The console's `resume` and a new `catalogue` both run `window.open("/catalogue", "_blank", "noopener")` and print "opening the catalogue…".
  - The HELP line reads `catalogue (or resume)   the exhibition catalogue — the résumé`.
- **Redirect.** In `next.config.ts`:

  ```ts
  async redirects() { return [{ source: "/resume.pdf", destination: "/catalogue", permanent: true }]; }
  ```

- [ ] **Step 1: Read the old résumé**

Run: `pdftotext -layout public/resume.pdf -`

Confirm the bullets copied in Task 5 match it, and take the phone digits used in Task 4 from it.

Then read the two Next docs listed under Global Constraints.

- [ ] **Step 2: Write the failing check `.qa/print.mjs`**

The check works on `/catalogue`.

Make four PDFs:
- **Browser default:** `chromium --headless --print-to-pdf=.qa/out/cli.pdf $BASE/catalogue`. The CLI prints the browser's own date/URL header and footer unless the page suppresses them, like the print dialog does.
- **Letter:** Playwright's `page.pdf({ format: "Letter" })`.
- **A4:** Playwright's `page.pdf({ format: "A4" })`.
- **Dark:** `page.pdf({ format: "Letter" })` after `visit(…, { theme: "dark" })`.

For each PDF, check with `pdftotext` and `pdfinfo` that:
- the headings `Summary`, `Experience`, `Projects`, `Skills`, `Education`, `Certifications` appear, in order;
- the text contains `Edil Con L. Gorospe`, `AI Evaluation Task Author` and `Certificate of Completion`;
- the text contains none of `Records of Practice`, `Provenance`, `Exhibition Catalogue`, `ACC.`, `Save as PDF` or `localhost`;
- `Pages` is at most 2.

For the dark PDF, also render page 1 with `pdftoppm -r 40 -png`. `magick … -format "%[fx:mean]" info:` must be at least 0.9.

Finally, `curl -sI $BASE/resume.pdf` must show `308` and `location: /catalogue`.

- [ ] **Step 3: Run it to make sure it fails**

Run: `node .qa/print.mjs`

Expected: FAIL, because `/catalogue` returns 404.

- [ ] **Step 4: Implement the page, both editions, `PrintButton`, the print CSS, the redirect and the exits, then `git rm public/resume.pdf`**

- [ ] **Step 5: Run the check, the tests and lint**

Run: `node .qa/print.mjs && npm test && npm run lint`

Expected: PASS.

- [ ] **Step 6: Extend the check with the Review Focus cases, then run it**

Add these checks:
- **Infrared print** (Review Focus 4): `document.documentElement.dataset.ir = ""` and then `page.pdf()`. The page mean is at least 0.9.
- **No-JS** (Review Focus 5): `/catalogue` with JS off shows the cover, all six museum sections and every role title.

Run: `node .qa/print.mjs`

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add app/catalogue components/PrintButton.tsx app/globals.css next.config.ts components/Resume.tsx components/CuratorConsole.tsx
git rm public/resume.pdf
git commit -m "Print the exhibition catalogue from the collection itself; retire the stale résumé PDF" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 8: The Desk, with two exits and commission notes that start themselves

**Files:**
- Create: `lib/commission.ts`
- Test: `lib/commission.test.ts`
- Modify:
  - `components/Commissions.tsx:69-75` (the link)
  - `components/Contact.tsx`

**Interfaces:**
- Produces:

```ts
// lib/commission.ts: no imports
/** The note to show after "Commission this" on `title`: fills an empty note or replaces an earlier
 *  starter; null keeps what the visitor wrote. */
export function startNote(current: string, title: string): string | null;
```

**The behaviour:**
- **The starter** is exactly `` `I'd like to commission: ${title}.\n\n` ``.
- **"Commission this →"** keeps `href="#contact"` and gains `data-commission={title}`.
- **`Contact`.**
  - It adds one document click listener for `[data-commission]`, which:
    - applies `startNote` to the note's textarea (through a ref);
    - focuses the textarea with `{ preventScroll: true }`;
    - puts the cursor at the end.
  - It never submits the form.
- **The Desk's layout**, under the room opening:
  - Two exits side by side from `md` up, stacked below that:
    - "Leave a note" heading over the existing form.
    - "Take the catalogue" heading, the text "Every record, work and specimen in one booklet. Print it for a plain résumé.", and a link to `/catalogue` reading "Open the catalogue →".
  - The GitHub, LinkedIn and Email links stay. The "Resume" link goes.

- [ ] **Step 1: Write the failing test `lib/commission.test.ts`**

```ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { startNote } from "./commission.ts";

const starter = (t: string) => `I'd like to commission: ${t}.\n\n`;

test("an empty note gets the starter", () => {
  assert.equal(startNote("", "Report Automation"), starter("Report Automation"));
  assert.equal(startNote("  \n", "Report Automation"), starter("Report Automation"));
});

test("an untouched starter is swapped for the new one", () => {
  assert.equal(startNote(starter("Document Q&A Assistants"), "Web Development"), starter("Web Development"));
});

test("anything the visitor wrote is kept", () => {
  assert.equal(startNote(starter("Web Development") + "We need a portal.", "Report Automation"), null);
  assert.equal(startNote("Hello there", "Report Automation"), null);
});
```

- [ ] **Step 2: Run it to make sure it fails**

Run: `npm test`

Expected: FAIL. The module `./commission.ts` is not found.

- [ ] **Step 3: Implement `startNote`, the link attribute and the Desk changes**

- [ ] **Step 4: Run the tests and lint**

Run: `npm test && npm run lint`

Expected: PASS.

- [ ] **Step 5: Add the browser check `.qa/desk.mjs`, and run it**

The check asserts:
- Clicking notice 02's "Commission this" leaves the textarea holding `starter("Report Automation")`, and the textarea has focus.
- After typing "Hi" and then clicking notice 03, the note still contains "Hi".
- Both exits are visible, and `/catalogue` is linked from the Desk.
- There is no "Resume" link.
- `visit()` has seen no `/api/contact` request.

Run: `node .qa/desk.mjs`

Expected: PASS.

- [ ] **Step 6: Extend the check with no-JS (Review Focus 5), and run it**

With JS off, clicking "Commission this" moves the URL to `#contact`, and the Desk is in view.

Run: `node .qa/desk.mjs`

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add lib/commission.ts lib/commission.test.ts components/Commissions.tsx components/Contact.tsx
git commit -m "Give the desk two exits; a commission starts its own note" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 9: The guided tour

**Files:**
- Create:
  - `data/tour.ts`
  - `lib/tour.ts`
  - `components/Tour.tsx`
  - `components/TourButton.tsx`
- Test: `lib/tour.test.ts`
- Modify:
  - `lib/scroll.ts` (add `walkTo`)
  - `components/CuratorConsole.tsx:42-50` (`goTo` becomes `walkTo`), plus `tour` and HELP
  - `components/Header.tsx`, `components/MapSheet.tsx`, `components/VisitorGuide.tsx` (`TourButton`)
  - `app/page.tsx` (mount `<Tour />`)

**Interfaces:**
- Consumes:
  - `rooms` and `RoomId` (Task 2);
  - `scrollToTarget` (`lib/scroll.ts`);
  - the Desk's textarea, as `#contact textarea` (Task 8).
- Produces:

```ts
// lib/scroll.ts
export function walkTo(hash: string): boolean; // opens a closed <details> in the target, unfolds a minimized frame around it ([data-minimize] click), then scrollToTarget; false if absent
// lib/tour.ts: no imports
export function nextStop(index: number, action: "next" | "back", total: number): number | null; // null: the tour is over
export function tourKey(key: string): "next" | "back" | "end" | null;
// data/tour.ts
export type Stop = { target: string; room: RoomId; title: string; caption: string };
export const stops: Stop[];
// starting the tour from anywhere:
window.dispatchEvent(new Event("museum:tour"));
```

**The stops** (targets and titles are exact):

| # | target | room | title |
|---|--------|------|-------|
| 1 | `#about` | about | The Artist |
| 2 | `#artifact-axie-flash` | projects | Axie Flash |
| 3 | `#artifact-callama` | projects | Callama |
| 4 | `#artifact-e-lib` | projects | E-LIB |
| 5 | `#acquisition-cobalt` | experience | Cobalt and The Examination |
| 6 | `#skills` | skills | The Collection |
| 7 | `#services` | services | Commissions |
| 8 | `#contact` | contact | The Desk |

**Captions:**
- At most two sentences and 35 words each.
- Drawn only from the room's existing copy.
- Stop 5 invites the visitor to run the rubric, and keeps the Examination's "illustrative" framing.

**`TourButton`:**
- It renders nothing in the server render (`useSyncExternalStore` with a `false` server snapshot), so no-JS visitors never see a dead button.
- On click it closes any enclosing `[popover]`, then dispatches `museum:tour`.
- Placements:
  - "Tour" in the header, at `xl` and up;
  - "Take the guided tour" in the map sheet;
  - a "Take the guided tour" button in the Visitor's Guide.
- The console's `tour` command dispatches the same event.

**`Tour`'s card:**
- It is fixed and appears only during a tour.
  - From `sm` up: bottom centre, `max-w-md`.
  - On phones: a full-width bottom sheet.
  - `z-[85]`: above the floor plan, below the console.
- It is a `role="region"` labelled "Guided tour", and its caption sits in an `aria-live="polite"` element.
- It shows, in order:
  1. `Stop {i+1} of 8 · Room {num} · {name}`;
  2. the title;
  3. the caption;
  4. the buttons ← Back (disabled at stop 1), Next stop →, and End tour ×.
- At stop 8, Next stop → is replaced by:
  - "Take the catalogue", a link to `/catalogue`;
  - "Leave a note", which ends the tour and focuses `#contact textarea`.
- On each stop change it calls `walkTo(target)` and moves focus to the card's first forward action.

**How the tour ends or moves:**
- On window `keydown`, through `tourKey`:
  - "next" goes to `nextStop`;
  - "back" goes back;
  - "end" ends the tour;
  - a `null` from `nextStop` ends it.
- `keydown` events are ignored in these cases:
  - their target is an input, textarea, select or contenteditable;
  - the key is Space or Enter and the target is inside the card.
- Window `wheel` or `touchmove` outside the card ends the tour, and the page stays where it is.

- [ ] **Step 1: Write the failing test `lib/tour.test.ts`**

```ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { nextStop, tourKey } from "./tour.ts";
import { stops } from "../data/tour.ts";

test("next walks forward and ends after the last stop", () => {
  assert.equal(nextStop(0, "next", 8), 1);
  assert.equal(nextStop(7, "next", 8), null);
});

test("back stops at the first stop", () => {
  assert.equal(nextStop(3, "back", 8), 2);
  assert.equal(nextStop(0, "back", 8), 0);
});

test("arrows step; Esc and scroll keys end; other keys do nothing", () => {
  assert.equal(tourKey("ArrowRight"), "next");
  assert.equal(tourKey("ArrowLeft"), "back");
  for (const k of ["Escape", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "]) assert.equal(tourKey(k), "end", k);
  assert.equal(tourKey("Enter"), null);
  assert.equal(tourKey("a"), null);
});

test("eight stops from The Artist to The Desk", () => {
  assert.equal(stops.length, 8);
  assert.equal(stops[0].target, "#about");
  assert.equal(stops.at(-1)?.target, "#contact");
});
```

`data/tour.ts` imports only `type RoomId` (`import type`), which Node strips.

- [ ] **Step 2: Run it to make sure it fails**

Run: `npm test`

Expected: FAIL. The module `./tour.ts` is not found.

- [ ] **Step 3: Implement `walkTo`**

Move the console's `goTo` body into `walkTo`, and have the console call it.

Then run: `node .qa/menu.mjs`

Expected: PASS. Also, `open cobalt` and `exam` from the console still land within ±8px of their scroll margin.

- [ ] **Step 4: Implement `nextStop`, `tourKey`, `stops`, `TourButton`, `Tour`, their four entry points, and the `<Tour />` mount**

- [ ] **Step 5: Run the tests and lint**

Run: `npm test && npm run lint`

Expected: PASS. All 18 tests pass.

- [ ] **Step 6: Add the browser check `.qa/tour.mjs`, and run it**

At 1280×800:
- The header's Tour button opens the card at "Stop 1 of 8", and `#about` lands within ±8px of its scroll margin.
- Pressing → seven times, each stop lands within ±8px.
- Stop 8 shows "Take the catalogue" and "Leave a note".
- During stop 3, `mouse.wheel(0, 300)` removes the card.
- Esc on a fresh tour removes the card.

At 375×667:
- The map sheet's "Take the guided tour" closes the sheet and starts the tour.

Run: `node .qa/tour.mjs`

Expected: PASS.

- [ ] **Step 7: Extend the check with the Review Focus cases, and run it**

Add these checks:
- **From the very top** (Review Focus 2): at `scrollY` 0, the console's `tour` lands on `#about`.
- **Minimized frame** (Review Focus 2): with the Cobalt frame minimized, stop 5 unfolds it (`data-minimized` is gone) and lands within ±8px.
- **Typing in the note** (Review Focus 3): at stop 8, focus the textarea and type `ab`, then press ArrowLeft, Space and ArrowRight. The card still reads "Stop 8 of 8", and the textarea holds "a b" with the cursor moved.
- **Reduced motion:** with `reducedMotion: true`, each walk is instant and the card works.
- **No-JS** (Review Focus 5): with JS off, no "Tour" or "Take the guided tour" button exists.

Run: `node .qa/tour.mjs`

Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add data/tour.ts lib/tour.ts lib/tour.test.ts lib/scroll.ts components/Tour.tsx components/TourButton.tsx components/CuratorConsole.tsx components/Header.tsx components/MapSheet.tsx components/VisitorGuide.tsx app/page.tsx
git commit -m "Add the guided tour: eight stops from the Artist to the Desk, at the visitor's pace" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 10: Finishing pass, full QA and Eco's review

**Files:**
- Modify: only spacing and type fixes found by the pass, in the room components (each fix named in the commit message).
- Create (ignored): `.qa/sweep.mjs`

**Interfaces:**
- Consumes: every earlier task. No new interfaces.

- [ ] **Step 1: Write `.qa/sweep.mjs`, and run it on the dev server**

Sweep these combinations:
- widths 320, 375, 768, 1024, 1280 and 1440;
- light, dark and infrared;
- with reduced motion on and off.

For each combination:
- `noSideways` passes;
- no console errors appear.

Screenshot each room to `.qa/out/<width>-<mode>-<room>.png`:
- at 375 and 1440 wide in light mode;
- at 1440 wide in dark and infrared.

Run: `node .qa/sweep.mjs`

Expected: no failures, and 28 screenshots.

- [ ] **Step 2: Review the screenshots, and fix spacing and type inconsistencies across rooms**

Check:
- room openings at the same rhythm;
- wall labels the same size per context;
- no orphaned rules;
- the Desk works as a centred finale.

Fix what you find and re-run the sweep.

- [ ] **Step 3: Run the production build, and re-run every check against it**

Run: `npm run lint && npm test && npm run build`

Then run `npm run start` (port 3000) in the background, and run:

```bash
for f in borders rooms menu artist works labels print desk tour sweep; do node .qa/$f.mjs || exit 1; done
```

Expected: everything passes against the production build. This also checks that the built CSS keeps the `@page` margin boxes.

- [ ] **Step 4: Commit the polish**

```bash
git add -A components app data lib
git status --short   # the untracked root files and .qa/ must not appear as staged
git commit -m "Polish: even out room spacing and label sizes across the museum" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

- [ ] **Step 5: Hand it to Eco for review on the local production server (http://localhost:3000)**

Point Eco to:
- the menu and the map, on a phone width;
- the catalogue, including Save as PDF;
- a "Commission this" click;
- the tour.

Ask Eco to check these against the spec's "Calls made without asking" list:
- the phone digits;
- the summary;
- the short menu names.

Stop here until Eco gives the go-ahead.

- [ ] **Step 6: Ship, only after Eco's explicit go-ahead**

Use superpowers:finishing-a-development-branch.

1. Merge `museum-polish` into `main` and push. This is the production deploy.
2. Watch `gh api "repos/GigaNuke3/Portfolio/deployments?sha=<sha>&environment=Production"` and its `/statuses` until the state is `success`.
3. Verify the live `/`, `/catalogue` and `/resume.pdf` → `/catalogue` with the web-fetch agent. The sandbox can't resolve vercel.app.
