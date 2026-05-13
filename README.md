# Audience Intelligence Dashboard — Reference Implementation

A small but complete reference for a multi-study dashboard built on React 18 + Vite. Inline styles reference a single source of truth in `src/theme/theme.js`. Study data lives in flat CSVs under `studies/` and is compiled into a JS module at build time by a Node script.

This repo demonstrates the patterns I'd apply to a polish-and-refactor pass on an existing dashboard:

- **One theme object, no framework.** Every color, spacing value, radius, and shadow is a token. JSX consumes tokens — never raw hex or px values.
- **CSV-per-page-per-study.** A non-developer can update study data by editing flat tables. No code is touched.
- **Thin build step.** `npm run build:data` reads the CSVs and emits `src/data/studyData.generated.js`. The dashboard imports that file directly. No backend, no runtime parsing.

## Repo layout

```
audience-dashboard-sample/
├── studies/
│   ├── study-001/
│   │   ├── config.json        # study-level metadata
│   │   ├── overview.csv       # data for the Overview page
│   │   ├── segments.csv       # data for the Segments page
│   │   └── reach.csv          # data for the Reach page
│   └── study-002/
│       └── ...same shape
├── scripts/
│   └── buildData.mjs          # CSV → studyData.generated.js
├── src/
│   ├── theme/
│   │   └── theme.js           # single source of truth
│   ├── data/
│   │   └── studyData.generated.js   # do not edit by hand
│   ├── components/
│   │   ├── Card.jsx
│   │   ├── DataTable.jsx
│   │   ├── PageHeader.jsx
│   │   └── StudyPicker.jsx
│   ├── pages/
│   │   ├── Overview.jsx
│   │   ├── Segments.jsx
│   │   └── Reach.jsx
│   └── App.jsx
├── package.json
└── README.md
```

## Adding a new study

1. Create a new folder under `studies/`, e.g. `studies/study-003/`.
2. Add a `config.json`:
   ```json
   {
     "id": "study-003",
     "name": "Q4 Streaming Audience",
     "client": "Example Client",
     "fielded": "2026-Q4"
   }
   ```
3. Add one CSV per page: `overview.csv`, `segments.csv`, `reach.csv`. Column schemas are documented at the top of each example CSV in `studies/study-001/`.
4. Run `npm run build:data`.
5. Run `npm run dev` to verify the new study appears in the study picker.

That's it. No JSX touched, no theme touched, no converter touched.

## Updating data for an existing study

Edit the relevant CSV in `studies/<study-id>/`, run `npm run build:data`, commit, push. Vercel rebuilds automatically.

## CSV schemas

Each CSV's first row is headers. Columns map 1:1 to fields the dashboard expects. The build script validates required columns and fails loudly with a readable error if anything is missing — so editing the CSVs is safe.

See `studies/study-001/*.csv` for working examples with comments.

## Theme tokens

`src/theme/theme.js` exports a single `theme` object with `dark` and `light` palettes plus shared `space`, `radius`, `shadow`, `font`, and `breakpoint` scales. Components consume tokens via a `useTheme()` hook (just a thin context wrapper) so toggling palette is a single state change.

No hardcoded colors, no magic numbers in JSX. If a value isn't in the theme, it gets added to the theme.

## Scripts

```
npm run dev          # start Vite dev server
npm run build        # build:data + vite build
npm run build:data   # regenerate studyData.generated.js from CSVs
npm run preview      # preview production build
```

## Stack

- React 18, Vite 5
- No component library, no CSS framework, no state library
- Inline styles + theme tokens
- Node script (`papaparse`) for CSV → JS conversion
- Deployed via GitHub → Vercel
