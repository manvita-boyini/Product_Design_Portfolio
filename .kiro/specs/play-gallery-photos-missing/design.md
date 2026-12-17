# Play Gallery Photos Missing Bugfix Design

## Overview

The "03 — Play" photography section shows its heading and intro text, but the photo row is empty. The photo files exist in `public/photography/` and the dev and preview servers return them with HTTP 200, so the defect is in how the gallery renders the images. The fix removes lazy loading from the gallery images so each image downloads, gets its natural width, and appears in the row. Everything else about the gallery stays the same.

## Glossary

- **Gallery**: the horizontally scrolling row of photos in `src/components/Play.tsx`, styled by `src/components/Play.css`.
- **Photo list**: `play.photos` in `src/data/play.ts`, an array of `{ file, alt }`.
- **Lazy image**: an `<img>` with `loading="lazy"`, which the browser only fetches once it is near the viewport.
- **Intrinsic size**: an image's natural width and height, known only after the browser downloads it.

## Bug Details

Each gallery image is rendered as `<img loading="lazy">` with CSS `height: 80vh; width: auto`. With `width: auto`, the width depends on the image's intrinsic size. Before the image downloads, there is no intrinsic size, so the width is 0. A zero-width lazy image is never treated as near the viewport, so the browser never downloads it. The image stays at zero width, and the whole row collapses to an empty area.

Bug condition: the photo list is non-empty and the gallery images use `loading="lazy"` with no reserved width.

## Expected Behavior

- The gallery shows all listed photos in a single row that scrolls sideways (requirements 2.1, 2.3).
- Each photo loads regardless of its starting size (requirement 2.2).
- Preserved behavior: vertical photos keep their shape, there are no gaps, the row spans the full screen width, placeholders show when the list is empty, and the section and its Nav link remain (requirements 3.1 to 3.4).

## Hypothesized Root Cause

Lazy loading combined with `width: auto` creates a circular dependency. The browser waits for the image to be near the viewport before loading it, and the image needs to load before it has a width that puts it in the layout. The evidence:

- The files return HTTP 200, which rules out missing files and wrong paths.
- The heading and intro render, which rules out a crash in the component.
- The gallery area is empty rather than showing broken-image icons, which points to zero-size elements rather than failed requests.

## Fix Implementation

```mermaid
flowchart LR
  A[play.ts photo list] --> B[Play.tsx img elements]
  B --> C[Browser requests image]
  C --> D[Image decoded, natural width known]
  D --> E[Gallery row lays out photos]
```

- `src/components/Play.tsx`: remove `loading="lazy"` from the gallery `<img>` and add `decoding="async"`. Props and the photo list format are unchanged.
- `src/components/Play.css`: no change. `.photo` keeps `height: 80vh; width: auto` so vertical photos keep their shape.
- `src/data/play.ts`: no change.

Alternatives considered:

- Store each photo's width and height in `play.ts` and set them on the `<img>`. This keeps lazy loading but adds data to maintain for 21 photos. Not chosen.
- Give every photo a fixed CSS width. This would crop or distort photos of different shapes and break requirement 3.1. Not chosen.

The load cost is acceptable because the photos are resized copies, about 10 MB in total for all 21.

Error handling: an empty list still renders placeholders. A missing file shows a broken image for that photo only, and the rest of the row still renders.

## Testing Strategy

jsdom does not compute layout, so automated tests check the DOM attributes that cause the defect. Layout is confirmed manually in the browser at the final checkpoint.

Fix checking: render `Play` with photos and assert that no gallery `<img>` has `loading="lazy"`. This test fails on the unfixed code.

Preservation checking: for any photo list, assert the photo count, each `src` (`BASE_URL + 'photography/' + file`) and each `alt` are kept, and placeholders render only for an empty list. These tests pass on the unfixed code. An example test checks section id `play`, the "03 — Play" label and the Nav "Play" link.

Tools: `vitest`, `jsdom`, `@testing-library/react` and `fast-check`, with at least 100 iterations per property test.

## Correctness Properties

Property 1: Fault condition. For any non-empty photo list, every gallery `<img>` rendered by `Play` has no `loading="lazy"` attribute.
**Validates: Requirements 2.1, 2.2, 2.3**

Property 2: Preservation. For any photo list, including the empty list, the rendered output keeps the photo count and each photo's `src` and `alt`, and renders placeholders only when the list is empty.
**Validates: Requirements 3.1, 3.2, 3.3**
