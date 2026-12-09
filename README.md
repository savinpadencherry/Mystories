# Mystories

Real mysteries, told as interactive, animated investigations. You don't just read the case, you work it: scrub timelines, search scenes for clues, test theories against the evidence.

## Cases

| Case | Year | Status |
|---|---|---|
| The Keepers of Flannan Isle | 1900 | Ready, 8 chapters |
| Hinterkaifeck | 1922 | Next |

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build in dist/
```

## How it's built

- **Vite + React + TypeScript**, animations with **Motion** (`motion/react`).
- `src/types.ts` defines a `Story` (title, year, place, chapters) and a `Chapter` (a kicker line and a `Scene` component).
- `src/components/` holds shared pieces: `StoryPlayer` (one chapter at a time, progress dots, Back/Next), `TapQuestion` (tap-to-answer check), and `art.tsx` (sea, lighthouse, rock drawings).
- `src/stories/<case>/` holds one case: `index.ts` lists its chapters, `scenes.tsx` holds the chapter screens.
- `src/stories/index.ts` is the library shown on the home screen.

## Add a new case

1. Make `src/stories/<case-id>/` with `scenes.tsx` (one component per chapter) and `index.ts` (the `Story` object).
2. Register it in `src/stories/index.ts` with `status: 'ready'`.
3. Every chapter: one picture, a line or two of text, and one thing to tap or drag. Facts come from sources listed in the last chapter; legend is labelled as legend.
