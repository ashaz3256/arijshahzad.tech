# arijshahzad.tech

My portfolio as a small 3D house you can walk around. Tap the floor to move, tap an object to read about a project, job or skill.

**Live:** [arijshahzad.tech](https://arijshahzad.tech) · **Plain 2D version:** [arijshahzad.tech/quick](https://arijshahzad.tech/quick)

![The house, seen from above](public/og.png)

## What it does

- A five-room house viewed from an angled camera that rotates in quarter turns and zooms.
- A character that walks on a tile grid using A* pathfinding, round furniture and through doorways.
- 17 clickable objects. Each one walks the character over and opens a panel with text, tags, links, and sometimes a video or diagram.
- A Quick view page with the same content as a normal scrolling page, for anyone in a hurry.
- Works by touch, mouse and keyboard (Tab moves between objects, Enter opens, Escape closes).
- Falls back to the Quick view when the browser has no WebGL or JavaScript is off, and cuts animation when the device asks for reduced motion.

## Stack

Vite, React and TypeScript, with three.js through `@react-three/fiber`. State is in `zustand`, styling is plain CSS modules, and it is hosted on Vercel. There is no backend.

## Run it locally

You need Node 22 or newer.

```bash
npm install
npm run dev      # development server
npm run build    # production build into dist/
npm run preview  # serve the production build
npm run lint
```

Add `?no3d` to the address to see the fallback used when 3D is unavailable.

## Changing the content

All the text is in [`src/content/portfolio.ts`](src/content/portfolio.ts). Edit an entry there and both the house panels and the Quick view update. Nothing in the 3D code needs to change.

An entry can carry longer detail in `sections`, each a heading with a list of points. `SITE` holds the tagline, the pitch and an optional `lookingFor` line, and `HIGHLIGHTS` holds the facts shown at the top of the Quick view.

To show a picture, diagram or video in an entry, put the file in `public/media/` and add it to that entry:

```ts
media: [
  { kind: 'image', src: '/media/diagram.svg', alt: 'What the diagram shows.' },
  { kind: 'video', src: '/media/demo.mp4', poster: '/media/demo.jpg' },
  { kind: 'youtube', id: 'VIDEO_ID', title: 'Demo' },
],
```

The CV buttons appear when a file exists at `public/cv.pdf`.

## Adding an object

1. Add an entry to `src/content/portfolio.ts`.
2. Add a line to `FURNITURE` in `src/world/layout.ts` with its room, tile position, size, and the entry's id.
3. Add a model to the matching file in `src/world/objects/` and register it in `src/world/objects/index.ts`.

A model is a list of boxes and cylinders, each with a position, size and colour. Without a model, the object shows as a plain box.

## How the code is laid out

```
src/
  content/portfolio.ts   all the text
  world/
    layout.ts            rooms, walls and object positions, as data
    grid.ts              tile map and A* pathfinding
    World.tsx            canvas, lights, scene
    CameraRig.tsx        camera rotation, zoom and intro move
    Room.tsx             floors and cut-away walls
    Character.tsx        the walking figure
    Interactable.tsx     hit box, highlight, label and marker for an object
    objects/             the low-poly models, one file per room
    theme.ts             colours
  ui/
    Hud.tsx              name, room buttons, camera buttons, counter
    Panel.tsx            the entry panel
    QuickView.tsx        the plain 2D page
    Loading.tsx          loading screen
  store.ts               character position, path, open entry, visited
scripts/prerender.mjs    writes the Quick view into the built HTML
```

The build has an extra step: after `vite build`, `scripts/prerender.mjs` writes the Quick view into `dist/index.html` and `dist/quick/index.html` as real HTML, so the content is readable before any JavaScript runs.

## Deploying

Pushing to `main` deploys to production on Vercel. Pushing any other branch builds a preview.

## Background

[`PORTFOLIO_3D_PLAN.md`](PORTFOLIO_3D_PLAN.md) started as the build plan and is kept up to date as a record of what was built, the decisions made, and what is still open.

## Object pictures

The Quick view shows a small picture of each object from the house. They are in `public/objects/`, one per entry. After changing a model, retake them with `npm run shots` (needs Google Chrome). `tools/shot.html` draws one object; `scripts/shots.ts` opens it once per object and saves what it sends back.

## CV

The CV is a page at `/cv` (`public/cv/index.html`) with a button to download `public/cv.pdf`. The PDF is that page printed, so edit the page and then run `npm run cv` (needs Google Chrome) to remake the PDF. Check it still fits one A4 sheet.
