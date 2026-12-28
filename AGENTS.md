# Advanced Timer Card

Home Assistant Lovelace card. Controls `number`, `input_number`, `time`, `timer` entities. No runtime deps.

## Commands

- `npm test` — run tests.
- `npm run build` — copy `src/advanced-timer-card.js` to `dist/`.
- Run both before commit.

## Rules

- Edit `src/advanced-timer-card.js`. Never hand-edit `dist/`.
- Keep `dist/` synced with `src/`.
- UI text goes through `TRANSLATIONS`. English is reference. Keep placeholders.
- Controls apply immediately. No Start button. Presets, +/- buttons, typed values, Until changes call services right away.
- Duration and Until modes stay in sync. Use active timer end/remaining when running.
- Theme config lives in card editor only. No theme controls in timer card UI.
- Frontend only. No timer storage. `timer.*` needs user automation on `timer.finished`.
- No Bubble Card hook. Card is a normal Lovelace card inside popup content.
- Bump version in `src/advanced-timer-card.js` and `package.json` together.
- Release: tag `vX.Y.Z`, upload `dist/advanced-timer-card.js` as asset.
- README in English. Caveman style allowed, keep readable.
- User speaks Hungarian. Reply in Hungarian, terse.

## Files

- `src/advanced-timer-card.js` — card and editor source.
- `dist/advanced-timer-card.js` — release asset.
- `test/logic.test.mjs` — logic tests.
- `docs/demo.html` — local preview.
- `hacs.json`, `README.md` — listing and docs.
- See `README.md` for config, install, services, and localization.

## Repo

https://github.com/KecskeTech/advanced-timer-card
