# 3D Portfolio World: build plan

Plan for Claude Code. Read the whole file before writing any code. Build milestone by milestone, stop at the end of each one and show me the result.

## 1. What we are building

Arij Shahzad's portfolio as a small 3D house you look into from above, life-sim style. A little character stands in the house. The visitor clicks or taps the floor to walk the character around, and clicks objects to open a panel about a project, job or skill.

It has to work for a recruiter who gives it 30 seconds on a phone. So:

- The 3D world is the main experience.
- A plain 2D "Quick view" page with the same content is always one tap away.
- Nothing important is hidden behind exploring.

### Rules

- Original look only. Life-sim *style* is fine. Do not copy any existing game's characters, icons, UI, fonts, names or sounds.
- No home address or phone number anywhere on the site.
- All text content lives in one data file, so I can edit it without touching 3D code.

## 2. Stack

- Vite + React + TypeScript
- three.js through `@react-three/fiber` and `@react-three/drei`
- `zustand` for state
- Plain CSS modules for the UI (no UI framework)
- Deploy on Vercel

Install the latest stable versions and check the current docs for each library before using its API. Do not rely on remembered API shapes.

No physics engine. No backend. No login.

## 3. The world

One house, cut-away walls, viewed from an angled camera (about 45 degrees, orthographic or low-FOV perspective). The visitor can rotate the camera in 90 degree steps and zoom a little.

Movement is on a tile grid with A* pathfinding. Furniture tiles are blocked.

| Room | What it stands for | Clickable objects |
|---|---|---|
| Hallway (spawn) | Intro | Welcome mat (who I am), coat rack (contact links) |
| Workshop / garage | Projects | RC car (Rescue Scout), car on a ramp (ModDIY), two robots at a table (Haggle), card table (Tilt) |
| Study | AI and automation | Desk PC (Claude Code agent workflows), wall screen with charts (Pre-market Briefing Bot) |
| Office | Work | Laptop with site mockups (Lumara), headset (Sky Rescue Support), whiteboard (Future Flow Tuition) |
| Living room | Education and skills | Bookshelf (University of Manchester, A-levels), trophy shelf (hackathon results), toolbox (skills) |

Build every object from simple low-poly primitives first (boxes, cylinders, rounded shapes, flat colours). Swapping in real models comes later and must not change any logic.

### Interaction

1. Hover or focus an object: outline plus a small floating label.
2. Click or tap it: the character walks to the tile next to it, turns to face it, and a panel slides in.
3. Panel shows: title, one-line summary, 2 to 4 bullets, tech tags, links. Close with X, Escape or tapping outside.
4. Click the floor: the character walks there.

### UI around the canvas

- Top left: name and one-line tagline.
- Top right: "Quick view" button and CV download button.
- Bottom: a row of room buttons that move the camera and character to that room.
- A "visited 3 of 12" counter. No other game mechanics in version 1.

## 4. Content

Create `src/content/portfolio.ts` exporting typed data. Every object in the world reads from it by `id`. The Quick view page renders the same data as a normal scrolling page.

```ts
type Entry = {
  id: string;
  room: 'hallway' | 'workshop' | 'study' | 'office' | 'living';
  title: string;
  subtitle?: string;   // role, event or date
  summary: string;     // one line
  bullets: string[];
  tags: string[];
  links: { label: string; href: string }[];
};
```

Seed it with the entries below. Mark anything you are unsure of with `// TODO: confirm with Arij` instead of inventing detail.

**Intro**
- Arij Shahzad. Computer Science and Mathematics student at the University of Manchester (2025 to 2029). Co-founder of Lumara, a software agency.
- Contact: marijshahzad567@gmail.com, linkedin.com/in/arij-shahzad-b6bbb5283, github.com/ashaz3256

**Projects**
- ModDIY. 2nd place, Accelerate ME Hackathon, Manchester, Dec 2026. Team of three. AI assistant for car owners: Buy (trust check on used-car listings), Fix (fault diagnosis and repair help), Mod (modification planning). Did the pitch and the write-up. `// TODO: stack, link`
- Haggle. PayPal AI Hackathon, Nov 2026. Two AI agents negotiate a deal for a buyer and seller inside limits each person sets. Both people approve before PayPal settles. `// TODO: confirm submitted, link`
- Rescue Scout. Nebius x NVIDIA Global AI Hackathon, Oct 2026. Team of four. RC car that finds a target in a room it has never seen, using one camera and a vision model. Led the navigation software. Python, Flask, OpenCV, ESP32. Link: devpost.com/software/rescue-scout
- Tilt. OxHack 26, University of Oxford, Oct 2026. Party game where AI players judge whether you are lying. Built the data science, including a per-player Bayesian model.
- Pre-market Briefing Bot. 2026. Python bot that pulls market data, summarises it with the Anthropic API and posts to Telegram every weekday, on a GitHub Actions schedule.
- Claude Code agent workflows. 2026. Reusable delegation setup for Roblox game development: one model plans, others build. `// TODO: confirm wording`

**Work**
- Lumara, co-founder. Client sites from first demo to live. Clients include a UK handmade mattress brand, a luxury jewellery brand and a short-stay rental business. Built the Lumara Web Dev Academy course site.
- Sky, Customer Service Advisor. General support from Jul 2024, Rescue Support from Aug 2026. Handles escalated cases where customers have called three or four times without a fix.
- Future Flow Tuition, co-founder and tutor, since Sep 2025. GCSE and A-level maths and physics.

**Education**
- University of Manchester, BSc Computer Science and Mathematics with Integrated Foundation Year. Foundation Year average 74% (First-class equivalent).
- Dixons Sixth Form, 2020 to 2022. A-levels: Mathematics, Chemistry, Physics.

**Skills**
- Python, JavaScript, PHP, HTML/CSS, Git, GitHub Actions, Vercel, Flask, OpenCV, Anthropic API, Claude Code.

Put the CV PDF at `public/cv.pdf`. I will supply the file.

## 5. Project structure

```
src/
  content/portfolio.ts      all text
  world/
    grid.ts                 tile map, blocked tiles, A* pathfinding
    layout.ts               rooms, walls, object positions (data, not JSX)
    World.tsx               canvas, lights, camera rig
    Room.tsx                floor and cut-away walls
    Character.tsx           the walking figure
    Interactable.tsx        hover, outline, label, click
    objects/                one small component per object
  ui/
    Panel.tsx               entry panel
    Hud.tsx                 name, room buttons, counter
    QuickView.tsx           plain 2D version
  store.ts                  zustand: character position, path, open entry, visited
  App.tsx
```

Keep world layout as data in `layout.ts`. Adding an object should mean one entry in `portfolio.ts`, one in `layout.ts`, and one small mesh component.

## 6. Milestones

Stop after each one.

**M1. Skeleton.** Vite app running. Canvas with one floor, lighting, the angled camera, rotate and zoom. Deployed to Vercel.
Done when: the page loads on a phone and the camera controls work by touch.

**M2. Walking.** Tile grid, blocked tiles, A*. Click or tap the floor and the character walks there smoothly and faces the way it moves.
Done when: the character never walks through a wall or furniture, and unreachable taps do nothing.

**M3. The house.** All five rooms, cut-away walls, doorways, placeholder furniture, room buttons.
Done when: every room is reachable on foot and by its button.

**M4. Interaction.** Interactable objects, hover outline and label, walk-to-then-open, panel wired to `portfolio.ts`, visited counter.
Done when: all 12 or so entries open from the world with correct content.

**M5. Quick view and fallbacks.** 2D page from the same data, CV download, a loading screen, a WebGL-not-supported fallback that shows Quick view, and `prefers-reduced-motion` support.
Done when: the site is fully usable with 3D switched off.

**M6. Polish.** Better object models, soft shadows, idle animation, a short intro camera move, page title, description and a share image.
Done when: the checks in section 7 pass.

## 7. Quality bar

- First load under 3 seconds on a mid-range phone on 4G. Lazy-load the 3D bundle behind the loading screen.
- 50+ fps on a mid-range phone. Cap device pixel ratio at 2. Use instancing for repeated meshes. No per-frame allocations in the render loop.
- Works by touch, mouse and keyboard. Tab moves between objects, Enter opens, Escape closes.
- Panels and Quick view are real HTML, so the text is readable by screen readers and search engines.
- Works in current Chrome, Safari, Firefox and Edge, on phone and desktop.
- No console errors.

## 8. Not in version 1

Character needs or stats, building or furnishing rooms, multiple floors, sound, multiplayer, a CMS, analytics. Design the code so needs and a build mode could be added later, but do not build them.

## 9. Ask me before you decide

- The site name and domain.
- Colour palette and the character's look. Propose two options with screenshots at M3.
- Whether trading and cars get their own objects.
- Any `// TODO` in the content.
