# Advanced Timer Card

One-tap Lovelace card for Home Assistant timer helpers. Put it inside a popup,
tap a preset, and the timer starts.

![Advanced Timer Card](docs/screenshot.png)

## Disclaimer

This project was vibe coded. It comes as-is, with no warranty. Review the code
and test your setup before relying on it. Use at your own risk.

## What it does

- Works with standard Home Assistant `timer.*` helpers.
- Two modes in one card: **Duration** and **Until time**.
- No Start button. Tap a preset, press a `+` / `-` button, or finish typing a
  value and the timer starts or updates right away.
- Custom hours and minutes. Type a value or use the buttons:
  - Hours: `+` / `-` changes by one hour.
  - Minutes: `+` / `-` changes by five minutes.
- Both modes stay in sync. A 15 minute timer started at 18:30 shows `18:45`
  in Until time. Switching back shows the remaining time.
- Footer shows the result, for example `On until 17:40`, plus the live
  countdown when a timer runs.
- Up to two optional switches. Set each switch to turn on, turn off, or do
  nothing when the timer starts and when it finishes.
- Cancel button stops the running timer.
- Uses a normal timer helper, so voice assistants and automations can start,
  change, or cancel the same timer.
- GUI editor for all settings, including presets, switches, and card theme.
- Setup wizard in the card editor creates the timer helper, imports the
  blueprint, creates the finish automation, and fills the card config.
- Theme options: current Home Assistant theme, Home Assistant vanilla light,
  or Home Assistant vanilla dark. Set in the card editor, not in the popup.
- Style options: `default` classic look or `home-assistant` vanilla Home
  Assistant style. Set in the card editor.
- Optional chips next to the card title showing entity states. Enable the
  entity name per chip when needed.
- The hours and minutes fields show the real timer state. Idle shows `0 / 0`,
  and a running timer mirrors the remaining time.
- Compact desktop layout with comfortable spacing keeps the Cancel button
  visible inside the popup height. Mobile keeps the larger touch layout.
- Time format setting: `auto`, `24`, or `12`. `auto` follows Home Assistant
  locale `time_format`, falling back to browser locale.
- Uses the Home Assistant configured time zone for displayed end times and
  Until calculations. Duration and remaining time are epoch-based, so travel
  across time zones does not break a running timer.
- All UI text goes through a translation table, ready for more languages.
  English is included now.

## Install

<!-- ha-marketplace:exclude-start -->

[![Open in Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=KecskeTech&repository=advanced-timer-card&category=plugin)

Add this repository in **Settings > Marketplace > Add from link**:

```text
https://github.com/KecskeTech/advanced-timer-card
```

Reload the browser after install.

Manual install: copy `dist/advanced-timer-card.js` to `config/www/` and add it
as a JavaScript module resource.

<!-- ha-marketplace:exclude-end -->

## Setup wizard

The fastest setup is inside the card editor:

1. Add `Advanced Timer Card` from the dashboard card picker.
2. Open the card editor and click **Setup wizard**.
3. Enter a timer helper name, for example `Boiler Timer`.
4. Pick an optional switch or other controlled entity and its start/finish
   actions.
5. Click **Create setup**.

The wizard creates the standard `timer.*` helper, imports the switch
blueprint, creates the finish automation, and fills the timer and switch
fields on the card. It needs a Home Assistant admin user, because it uses the
same WebSocket and automation configuration APIs as the Home Assistant UI.

After changing the timer, switches, or actions later, click **Create or
update finish automation** in the editor to refresh the automation.

The wizard needs no backend, integration setup, database, or extra service. It
only writes normal Home Assistant helpers and automations.

## Create a timer helper manually

Create a timer under **Settings > Devices & services > Helpers > Create
helper > Timer**. Give it a name, for example `SP1 Boiler Timer`. Home
Assistant creates an entity such as `timer.sp1_boiler`.

The card passes the duration when it starts the timer. The helper does not need
a matching countdown entity on the device. Any existing vendor timer or
countdown entity can stay unused.

## Configuration

Add the card from the dashboard card picker, use the setup wizard, or write
YAML.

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
# Optional chips next to the title:
# chips:
#   - entity: sensor.example_power
#     show_name: true
```

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `timer_entity` | string | required | Timer helper to control (`timer.*`). |
| `switch_1_entity` | string | none | First switch or controlled entity. Optional. |
| `switch_1_on_start` | string | `turn_on` | Action when the timer starts: `none`, `turn_on`, `turn_off`. |
| `switch_1_on_finish` | string | `turn_off` | Action when the timer finishes: `none`, `turn_on`, `turn_off`. |
| `switch_2_entity` | string | none | Second switch or controlled entity. Optional. |
| `switch_2_on_start` | string | `turn_off` | Action when the timer starts: `none`, `turn_on`, `turn_off`. |
| `switch_2_on_finish` | string | `turn_off` | Action when the timer finishes: `none`, `turn_on`, `turn_off`. |
| `default_mode` | string | `duration` | Opening mode: `duration` or `until`. |
| `presets` | list | `[15, 30, 60, 120]` | Preset buttons in minutes. Editable in the GUI. |
| `max_minutes` | number | `1440` | Optional cap in minutes. The card limit is 24 hours. |
| `theme` | string | `default` | `default`, `home-assistant-light`, or `home-assistant-dark`. Editable in the GUI. |
| `style` | string | `default` | `default` or `home-assistant`. Editable in the GUI. |
| `time_format` | string | `auto` | `auto`, `24`, or `12`. Controls displayed end times. Editable in the GUI. |
| `chips` | list | none | Optional chips showing entity states. Each item: `{entity, show_name}`. Editable in the GUI. |
| `name` | string | entity name | Optional card title. |

Action defaults apply when an entity is selected. A switch supports `switch`,
`light`, `fan`, `input_boolean`, `climate`, `humidifier`, and `water_heater`
entities.

## Agent setup

Point your AI agent at [AGENT_SETUP.md](AGENT_SETUP.md). It lists what to ask
the user and how to configure the timer helper, card, and blueprint.

## Switch actions blueprint

The card applies **start actions** immediately. **Finish actions** must run in
Home Assistant, because a frontend card cannot run while the dashboard is
closed. The included blueprint also applies switch actions when voice or an
automation starts or restarts the timer.

1. Import the blueprint URL in **Settings > Automations & scenes > Blueprints >
   Import blueprint**:

   ```text
   https://raw.githubusercontent.com/KecskeTech/advanced-timer-card/main/blueprints/automation/advanced_timer_card_switches.yaml
   ```

   Or copy `blueprints/automation/advanced_timer_card_switches.yaml` to
   `config/blueprints/automation/` and reload blueprints.

2. Create an automation from the **Advanced Timer Card switches** blueprint.
3. Select the same timer helper, switches, and start/finish actions as in the
   card editor.

The blueprint listens for the timer helper's start, restart, and finish events.
Canceling a timer does not fire the finish event, so finish actions do not run
on cancel.

## Popup

This card does not open its own popup. It is a regular Lovelace card with no
additional dependencies. Place `custom:advanced-timer-card` inside the content
of the popup you already use for the device. The popup and its trigger remain
part of your dashboard configuration.

## Voice and automations

The timer is a standard Home Assistant helper. Use the normal timer services or
an Assist command to start, change, or cancel it. The card reads the helper
state, so it shows the live countdown and the current end time after an external
change.

To edit a running timer from an automation:

```yaml
action: timer.change
target:
  entity_id: timer.sp1_boiler
data:
  duration: "00:10:00"
```

The finish blueprint still runs when the changed timer ends.

## Styles

Pick the style in the card editor, or set `style` in YAML. Options:

- `default`: classic Advanced Timer Card look.
- `home-assistant`: vanilla Home Assistant style, using standard card surface,
  icon colors, underlined mode tabs, and outlined controls.

Style controls layout and control appearance. Theme controls only colors, so
both options can be combined.

## Chips

Chips appear next to the card title and show an entity state. Add chips in the
card editor, or in YAML:

```yaml
chips:
  - entity: sensor.example_power
  - entity: sensor.example_voltage
    show_name: true
```

- `entity` is required.
- `show_name` is optional and defaults to `false`. When `true`, the entity
  friendly name appears before the state.
- The state uses Home Assistant's formatted state when available and appends
  the unit of measurement.

## Time format and time zone

The card editor has **Time format**:

- `auto`: follows Home Assistant `hass.locale.time_format` (`24` or `12`), then browser locale if absent.
- `24`: always format displayed end times as 24-hour.
- `12`: always format displayed end times as 12-hour.

This controls the card's displayed end time and footer text. The native
`Until` time picker is an `<input type="time">`, so its visible AM/PM format
follows the browser or operating system locale. Its value is always `HH:mm`
(24-hour internal value).

Times use the Home Assistant configured time zone: `hass.locale.time_zone`,
falling back to `hass.config.time_zone`, then browser local time. A running
timer's remaining time is based on the timer's UTC `finishes_at` value, so a
phone in another time zone still shows the correct countdown and end instant.
Until mode interprets the entered wall-clock time in the Home Assistant time
zone. To follow a different local zone while traveling, change the Home
Assistant account time zone.

## Theme

Pick the theme in the card editor. Options:

- `default`: inherit the current Home Assistant theme.
- `home-assistant-light`: Home Assistant vanilla light colors.
- `home-assistant-dark`: Home Assistant vanilla dark colors.

The theme is not shown in the timer popup. It belongs to the card settings.

## Upgrading from 0.5.0

Version 0.5.1 adds the `time_format` setting, Home Assistant time zone
handling, and more comfortable desktop popup spacing. Existing configs keep
working. `time_format` defaults to `auto`.

## Upgrading from 0.4

Version 0.5 adds styles, optional entity chips, and live timer-state fields.
Existing card and blueprint configs keep working. New optional settings:

- `style`: defaults to `default`.
- `time_format`: defaults to `auto`.
- `chips`: defaults to empty.

## Upgrading from 0.3

Version 0.4 adds the setup wizard and the editor button that creates or updates
the finish automation. Existing card and blueprint configs keep working.

## Upgrading from 0.2

Version 0.3 uses only timer helpers. `number.*`, `input_number.*`, and `time.*`
countdown entities are no longer supported. Create a timer helper instead.

Existing `target_entity` and `on_apply` settings map to switch 1:

- `target_entity` becomes `switch_1_entity`.
- `on_apply: turn_on` or `turn_off` becomes `switch_1_on_start`.
- `switch_1_on_finish` defaults to `turn_off`.
- Add the finish blueprint so the switch turns off when the timer ends.

## Localization

All UI strings are in the `TRANSLATIONS` object in
`src/advanced-timer-card.js`. English is the reference language.

To add a language:

1. Copy the `en` block.
2. Change the key to an ISO language code, for example `hu` or `de`.
3. Translate the values. Keep placeholders such as `{time}` and `{duration}`.
4. Run `npm test` and `npm run build`.

The card follows `hass.locale.language`. Missing keys fall back to English.

## Development

```bash
npm test
npm run build
```

`npm run build` copies the source module to `dist/advanced-timer-card.js`.
The release asset uses the same file name.

## How it works

The card is a frontend for one standard `timer.*` helper. It stores no timer
data and needs no custom integration or extra dependency.

- Reads the helper state from `hass.states`: `idle`, `active`, `paused`,
  `finishes_at`, and `remaining`.
- Starts or updates the timer with `timer.start` and a duration in seconds.
- Cancels the timer with `timer.cancel`.
- Runs configured start actions immediately with `homeassistant.turn_on` or
  `homeassistant.turn_off`. The included blueprint also runs start actions on
  `timer.started` and `timer.restarted` for voice and automation starts.
- The blueprint runs finish actions with `homeassistant.turn_on` or
  `homeassistant.turn_off` on `timer.finished`.
- Cancel stops the timer without `timer.finished`, so finish actions do not run.
- The card cannot run while the dashboard is closed. Home Assistant runs the
  finish blueprint without the dashboard.
- Setup wizard uses Home Assistant's own `timer/list`, `timer/create`,
  `blueprint/import`, `blueprint/save`, and automation config APIs. It stores
  no data of its own and adds no backend service.

## License

MIT
