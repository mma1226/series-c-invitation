# Modal — Series C Invitation

An interactive, blind-embossed invitation microsite. The whole sheet is "paper"
pressed with the event details; moving the cursor rakes light across the surface,
tilts the sheet in 3D, and reveals the embossing.

## Two ways to use this

### 1. Just open it (no build)
Open `index.html` in any modern browser (Chrome, Safari, Firefox).
A self-contained build — HTML + CSS + vanilla JS in one file. No install, no server.
(Fonts load from Google Fonts, so it needs an internet connection to look right.)

### 2. Use the React component
`SeriesCInvitation.jsx` is the React version (default export, hooks only).
Drop it into any React app — e.g. Vite:

    npm create vite@latest my-app -- --template react
    # copy SeriesCInvitation.jsx into src/
    # render <SeriesCInvitation /> in App.jsx
    npm install && npm run dev

## Before going live

- **Logo** — now the official Modal lockup (`modal-logo-mono.svg`), exported from Figma
  and flattened to the paper tone so it presses into the sheet via the `markfilter` emboss.
  `modal-logo.svg` is the full-color green/mint version kept alongside for other uses.
  To change the embossed tone, edit the `fill` in `modal-logo-mono.svg` (currently `#e4e0d6`,
  matching `--text`).
- **RSVP** — front-end only; state resets on reload. Wire the Reply button to a form
  service (Formspree, Tally) or your own endpoint.
- **Details to confirm** — date/time/venue are set to June 25, 2026 · 6:30 PM ·
  Legion of Honor, SF. Edit the plaque lines if anything changes.

## Tweakable knobs
- Background: the `radial-gradient` on `.root`
- Tilt amount: the `*4` / `*4.5` multipliers in the pointermove handler
- Paper / ink tones: the `:root` CSS variables (`--paper`, `--text`, `--ink`, ...)
