# Agent Setup Guide

Instructions for an AI agent helping a user configure Advanced Timer Card in
Home Assistant. Keep it flexible. Do not reuse entity IDs from examples.

This guide assumes a Home Assistant MCP server is configured so your agent can
read and edit entities, dashboards, helpers, and automations.

Priority: keep Advanced Timer Card human-friendly. Every card option must be
configurable in the card editor GUI, simple to understand, and usable without
an agent. Use an agent only to help or explain, never as the only way to
configure the card.

## Goal

Configure one timer end to end:

1. Standard Home Assistant `timer.*` helper.
2. `custom:advanced-timer-card` inside the user's existing popup or dashboard.
3. Optional switch actions.
4. One blueprint automation for finish actions and external starts.

## Quick Path: Card Editor Wizard

If the user can open the dashboard in a browser as a Home Assistant admin:

1. Add `custom:advanced-timer-card` in the target popup or dashboard.
2. Open the card editor and click **Setup wizard**.
3. Enter the timer helper name, optional switch entities, and actions.
4. Click **Create setup**.

The wizard creates the `timer.*` helper, imports the blueprint, creates the
finish automation, and fills the card config. For later changes, use **Create
or update finish automation** in the editor.

For API-only or headless setup, use the steps below. Ask the user before
creating anything.

## 1. Ask User First

Ask these before writing anything:

1. What does the timer control? Get a short name, for example boiler, heater,
   or fan.
2. Which Home Assistant entity starts or changes when the timer starts? Which
   entity changes when the timer finishes? Accept `switch`, `light`, `fan`,
   `input_boolean`, `climate`, `humidifier`, or `water_heater`. Both entities
   are optional, but ask for each one the user wants.
3. For each entity: what action on start and what action on finish? Allowed:
   `turn_on`, `turn_off`, `none`. Defaults:
   - Switch 1: start `turn_on`, finish `turn_off`.
   - Switch 2: start `turn_off`, finish `turn_off`.
4. Card options:
   - Presets in minutes. Default: `[15, 30, 60, 120]`.
   - Opening mode: `duration` or `until`. Default: `duration`.
   - Maximum minutes. Optional. Default: 24 hour card limit.
   - Theme: `default`, `home-assistant-light`, or `home-assistant-dark`.
   - Style: `default` or `home-assistant`. Default: `default`.
   - Time format: `auto`, `24`, or `12`. Default: `auto`.
   - Chips: optional list of `{entity, show_name}` items to show entity
     states next to the title. Ask which entities and whether to show names.
   - Card title. Optional.
5. Where should the card go? Ask for dashboard and existing popup or card
   container. The card cannot open its own popup.
6. Timer helper name. If the user already has a `timer.*` helper, ask whether
   to reuse it or make a new one.

Discover and confirm real entity IDs in Home Assistant. Never guess entity IDs.
Do not copy example IDs from this file.

## 2. Find Or Create Timer Helper

Check for an existing `timer.*` helper first. If none fits, create one through
Home Assistant Helpers or the Home Assistant API.

- Helper type: `timer`.
- Name: from the user. The name sets the entity ID.
- Duration: leave default. The card sends duration on start.
- Old vendor countdown entities are not needed. Leave them unused. Do not
  delete them unless the user asks.

Only use standard `timer.*` helpers. Do not use `number.*`, `input_number.*`,
or `time.*` countdown entities.

## 3. Add The Card

Place `custom:advanced-timer-card` in the existing popup or dashboard card
list. Do not edit Home Assistant `.storage` files by hand. Use the UI or the
Home Assistant API. Show the exact card config and get user confirmation before
saving a change to an existing dashboard.

After the card is saved, the user can also run **Create or update finish
automation** in the card editor instead of creating the automation by hand.

Replace every placeholder:

```yaml
type: custom:advanced-timer-card
timer_entity: timer.<timer_name>
switch_1_entity: switch.<first_entity>
switch_1_on_start: turn_on
switch_1_on_finish: turn_off
# Optional second entity:
# switch_2_entity: switch.<second_entity>
# switch_2_on_start: turn_off
# switch_2_on_finish: turn_off
presets: [15, 30, 60, 120]
default_mode: duration
theme: default
style: default
time_format: auto
# Optional:
# name: <card title>
# chips:
#   - entity: sensor.<entity>
#     show_name: true
```

Remove entities and options the user does not use. Add the second entity only
when configured. Set `presets`, `default_mode`, `max_minutes`, `theme`, and
`name` from the user's answers.

The card is a normal Lovelace card. Add no popup wrapper, no popup code, and no
extra dependency. Use the popup the user already has.

## 4. Add Blueprint Automation

The card runs start actions immediately. A frontend card cannot run while the
dashboard is closed. Finish actions need an automation.

Import this blueprint:

```text
https://raw.githubusercontent.com/KecskeTech/advanced-timer-card/main/blueprints/automation/advanced_timer_card_switches.yaml
```

Create one automation from **Advanced Timer Card switches** for each timer.
Select the same timer, entities, and actions as in the card:

- `timer_entity`: same `timer.*` entity as card.
- `switch_1_entity`: same first entity as card.
- `switch_1_on_start`: same start action as card.
- `switch_1_on_finish`: same finish action as card.
- `switch_2_entity`, `switch_2_on_start`, `switch_2_on_finish`: same second
  entity and actions as card. Leave empty when unused.

Blueprint actions must match card actions. Mismatch gives wrong behavior from
voice or automations. Use a clear automation alias with the timer name.

## 5. Verify

Check all items and report results to the user:

1. Timer helper exists and state is `idle`.
2. Card shows in the target popup or dashboard.
3. Preset tap starts timer and runs start action.
4. Timer finish runs finish action. Test with a short timer.
5. Cancel stops timer and does not run finish action.
6. External start through Assist or automation runs start action through the
   blueprint.
7. Report the timer entity, card location, entities, actions, and automation
   entity ID.

## Rules

- Human-friendly is a priority: every card option, including chips, style,
  theme, and time format, must stay configurable in the GUI card editor.
- One card per timer. Multiple timers per dashboard are fine.
- Ask before reusing, replacing, or removing existing entities or automations.
- Keep card config and blueprint inputs identical.
- Theme selection belongs in card config only.
- Do not hardcode user entities into reusable config or docs.
- Leave README and docs in English.
