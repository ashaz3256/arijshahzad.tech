# 3D Portfolio World: plan and build record

This started as the build plan for the site. It has been updated to describe what was actually built, so it can be used as the reference for future changes. Where the build differs from the first plan, the difference is noted.

Live site: https://arijshahzad.tech. Repo: https://github.com/ashaz3256/arijshahzad.tech.

## 1. What it is

Arij Shahzad's portfolio as a small 3D house you look into from above, life-sim style. A little character stands in the house. The visitor clicks or taps the floor to walk the character around, and clicks objects to open a panel about a project, job or skill.

It is made for hiring and recruiting teams, and has to work for one who gives it 30 seconds on a phone. So:

- The 3D world is the main experience.
- A plain 2D "Quick view" page with the same content is always one tap away, at `/quick`.
- Nothing important is hidden behind exploring.
- The Quick view opens with a two-sentence pitch, the CV and contact buttons, and six "at a glance" facts that jump to their entries.
- A welcome card, shown once per visit in the house, offers the one-page version and the CV straight away.

### Rules

- Original look only. Life-sim *style* is fine. Do not copy any existing game's characters, icons, UI, fonts, names or sounds.
- No home address or phone number anywhere on the site. A-level grades are also left off.
- All text content lives in one data file, so it can be edited without touching 3D code.

## 2. Stack

- Vite 8 + React 19 + TypeScript
- three.js through `@react-three/fiber`, with `@react-three/drei` used only for the floating HTML labels
- `zustand` for state
- Plain CSS modules for the UI (no UI framework)
- Hosted on Vercel. Pushing to `main` on GitHub deploys to production.

No physics engine. No backend. No login. No router library: the two pages are handled by a few lines in `src/ui/route.ts`.

When adding a library or upgrading, check its current docs before using its API. Do not rely on remembered API shapes.

## 3. The world

One house on an 18 by 13 tile grid, viewed from an angled orthographic camera (about 39 degrees of tilt). The visitor can rotate the camera in 90 degree steps and zoom between 0.5x and 2.2x. The camera looks at the room the character is in, or heading to, and glides when that changes.

Walls are cut away: inner walls and the two outer walls nearest the camera are low stubs, and the two far outer walls stand at full height. They swap when the camera rotates.

Movement is on the tile grid with A* pathfinding in eight directions, at four tiles a second. Furniture blocks whole tiles. Walls sit on the lines between tiles, and the gaps in them are the doorways. Diagonal steps are only allowed when both ways round the corner are open.

| Room | What it stands for | Clickable objects (entry) |
|---|---|---|
| Hallway (spawn) | Intro | Welcome mat (who I am), coat rack (contact links) |
| Workshop | Projects | RC car (Rescue Scout), car on a ramp (ModDIY), two robots at a table (Haggle), card table (Tilt), mainframe cabinet (IBM Z Datathon), tyre stack (cars) |
| Study | AI, automation and markets | Desk PC (Claude Code agent workflows), wall screen with a bar chart (Pre-market Briefing Bot), two-monitor trading desk (trading and markets) |
| Office | Work | Laptop with a site mockup (Lumara), headset (Sky), whiteboard (Future Flow Tuition) |
| Living room | Education and skills | Bookshelf (education), trophy cabinet (hackathons), toolbox (skills) |

That is 17 clickable objects, plus a sofa that is not clickable. The first plan had 14 and asked whether trading and cars should get their own; both now do, and the IBM Z Datathon was added from the CV.

The hallway sits in the middle of the bottom row, between the living room and the office. The workshop and study are along the top. Six two-tile doorways join the rooms, and a gap in the hallway's outer wall stands for the front door.

Every object is a low-poly model made of boxes and cylinders in flat colours. Each model is a list of parts drawn as one to three instanced meshes. Swapping a model changes no logic: clicks are taken by an invisible hit box sized from the object's footprint.

### Look

The "Dusk" look: dark navy background, muted floors in a different colour per room, bright furniture in one accent colour per room, and a rounded figure in a yellow jumper. All colours are in `src/world/theme.ts`. A lighter "Warm paper" look with a blocky figure was tried at M3 and dropped.

### Look of the pages and controls

The controls, labels and panels are styled as blocks: square corners, a dark edge and a hard drop shadow that flattens when pressed, so they match the objects in the house. Each room has one colour (its furniture colour), which marks that room's button, the edge of its panels and its headings. The Quick view is set like a printed document: warm paper, dark ink, a serif for reading, plain underlined links, thin rules, no cards. Its menu is a plan of the house drawn from `layout.ts` (a room jumps to its section, an object to its entry), and each entry shows a picture of its object from the house. Those pictures are in `public/objects/` and are retaken with `npm run shots` after a model changes. Headings and buttons use Bricolage Grotesque, bundled with the site. The first version used rounded cards and orange pill buttons everywhere and was replaced because it looked like every AI-built site.

### Movement in the house

Objects move a little so the house does not look frozen: the RC car creeps and turns, the car lift rises and falls, the two robots take turns to talk, the mainframe lights and the screens in the study change, and the character's arms and legs swing as it walks. A model moves by passing an `animate` function to `Parts`. All of it is skipped for visitors who ask for less motion.

### Interaction

1. Hover or focus an object: a bright frame on the floor round it, plus a small floating label. On phones, which have no hover, labels show for every object in the current room.
2. Click or tap it: the character takes the shortest route to a free tile beside it, turns to face it, and a panel opens.
3. The panel shows: title, subtitle, one-line summary, any pictures or videos, bullets, tech tags, links. Close with X, Escape or tapping outside. On narrow screens it is a bottom sheet.
4. Click the floor: the character walks there. A ring marks the destination. Taps on furniture, or on a tile that cannot be reached, do nothing.

Each object has a small spinning marker above it until it has been visited.

The first plan called for an outline on hover. The floor frame replaced it because a box outline does not fit shaped models.

### UI around the canvas

- Top left: name and one-line tagline.
- Top right: "Quick view" button, "CV" download button, and the "Visited 3 of 17" counter. No other game mechanics.
- Bottom: a row of room buttons that move the camera and character to that room.
- Bottom right: rotate and zoom buttons. Pinch and mouse wheel also zoom; `Q`/`E` rotate and `+`/`-` zoom on a keyboard.

On first load the camera starts pulled back and turned, then settles on the hallway in about two seconds.

## 4. Content

`src/content/portfolio.ts` exports typed data. Every object in the world reads from it by `id`. The Quick view page renders the same data as a normal scrolling page, grouped under the headings in `SECTIONS`.

```ts
type Media =
  | { kind: 'image'; src: string; alt: string; caption?: string }
  | { kind: 'video'; src: string; poster?: string; caption?: string }
  | { kind: 'youtube'; id: string; title: string; caption?: string };

type Entry = {
  id: string;
  room: 'hallway' | 'workshop' | 'study' | 'office' | 'living';
  title: string;
  subtitle?: string;   // role, event or date
  summary: string;     // one line
  bullets: string[];
  tags: string[];
  links: { label: string; href: string }[];
  media?: Media[];     // pictures, diagrams and videos, shown in order
  sections?: { heading: string; points: string[] }[];  // longer detail
};
```

`media` was added after the first plan so each entry can show what the thing actually is. Files go in `public/media/`.

`sections` holds the longer detail under headings such as "How it works", "My part" and "Results". The panel shows it in full; the Quick view keeps it folded under "More detail" so the page stays quick to scan. The same file also exports `SITE` (tagline, pitch, welcome text, and an optional `lookingFor` line) and `HIGHLIGHTS` (the at-a-glance facts).

The entries, by room:

- **Hallway:** `intro`, `contact`
- **Workshop:** `moddiy`, `haggle`, `rescue-scout`, `tilt`, `ibm-z`, `cars`
- **Study:** `claude-workflows`, `briefing-bot`, `trading`
- **Office:** `lumara`, `sky`, `future-flow`
- **Living room:** `education`, `hackathons`, `skills`

The text came from the first plan, the CVs, what Arij has said, and the READMEs of the GitHub repos. Detail taken from a README is marked with a comment in the content file. The content file is the source of truth for wording; this file does not repeat it.

Media in place so far, all in `public/media/`: the ModDIY launch video, two Haggle screenshots, and two diagrams drawn for this site (Haggle's deal flow and the Briefing Bot's weekday pipeline). Tapping a picture enlarges it.

Anything unconfirmed is marked `// TODO: confirm with Arij` in the content file instead of being invented. See section 9 for the list.

The CV is at `public/cv.pdf`. The CV buttons only appear when that file exists at build time.

## 5. Project structure

```
src/
  content/portfolio.ts      all text
  world/
    layout.ts               rooms, walls, object positions (data, not JSX)
    grid.ts                 tile map, blocked tiles, A* pathfinding
    World.tsx               canvas, lights, scene
    CameraRig.tsx           camera rotation, zoom, room follow, intro move
    Room.tsx                floors and cut-away walls
    Character.tsx           the walking figure
    Interactable.tsx        hit box, highlight, label, marker, click
    input.ts                pinch guard and reduced-motion flag
    theme.ts                colours
    objects/                models: Parts.tsx (the instanced-parts helper), one file per room, index.ts (id to model)
  ui/
    Hud.tsx                 name, room buttons, camera buttons, counter
    Panel.tsx               entry panel
    MediaList.tsx           pictures and videos, shared by the panel and Quick view
    QuickView.tsx           plain 2D version
    Sections.tsx            the longer detail of an entry
    Welcome.tsx             once-per-visit card offering the one-page version
    Loading.tsx             loading screen
    ErrorBoundary.tsx       falls back to Quick view if 3D crashes
    route.ts                "/" and "/quick"
  store.ts                  zustand: camera, character position, path, open entry, visited
  prerender.tsx             Quick view and loading screen as HTML strings
  App.tsx
scripts/prerender.mjs       writes that HTML into the built pages
public/                     cv.pdf, og.png, favicon, robots.txt, sitemap.xml, media/
vercel.json                 redirects www to the bare domain
```

World layout stays as data in `layout.ts`. Adding an object means one entry in `portfolio.ts`, one line in `layout.ts`, and one model in `objects/` registered in `objects/index.ts`.

The build runs in two steps: `vite build`, then a second small build of `prerender.tsx` whose output `scripts/prerender.mjs` uses to write the Quick view into `dist/index.html` and `dist/quick/index.html`. This is what makes the content readable without JavaScript.

## 6. Milestones

All six are done and deployed.

**M1. Skeleton.** Vite app, one floor, lighting, the angled camera, rotate and zoom, deployed to Vercel.

**M2. Walking.** Tile grid, blocked tiles, A*. The character walks to a tapped tile and faces the way it moves. Checked by running every start and goal pair on the grid.

**M3. The house.** All five rooms, cut-away walls, doorways, placeholder furniture, room buttons. Two looks were offered; Dusk was chosen.

**M4. Interaction.** Clickable objects, hover highlight and label, walk-to-then-open, panel wired to `portfolio.ts`, visited counter, keyboard route through every object.

**M5. Quick view and fallbacks.** The `/quick` page from the same data, CV download, loading screen, a fallback to Quick view when WebGL is missing or 3D crashes, and `prefers-reduced-motion` support.

**M6. Polish.** Low-poly models, soft shadows, idle animation, the intro camera move, page title, description, share image, favicon, `robots.txt` and sitemap.

Added after the milestones: media in entries, the CV, the trading, IBM Z Datathon and cars entries with their objects, the custom domain with `www` redirected to it, and the GitHub repo with automatic deploys.

## 7. Quality bar

| Target | Status |
|---|---|
| First load under 3 seconds on a mid-range phone on 4G; 3D bundle lazy-loaded behind the loading screen | The 3D code is a separate chunk, preloaded alongside the page. Lab test on a simulated slow connection: first paint 0.8 s, largest paint 3.2 s for the house and 1.9 s for Quick view. Not measured on a real phone. |
| 50+ fps on a mid-range phone; device pixel ratio capped at 2; instancing for repeated meshes; no per-frame allocations | Pixel ratio cap, instancing and allocation-free frame loops are in place. 60 fps on a desktop. Not measured on a phone, though it has been used on one without complaint. |
| Works by touch, mouse and keyboard; Tab moves between objects, Enter opens, Escape closes | Done. |
| Panels and Quick view are real HTML, readable by screen readers and search engines | Done. Lab accessibility score 100 on both pages. |
| Current Chrome, Safari, Firefox and Edge, on phone and desktop | Only Chrome has been tested. |
| No console errors | None. One deprecation warning comes from inside `@react-three/fiber`. |

With reduced motion on, the camera and walls jump instead of gliding, markers stop spinning, the walking hop and idle animation are off, and the panel does not slide. The character still walks.

## 8. Not in version 1

Character needs or stats, building or furnishing rooms, multiple floors, sound, multiplayer, a CMS, analytics. The code is laid out so needs and a build mode could be added later, but they are not built.

## 9. Decisions made, and what is still open

Decided:

- **Site name and domain:** "Arij Shahzad" at `arijshahzad.tech`.
- **Look:** Dusk palette with the rounded figure.
- **Trading and cars:** both have their own objects.
- **Sky wording:** matches the CV.

Still open:

- **Content TODOs** in `src/content/portfolio.ts`: the `lookingFor` line (roles wanted and availability), specifics for the Claude Code workflows entry, the trading journal bullet, a link for the Briefing Bot, and any hackathon results besides ModDIY's 2nd place.
- **CV:** the published PDF predates ModDIY. A newer CV exists but includes A-level grades, so it is not published yet.
- **Videos** for Rescue Scout, Haggle and Tilt, if any exist.
- **Browser testing** beyond Chrome, Safari on iPhone first.
