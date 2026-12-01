# Wind-Sill PV · ESP Research, Fall 2026

Website behind the QR code on the Wind-Sill PV research poster (City Tech, ESP Research, Fall 2026).
Erickson Cabrera (architecture) and Cindi Sosa (structural engineering).

Live: https://arch-erickson.github.io/ESP-Research/

- `index.html` – the site. Tab 1 **Animation**: a 20-step walkthrough of how we arrived at the design; each step is a 10–20 s animation, visitors tap Next. Tab 2 **Poster**: the two printed sheets.
- `assets/steps.js` – every step (chapter, title, duration, timed captions, and the animation drawn into one SVG). Edit captions here.
- `assets/app.js` – the player: Next/Back, swipe, pause on tap, progress bars, step index, full screen, `#7` links to step 7.
- `assets/img/` – drawings exported from the poster and earlier studies (WebP).
- `generating-facades/` – the earlier "Generating Facades" deck (first concept, October 2026).
- `OUTLINE.md` – the narrative outline.

Static site, no build step. GitHub Pages serves `main` / root.
