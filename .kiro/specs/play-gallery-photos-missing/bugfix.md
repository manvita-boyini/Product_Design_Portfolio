# Bugfix Requirements Document

## Introduction

The "03 — Play" photography section on the portfolio home page shows its heading and intro text, but the photo row below them is empty. The 21 photos in `public/photography/` return HTTP 200 from both the dev server and the preview server, so the files are served correctly. They are not displayed.

## Bug Analysis

### Current Behavior (Defect)

1.1 WHEN the Play section is scrolled into view and the gallery contains photos THEN the system displays an empty area below the intro text and no photo is visible.

1.2 WHEN a gallery photo has not yet loaded and has no reserved width THEN the system lays the photo out with zero width, so it never enters the viewport and the browser never starts loading it.

1.3 WHEN the user scrolls the gallery sideways THEN the system shows no photos to scroll through.

### Expected Behavior (Correct)

2.1 WHEN the Play section is scrolled into view and the gallery contains photos THEN the system SHALL display the photos in a single horizontally scrolling row.

2.2 WHEN a gallery photo has not yet loaded THEN the system SHALL reserve space for it so that it loads and displays without depending on its own size.

2.3 WHEN the user scrolls the gallery sideways THEN the system SHALL move through all photos in `public/photography/` that are listed in the gallery data.

### Unchanged Behavior (Regression Prevention)

3.1 WHEN a photo is vertical THEN the system SHALL CONTINUE TO display it in its original vertical shape without cropping or stretching.

3.2 WHEN photos are displayed THEN the system SHALL CONTINUE TO show them side by side with no gap between them and with the row spanning the full screen width.

3.3 WHEN the gallery contains no photos THEN the system SHALL CONTINUE TO show placeholder boxes.

3.4 WHEN the page is loaded THEN the system SHALL CONTINUE TO show the Play section after Design Philosophy, with a "Play" link in the navigation.
