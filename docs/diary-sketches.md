# Sketch diary: Midjourney prompts

The field-notes diary (`/diary`) has 12 sketch slots. Until a sketch exists, its slot shows a
pencilled placeholder with the sketch id.

## How to add a sketch

1. Run the prompt below in Midjourney. Upscale the best result.
2. Put the raw export in `assets/new-2/` (ignored by git), keeping Midjourney's file name.
3. Run `python3 scripts/prepare-sketches.py`. It finds each export by the start of its prompt, crops it to
   the drawing, turns its paper white and writes `src/assets/sketches/<id>.png`. If an export has a table,
   shadow or hand at its edge, tighten that sketch's crop box in the script and run it again.
4. If a crop changes a sketch's shape, set the new width / height (printed by the script) as that sketch's
   `ratio` in `src/pages/diary.astro`.

The page blends each sketch into the paper with `multiply`. White in the image becomes the notebook paper, so
keep the background plain white. Drawings on cream or textured paper leave a visible rectangle.

## Keep the set consistent

- Make `s01-question` first. When you have one you like, add its image URL to every other prompt as
  `--sref <url>` (style reference). All 12 then share the same line, wash and paper.
- Keep the same `--stylize` value across the set. If a result is too polished, lower it (try 50). If it is too
  plain, raise it (try 250).
- Midjourney cannot write reliable text. The prompts ask for no text. All labels and notes in the diary are
  real HTML on the page, next to the sketch.
- Use `--v 7`, or the newest version you have. Use the same version for every sketch.
- These are illustrations. Do not ask for real, named people or real, identifiable places beyond the
  general Cape Town setting. The back cover says the sketches are illustrations.

## Shared style

Every prompt below ends with this style text and these parameters. They are already included, so each prompt
can be copied as it is.

```text
loose architect's sketchbook drawing, graphite pencil and black fine-liner ink, light sepia watercolour wash, a few oxide-red accent strokes, visible construction lines and cross-hatching, confident unfinished edges, isolated on plain white paper, generous empty margin, no text
--style raw --stylize 150 --v 7 --no text, letters, words, numbers, signature, watermark, frame, border, notebook, spiral binding, color photo, 3d render
```

## The prompts

### s01-question · page 3 · slot 4:5

A resident at a communal tap, wondering.

```text
a South African woman filling a yellow plastic water container at a communal standpipe in a Cape Town township, pausing and looking up thoughtfully, corrugated iron homes suggested in a few lines behind her, loose architect's sketchbook drawing, graphite pencil and black fine-liner ink, light sepia watercolour wash, a few oxide-red accent strokes, visible construction lines and cross-hatching, confident unfinished edges, isolated on plain white paper, generous empty margin, no text --ar 4:5 --style raw --stylize 150 --v 7 --no text, letters, words, numbers, signature, watermark, frame, border, notebook, spiral binding, color photo, 3d render
```

### s02-unpack · page 4 · slot 3:2

A magnifier over a street map.

```text
a magnifying glass resting on a hand-drawn street map of a dense neighbourhood, three dotted circles marking areas on the map, a small blank calendar page beside it, seen from slightly above, loose architect's sketchbook drawing, graphite pencil and black fine-liner ink, light sepia watercolour wash, a few oxide-red accent strokes, visible construction lines and cross-hatching, confident unfinished edges, isolated on plain white paper, generous empty margin, no text --ar 3:2 --style raw --stylize 150 --v 7 --no text, letters, words, numbers, signature, watermark, frame, border, notebook, spiral binding, color photo, 3d render
```

### s03-skyline · page 5 · slot 3:1

The Table Mountain skyline, a wide strip above the ward map.

```text
wide panoramic view of Table Mountain and the Cape Town city bowl seen from across the bay, quick horizontal line work, small buildings and cranes at the foot of the mountain, a low cloud on the flat top, loose architect's sketchbook drawing, graphite pencil and black fine-liner ink, light sepia watercolour wash, a few oxide-red accent strokes, visible construction lines and cross-hatching, confident unfinished edges, isolated on plain white paper, generous empty margin, no text --ar 3:1 --style raw --stylize 150 --v 7 --no text, letters, words, numbers, signature, watermark, frame, border, notebook, spiral binding, color photo, 3d render
```

### s04-collect · page 6 · slot 4:3

Public records flowing into one archive box.

```text
an architect's process diagram in isometric view: a municipal government building, a folded map and loose sheets of paper on the left, flowing along curved arrows into a single plain archive box on the right, loose architect's sketchbook drawing, graphite pencil and black fine-liner ink, light sepia watercolour wash, a few oxide-red accent strokes, visible construction lines and cross-hatching, confident unfinished edges, isolated on plain white paper, generous empty margin, no text --ar 4:3 --style raw --stylize 150 --v 7 --no text, letters, words, numbers, signature, watermark, frame, border, notebook, spiral binding, color photo, 3d render
```

### s05-fingerprint · page 7 · slot 1:1

A fingerprint over a stack of documents.

```text
a large human fingerprint drawn in fine concentric ink lines over a neat stack of paper documents and a folder, technical illustration, slight top-down angle, loose architect's sketchbook drawing, graphite pencil and black fine-liner ink, light sepia watercolour wash, a few oxide-red accent strokes, visible construction lines and cross-hatching, confident unfinished edges, isolated on plain white paper, generous empty margin, no text --ar 1:1 --style raw --stylize 150 --v 7 --no text, letters, words, numbers, signature, watermark, frame, border, notebook, spiral binding, color photo, 3d render
```

### s06-harmonise · page 8 · slot 4:5

Exploded layers: a map, a grid and a timeline, lined up.

```text
exploded axonometric blueprint drawing of four thin transparent sheets stacked vertically with space between them: a street map, a grid of small squares, a row of bars like a timeline, and a plain base sheet, dotted alignment lines running through the corners of all four layers, loose architect's sketchbook drawing, graphite pencil and black fine-liner ink, light sepia watercolour wash, a few oxide-red accent strokes, visible construction lines and cross-hatching, confident unfinished edges, isolated on plain white paper, generous empty margin, no text --ar 4:5 --style raw --stylize 150 --v 7 --no text, letters, words, numbers, signature, watermark, frame, border, notebook, spiral binding, color photo, 3d render
```

### s07-gates · page 9 · slot 3:2

Five gates along a path.

```text
a narrow footpath running into the distance in one-point perspective, passing through five simple wooden gates in a row, each gate further away than the last, open grassland on both sides, loose architect's sketchbook drawing, graphite pencil and black fine-liner ink, light sepia watercolour wash, a few oxide-red accent strokes, visible construction lines and cross-hatching, confident unfinished edges, isolated on plain white paper, generous empty margin, no text --ar 3:2 --style raw --stylize 150 --v 7 --no text, letters, words, numbers, signature, watermark, frame, border, notebook, spiral binding, color photo, 3d render
```

### s08-ledger · page 10 · slot 2:1

A magnifier over a ledger.

```text
an open accounting ledger seen from above, its columns filled with abstract pencil squiggles rather than letters, a magnifying glass lying over one column, a pencil beside the book, loose architect's sketchbook drawing, graphite pencil and black fine-liner ink, light sepia watercolour wash, a few oxide-red accent strokes, visible construction lines and cross-hatching, confident unfinished edges, isolated on plain white paper, generous empty margin, no text --ar 2:1 --style raw --stylize 150 --v 7 --no text, letters, words, numbers, signature, watermark, frame, border, notebook, spiral binding, color photo, 3d render
```

### s09-review · page 11 · slot 3:2

Two people checking documents.

```text
two people seated at a wooden table comparing printed documents and an open laptop, one pointing at a page, the other taking notes, quick gestural figure drawing, three-quarter view, loose architect's sketchbook drawing, graphite pencil and black fine-liner ink, light sepia watercolour wash, a few oxide-red accent strokes, visible construction lines and cross-hatching, confident unfinished edges, isolated on plain white paper, generous empty margin, no text --ar 3:2 --style raw --stylize 150 --v 7 --no text, letters, words, numbers, signature, watermark, frame, border, notebook, spiral binding, color photo, 3d render
```

### s10-graph · page 12 · slot 4:5

A pin board with string between cards.

```text
a cork pin board seen from the front, small blank index cards, a folded street map and a few small photographs pinned to it, all joined by taut strings running between the pins to form a network, loose architect's sketchbook drawing, graphite pencil and black fine-liner ink, light sepia watercolour wash, a few oxide-red accent strokes, visible construction lines and cross-hatching, confident unfinished edges, isolated on plain white paper, generous empty margin, no text --ar 4:5 --style raw --stylize 150 --v 7 --no text, letters, words, numbers, signature, watermark, frame, border, notebook, spiral binding, color photo, 3d render
```

### s11-lenses · page 14 · slot 2:1

Four quick portrait studies, in this order from left to right: resident, journalist, councillor,
researcher. The page prints the four names under the sketch in that order.

```text
a sketchbook study page of four quick head-and-shoulders portrait sketches in a single row, from left to right: an older woman in a headscarf, a journalist with a notebook and a lanyard, a councillor in a blazer, a young researcher with glasses, each a different South African person, loose architect's sketchbook drawing, graphite pencil and black fine-liner ink, light sepia watercolour wash, a few oxide-red accent strokes, visible construction lines and cross-hatching, confident unfinished edges, isolated on plain white paper, generous empty margin, no text --ar 2:1 --style raw --stylize 150 --v 7 --no text, letters, words, numbers, signature, watermark, frame, border, notebook, spiral binding, color photo, 3d render
```

### s12-road · page 15 · slot 3:2

A winding road with four flags: done, now, next, later.

```text
a winding country road receding over rolling hills toward distant mountains, four small triangular flags on poles placed along the road at intervals, the nearest flag shaded in oxide red, loose architect's sketchbook drawing, graphite pencil and black fine-liner ink, light sepia watercolour wash, a few oxide-red accent strokes, visible construction lines and cross-hatching, confident unfinished edges, isolated on plain white paper, generous empty margin, no text --ar 3:2 --style raw --stylize 150 --v 7 --no text, letters, words, numbers, signature, watermark, frame, border, notebook, spiral binding, color photo, 3d render
```
