# Advanced Timer Card

Home Assistant Lovelace card. Controls standard `timer.*` helpers. No runtime deps. Two optional switches with start/finish actions.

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
- Frontend only. No backend, no own storage. Uses `timer.start` / `timer.cancel` for timer control.
- Setup wizard may call Home Assistant admin WebSocket/API to create the timer helper, import the blueprint, and save the finish automation.
- Start switch actions run from card. Finish and voice/automation start actions use `blueprints/automation/advanced_timer_card_switches.yaml`.
- Card is a normal Lovelace card inside popup content. No popup code, no extra dependencies.
- Popup section in README: no Bubble Card explanation, no unexplained hashtag examples. Keep short.
- Bump version in `src/advanced-timer-card.js` and `package.json` together.
- Release: tag `vX.Y.Z`, upload `dist/advanced-timer-card.js` as asset.
- README in English. Caveman style allowed, keep readable.
- Human-friendly UX priority. Every card option must be configurable in the GUI card editor, simple, and usable without an agent.
- User speaks Hungarian. Reply in Hungarian, terse.

## Files

- `src/advanced-timer-card.js` — card and editor source.
- `dist/advanced-timer-card.js` — release asset.
- `test/logic.test.mjs` — logic tests.
- `test/wizard.test.mjs` — setup wizard and automation tests.
- `AGENT_SETUP.md` — generic agent setup instructions.
- `blueprints/automation/advanced_timer_card_switches.yaml` — finish and external start switch actions.
- `docs/demo.html` — local preview.
- `hacs.json`, `README.md` — listing and docs.
- See `README.md` for config, install, services, and localization.

## Repo

https://github.com/KecskeTech/advanced-timer-card
