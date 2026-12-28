import test from "node:test";
import assert from "node:assert/strict";

import {
  getTimerDomain,
  normalizePresets,
  normalizeConfig,
  parseTimeToSeconds,
  secondsToHms,
  formatDurationLong,
  formatDurationShort,
  formatRemaining,
  parseHourMinute,
  getNextOccurrence,
  getMaxSeconds,
  stateToActiveTimer,
  durationToUntilValue,
  untilToDurationMinutes,
  getThemeStyleAttribute,
  translate,
  TRANSLATIONS,
  CARD_VERSION,
} from "../src/advanced-timer-card.js";

test("version is exported", () => {
  assert.equal(CARD_VERSION, "0.2.0");
});

test("supported timer domains", () => {
  assert.equal(getTimerDomain("number.sp1_countdown"), "number");
  assert.equal(getTimerDomain("input_number.timer"), "input_number");
  assert.equal(getTimerDomain("time.sp7_timer"), "time");
  assert.equal(getTimerDomain("timer.kettle"), "timer");
  assert.equal(getTimerDomain("switch.sp1_relay"), "");
  assert.equal(getTimerDomain(""), "");
});

test("presets are parsed and deduplicated", () => {
  assert.deepEqual(normalizePresets("15, 30, 60, 60, 120"), [15, 30, 60, 120]);
  assert.deepEqual(normalizePresets([5, "10", 0, -2, "x"]), [5, 10]);
  assert.deepEqual(normalizePresets([]), [15, 30, 60, 120]);
  assert.deepEqual(normalizePresets(undefined), [15, 30, 60, 120]);
});

test("config normalization applies defaults", () => {
  assert.deepEqual(normalizeConfig({ timer_entity: "timer.kettle" }), {
    timer_entity: "timer.kettle",
    target_entity: "",
    on_apply: "none",
    default_mode: "duration",
    presets: [15, 30, 60, 120],
    max_minutes: undefined,
    name: "",
    theme: "default",
  });
  assert.equal(normalizeConfig({ on_apply: "turn_on" }).on_apply, "turn_on");
  assert.equal(normalizeConfig({ on_apply: "bad" }).on_apply, "none");
  assert.equal(normalizeConfig({ default_mode: "until" }).default_mode, "until");
  assert.equal(normalizeConfig({ max_minutes: "90" }).max_minutes, 90);
  assert.equal(normalizeConfig({ theme: "home-assistant-dark" }).theme, "home-assistant-dark");
  assert.equal(normalizeConfig({ theme: "bad" }).theme, "default");
});

test("time strings convert both ways", () => {
  assert.equal(parseTimeToSeconds("01:30:00"), 5400);
  assert.equal(parseTimeToSeconds("01:30"), 5400);
  assert.equal(parseTimeToSeconds("00:00:00"), 0);
  assert.equal(parseTimeToSeconds("bad"), null);
  assert.equal(parseTimeToSeconds("01:60:00"), null);
  assert.equal(secondsToHms(5400), "01:30:00");
  assert.equal(secondsToHms(5), "00:00:05");
});

test("duration formatting", () => {
  assert.equal(formatDurationLong(5400, "en"), "1 h 30 min");
  assert.equal(formatDurationLong(45, "en"), "45 s");
  assert.equal(formatDurationShort(5400, "en"), "1h 30m");
  assert.equal(formatDurationShort(3600, "en"), "1h");
  assert.equal(formatDurationShort(900, "en"), "15m");
  assert.equal(formatRemaining(90000), "01:30");
  assert.equal(formatRemaining(3661000), "1:01:01");
});

test("hour minute parsing and next occurrence", () => {
  assert.deepEqual(parseHourMinute("17:40"), { hours: 17, minutes: 40 });
  assert.equal(parseHourMinute("24:00"), null);
  assert.equal(parseHourMinute("17:60"), null);
  const now = new Date(2026, 11, 28, 17, 0, 0).getTime();
  const today = getNextOccurrence("17:40", now);
  assert.equal(today.getDate(), 28);
  assert.equal(today.getHours(), 17);
  assert.equal(today.getMinutes(), 40);
  const tomorrow = getNextOccurrence("16:00", now);
  assert.equal(tomorrow.getDate(), 29);
});

test("duration and until values sync both ways", () => {
  const now = new Date(2026, 11, 28, 18, 30, 23).getTime();
  assert.equal(durationToUntilValue(15 * 60, now), "18:45");
  assert.equal(durationToUntilValue(0, now), "18:30");
  assert.equal(untilToDurationMinutes("18:45", now, 1440), 15);
  assert.equal(untilToDurationMinutes("19:00", now, 1440), 30);
  assert.equal(untilToDurationMinutes("18:45", now, 10), 10);
  assert.equal(untilToDurationMinutes("bad", now), null);
});

test("themes provide style only when selected", () => {
  assert.equal(getThemeStyleAttribute("default"), "");
  assert.equal(getThemeStyleAttribute("bad"), "");
  const dark = getThemeStyleAttribute("home-assistant-dark");
  assert.match(dark, /--primary-color: #03a9f4/);
  assert.match(dark, /--ha-card-background: #1c1c1c/);
  const light = getThemeStyleAttribute("home-assistant-light");
  assert.match(light, /--ha-card-background: #ffffff/);
});

test("maximum seconds from entity attributes and config cap", () => {
  assert.equal(getMaxSeconds("number", { attributes: { max: 43200 } }), 43200);
  assert.equal(getMaxSeconds("time", {}), 86399);
  assert.equal(getMaxSeconds("timer", {}), 86400);
  assert.equal(
    getMaxSeconds("timer", {}, { max_minutes: 90 }),
    5400
  );
  assert.equal(
    getMaxSeconds("number", { attributes: { max: 43200 } }, { max_minutes: 90 }),
    5400
  );
});

test("active timer detection for number entity", () => {
  const now = new Date(2026, 11, 28, 12, 0, 0).getTime();
  const state = {
    state: "600",
    last_updated: new Date(now).toISOString(),
    attributes: { max: 86400 },
  };
  const active = stateToActiveTimer(state, "number", now);
  assert.equal(active.active, true);
  assert.equal(active.rawSeconds, 600);
  assert.equal(active.endMs, now + 600000);

  const stale = stateToActiveTimer(
    { state: "600", last_updated: new Date(now - 700000).toISOString() },
    "number",
    now
  );
  assert.equal(stale.active, false);
  assert.equal(stale.rawSeconds, 600);
});

test("active timer detection for time entity", () => {
  const now = new Date(2026, 11, 28, 12, 0, 0).getTime();
  const active = stateToActiveTimer(
    {
      state: "00:15:00",
      last_updated: new Date(now - 60000).toISOString(),
    },
    "time",
    now
  );
  assert.equal(active.active, true);
  assert.equal(active.endMs, now - 60000 + 900000);
});

test("active timer detection for timer helper", () => {
  const now = new Date(2026, 11, 28, 12, 0, 0).getTime();
  const active = stateToActiveTimer(
    {
      state: "active",
      attributes: { finishes_at: new Date(now + 300000).toISOString() },
    },
    "timer",
    now
  );
  assert.equal(active.active, true);
  assert.equal(active.endMs, now + 300000);
  assert.equal(active.paused, false);

  const paused = stateToActiveTimer(
    {
      state: "paused",
      attributes: { remaining: "00:05:00" },
    },
    "timer",
    now
  );
  assert.equal(paused.active, true);
  assert.equal(paused.paused, true);
  assert.equal(paused.rawSeconds, 300);

  const idle = stateToActiveTimer({ state: "idle" }, "timer", now);
  assert.equal(idle.active, false);
});

test("translation system keeps placeholders and falls back to English", () => {
  assert.equal(translate("en", "on_until", { time: "17:40" }), "On until 17:40");
  assert.equal(translate("xx", "footer_idle"), "No timer set");
  assert.equal(
    translate("en", "duration_hours", { hours: 2 }),
    "2 h"
  );
  assert.equal(TRANSLATIONS.en.card_name, "Advanced Timer Card");
});
