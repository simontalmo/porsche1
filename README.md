# Porsche Perspective

An independent Porsche enthusiast concept, originally designed and coded by **Simon Talmo**, redesigned as an editorial experience with a deep racing-green palette, self-hosted typography and a responsive layout.

## The experience

- `index.html`: editorial landing page, original driving film, model selection and heritage timeline.
- `models.html`: all six original model families, category filters, model detail dialogs and a personal saved collection.
- `manufactors.html`: the original Custom URL, now a photographic design studio with live photographic paint and wheel recolouring, an interior material view, five paint moods, two wheel finishes, two interior moods, local saving and shareable palettes.
- `404.html`: a recovery page for the GitHub Pages project path.

Selections are kept in this browser only. Storage and clipboard failures have fallbacks. There are no accounts, analytics, purchases, bookings or remote data collection. The studio recolours masked paint and wheel regions of each original photograph in the browser while preserving the camera, scenery and texture. The Interior view uses one AI-generated concept image to compare Black and Cognac leather; it does not claim a model-specific interior. All colours are illustrative. Exact vehicle configuration continues on Porsche's official website.

## Run locally

Node.js 24 or newer; no third-party runtime dependencies.

```sh
npm ci
npm test
npm run build
npm start
```

Open the local URL printed by the server. `PORT` can override the default port. `npm run build` creates a static `dist/` with only public application assets.

The existing GitHub Pages site is https://simontalmo.github.io/porsche1/. The site publishes from the root of `main`. Source changes use pull requests and automated checks; merging updates the public site. The original project remains available in Git history.

## Accessibility and resilience

Native dialogs support Escape and focus containment, buttons have visible focus states, controls are labelled, motion respects `prefers-reduced-motion`, the film plays only after a user action, and the collection has an official-site link when JavaScript is unavailable. Assets and fonts are self-hosted.

Read [ASSETS.md](ASSETS.md) for imagery and font attribution. Porsche names and marks belong to their respective owners. This project is not affiliated with Porsche AG.
