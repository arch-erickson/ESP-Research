# Wind-Sill PV · ESP Research, Fall 2026

Website behind the QR code on the Wind-Sill PV research poster (City Tech, ESP Research, Fall 2026).
Erickson Cabrera (architecture) and Cindi Sosa (structural engineering).

Live: https://arch-erickson.github.io/ESP-Research/

- `index.html` – the site. **Animation**: a full screen, reel style walkthrough of how we arrived at the design (swipe up for next, down for back, left for Learn more; slides also advance by themselves). **Poster**: the two printed sheets with deep zoom.
- `assets/steps.js` – every step (chapter, title, duration, narration lines, Learn more text and works cited). Edit wording here.
- `assets/app.js` – the player: gestures, buttons, keys, Learn more panel, poster zoom, first visit tutorial, full screen.
- `assets/scenes.js` – method diagram (poster icons, tap for notes) and the thank-you slide.
- `assets/scenes3d.js`, `assets/models/`, `assets/vendor/` – the live 3D animations (three.js) and their model data.
- `assets/stills/`, `assets/img/` – still images, poster sheets and portraits (WebP).
- `generating-facades/` – the earlier "Generating Facades" deck (first concept, October 2026).
- `OUTLINE.md` – the narrative outline.

Static site, no build step. GitHub Pages serves `main` / root.
