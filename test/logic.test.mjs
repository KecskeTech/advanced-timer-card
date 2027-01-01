import test from "node:test";
import assert from "node:assert/strict";

import {
  getTimerDomain,
  normalizePresets,
  normalizeChips,
  normalizeConfig,
  formatEntityState,
  parseTimeToSeconds,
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
  formatEndTime,
  formatOnUntil,
  getTimeZone,
  resolveHour12,
  dateToHourMinute,
  defaultUntilValue,
  translate,
  TRANSLATIONS,
  CARD_VERSION,
  hasSwitchAutomation,
  buildAutomationKey,
  buildSwitchAutomationConfig,
  isHassAdmin,
  formatHassError,
  BLUEPRINT_PATH,
} from "../src/advanced-timer-card.js";

test("version is exported", () => {
  assert.equal(CARD_VERSION, "0.5.2");
});

test("only timer helper entities are supported", () => {
  assert.equal(getTimerDomain("timer.sp1_boiler"), "timer");
  assert.equal(getTimerDomain("number.sp1_countdown"), "");
  assert.equal(getTimerDomain("time.sp7_timer"), "");
  assert.equal(getTimerDomain("input_number.timer"), "");
  assert.equal(getTimerDomain("switch.sp1_relay"), "");
  assert.equal(getTimerDomain(""), "");
});

test("presets are parsed and deduplicated", () => {
  assert.deepEqual(normalizePresets("15, 30, 60, 60, 120"), [15, 30, 60, 120]);
  assert.deepEqual(normalizePresets([5, "10", 0, -2, "x"]), [5, 10]);
  assert.deepEqual(normalizePresets([]), [15, 30, 60, 120]);
  assert.deepEqual(normalizePresets(undefined), [15, 30, 60, 120]);
});

test("config normalization applies timer and switch defaults", () => {
  assert.deepEqual(normalizeConfig({ timer_entity: "timer.sp1" }), {
    timer_entity: "timer.sp1",
    switch_1_entity: "",
    switch_1_on_start: "none",
    switch_1_on_finish: "none",
    switch_2_entity: "",
    switch_2_on_start: "none",
    switch_2_on_finish: "none",
    default_mode: "duration",
    presets: [15, 30, 60, 120],
    max_minutes: undefined,
    name: "",
    theme: "default",
    style: "default",
    time_format: "auto",
    chips: [],
  });
});

test("switch actions get sensible defaults and validate values", () => {
  const config = normalizeConfig({
    timer_entity: "timer.sp1",
    switch_1_entity: "switch.sp1",
    switch_2_entity: "switch.sp2",
  });
  assert.equal(config.switch_1_on_start, "turn_on");
  assert.equal(config.switch_1_on_finish, "turn_off");
  assert.equal(config.switch_2_on_start, "turn_off");
  assert.equal(config.switch_2_on_finish, "turn_off");

  const custom = normalizeConfig({
    timer_entity: "timer.sp1",
    switch_1_entity: "switch.sp1",
    switch_1_on_start: "turn_off",
    switch_1_on_finish: "none",
    switch_2_entity: "switch.sp2",
    switch_2_on_start: "turn_on",
    switch_2_on_finish: "turn_off",
  });
  assert.equal(custom.switch_1_on_start, "turn_off");
  assert.equal(custom.switch_1_on_finish, "none");
  assert.equal(custom.switch_2_on_start, "turn_on");
  assert.equal(custom.switch_2_on_finish, "turn_off");

  const invalid = normalizeConfig({
    switch_1_entity: "switch.sp1",
    switch_1_on_start: "bad",
  });
  assert.equal(invalid.switch_1_on_start, "turn_on");
});

test("legacy target config maps to switch 1", () => {
  const config = normalizeConfig({
    timer_entity: "timer.sp1",
    target_entity: "switch.sp1",
    on_apply: "turn_off",
  });
  assert.equal(config.switch_1_entity, "switch.sp1");
  assert.equal(config.switch_1_on_start, "turn_off");
  assert.equal(config.switch_1_on_finish, "turn_off");
});

test("config mode, max, name and theme", () => {
  assert.equal(normalizeConfig({ on_apply: "turn_on" }).on_apply, undefined);
  assert.equal(normalizeConfig({ default_mode: "until" }).default_mode, "until");
  assert.equal(normalizeConfig({ max_minutes: "90" }).max_minutes, 90);
  assert.equal(normalizeConfig({ theme: "home-assistant-dark" }).theme, "home-assistant-dark");
  assert.equal(normalizeConfig({ theme: "bad" }).theme, "default");
  assert.equal(normalizeConfig({ style: "home-assistant" }).style, "home-assistant");
  assert.equal(normalizeConfig({ style: "bad" }).style, "default");
  assert.equal(normalizeConfig({ time_format: "24" }).time_format, "24");
  assert.equal(normalizeConfig({ time_format: 12 }).time_format, "12");
  assert.equal(normalizeConfig({ time_format: "bad" }).time_format, "auto");
});

test("chips normalize entity states and optional names", () => {
  assert.deepEqual(
    normalizeChips([
      "sensor.power",
      { entity: " sensor.voltage ", show_name: true },
      { entity: "switch.heater", show_name: 0 },
      { entity: "" },
      { show_name: true },
      null,
    ]),
    [
      { entity: "sensor.power", show_name: false },
      { entity: "sensor.voltage", show_name: true },
      { entity: "switch.heater", show_name: false },
      { entity: "", show_name: false },
    ]
  );
  assert.deepEqual(normalizeChips("bad"), []);
  assert.deepEqual(
    normalizeConfig({
      chips: [{ entity: "sensor.power", show_name: true }],
    }).chips,
    [{ entity: "sensor.power", show_name: true }]
  );
});

test("entity state formatting adds units and handles missing entities", () => {
  const hass = {
    locale: { language: "en" },
    formatEntityState: (stateObj) => stateObj.state.toUpperCase(),
  };
  assert.equal(
    formatEntityState(
      { state: "2051.8", attributes: { unit_of_measurement: "W" } },
      hass
    ),
    "2051.8 W"
  );
  assert.equal(
    formatEntityState(
      { state: "on", attributes: { unit_of_measurement: "" } },
      hass
    ),
    "ON"
  );
  assert.equal(
    formatEntityState(
      { state: "unavailable", attributes: { unit_of_measurement: "W" } },
      hass
    ),
    "UNAVAILABLE"
  );
  assert.equal(formatEntityState(null, hass), "Unavailable");
  assert.equal(
    formatEntityState(
      { state: "230.6", attributes: { unit_of_measurement: "V" } },
      {}
    ),
    "230.6 V"
  );
});

test("timer time strings parse", () => {
  assert.equal(parseTimeToSeconds("01:30:00"), 5400);
  assert.equal(parseTimeToSeconds("01:30"), 5400);
  assert.equal(parseTimeToSeconds("00:00:00"), 0);
  assert.equal(parseTimeToSeconds("bad"), null);
  assert.equal(parseTimeToSeconds("01:60:00"), null);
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

test("time format setting overrides Home Assistant locale", () => {
  const hass = {
    locale: { language: "en", time_format: "24", time_zone: "Europe/Budapest" },
    config: { time_zone: "Europe/Budapest" },
  };
  assert.equal(resolveHour12(hass, "auto"), false);
  assert.equal(resolveHour12(hass, "12"), true);
  assert.equal(resolveHour12(hass, "24"), false);
  assert.equal(resolveHour12({ locale: { language: "en", time_format: "12" } }, "auto"), true);
  assert.equal(resolveHour12({ locale: { language: "en", time_format: "24" } }, "12"), true);

  const endMs = Date.UTC(2026, 0, 1, 16, 30);
  const nowMs = Date.UTC(2026, 0, 1, 15, 0);
  assert.equal(formatEndTime(endMs, hass, nowMs, "auto").text, "17:30");
  assert.match(formatEndTime(endMs, hass, nowMs, "12").text, /5:30\s?PM/);
  assert.match(
    formatOnUntil(endMs, hass, nowMs, "24"),
    /17:30/
  );
});

test("timezone helpers use Home Assistant timezone across travel", () => {
  assert.equal(
    getTimeZone({ locale: { time_zone: "America/New_York" }, config: { time_zone: "Europe/Budapest" } }),
    "America/New_York"
  );
  assert.equal(
    getTimeZone({ locale: {}, config: { time_zone: "Europe/Budapest" } }),
    "Europe/Budapest"
  );
  assert.equal(getTimeZone({}), undefined);

  const now = Date.UTC(2026, 0, 1, 16, 0);
  assert.equal(dateToHourMinute(now, "Europe/Budapest"), "17:00");
  assert.equal(dateToHourMinute(now, "America/New_York"), "11:00");
  assert.equal(durationToUntilValue(15 * 60, now, "Europe/Budapest"), "17:15");
  assert.equal(
    getNextOccurrence("18:00", now, "Europe/Budapest").getTime(),
    Date.UTC(2026, 0, 1, 17, 0)
  );
  assert.equal(
    untilToDurationMinutes("18:00", now, 1440, "Europe/Budapest"),
    60
  );
  assert.equal(defaultUntilValue(now, "Europe/Budapest"), "18:00");

  // DST: Europe/Budapest is UTC+2 in July and UTC+1 in January.
  assert.equal(
    dateToHourMinute(Date.UTC(2026, 6, 1, 10, 0), "Europe/Budapest"),
    "12:00"
  );
  assert.equal(
    getNextOccurrence("12:00", Date.UTC(2026, 6, 1, 8, 0), "Europe/Budapest").getTime(),
    Date.UTC(2026, 6, 1, 10, 0)
  );
  assert.equal(
    formatEndTime(
      Date.UTC(2026, 6, 1, 10, 0),
      { locale: { language: "en", time_format: "24", time_zone: "Europe/Budapest" } },
      Date.UTC(2026, 6, 1, 8, 0),
      "auto"
    ).text,
    "12:00"
  );
  assert.equal(
    formatEndTime(
      Date.UTC(2026, 6, 1, 23, 30),
      { locale: { language: "en", time_format: "24", time_zone: "Europe/Budapest" } },
      Date.UTC(2026, 6, 1, 21, 0),
      "auto"
    ).tomorrow,
    true
  );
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

test("timer maximum duration defaults to 24h and accepts a cap", () => {
  assert.equal(getMaxSeconds({}), 86400);
  assert.equal(getMaxSeconds({ max_minutes: 90 }), 5400);
  assert.equal(getMaxSeconds({ max_minutes: 2000 }), 86400);
});

test("active timer detection for timer helper", () => {
  const now = new Date(2026, 11, 28, 12, 0, 0).getTime();
  const active = stateToActiveTimer(
    {
      state: "active",
      attributes: { finishes_at: new Date(now + 300000).toISOString() },
    },
    now
  );
  assert.equal(active.active, true);
  assert.equal(active.endMs, now + 300000);
  assert.equal(active.paused, false);

  const fallback = stateToActiveTimer(
    { state: "active", attributes: { remaining: "00:05:00" } },
    now
  );
  assert.equal(fallback.active, true);
  assert.equal(fallback.endMs, now + 300000);

  const paused = stateToActiveTimer(
    { state: "paused", attributes: { remaining: "00:05:00" } },
    now
  );
  assert.equal(paused.active, true);
  assert.equal(paused.paused, true);
  assert.equal(paused.rawSeconds, 300);

  const idle = stateToActiveTimer({ state: "idle" }, now);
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

test("switch automation helpers build blueprint config", () => {
  assert.equal(hasSwitchAutomation({ timer_entity: "timer.test" }), false);
  assert.equal(
    hasSwitchAutomation({
      timer_entity: "timer.test",
      switch_1_entity: "switch.test",
      switch_1_on_start: "turn_on",
      switch_1_on_finish: "turn_off",
    }),
    true
  );
  assert.equal(
    hasSwitchAutomation({
      timer_entity: "timer.test",
      switch_1_entity: "switch.test",
      switch_1_on_start: "none",
      switch_1_on_finish: "none",
    }),
    false
  );
  assert.equal(
    hasSwitchAutomation({
      timer_entity: "timer.test",
      switch_2_entity: "switch.second",
      switch_2_on_start: "turn_off",
      switch_2_on_finish: "turn_off",
    }),
    true
  );
  assert.equal(buildAutomationKey("timer.sp1_boiler_timer"), "advanced_timer_card_sp1_boiler_timer");
  assert.equal(buildAutomationKey(""), "advanced_timer_card_timer");
  assert.deepEqual(
    buildSwitchAutomationConfig(
      {
        switch_1_entity: "switch.test",
        switch_1_on_start: "turn_on",
        switch_1_on_finish: "turn_off",
      },
      "timer.test",
      "Test Timer"
    ),
    {
      alias: "Test Timer switches",
      description: "Switch actions for Advanced Timer Card.",
      use_blueprint: {
        path: BLUEPRINT_PATH,
        input: {
          timer_entity: "timer.test",
          switch_1_entity: "switch.test",
          switch_1_on_start: "turn_on",
          switch_1_on_finish: "turn_off",
        },
      },
    }
  );
  assert.deepEqual(
    buildSwitchAutomationConfig({}, "timer.test", "").use_blueprint.input,
    { timer_entity: "timer.test" }
  );
  assert.equal(
    buildSwitchAutomationConfig({}, "timer.test", "").alias,
    "timer.test switches"
  );
});

test("admin and error helpers handle Home Assistant values", () => {
  assert.equal(isHassAdmin({ user: { is_admin: true } }), true);
  assert.equal(isHassAdmin({ user: { is_admin: false } }), false);
  assert.equal(isHassAdmin(null), false);
  assert.equal(formatHassError({ body: { message: "Bad request" } }), "Bad request");
  assert.equal(formatHassError({ message: "Boom" }), "Boom");
  assert.equal(formatHassError({ error: "Denied" }), "Denied");
  assert.equal(formatHassError("plain"), "plain");
  assert.equal(formatHassError(null), "Unknown error");
});
