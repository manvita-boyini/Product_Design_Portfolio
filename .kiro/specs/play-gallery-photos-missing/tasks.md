# Implementation Plan

## Overview

Fix the empty Play gallery by removing lazy loading from the gallery images. The tasks first prove the defect and record current behavior with tests, then apply the fix and re-run all checks.

## Tasks

- [ ] 1. Set up the test tooling
  - Add `vitest`, `jsdom`, `@testing-library/react` and `fast-check` as dev dependencies
  - Add a `test` script (`vitest --run`) to `package.json` and configure the jsdom environment in `vite.config.ts`
  - _Requirements: 2.1_

- [ ] 2. Write the exploration test (fails on unfixed code)
  - [ ] 2.1 Write the fault condition property test
    - **Property 1: Fault condition**: for any non-empty photo list, no gallery `<img>` has `loading="lazy"`
    - Run on unfixed code and record the counterexample (`loading="lazy"` present)
    - _Requirements: 1.1, 1.2, 2.1, 2.2_

- [ ] 3. Write preservation tests (pass on unfixed code)
  - [ ] 3.1 Write the preservation property test
    - **Property 2: Preservation**: for any photo list, the photo count, `src` and `alt` are kept, and placeholders render only for an empty list
    - _Requirements: 3.1, 3.2, 3.3_
  - [ ] 3.2 Write the example test for section placement
    - Assert section id `play`, the "03 — Play" label and the Nav "Play" link
    - _Requirements: 3.4_

- [ ] 4. Fix the gallery
  - [x] 4.1 Remove `loading="lazy"` and add `decoding="async"` on gallery images in `src/components/Play.tsx`
    - _Requirements: 1.1, 1.2, 1.3, 2.1, 2.2, 2.3_
  - [ ] 4.2 Re-run the exploration test and confirm it now passes
    - _Requirements: 2.1, 2.2_
  - [ ] 4.3 Re-run the preservation tests and confirm they still pass
    - _Requirements: 3.1, 3.2, 3.3, 3.4_

- [ ] 5. Checkpoint: regression and integration check
  - Run `npm run test` and `npm run build`
  - Hard refresh the dev server and confirm the photos show and scroll sideways
  - _Requirements: 2.1, 2.3, 3.2_

## Notes

- jsdom does not compute layout, so the visual result is confirmed manually in task 5.
- The photos in `public/photography/` are resized copies. The originals in `src/assets/images` are not used by the site.
