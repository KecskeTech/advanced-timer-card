# Advanced Timer Card

One Lovelace card for timer entities. Set how long something stays on, or pick
the clock time when it turns off.

![Advanced Timer Card](docs/screenshot.png)

## What it does

- Works with `number`, `input_number`, `time`, and `timer` entities.
- Two modes in one card: **Duration** and **Until time**.
- Quick presets. Tap one to set the timer right away.
- Custom hours and minutes. Type a value or use the buttons:
  - Hours: `+` / `-` changes by one hour.
  - Minutes: `+` / `-` changes by five minutes.
- Footer shows the result, for example `On until 17:40`, plus the duration or
  live countdown.
- Optional target entity. Turn it on or off when the timer is applied.
- Shows a running timer and lets you cancel it.
- GUI editor for all settings.
- All UI text goes through a translation table, ready for more languages.
  English is included now.

## Install

<!-- ha-marketplace:exclude-start -->

[![Open in Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=KecskeTech&repository=advanced-timer-card&category=plugin)

Add this repository in **Settings > Marketplace > Add from link**:

```text
https://github.com/KecskeTech/advanced-timer-card
```

Choose **Dashboard** as the type. Reload the browser after install.

Manual install: copy `dist/advanced-timer-card.js` to `config/www/` and add it
as a JavaScript module resource.

<!-- ha-marketplace:exclude-end -->

## Configuration

Add the card from the dashboard card picker, or write YAML.

```yaml
type: custom:advanced-timer-card
timer_entity: number.sp1_countdown
target_entity: switch.sp1_relay
on_apply: turn_on
presets: [15, 30, 60, 120]
default_mode: duration
```

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `timer_entity` | string | required | Timer entity to control. |
| `target_entity` | string | none | Switch or other entity to turn on or off when the timer is applied. |
| `on_apply` | string | `none` | What to do with `target_entity`: `none`, `turn_on`, or `turn_off`. |
| `default_mode` | string | `duration` | Opening mode: `duration` or `until`. |
| `presets` | list | `[15, 30, 60, 120]` | Preset buttons in minutes. Editable in the GUI. |
| `max_minutes` | number | entity limit | Optional cap in minutes. Timer helpers default to 1440 minutes. |
| `name` | string | entity name | Optional card title. |

### Built-in countdown entity

Works with the countdown entity already on many plugs. The device turns the
relay off when its countdown ends.

ESPHome / Zigbee2MQTT countdown in seconds:

```yaml
type: custom:advanced-timer-card
timer_entity: number.sp1_countdown
target_entity: switch.sp1_relay
on_apply: turn_on
```

Tuya Local timer in `HH:MM:SS`:

```yaml
type: custom:advanced-timer-card
timer_entity: time.sp7_timer
target_entity: switch.sp7
on_apply: none
```

### Home Assistant timer helper

```yaml
type: custom:advanced-timer-card
timer_entity: timer.example
target_entity: switch.example
on_apply: turn_on
```

A `timer.*` helper only counts down. It does not turn off a device by itself.
Use an automation on `timer.finished` if the device must turn off at the end:

```yaml
triggers:
  - trigger: event
    event_type: timer.finished
    event_data:
      entity_id: timer.example
actions:
  - action: homeassistant.turn_off
    target:
      entity_id: switch.example
```

The `on_apply` option still runs immediately when the timer starts.

### Long-press popup

Keep smart plug popups clean. Send a long press to the popup that holds this
card:

```yaml
type: custom:mushroom-template-card
entity: switch.sp1_relay
hold_action:
  action: navigate
  navigation_path: "#timer-sp1"
```

Then put `custom:advanced-timer-card` inside the `#timer-sp1` popup.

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

## License

MIT
