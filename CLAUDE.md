# Mystories: notes for AI coding tools

- Stack: Vite + React 19 + TypeScript, Motion (`import { motion } from 'motion/react'`). No CSS framework; theme variables live in `src/index.css`.
- A case lives in `src/stories/<id>/` (`index.ts` + `scenes.tsx`) and is registered in `src/stories/index.ts`.
- Chapter rule: picture first, very little text, one interaction (tap, drag, search, sort). Keep wording simple.
- Accuracy rule: every fact must come from a real source, listed in the case's last chapter. Myths are shown as myths, never as fact.
- Draw art as inline SVG; reuse `src/components/art.tsx`. Respect `prefers-reduced-motion`.
- `vite.config.ts` uses `base: './'` so `dist/` works from any folder.
- Check with `npm run build` before committing.
