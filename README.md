# Deskavo-GrowthOS

The AI marketing system for Deskavo and Pulse Tech AI. So far this repo holds its landing page only: there is no
server, and the form checks its fields but sends nothing.

React, Vite and Tailwind CSS v4, JavaScript only.

```
npm install
npm run dev       # http://localhost:5173
npm run lint
npm test
npm run build     # finished page in dist/, its text already in the HTML
```

- `src/site.js`: product name (temporary), company and search description
- `src/index.css`: colours, fonts and movement
- `src/components/stops.jsx`, `drafts.js`: what the moving picture and its draft card show

## Before going live

- Connect the form (`src/components/AccessForm.jsx`)
- Decide the product name
- Add privacy and terms pages
- Remove `noindex` from `index.html`
