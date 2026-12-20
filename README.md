# Public Intelligence landing page

Static landing page for [Public Intelligence](https://github.com/ContinuityStudio/Public-Intelligence), built with Astro.

The page is a 12-page fact sheet for funders and partners, made of real HTML pages (A4 landscape). It tells the search-first story: the problem, the product (start with a question, get the evidence), how the connected layer works, trust, the Cape Town pilot, what already runs, who it serves, the roadmap and what funding builds. It is shown three ways:

| View | When | How |
|---|---|---|
| Flipbook | Screens at least 900px wide and 560px tall | Two-page spreads with page-curl turning ([page-flip](https://github.com/Nodlik/StPageFlip), MIT) on a plain background. Tools top right: zoom, full screen, page sound (made in the browser, no audio file), save as PDF. Corner arrows, arrow keys and a progress bar. |
| Small screen notice | Windows under 900px wide or 560px tall (phones, tablets, small windows) | Shows "We are better on bigger screens". The site is built for laptops and desktops only. |
| PDF view | `?view=pdf` | Pages stacked like a PDF viewer, with a page counter |
| Print | "Save as PDF" button | One page per A4 landscape sheet |

The site opens on a shelf (`/`) with both books closed: the sketch diary on the left, the fact sheet on the right. Clicking a cover swings it open and loads that book (`/diary` or `/fact-sheet`). Each book has a Shelf button top left. Old fact sheet links (`/#page-7`, `/?view=pdf`) redirect to `/fact-sheet`.

Force a view with `?view=flip` or `?view=pdf`. Resizing the window across the 900 x 560 limit reloads the page in the right view. Link to a page with `#page-7`.

## Run

Needs Node 22 or later (see `.nvmrc`).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview
```

## Sketch diary

`/diary` is a second book on the same flipbook: a 16-page A5 field notebook that shows how Public
Intelligence works, from a resident's question to verified evidence. Pages have handwritten notes, a dot grid,
taped-in sketches and hand-drawn diagrams. Every fact on it comes from `src/data/content.ts`.

The sketches are Midjourney images. Prompts and how to add them: [docs/diary-sketches.md](docs/diary-sketches.md).

## Where things live

| Path | What |
|---|---|
| `src/pages/index.astro` | The shelf (`/`): both closed books, click one to open it |
| `src/pages/fact-sheet.astro` | The fact sheet (`/fact-sheet`): all its pages and page styles |
| `src/components/covers/` | Both book covers, shared by the shelf and the books |
| `src/pages/diary.astro` | The sketch diary (`/diary`): all its pages and page styles |
| `src/layouts/Book.astro` | Shared book shell: flipbook, tools, PDF view, small-screen notice, print |
| `src/scripts/flipbook.ts` | Shared flipbook behaviour: page turns, sound, zoom, magnifier |
| `src/components/Page.astro` | One A4 landscape fact sheet page with its page number |
| `src/components/DiaryPage.astro` | One A5 portrait diary page |
| `src/components/Sketch.astro` | A diary sketch, or a placeholder until the image exists |
| `src/styles/diary.css` | Diary paper, handwriting, tape, sticky notes, stamps |
| `src/assets/sketches/` | Diary sketches, named by id (see `docs/diary-sketches.md`) |
| `docs/diary-sketches.md` | Midjourney prompts for every diary sketch |
| `src/data/content.ts` | All copy and every number, each with its source |
| `src/styles/global.css` | Colours, type, panels, proof pills, tiles |
| `src/components/WardMap.astro` | Cape Town ward outline map |
| `src/assets/photos/` | Photos used on the page (optimised to WebP at build) |
| `data/` | City of Cape Town 2026 ward boundaries and their fetch manifest |
| `scripts/build-map.mjs` | Turns the ward GeoJSON into `src/data/ward-map.json` |

## Editing pages

Inside a page, size everything in `em`. One `em` is a fixed share of the page width (see `.pg` in
`global.css`), so a page looks the same in the flipbook, the PDF view and print. Text that does not fit is
cut off at the page edge, so check the page after editing copy. Keep the page count even.

## Rules for content

- Every number on the page lives in `src/data/content.ts` with a `source`. Do not add one without it.
- Only list partners who have agreed to be named.
- The exploded result page on page 5 (`src/components/ExplodedView.astro`) is an illustration, not real findings. The back-cover legal text says so; keep that line until real results exist.
- The ward map is outline only. Do not colour wards by data until that measure has passed its release gates.

## Look

A printed field notebook, not a tech product.

- Paper: unbleached `--paper` (#f3eee4) with a grain and fibre texture over every page (`.page::after`).
- Ink: charcoal `--ink` and `--deep`. One accent, oxide red `--accent`, used sparingly. Ochre only on dark pages.
- Type: Libre Caslon Display for big headings and numbers, Libre Caslon Text for small headings and italics, TeX Gyre Pagella (a free Palatino clone, self-hosted in `public/fonts/pagella` under the GUST Font License) for body text, Courier Prime for labels and sources. Source Sans 3 only inside the product illustration.
- Square corners (0.25em at most), hairline rules, no glows or soft drop shadows.
- Photos: black and white with a slight warm tone (`.photo-grey`).
- Magnifier (flipbook, mouse only): a round lens shows the text under the pointer at 2x. It holds a copy of the page laid out at twice the width, so text stays sharp. Hidden over photos, during page turns and in zoom mode. Toggle in the tool box; the choice is saved in `localStorage` (`pi-lens`).

## Ward map

The boundaries come from the City of Cape Town open data portal (layer "Ward", 2026 delimitation, 118 wards),
fetched by the Public Intelligence pipeline on 6 Dec 2026. `npm run map` checks the file's SHA-256 against
the manifest before it builds the map. To refresh: copy a newer raw file and manifest into `data/`, then run
`npm run map`.

Used under the [City of Cape Town open data terms](https://www.capetown.gov.za/General/Terms-of-use-open-data).

## Photos

All photos are AI-generated illustrations (Midjourney), not real people or places. The footer says so.
Replace the people photos with real, consented photography before a public launch.

The two cut-outs (`water-technician-cutout.png`, `data-fellow-cutout.png`) had their backgrounds removed with
`rembg` (model `isnet-general-use`).

| File | Midjourney prompt (short) |
|---|---|
| cape-flats-aerial | top-down drone photograph of a dense Cape Town neighbourhood |
| cape-flats-wide | high altitude aerial looking across the Cape Flats towards Table Mountain |
| communal-tap | older woman filling a yellow plastic water container |
| standpipe | single municipal water standpipe with a worn brass tap |
| burst-pipe | water gushing from a burst underground pipe |
| water-meter | macro photograph of an old municipal water meter |
| water-technician | South African municipal water technician in work overalls |
| data-fellow | young South African woman data researcher in a hoodie |
| field-researcher | South African community field researcher in a cap |
| journalist | South African journalist in a denim jacket |
| ward-meeting | community meeting in a small South African community hall |
| hands-on-map | overhead close-up of several hands on a large printed map |
| library-session | young people working on laptops at long tables |
| server | small home-built server and network switch |
| report-mockup | printed A4 report standing upright at an angle |
| citizen | woman outside her home in a Cape Town township, holding a phone (page 15) |
| councillor | ward councillor holding printed charts in a community hall (page 15) |
| asking-question | close-up of hands holding a phone beside a water container (not used) |
| youth-verification | three data fellows and a mentor checking sources at a laptop (page 19) |
| reservoir, flat-lay, standpipe, burst-pipe, water-meter, data-fellow, report-mockup, ward-meeting, hands-on-map | not used in the current version |
