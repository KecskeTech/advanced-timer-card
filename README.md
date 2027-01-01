# Advanced Timer Card

One-tap Lovelace card for Home Assistant `timer.*` helpers. Put it inside a popup, tap a preset, and the timer starts.

![Advanced Timer Card](docs/screenshot.png)

## Disclaimer

This project was vibe coded. It comes as-is, with no warranty. Review the code and test your setup before relying on it. Use at your own risk.

AI slop warning: this README was written by AI. Expect slop; the code is the source of truth.

## Features

- Standard `timer.*` helpers; works with Assist and automations.
- **Duration** and **Until time** modes stay in sync. No Start button: presets, `+` / `-`, and typed values apply immediately.
- Hours `+` / `-` changes by 1 hour; minutes `+` / `-` changes by 5 minutes.
- Fields show real timer state: `0 / 0` when idle, remaining time while running.
- Footer shows the end result and live countdown.
- Up to two optional controlled entities with `turn_on`, `turn_off`, or `none` on start and finish.
- Cancel stops the running timer.
- GUI editor, setup wizard, themes, styles, entity chips, time format, and timezone-aware times.
- Setup wizard creates the timer helper, imports the blueprint, creates the finish automation, and fills the card config. Admin user required; no backend or database.
- All UI text uses one translation table. English included.

## Install

<!-- ha-marketplace:exclude-start -->

[![Open in Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=KecskeTech&repository=advanced-timer-card&category=plugin)

Add this repository in **Settings > Marketplace > Add from link**:

```text
https://github.com/KecskeTech/advanced-timer-card
```

Reload the browser after install. Manual install: copy `dist/advanced-timer-card.js` to `config/www/` and add it as a JavaScript module resource.

<!-- ha-marketplace:exclude-end -->

## Setup wizard

1. Add `Advanced Timer Card` from the dashboard card picker.
2. Open the card editor and click **Setup wizard**.
3. Enter a timer helper name, optional controlled entities, and actions.
4. Click **Create setup**.

After changing timer, entities, or actions, click **Create or update finish automation** in the editor. The wizard uses Home Assistant's own APIs and writes only normal helpers and automations.

## Timer helper manually

Create a timer under **Settings > Devices & services > Helpers > Create helper > Timer**. The card sends the duration on start; the helper needs no matching vendor countdown entity.

## Configuration

```yaml
type: custom:advanced-timer-card
timer_entity: timer.sp1_boiler
switch_1_entity: switch.sp1_boiler
switch_1_on_start: turn_on
switch_1_on_finish: turn_off
switch_2_entity: switch.sp1_pump
switch_2_on_start: turn_off
switch_2_on_finish: turn_off
presets: [15, 30, 60, 120]
default_mode: duration
theme: default
style: default
time_format: auto
# chips:
#   - entity: sensor.example_power
#     show_name: true
```

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `timer_entity` | string | required | Timer helper (`timer.*`). |
| `switch_1_entity` | string | none | First controlled entity. Optional. |
| `switch_1_on_start` | string | `turn_on` | `none`, `turn_on`, `turn_off`. |
| `switch_1_on_finish` | string | `turn_off` | `none`, `turn_on`, `turn_off`. |
| `switch_2_entity` | string | none | Second controlled entity. Optional. |
| `switch_2_on_start` | string | `turn_off` | `none`, `turn_on`, `turn_off`. |
| `switch_2_on_finish` | string | `turn_off` | `none`, `turn_on`, `turn_off`. |
| `default_mode` | string | `duration` | `duration` or `until`. |
| `presets` | list | `[15, 30, 60, 120]` | Preset buttons in minutes. |
| `max_minutes` | number | `1440` | Optional cap; card limit is 24 hours. |
| `theme` | string | `default` | `default`, `home-assistant-light`, or `home-assistant-dark`. |
| `style` | string | `default` | `default` or `home-assistant`. |
| `time_format` | string | `auto` | `auto`, `24`, or `12`. |
| `chips` | list | none | Entity state chips: `{entity, show_name}`. |
| `name` | string | entity name | Optional card title. |

Controlled entities support `switch`, `light`, `fan`, `input_boolean`, `climate`, `humidifier`, and `water_heater`.

## Agent setup

Copy this prompt to your agent:

```text
Read https://github.com/KecskeTech/advanced-timer-card/blob/main/AGENT_SETUP.md and help me set up Advanced Timer Card in Home Assistant.
```

Setup assumes a Home Assistant MCP server is configured so the agent can edit entities, dashboards, helpers, and automations.

## Switch actions blueprint

Start actions run from the card immediately. Finish actions and external starts (voice/automation) need the blueprint.

1. Import this URL in **Settings > Automations & scenes > Blueprints > Import blueprint**:

   ```text
   https://raw.githubusercontent.com/KecskeTech/advanced-timer-card/main/blueprints/automation/advanced_timer_card_switches.yaml
   ```

   Or copy `blueprints/automation/advanced_timer_card_switches.yaml` into `config/blueprints/automation/` and reload blueprints.
2. Create one automation from **Advanced Timer Card switches** per timer.
3. Select the same timer, entities, and actions as in the card.

Cancel does not fire `timer.finished`, so finish actions do not run on cancel.

## Popup

The card does not create a popup. Place `custom:advanced-timer-card` inside content of the popup you already use; the popup and trigger stay in your dashboard config.

## Voice and automations

The timer is a standard helper, so Assist and automations can use normal `timer.*` services and the card updates from its state. Example:

```yaml
action: timer.change
target:
  entity_id: timer.sp1_boiler
data:
  duration: "00:10:00"
```

## Options

- **Style**: `default` (classic) or `home-assistant` (native Home Assistant look using real `ha-card` and native controls). Theme controls colors only.
- **Theme**: `default` (inherit HA), `home-assistant-light`, or `home-assistant-dark`.
- **Chips**: show entity states right of the title; `show_name: true` shows the friendly name. Add, remove, and toggle chips in the GUI editor. State uses HA formatting and appends the unit when available.
- **Time format**: `auto` follows HA `hass.locale.time_format`, then browser locale; `24` and `12` override displayed end times. The native `Until` time picker follows browser/OS locale; its value is always `HH:mm`.
- **Time zone**: uses `hass.locale.time_zone`, then `hass.config.time_zone`, then browser local time. Running timers use UTC `finishes_at`; Until wall-clock times are interpreted in the HA timezone. Change HA account timezone to follow another local zone while traveling.
- All options above are editable in the card editor.

## Localization

UI strings live in `TRANSLATIONS` in `src/advanced-timer-card.js`. Copy the `en` block, change the key to an ISO code, translate values, keep placeholders, then run `npm test` and `npm run build`. Missing keys fall back to English; language follows `hass.locale.language`.

## Development

```bash
npm test
npm run build
```

`npm run build` copies the source module to `dist/advanced-timer-card.js`.

## How it works

- Reads `hass.states`: `idle`, `active`, `paused`, `finishes_at`, `remaining`.
- Starts/updates with `timer.start`; cancels with `timer.cancel`.
- Runs start actions immediately with `homeassistant.turn_on` / `turn_off`.
- Blueprint runs start actions on `timer.started` / `timer.restarted` and finish actions on `timer.finished`.
- Frontend only: no backend, integration, storage, or extra dependency.

## License

MIT
