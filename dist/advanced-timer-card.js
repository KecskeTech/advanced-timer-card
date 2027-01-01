/**
 * Advanced Timer Card
 * A Home Assistant Lovelace card for controlling countdown timer entities.
 *
 * Version: 0.5.2
 * License: MIT
 */

export const CARD_VERSION = "0.5.2";

/**
 * Localization dictionary.
 *
 * To add a language, copy the `en` block, translate every value, and change
 * the key to the ISO language code (for example `de` or `hu`). Keep placeholders
 * such as `{time}` and `{hours}` unchanged. All UI text is read through this
 * dictionary, so no other code needs to change.
 */
export const TRANSLATIONS = {
  en: {
    card_name: "Advanced Timer Card",
    card_description: "One-tap timer for a Home Assistant timer helper.",
    required_config: "Select a timer helper in the card editor.",
    unsupported_entity:
      "Unsupported timer entity. Use a Home Assistant timer helper (timer.*).",
    unavailable: "Timer entity is unavailable.",
    presets_aria: "Timer presets",
    mode_label: "Timer input mode",
    mode_duration: "Duration",
    mode_until: "Until time",
    hours: "Hours",
    minutes: "Minutes",
    hour_short: "h",
    minute_short: "min",
    decrease_hours: "Decrease hours by one",
    increase_hours: "Increase hours by one",
    decrease_minutes: "Decrease minutes by five",
    increase_minutes: "Increase minutes by five",
    until_label: "Turn off at",
    max_hint: "Maximum: {duration}",
    until_hint: "That is {duration} from now.",
    cancel_timer: "Cancel timer",
    footer_idle: "No timer set",
    on_until: "On until {time}",
    on_until_tomorrow: "On until {time} tomorrow",
    on_until_datetime: "On until {datetime}",
    time_left: "{remaining} left",
    time_left_paused: "{remaining} left (paused)",
    for_duration: "for {duration}",
    error_zero: "Choose a duration longer than zero.",
    error_max: "Maximum timer duration is {duration}.",
    error_until_max: "That end time is more than {duration} away.",
    error_service: "Could not update timer: {error}",
    error_invalid_time: "Choose a valid end time.",
    duration_hours: "{hours} h",
    duration_minutes: "{minutes} min",
    duration_seconds: "{seconds} s",
    duration_short_hm: "{hours}h {minutes}m",
    duration_short_h: "{hours}h",
    duration_short_m: "{minutes}m",
    duration_short_s: "{seconds}s",
    editor_timer_entity: "Timer helper",
    editor_timer_entity_helper:
      "Pick a Home Assistant timer helper (timer.*). Create one under Settings > Devices & services > Helpers.",
    editor_switch_1: "Switch 1 (optional)",
    editor_switch_2: "Switch 2 (optional)",
    editor_on_start: "When timer starts",
    editor_on_finish: "When timer finishes",
    editor_action_none: "Do nothing",
    editor_action_turn_on: "Turn on",
    editor_action_turn_off: "Turn off",
    editor_switches_helper:
      "Card applies start actions immediately. Install the included blueprint so finish actions run and switch actions also work for voice or automation starts.",
    editor_default_mode: "Default mode",
    editor_presets: "Presets (minutes, comma separated)",
    editor_max_minutes: "Maximum minutes (optional cap)",
    editor_max_minutes_helper: "Leave empty for the 24 hour card limit.",
    editor_name: "Card title (optional)",
    editor_name_placeholder: "Use the timer entity name",
    editor_theme: "Color theme",
    editor_theme_default: "Current Home Assistant theme",
    editor_theme_ha_light: "Home Assistant vanilla light",
    editor_theme_ha_dark: "Home Assistant vanilla dark",
    editor_theme_helper:
      "Colors only. Choose Native Home Assistant under Style for the native look.",
    editor_time_format: "Time format",
    editor_time_format_auto: "Auto (Home Assistant setting)",
    editor_time_format_24: "24-hour",
    editor_time_format_12: "12-hour",
    editor_time_format_helper:
      "Controls displayed end times. Auto follows Home Assistant time format. The native Until time picker follows browser/OS locale.",
    editor_auto_setup: "Setup wizard",
    editor_auto_setup_helper:
      "Create the timer helper and finish automation automatically. Home Assistant admin user required.",
    editor_admin_only:
      "Setup wizard needs a Home Assistant admin user. Use the manual fields below.",
    wizard_title: "Setup wizard",
    wizard_intro:
      "Creates the timer helper, imports the blueprint, creates the finish automation, and fills this card config.",
    wizard_timer_name: "Timer helper name",
    wizard_timer_name_placeholder: "e.g. Boiler Timer",
    wizard_timer_name_helper:
      "Home Assistant creates the timer entity ID from this name.",
    wizard_switch_1: "Switch 1 (optional)",
    wizard_switch_2: "Switch 2 (optional)",
    wizard_create: "Create setup",
    wizard_creating: "Creating setup...",
    wizard_cancel: "Cancel",
    wizard_error_name: "Enter a timer helper name.",
    wizard_error_admin: "Setup wizard needs a Home Assistant admin user.",
    wizard_error_timer_exists:
      "Timer helper already exists: {name}. Pick it with the timer helper field instead.",
    wizard_error_blueprint: "Blueprint import failed: {error}",
    wizard_error_generic: "Setup failed: {error}",
    wizard_success:
      "Setup complete. Timer helper: {timer}. Automation: {automation}.",
    wizard_success_timer_only:
      "Setup complete. Timer helper: {timer}. No switch automation needed.",
    wizard_error_after_timer:
      "Timer helper created: {timer}. Finish automation failed: {error}. Use the finish automation button below to retry.",
    editor_save_automation: "Create or update finish automation",
    editor_save_automation_helper:
      "Uses this card's timer, switches, and actions. Run again after changing them.",
    editor_automation_saved: "Finish automation saved: {key}",
    editor_automation_missing:
      "Select a timer helper and at least one switch action first.",
    editor_automation_admin_only:
      "Finish automation needs a Home Assistant admin user.",
    editor_style: "Style",
    editor_style_default: "Classic (current)",
    editor_style_home_assistant: "Native Home Assistant",
    editor_style_helper:
      "Native uses a real Home Assistant card and controls. Theme below only changes colors.",
    editor_chips: "Chips (optional)",
    editor_chips_helper:
      "Show entity states next to the card title. Add an entity and enable Show name if needed.",
    editor_chip_show_name: "Show name",
    editor_chip_add: "Add chip",
    editor_chip_remove: "Remove",
    editor_chip_entity: "Entity",
    chip_unavailable: "Unavailable",
  },
};

const SUPPORTED_DOMAINS = ["timer"];
const SWITCH_DOMAINS = [
  "switch",
  "light",
  "fan",
  "input_boolean",
  "climate",
  "humidifier",
  "water_heater",
];
const ACTIONS = ["none", "turn_on", "turn_off"];
const DEFAULT_PRESETS = [15, 30, 60, 120];
const DEFAULT_MAX_SECONDS = 86400;
const THEME_IDS = ["default", "home-assistant-light", "home-assistant-dark"];
const STYLE_IDS = ["default", "home-assistant"];
const TIME_FORMAT_IDS = ["auto", "24", "12"];
export const BLUEPRINT_PATH = "KecskeTech/advanced_timer_card_switches.yaml";
export const BLUEPRINT_URL =
  "https://raw.githubusercontent.com/KecskeTech/advanced-timer-card/main/blueprints/automation/advanced_timer_card_switches.yaml";

/**
 * Built-in card palettes. `default` inherits the active Home Assistant theme.
 * The other two use Home Assistant's vanilla light and dark color values.
 */
export const THEMES = {
  default: {},
  "home-assistant-light": {
    "--primary-color": "#03a9f4",
    "--primary-text-color": "#212121",
    "--secondary-text-color": "#727272",
    "--primary-background-color": "#fafafa",
    "--card-background-color": "#ffffff",
    "--ha-card-background": "#ffffff",
    "--secondary-background-color": "#f5f5f5",
    "--divider-color": "#e0e0e0",
    "--ha-card-border-color": "#e0e0e0",
    "--error-color": "#db4437",
    "--warning-color": "#ff9800",
  },
  "home-assistant-dark": {
    "--primary-color": "#03a9f4",
    "--primary-text-color": "#e1e1e1",
    "--secondary-text-color": "#9b9b9b",
    "--primary-background-color": "#111111",
    "--card-background-color": "#1c1c1c",
    "--ha-card-background": "#1c1c1c",
    "--secondary-background-color": "#282828",
    "--divider-color": "#3a3a3a",
    "--ha-card-border-color": "#3a3a3a",
    "--error-color": "#ef5350",
    "--warning-color": "#ffa726",
  },
};

export function getThemeStyleAttribute(theme) {
  const palette = THEMES[theme];
  if (!palette || !Object.keys(palette).length) return "";
  const declarations = Object.entries(palette)
    .map(([name, value]) => `${name}: ${value};`)
    .join(" ");
  return ` style="${declarations}"`;
}

export function getLocaleCode(hass) {
  return (hass && hass.locale && hass.locale.language) || (hass && hass.language) || "en";
}

export function getLanguage(hass) {
  return String(getLocaleCode(hass)).toLowerCase().split("-")[0] || "en";
}

export function translate(language, key, vars = {}) {
  const dictionary = TRANSLATIONS[language] || TRANSLATIONS.en;
  const template = dictionary[key] ?? TRANSLATIONS.en[key] ?? key;
  return String(template).replace(/\{(\w+)\}/g, (match, name) =>
    Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match
  );
}

export function localize(hass, key, vars = {}) {
  return translate(getLanguage(hass), key, vars);
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function getTimerDomain(entityId) {
  if (typeof entityId !== "string" || !entityId.includes(".")) return "";
  const domain = entityId.split(".")[0];
  return SUPPORTED_DOMAINS.includes(domain) ? domain : "";
}

export function normalizePresets(value) {
  let raw = value;
  if (typeof raw === "string") {
    raw = raw.split(",");
  }
  if (!Array.isArray(raw)) raw = DEFAULT_PRESETS;
  const result = [];
  for (const item of raw) {
    const minutes = Number.parseInt(item, 10);
    if (Number.isFinite(minutes) && minutes > 0 && !result.includes(minutes)) {
      result.push(minutes);
    }
  }
  return result.length ? result : [...DEFAULT_PRESETS];
}

export function normalizeAction(value, fallback = "none") {
  return ACTIONS.includes(value) ? value : fallback;
}

export function normalizeChips(value) {
  if (!Array.isArray(value)) return [];
  const result = [];
  for (const item of value) {
    if (typeof item === "string") {
      const entity = item.trim();
      if (entity) result.push({ entity, show_name: false });
      continue;
    }
    if (!item || typeof item !== "object" || typeof item.entity !== "string") {
      continue;
    }
    result.push({
      entity: item.entity.trim(),
      show_name: Boolean(item.show_name),
    });
  }
  return result;
}

export function formatEntityState(stateObj, hass) {
  if (!stateObj) return localize(hass, "chip_unavailable");
  let text = "";
  if (hass && typeof hass.formatEntityState === "function") {
    try {
      text = hass.formatEntityState(stateObj);
    } catch (error) {
      text = "";
    }
  }
  if (!text) text = stateObj.state;
  text = String(text ?? "");
  const rawState = String(stateObj.state ?? "");
  const unit = stateObj.attributes && stateObj.attributes.unit_of_measurement;
  if (
    unit &&
    rawState !== "unknown" &&
    rawState !== "unavailable" &&
    !text.includes(unit)
  ) {
    text = `${text} ${unit}`;
  }
  return text;
}

export function normalizeConfig(config) {
  const source = config && typeof config === "object" ? config : {};
  const maxMinutes = Number.parseInt(source.max_minutes, 10);
  const timerEntity =
    typeof source.timer_entity === "string" ? source.timer_entity.trim() : "";
  const legacyTarget =
    typeof source.target_entity === "string" ? source.target_entity.trim() : "";
  const switch1 =
    (typeof source.switch_1_entity === "string"
      ? source.switch_1_entity.trim()
      : "") || legacyTarget;
  const switch2 =
    typeof source.switch_2_entity === "string" ? source.switch_2_entity.trim() : "";
  const legacyAction = ACTIONS.includes(source.on_apply)
    ? source.on_apply
    : undefined;
  const switch1StartFallback =
    legacyAction !== undefined ? legacyAction : switch1 ? "turn_on" : "none";
  return {
    timer_entity: timerEntity,
    switch_1_entity: switch1,
    switch_1_on_start: normalizeAction(
      source.switch_1_on_start,
      switch1StartFallback
    ),
    switch_1_on_finish: normalizeAction(
      source.switch_1_on_finish,
      switch1 ? "turn_off" : "none"
    ),
    switch_2_entity: switch2,
    switch_2_on_start: normalizeAction(
      source.switch_2_on_start,
      switch2 ? "turn_off" : "none"
    ),
    switch_2_on_finish: normalizeAction(
      source.switch_2_on_finish,
      switch2 ? "turn_off" : "none"
    ),
    default_mode: source.default_mode === "until" ? "until" : "duration",
    presets: normalizePresets(source.presets),
    max_minutes: Number.isFinite(maxMinutes) && maxMinutes > 0 ? maxMinutes : undefined,
    name: typeof source.name === "string" ? source.name.trim() : "",
    theme: THEME_IDS.includes(source.theme) ? source.theme : "default",
    style: STYLE_IDS.includes(source.style) ? source.style : "default",
    time_format: TIME_FORMAT_IDS.includes(String(source.time_format))
      ? String(source.time_format)
      : "auto",
    chips: normalizeChips(source.chips),
  };
}

export function hasSwitchAutomation(config) {
  const normalized = normalizeConfig(config);
  const active = (entity, start, finish) =>
    Boolean(entity) &&
    [start, finish].some((action) => action === "turn_on" || action === "turn_off");
  return (
    active(
      normalized.switch_1_entity,
      normalized.switch_1_on_start,
      normalized.switch_1_on_finish
    ) ||
    active(
      normalized.switch_2_entity,
      normalized.switch_2_on_start,
      normalized.switch_2_on_finish
    )
  );
}

export function buildAutomationKey(timerEntity) {
  const id =
    String(timerEntity || "")
      .replace(/^timer\./, "")
      .replace(/[^a-z0-9_]/gi, "_")
      .toLowerCase() || "timer";
  return `advanced_timer_card_${id}`;
}

export function buildSwitchAutomationConfig(config, timerEntity, timerName) {
  const normalized = normalizeConfig({ ...(config || {}), timer_entity: timerEntity });
  const input = { timer_entity: timerEntity };
  if (normalized.switch_1_entity) {
    input.switch_1_entity = normalized.switch_1_entity;
    input.switch_1_on_start = normalized.switch_1_on_start;
    input.switch_1_on_finish = normalized.switch_1_on_finish;
  }
  if (normalized.switch_2_entity) {
    input.switch_2_entity = normalized.switch_2_entity;
    input.switch_2_on_start = normalized.switch_2_on_start;
    input.switch_2_on_finish = normalized.switch_2_on_finish;
  }
  const name =
    (typeof timerName === "string" && timerName.trim()) ||
    String(timerEntity || "Timer");
  return {
    alias: `${name} switches`,
    description: "Switch actions for Advanced Timer Card.",
    use_blueprint: {
      path: BLUEPRINT_PATH,
      input,
    },
  };
}

export function isHassAdmin(hass) {
  return Boolean(hass && hass.user && hass.user.is_admin);
}

export function formatHassError(error) {
  if (!error) return "Unknown error";
  if (typeof error === "string") return error;
  if (error.body && typeof error.body.message === "string") return error.body.message;
  if (typeof error.message === "string") return error.message;
  if (typeof error.error === "string") return error.error;
  return String(error);
}

export function parseTimeToSeconds(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return Math.max(0, Math.floor(value));
  }
  if (typeof value !== "string") return null;
  const match = /^(\d+):(\d{1,2})(?::(\d{1,2}))?$/.exec(value.trim());
  if (!match) return null;
  const hours = Number.parseInt(match[1], 10);
  const minutes = Number.parseInt(match[2], 10);
  const seconds = match[3] === undefined ? 0 : Number.parseInt(match[3], 10);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes) || !Number.isFinite(seconds)) {
    return null;
  }
  if (minutes > 59 || seconds > 59) return null;
  return hours * 3600 + minutes * 60 + seconds;
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function getTimeZone(hass) {
  const localeTimeZone = hass && hass.locale && hass.locale.time_zone;
  if (typeof localeTimeZone === "string" && localeTimeZone.trim()) {
    return localeTimeZone.trim();
  }
  const configTimeZone = hass && hass.config && hass.config.time_zone;
  if (typeof configTimeZone === "string" && configTimeZone.trim()) {
    return configTimeZone.trim();
  }
  return undefined;
}

function getZonedDateParts(ms, timeZone) {
  const date = new Date(ms);
  if (!timeZone) {
    return {
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      day: date.getDate(),
      hour: date.getHours(),
      minute: date.getMinutes(),
      second: date.getSeconds(),
    };
  }
  let formatter;
  try {
    formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
  } catch (error) {
    return getZonedDateParts(ms, undefined);
  }
  const parts = {};
  for (const part of formatter.formatToParts(date)) {
    if (part.type !== "literal") {
      parts[part.type] = Number.parseInt(part.value, 10);
    }
  }
  return {
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: parts.hour === 24 ? 0 : parts.hour,
    minute: parts.minute,
    second: parts.second,
  };
}

function getTimeZoneOffsetMs(ms, timeZone) {
  const parts = getZonedDateParts(ms, timeZone);
  const asUtc = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second
  );
  const flooredMs = Math.floor(ms / 1000) * 1000;
  return asUtc - flooredMs;
}

export function zonedTimeToUtcMs(year, month, day, hour, minute, timeZone) {
  if (!timeZone) {
    return new Date(year, month - 1, day, hour, minute, 0, 0).getTime();
  }
  const target = Date.UTC(year, month - 1, day, hour, minute, 0, 0);
  const offsetGuess = getTimeZoneOffsetMs(target, timeZone);
  let result = target - offsetGuess;
  const offset = getTimeZoneOffsetMs(result, timeZone);
  result = target - offset;
  const offsetCheck = getTimeZoneOffsetMs(result, timeZone);
  if (offsetCheck !== offset) result = target - offsetCheck;
  return result;
}

function formatWithTimeZone(locale, options) {
  try {
    return new Intl.DateTimeFormat(locale, options);
  } catch (error) {
    const fallbackOptions = { ...options };
    delete fallbackOptions.timeZone;
    try {
      return new Intl.DateTimeFormat(locale, fallbackOptions);
    } catch (fallbackError) {
      return new Intl.DateTimeFormat("en", fallbackOptions);
    }
  }
}

export function resolveHour12(hass, setting = "auto") {
  const selected = String(setting ?? "auto").toLowerCase();
  if (selected === "12" || selected === "12h") return true;
  if (selected === "24" || selected === "24h") return false;

  const hassFormat = hass && hass.locale && hass.locale.time_format;
  if (hassFormat === "12" || hassFormat === 12 || hassFormat === "12h") return true;
  if (hassFormat === "24" || hassFormat === 24 || hassFormat === "24h") return false;
  if (typeof hassFormat === "boolean") return hassFormat;

  const timeZone = getTimeZone(hass);
  const browserLocale =
    (typeof navigator !== "undefined" &&
      navigator &&
      typeof navigator.language === "string" &&
      navigator.language) ||
    getLocaleCode(hass);
  try {
    const options = { hour: "2-digit", minute: "2-digit" };
    if (timeZone) options.timeZone = timeZone;
    const resolved = new Intl.DateTimeFormat(browserLocale, options).resolvedOptions();
    if (typeof resolved.hour12 === "boolean") return resolved.hour12;
  } catch (error) {
    // Fall through to Intl's default formatting.
  }
  return undefined;
}

export function formatEndTime(date, hass, nowMs = Date.now(), timeFormat = "auto") {
  const locale = getLocaleCode(hass);
  const timeZone = getTimeZone(hass);
  const hour12 = resolveHour12(hass, timeFormat);
  const timeOptions = { hour: "2-digit", minute: "2-digit" };
  if (hour12 !== undefined) timeOptions.hour12 = hour12;
  if (timeZone) timeOptions.timeZone = timeZone;
  const formatter = formatWithTimeZone(locale, timeOptions);
  const endMs = date instanceof Date ? date.getTime() : Number(date);
  const end = new Date(endMs);
  const endParts = getZonedDateParts(endMs, timeZone);
  const nowParts = getZonedDateParts(nowMs, timeZone);
  const sameDay =
    nowParts.year === endParts.year &&
    nowParts.month === endParts.month &&
    nowParts.day === endParts.day;

  if (sameDay) {
    return { text: formatter.format(end), tomorrow: false, sameDay: true };
  }

  const nextDate = new Date(
    Date.UTC(nowParts.year, nowParts.month - 1, nowParts.day + 1)
  );
  const isTomorrow =
    nextDate.getUTCFullYear() === endParts.year &&
    nextDate.getUTCMonth() + 1 === endParts.month &&
    nextDate.getUTCDate() === endParts.day;

  if (isTomorrow) {
    return { text: formatter.format(end), tomorrow: true, sameDay: false };
  }

  const dateOptions = {
    month: "short",
    day: "numeric",
    ...timeOptions,
  };
  const dateFormatter = formatWithTimeZone(locale, dateOptions);
  return { text: dateFormatter.format(end), tomorrow: false, sameDay: false };
}

export function formatOnUntil(
  endMs,
  hass,
  nowMs = Date.now(),
  timeFormat = "auto"
) {
  const formatted = formatEndTime(endMs, hass, nowMs, timeFormat);
  if (formatted.sameDay) {
    return localize(hass, "on_until", { time: formatted.text });
  }
  if (formatted.tomorrow) {
    return localize(hass, "on_until_tomorrow", { time: formatted.text });
  }
  return localize(hass, "on_until_datetime", { datetime: formatted.text });
}

export function formatDurationLong(totalSeconds, language = "en") {
  const safe = Math.max(0, Math.round(Number(totalSeconds) || 0));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const parts = [];
  if (hours) parts.push(translate(language, "duration_hours", { hours }));
  if (minutes) parts.push(translate(language, "duration_minutes", { minutes }));
  if (seconds && !hours && !minutes) {
    parts.push(translate(language, "duration_seconds", { seconds }));
  }
  if (!parts.length) {
    return translate(language, "duration_seconds", { seconds: 0 });
  }
  return parts.join(" ");
}

export function formatDurationShort(totalSeconds, language = "en") {
  const safe = Math.max(0, Math.round(Number(totalSeconds) || 0));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  if (hours && minutes) {
    return translate(language, "duration_short_hm", { hours, minutes });
  }
  if (hours) return translate(language, "duration_short_h", { hours });
  if (minutes) return translate(language, "duration_short_m", { minutes });
  return translate(language, "duration_short_s", { seconds });
}

export function formatRemaining(remainingMs) {
  const total = Math.max(0, Math.ceil(Number(remainingMs) / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  return hours ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function parseHourMinute(value) {
  if (typeof value !== "string") return null;
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const hours = Number.parseInt(match[1], 10);
  const minutes = Number.parseInt(match[2], 10);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return { hours, minutes };
}

export function getNextOccurrence(value, nowMs = Date.now(), timeZone = undefined) {
  const parsed = parseHourMinute(value);
  if (!parsed) return null;
  const nowParts = getZonedDateParts(nowMs, timeZone);
  let targetMs = zonedTimeToUtcMs(
    nowParts.year,
    nowParts.month,
    nowParts.day,
    parsed.hours,
    parsed.minutes,
    timeZone
  );
  if (targetMs <= nowMs) {
    const nextDate = new Date(
      Date.UTC(nowParts.year, nowParts.month - 1, nowParts.day + 1)
    );
    targetMs = zonedTimeToUtcMs(
      nextDate.getUTCFullYear(),
      nextDate.getUTCMonth() + 1,
      nextDate.getUTCDate(),
      parsed.hours,
      parsed.minutes,
      timeZone
    );
  }
  return new Date(targetMs);
}

export function defaultUntilValue(nowMs = Date.now(), timeZone = undefined) {
  const parts = getZonedDateParts(nowMs + 60 * 60 * 1000, timeZone);
  const roundedMinutes =
    Math.ceil((parts.hour * 60 + parts.minute) / 5) * 5;
  const normalized = roundedMinutes % 1440;
  const hour = Math.floor(normalized / 60);
  const minute = normalized % 60;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function dateToHourMinute(date, timeZone = undefined) {
  const ms = date instanceof Date ? date.getTime() : Number(date);
  const parts = getZonedDateParts(ms, timeZone);
  return `${String(parts.hour).padStart(2, "0")}:${String(parts.minute).padStart(2, "0")}`;
}

export function durationToUntilValue(
  seconds,
  nowMs = Date.now(),
  timeZone = undefined
) {
  const end = nowMs + Math.max(0, Number(seconds) || 0) * 1000;
  return dateToHourMinute(end, timeZone);
}

export function untilToDurationMinutes(
  untilValue,
  nowMs = Date.now(),
  maxMinutes = Number.POSITIVE_INFINITY,
  timeZone = undefined
) {
  const end = getNextOccurrence(untilValue, nowMs, timeZone);
  if (!end) return null;
  const seconds = Math.max(0, Math.round((end.getTime() - nowMs) / 1000));
  const minutes = Math.ceil(seconds / 60);
  return Math.min(minutes, Math.max(0, Math.floor(maxMinutes)));
}

export function getMaxSeconds(config = {}) {
  let max = DEFAULT_MAX_SECONDS;
  const configured = Number(config.max_minutes);
  if (Number.isFinite(configured) && configured > 0) {
    max = Math.min(max, configured * 60);
  }
  return Math.max(0, Math.floor(max));
}

export function stateToActiveTimer(stateObj, nowMs = Date.now()) {
  if (!stateObj) {
    return { active: false, paused: false, endMs: null, remainingMs: 0, rawSeconds: 0 };
  }
  const state = stateObj.state;
  if (state === "active") {
    const finishesAt = stateObj.attributes && stateObj.attributes.finishes_at;
    let endMs = finishesAt ? Date.parse(finishesAt) : NaN;
    const remaining = parseTimeToSeconds(stateObj.attributes && stateObj.attributes.remaining);
    if (!Number.isFinite(endMs) && remaining !== null) {
      endMs = nowMs + remaining * 1000;
    }
    const remainingMs = Number.isFinite(endMs) ? Math.max(0, endMs - nowMs) : 0;
    return {
      active: remainingMs > 0,
      paused: false,
      endMs: Number.isFinite(endMs) ? endMs : null,
      remainingMs,
      rawSeconds: Math.ceil(remainingMs / 1000),
    };
  }
  if (state === "paused") {
    const remaining = parseTimeToSeconds(stateObj.attributes && stateObj.attributes.remaining);
    const rawSeconds = remaining || 0;
    return {
      active: rawSeconds > 0,
      paused: true,
      endMs: rawSeconds > 0 ? nowMs + rawSeconds * 1000 : null,
      remainingMs: rawSeconds * 1000,
      rawSeconds,
    };
  }
  return { active: false, paused: false, endMs: null, remainingMs: 0, rawSeconds: 0 };
}

function isUnavailableState(stateObj) {
  if (!stateObj) return true;
  return stateObj.state === "unavailable" || stateObj.state === "unknown";
}

function renderIcon(name, size = 20) {
  const common = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
  if (name === "clock") {
    return `<svg ${common}><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>`;
  }
  if (name === "timer") {
    return `<svg ${common}><path d="M9 2h6"></path><path d="M12 14l3-3"></path><circle cx="12" cy="14" r="8"></circle></svg>`;
  }
  if (name === "stop") {
    return `<svg ${common}><rect x="6" y="6" width="12" height="12" rx="2"></rect></svg>`;
  }
  return "";
}

const CARD_STYLES = `
  :host {
    display: block;
    color: var(--primary-text-color, #1c1c1c);
    font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
  }
  * { box-sizing: border-box; }
  .card {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 16px;
    border-radius: var(--ha-card-border-radius, 12px);
    background: var(--ha-card-background, var(--card-background-color, transparent));
    border: 1px solid var(--ha-card-border-color, var(--divider-color, rgba(127,127,127,.22)));
    color: var(--primary-text-color, #1c1c1c);
  }
  .header {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .header-icon {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    color: var(--primary-color, #03a9f4);
    background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent);
    flex: 0 0 auto;
  }
  .title {
    flex: 0 1 auto;
    min-width: 0;
    font-size: 17px;
    font-weight: 600;
    line-height: 1.2;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .chips {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: 1 1 auto;
    min-width: 0;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .chips::-webkit-scrollbar { display: none; }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 26px;
    padding: 0 9px;
    border-radius: 999px;
    background: var(--secondary-background-color, rgba(127,127,127,.12));
    border: 1px solid var(--divider-color, rgba(127,127,127,.22));
    color: var(--primary-text-color, #1c1c1c);
    font-size: 12px;
    line-height: 1;
    white-space: nowrap;
    flex: 0 0 auto;
  }
  .chip-name {
    color: var(--secondary-text-color, #666);
    font-weight: 500;
  }
  .chip-state { font-weight: 600; }
  .chip.unavailable { opacity: .55; }
  .chip-name[hidden], .error[hidden] { display: none; }
  .presets {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(68px, 1fr));
    gap: 8px;
  }
  button, input, select {
    font: inherit;
    color: inherit;
  }
  .preset, .mode-btn, .stepper-btn, .secondary {
    border: 0;
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  .preset {
    min-height: 40px;
    padding: 8px 10px;
    border-radius: 10px;
    background: var(--secondary-background-color, rgba(127,127,127,.12));
    color: var(--primary-text-color, #1c1c1c);
    font-weight: 600;
    transition: background .15s ease, transform .1s ease;
  }
  .preset:hover:not(:disabled) { background: color-mix(in srgb, var(--primary-color, #03a9f4) 16%, var(--secondary-background-color, rgba(127,127,127,.12))); }
  .preset:active:not(:disabled) { transform: scale(.97); }
  .preset:disabled, button:disabled, input:disabled, select:disabled {
    opacity: .42;
    cursor: not-allowed;
  }
  .mode-switch {
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 4px;
    gap: 4px;
    border-radius: 12px;
    background: var(--secondary-background-color, rgba(127,127,127,.12));
  }
  .mode-btn {
    min-height: 36px;
    border-radius: 9px;
    background: transparent;
    color: var(--secondary-text-color, #666);
    font-weight: 600;
  }
  .mode-btn[aria-selected="true"] {
    background: var(--card-background-color, var(--ha-card-background, #fff));
    color: var(--primary-color, #03a9f4);
    box-shadow: 0 1px 4px rgba(0,0,0,.16);
  }
  .panel[hidden] { display: none; }
  .stepper-row {
    display: grid;
    grid-template-columns: 1fr 42px 64px 42px 34px;
    align-items: center;
    gap: 8px;
    min-height: 48px;
  }
  .stepper-label {
    color: var(--secondary-text-color, #666);
    font-size: 14px;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .stepper-btn {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: var(--secondary-background-color, rgba(127,127,127,.12));
    color: var(--primary-text-color, #1c1c1c);
    font-size: 23px;
    line-height: 1;
    display: grid;
    place-items: center;
  }
  .stepper-btn:hover:not(:disabled) {
    background: color-mix(in srgb, var(--primary-color, #03a9f4) 16%, var(--secondary-background-color, rgba(127,127,127,.12)));
  }
  .stepper-input {
    width: 100%;
    height: 42px;
    border: 1px solid var(--divider-color, rgba(127,127,127,.28));
    border-radius: 10px;
    background: var(--secondary-background-color, rgba(127,127,127,.08));
    color: var(--primary-text-color, #1c1c1c);
    text-align: center;
    font-size: 18px;
    font-weight: 600;
    padding: 0 6px;
    appearance: textfield;
    -moz-appearance: textfield;
  }
  .stepper-input::-webkit-inner-spin-button,
  .stepper-input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
  .stepper-input:focus, .until-input:focus {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 1px;
  }
  .unit {
    color: var(--secondary-text-color, #666);
    font-size: 13px;
    min-width: 24px;
  }
  .hint {
    margin-top: 4px;
    color: var(--secondary-text-color, #666);
    font-size: 12px;
    line-height: 1.35;
  }
  .until-panel {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .until-label {
    color: var(--secondary-text-color, #666);
    font-size: 14px;
  }
  .until-input {
    width: 100%;
    min-height: 48px;
    padding: 8px 12px;
    border: 1px solid var(--divider-color, rgba(127,127,127,.28));
    border-radius: 10px;
    background: var(--secondary-background-color, rgba(127,127,127,.08));
    color: var(--primary-text-color, #1c1c1c);
    font-size: 18px;
    font-weight: 600;
  }
  .footer-row {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .footer-actions {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .footer {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding-top: 2px;
    min-height: 38px;
  }
  .footer-main {
    font-size: 15px;
    font-weight: 600;
    color: var(--primary-text-color, #1c1c1c);
  }
  .footer-sub {
    font-size: 12px;
    color: var(--secondary-text-color, #666);
    min-height: 16px;
  }
  .error {
    padding: 9px 11px;
    border-radius: 9px;
    background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent);
    color: var(--error-color, #db4437);
    font-size: 13px;
    line-height: 1.35;
  }
  .secondary {
    min-height: 40px;
    border-radius: 10px;
    background: transparent;
    color: var(--secondary-text-color, #666);
    border: 1px solid var(--divider-color, rgba(127,127,127,.28));
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    font-weight: 600;
  }
  .secondary:hover:not(:disabled) {
    color: var(--error-color, #db4437);
    border-color: color-mix(in srgb, var(--error-color, #db4437) 40%, var(--divider-color, rgba(127,127,127,.28)));
  }
  .message {
    padding: 16px;
    border-radius: var(--ha-card-border-radius, 12px);
    border: 1px solid var(--divider-color, rgba(127,127,127,.22));
    color: var(--secondary-text-color, #666);
    font-size: 14px;
    line-height: 1.4;
  }

  /* Native Home Assistant style: ha-card supplies the native surface. */
  .native-card {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-4, 16px);
    padding: var(--ha-space-4, 16px);
    color: var(--primary-text-color);
    font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, sans-serif));
    font-size: var(--ha-font-size-m, 14px);
    box-sizing: border-box;
  }
  .native-card .header {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    min-width: 0;
  }
  .native-header-icon {
    flex: 0 0 auto;
    --tile-icon-size: 36px;
    --tile-icon-color: var(--primary-color);
    --mdc-icon-size: 24px;
  }
  .native-card .title {
    flex: 0 1 auto;
    min-width: 0;
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: var(--ha-line-height-condensed, 1.2);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .native-card .chip {
    height: 24px;
    border: 0;
    border-radius: var(--ha-border-radius-pill, 999px);
    background: var(--ha-color-fill-neutral-normal-resting, var(--secondary-background-color, rgba(127,127,127,.12)));
    font-size: var(--ha-font-size-xs, 11px);
  }
  .native-card .presets {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(68px, 1fr));
    gap: var(--ha-space-2, 8px);
  }
  .native-preset { width: 100%; }
  .native-mode-switch {
    display: flex;
    align-items: stretch;
    border-bottom: 1px solid var(--divider-color);
  }
  .native-mode-btn {
    flex: 1 1 0;
    min-height: 40px;
    padding: 0 var(--ha-space-2, 8px);
    border: 0;
    border-bottom: 2px solid transparent;
    margin-bottom: -1px;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    cursor: pointer;
    transition: color var(--ha-animation-duration-fast, .15s) ease;
  }
  .native-mode-btn[aria-selected="true"] {
    color: var(--primary-color);
    border-bottom-color: var(--primary-color);
  }
  .native-mode-btn:disabled { opacity: .4; cursor: not-allowed; }
  .native-stepper-btn {
    --ha-icon-button-size: 40px;
    --mdc-icon-size: 20px;
    color: var(--primary-text-color);
  }
  .native-stepper-btn[disabled] { opacity: .38; pointer-events: none; }
  .native-card .stepper-label {
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-m, 14px);
  }
  .native-card .stepper-input {
    width: 100%;
    height: 40px;
    padding: 0 8px;
    border: 1px solid transparent;
    border-radius: var(--ha-border-radius-md, 8px);
    background: var(--ha-color-fill-neutral-normal-resting, var(--secondary-background-color, rgba(127,127,127,.12)));
    color: var(--primary-text-color);
    text-align: center;
    font: inherit;
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
    appearance: textfield;
    -moz-appearance: textfield;
  }
  .native-card .stepper-input::-webkit-inner-spin-button,
  .native-card .stepper-input::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  .native-card .unit {
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 12px);
    min-width: 24px;
  }
  .native-card .hint {
    margin-top: var(--ha-space-1, 4px);
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 12px);
    line-height: 1.35;
  }
  .native-card .until-label {
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-m, 14px);
  }
  .native-card .until-input {
    width: 100%;
    min-height: 44px;
    padding: 8px 12px;
    border: 1px solid transparent;
    border-radius: var(--ha-border-radius-md, 8px);
    background: var(--ha-color-fill-neutral-normal-resting, var(--secondary-background-color, rgba(127,127,127,.12)));
    color: var(--primary-text-color);
    font: inherit;
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .native-card .stepper-input:focus,
  .native-card .until-input:focus {
    outline: none;
    box-shadow: 0 0 0 2px var(--primary-color);
  }
  .native-card .footer-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: var(--ha-space-3, 12px);
  }
  .native-card .footer {
    flex: 1 1 auto;
    min-width: 0;
    min-height: 0;
    padding-top: 0;
  }
  .native-card .footer-actions {
    flex: 0 0 auto;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: var(--ha-space-3, 12px);
  }
  .native-card .footer-main {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.25;
  }
  .native-card .footer-sub {
    font-size: var(--ha-font-size-s, 12px);
    line-height: 1.25;
    min-height: 15px;
    color: var(--secondary-text-color);
  }
  .native-card .error {
    max-width: 220px;
    padding: 7px 9px;
    border-radius: var(--ha-border-radius-md, 8px);
    font-size: var(--ha-font-size-s, 12px);
  }
  .native-cancel {
    --ha-button-height: 40px;
  }
  .native-cancel ha-icon { --mdc-icon-size: 18px; }
  .native-card .panel[hidden] { display: none; }

  /* Desktop: 6 grid rows give comfortable spacing and still fit the Cancel button. */
  @media (min-width: 768px) {
    .card {
      gap: 12px;
      padding: 14px;
    }
    .header-icon {
      width: 36px;
      height: 36px;
    }
    .title { font-size: 16px; }
    .chip { height: 24px; font-size: 11px; padding: 0 8px; }
    .presets { gap: 8px; }
    .preset { min-height: 38px; padding: 7px 10px; }
    .mode-switch { padding: 4px; }
    .mode-btn { min-height: 34px; }
    .stepper-row {
      grid-template-columns: 1fr 40px 64px 40px 34px;
      gap: 9px;
      min-height: 44px;
    }
    .stepper-label { font-size: 14px; }
    .stepper-btn { width: 40px; height: 40px; font-size: 22px; }
    .stepper-input { height: 40px; font-size: 18px; }
    .until-label { font-size: 14px; }
    .until-input { min-height: 44px; padding: 8px 12px; font-size: 18px; }
    .hint { margin-top: 5px; font-size: 12px; line-height: 1.35; }
    .footer-row {
      flex-direction: row;
      align-items: center;
      gap: 12px;
    }
    .footer {
      flex: 1 1 auto;
      min-width: 0;
      min-height: 0;
      padding-top: 0;
    }
    .footer-actions {
      flex: 0 0 auto;
      flex-direction: row;
      align-items: center;
      gap: 12px;
    }
    .footer-actions .error { max-width: 220px; padding: 7px 9px; font-size: 12px; }
    .secondary { min-height: 40px; padding: 0 14px; }
    .footer-main { font-size: 15px; line-height: 1.25; }
    .footer-sub { font-size: 12px; line-height: 1.25; min-height: 15px; }
  }
`;

if (typeof HTMLElement !== "undefined") {
class AdvancedTimerCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._wizardOpen = false;
    this._wizardBusy = false;
    this._wizardData = null;
    this._wizardError = "";
    this._wizardSuccess = "";
    this._automationBusy = false;
    this._automationMessage = null;
  }

  set hass(hass) {
    const wasAdmin = isHassAdmin(this._hass);
    this._hass = hass;
    if (!this.shadowRoot) return;
    this.shadowRoot.querySelectorAll("ha-entity-picker").forEach((picker) => {
      picker.hass = hass;
    });
    if (this._config && isHassAdmin(hass) !== wasAdmin) this._render();
  }

  get hass() {
    return this._hass;
  }

  setConfig(config) {
    this._config = { ...(config || {}) };
    this._render();
  }

  _emit(patch) {
    const next = { ...this._config, ...patch };
    if ("switch_1_entity" in patch || "switch_1_on_start" in patch) {
      delete next.target_entity;
      delete next.on_apply;
    }
    for (const key of Object.keys(next)) {
      if (next[key] === undefined || next[key] === null || next[key] === "") {
        if (key !== "type") delete next[key];
      }
    }
    if (next.type === undefined && this._config.type !== undefined) {
      next.type = this._config.type;
    }
    this._config = { ...next };
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        bubbles: true,
        composed: true,
        detail: { config: next },
      })
    );
  }

  _openWizard() {
    const config = normalizeConfig(this._config);
    const has1 = Boolean(config.switch_1_entity);
    const has2 = Boolean(config.switch_2_entity);
    this._wizardOpen = true;
    this._wizardError = "";
    this._wizardSuccess = "";
    this._wizardData = {
      name: "",
      switch_1_entity: config.switch_1_entity || "",
      switch_1_on_start: has1 ? config.switch_1_on_start : "turn_on",
      switch_1_on_finish: has1 ? config.switch_1_on_finish : "turn_off",
      switch_2_entity: config.switch_2_entity || "",
      switch_2_on_start: has2 ? config.switch_2_on_start : "turn_off",
      switch_2_on_finish: has2 ? config.switch_2_on_finish : "turn_off",
    };
    this._render();
  }

  _closeWizard() {
    this._wizardOpen = false;
    this._wizardData = null;
    this._wizardError = "";
    this._render();
  }

  async _ensureBlueprint() {
    const hass = this._hass;
    if (!hass || typeof hass.callWS !== "function") {
      throw new Error("Home Assistant WebSocket API unavailable.");
    }
    const blueprints = await hass.callWS({
      type: "blueprint/list",
      domain: "automation",
    });
    if (blueprints && Object.prototype.hasOwnProperty.call(blueprints, BLUEPRINT_PATH)) {
      return;
    }
    let imported;
    try {
      imported = await hass.callWS({
        type: "blueprint/import",
        url: BLUEPRINT_URL,
      });
    } catch (error) {
      throw new Error(
        localize(hass, "wizard_error_blueprint", {
          error: formatHassError(error),
        })
      );
    }
    if (!imported || typeof imported.raw_data !== "string") {
      throw new Error(
        localize(hass, "wizard_error_blueprint", {
          error: "Invalid import response.",
        })
      );
    }
    try {
      await hass.callWS({
        type: "blueprint/save",
        domain: "automation",
        path: BLUEPRINT_PATH,
        yaml: imported.raw_data,
        source_url: BLUEPRINT_URL,
        allow_override: false,
      });
    } catch (error) {
      const message = formatHassError(error);
      if (!/already_exists|already exists/i.test(message)) throw error;
    }
  }

  async _createTimerHelper(name) {
    const hass = this._hass;
    if (!hass || typeof hass.callWS !== "function") {
      throw new Error("Home Assistant WebSocket API unavailable.");
    }
    const items = await hass.callWS({ type: "timer/list" });
    const existing = Array.isArray(items)
      ? items.find(
          (item) =>
            String(item && item.name ? item.name : "")
              .trim()
              .toLowerCase() === name.toLowerCase()
        )
      : null;
    if (existing) {
      throw new Error(
        localize(hass, "wizard_error_timer_exists", {
          name: existing.name || name,
        })
      );
    }
    const item = await hass.callWS({
      type: "timer/create",
      name,
      icon: "mdi:timer-outline",
    });
    if (!item || !item.id) throw new Error("Invalid timer helper response.");
    return `timer.${item.id}`;
  }

  async _saveSwitchAutomation(config, timerName) {
    if (!hasSwitchAutomation(config)) return "";
    const automation = buildSwitchAutomationConfig(
      config,
      config.timer_entity,
      timerName
    );
    await this._ensureBlueprint();
    const key = buildAutomationKey(config.timer_entity);
    await this._hass.callApi(
      "POST",
      `config/automation/config/${key}`,
      automation
    );
    return key;
  }

  async _runWizard() {
    if (this._wizardBusy) return;
    const data = this._wizardData || {};
    const name = String(data.name || "").trim();
    const hass = this._hass;
    if (!name) {
      this._wizardError = localize(hass, "wizard_error_name");
      this._render();
      return;
    }
    if (!isHassAdmin(hass)) {
      this._wizardError = localize(hass, "wizard_error_admin");
      this._render();
      return;
    }
    this._wizardBusy = true;
    this._wizardError = "";
    this._wizardSuccess = "";
    this._render();

    let timerEntity = "";
    let automationKey = "";
    let automationError = "";
    try {
      timerEntity = await this._createTimerHelper(name);
      const configForSave = normalizeConfig({
        ...this._config,
        timer_entity: timerEntity,
        switch_1_entity: data.switch_1_entity || "",
        switch_1_on_start: data.switch_1_entity
          ? data.switch_1_on_start
          : "",
        switch_1_on_finish: data.switch_1_entity
          ? data.switch_1_on_finish
          : "",
        switch_2_entity: data.switch_2_entity || "",
        switch_2_on_start: data.switch_2_entity
          ? data.switch_2_on_start
          : "",
        switch_2_on_finish: data.switch_2_entity
          ? data.switch_2_on_finish
          : "",
      });
      if (hasSwitchAutomation(configForSave)) {
        try {
          automationKey = await this._saveSwitchAutomation(configForSave, name);
        } catch (error) {
          automationError = formatHassError(error);
        }
      }
      const patch = {
        timer_entity: timerEntity,
        switch_1_entity: configForSave.switch_1_entity || "",
        switch_1_on_start: configForSave.switch_1_entity
          ? configForSave.switch_1_on_start
          : "",
        switch_1_on_finish: configForSave.switch_1_entity
          ? configForSave.switch_1_on_finish
          : "",
        switch_2_entity: configForSave.switch_2_entity || "",
        switch_2_on_start: configForSave.switch_2_entity
          ? configForSave.switch_2_on_start
          : "",
        switch_2_on_finish: configForSave.switch_2_entity
          ? configForSave.switch_2_on_finish
          : "",
      };
      this._wizardOpen = false;
      this._wizardData = null;
      this._wizardBusy = false;
      if (automationError) {
        this._wizardError = localize(hass, "wizard_error_after_timer", {
          timer: timerEntity,
          error: automationError,
        });
        this._wizardSuccess = "";
      } else {
        this._wizardSuccess = automationKey
          ? localize(hass, "wizard_success", {
              timer: timerEntity,
              automation: automationKey,
            })
          : localize(hass, "wizard_success_timer_only", { timer: timerEntity });
        this._wizardError = "";
      }
      this._emit(patch);
      this._render();
    } catch (error) {
      this._wizardBusy = false;
      this._wizardError = localize(hass, "wizard_error_generic", {
        error: formatHassError(error),
      });
      this._render();
    }
  }

  async _saveAutomationFromConfig() {
    if (this._automationBusy) return;
    const hass = this._hass;
    const config = normalizeConfig(this._config);
    if (!config.timer_entity || !hasSwitchAutomation(config)) {
      this._automationMessage = {
        type: "error",
        text: localize(hass, "editor_automation_missing"),
      };
      this._render();
      return;
    }
    if (!isHassAdmin(hass)) {
      this._automationMessage = {
        type: "error",
        text: localize(hass, "editor_automation_admin_only"),
      };
      this._render();
      return;
    }
    this._automationBusy = true;
    this._automationMessage = null;
    this._render();
    try {
      const state = hass.states && hass.states[config.timer_entity];
      const timerName =
        (state && state.attributes && state.attributes.friendly_name) || "";
      const key = await this._saveSwitchAutomation(config, timerName);
      this._automationMessage = {
        type: "success",
        text: localize(hass, "editor_automation_saved", { key }),
      };
    } catch (error) {
      this._automationMessage = {
        type: "error",
        text: formatHassError(error),
      };
    } finally {
      this._automationBusy = false;
      this._render();
    }
  }

  _renderWizard(t, data) {
    const actionOptions = (selected) =>
      [
        ["none", "editor_action_none"],
        ["turn_on", "editor_action_turn_on"],
        ["turn_off", "editor_action_turn_off"],
      ]
        .map(
          ([value, key]) =>
            `<option value="${value}"${value === selected ? " selected" : ""}>${escapeHtml(t(key))}</option>`
        )
        .join("");
    const switchBlock = (index, entity, start, finish) => `
      <div class="switch-block">
        <div class="field">
          <label>${escapeHtml(t(index === 1 ? "wizard_switch_1" : "wizard_switch_2"))}</label>
          <ha-entity-picker data-ref="wizardSwitch${index}"></ha-entity-picker>
        </div>
        <div class="row">
          <div class="field">
            <label>${escapeHtml(t("editor_on_start"))}</label>
            <select data-ref="wizardSwitch${index}Start">${actionOptions(start)}</select>
          </div>
          <div class="field">
            <label>${escapeHtml(t("editor_on_finish"))}</label>
            <select data-ref="wizardSwitch${index}Finish">${actionOptions(finish)}</select>
          </div>
        </div>
      </div>`;
    return `
      <div class="wizard-backdrop" data-ref="wizardBackdrop">
        <div class="wizard" role="dialog" aria-modal="true" aria-label="${escapeHtml(t("wizard_title"))}">
          <h3>${escapeHtml(t("wizard_title"))}</h3>
          <div class="helper">${escapeHtml(t("wizard_intro"))}</div>
          ${this._wizardError ? `<div class="banner error">${escapeHtml(this._wizardError)}</div>` : ""}
          <div class="field">
            <label>${escapeHtml(t("wizard_timer_name"))}</label>
            <input data-ref="wizardName" type="text" value="${escapeHtml(data.name || "")}" placeholder="${escapeHtml(t("wizard_timer_name_placeholder"))}">
            <div class="helper">${escapeHtml(t("wizard_timer_name_helper"))}</div>
          </div>
          ${switchBlock(1, data.switch_1_entity, data.switch_1_on_start, data.switch_1_on_finish)}
          ${switchBlock(2, data.switch_2_entity, data.switch_2_on_start, data.switch_2_on_finish)}
          ${!isHassAdmin(this._hass) ? `<div class="helper">${escapeHtml(t("wizard_error_admin"))}</div>` : ""}
          <div class="wizard-actions">
            <button type="button" class="action secondary-style" data-action="close-wizard">${escapeHtml(t("wizard_cancel"))}</button>
            <button type="button" class="action" data-action="run-wizard"${this._wizardBusy || !isHassAdmin(this._hass) ? " disabled" : ""}>${escapeHtml(t(this._wizardBusy ? "wizard_creating" : "wizard_create"))}</button>
          </div>
        </div>
      </div>`;
  }

  _render() {
    const language = getLanguage(this._hass);
    const t = (key, vars) => translate(language, key, vars);
    const config = normalizeConfig(this._config);
    const data = this._wizardData || {};
    const presets = config.presets.join(", ");
    const chipRows = config.chips
      .map(
        (chip, index) => `
        <div class="chip-row">
          <ha-entity-picker data-ref="chipEntity${index}"></ha-entity-picker>
          <label class="chip-toggle"><input type="checkbox" data-ref="chipShowName${index}"${chip.show_name ? " checked" : ""}> ${escapeHtml(t("editor_chip_show_name"))}</label>
          <button type="button" class="action secondary-style" data-action="remove-chip" data-chip-index="${index}">${escapeHtml(t("editor_chip_remove"))}</button>
        </div>`
      )
      .join("");
    const actionOptions = (selected) =>
      [
        ["none", "editor_action_none"],
        ["turn_on", "editor_action_turn_on"],
        ["turn_off", "editor_action_turn_off"],
      ]
        .map(
          ([value, key]) =>
            `<option value="${value}"${value === selected ? " selected" : ""}>${escapeHtml(t(key))}</option>`
        )
        .join("");

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; color: var(--primary-text-color, #1c1c1c); }
        * { box-sizing: border-box; }
        .editor { display: flex; flex-direction: column; gap: 14px; padding: 4px 0 8px; }
        .field { display: flex; flex-direction: column; gap: 5px; }
        label { font-size: 13px; font-weight: 600; color: var(--primary-text-color, #1c1c1c); }
        .helper { font-size: 12px; line-height: 1.35; color: var(--secondary-text-color, #666); }
        input, select {
          width: 100%;
          min-height: 42px;
          padding: 8px 10px;
          border: 1px solid var(--divider-color, rgba(127,127,127,.28));
          border-radius: 8px;
          background: var(--secondary-background-color, rgba(127,127,127,.08));
          color: var(--primary-text-color, #1c1c1c);
          font: inherit;
          font-size: 14px;
        }
        ha-entity-picker { display: block; --mdc-typography-subtitle1-font-size: 14px; }
        .row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .chip-list { display: flex; flex-direction: column; gap: 8px; }
        .chip-row { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: 8px; }
        .chip-toggle { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 500; white-space: nowrap; }
        .chip-toggle input[type="checkbox"] { width: 18px; height: 18px; min-height: 18px; padding: 0; accent-color: var(--primary-color, #03a9f4); }
        .chip-row button.action { min-height: 36px; padding: 6px 10px; }
        .switch-block { display: flex; flex-direction: column; gap: 8px; padding: 12px; border: 1px solid var(--divider-color, rgba(127,127,127,.28)); border-radius: 10px; }
        .setup-box { display: flex; flex-direction: column; gap: 8px; padding: 12px; border: 1px solid var(--primary-color, #03a9f4); border-radius: 10px; background: color-mix(in srgb, var(--primary-color, #03a9f4) 6%, transparent); }
        button.action {
          min-height: 40px;
          padding: 8px 14px;
          border-radius: 8px;
          font: inherit;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          border: 1px solid var(--primary-color, #03a9f4);
          background: var(--primary-color, #03a9f4);
          color: var(--text-primary-color, #fff);
        }
        button.action.secondary-style {
          background: transparent;
          color: var(--primary-color, #03a9f4);
        }
        button.action:disabled { opacity: .6; cursor: default; }
        .banner { padding: 9px 11px; border-radius: 8px; font-size: 13px; line-height: 1.35; }
        .banner.error { background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent); color: var(--error-color, #db4437); }
        .banner.success { background: color-mix(in srgb, var(--success-color, #43a047) 14%, transparent); color: var(--success-color, #43a047); }
        .wizard-backdrop { position: fixed; inset: 0; z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(0,0,0,.45); }
        .wizard { width: min(520px, 100%); max-height: calc(100vh - 32px); overflow-y: auto; display: flex; flex-direction: column; gap: 12px; padding: 16px; border-radius: 14px; background: var(--card-background-color, #fff); color: var(--primary-text-color, #1c1c1c); box-shadow: 0 12px 40px rgba(0,0,0,.35); }
        .wizard h3 { margin: 0; font-size: 17px; }
        .wizard-actions { display: flex; justify-content: flex-end; gap: 8px; }
        @media (max-width: 420px) { .row { grid-template-columns: 1fr; } }
      </style>
      <div class="editor">
        <div class="setup-box">
          <button type="button" class="action" data-action="open-wizard"${this._wizardBusy ? " disabled" : ""}>${escapeHtml(t("editor_auto_setup"))}</button>
          <div class="helper">${escapeHtml(t(isHassAdmin(this._hass) ? "editor_auto_setup_helper" : "editor_admin_only"))}</div>
          ${this._wizardSuccess ? `<div class="banner success">${escapeHtml(this._wizardSuccess)}</div>` : ""}
          ${!this._wizardOpen && this._wizardError ? `<div class="banner error">${escapeHtml(this._wizardError)}</div>` : ""}
        </div>
        <div class="field">
          <label>${escapeHtml(t("editor_timer_entity"))}</label>
          <ha-entity-picker data-ref="timerEntity"></ha-entity-picker>
          <div class="helper">${escapeHtml(t("editor_timer_entity_helper"))}</div>
        </div>
        <div class="switch-block">
          <div class="field">
            <label>${escapeHtml(t("editor_switch_1"))}</label>
            <ha-entity-picker data-ref="switch1Entity"></ha-entity-picker>
          </div>
          <div class="row">
            <div class="field">
              <label>${escapeHtml(t("editor_on_start"))}</label>
              <select data-ref="switch1Start">${actionOptions(config.switch_1_on_start)}</select>
            </div>
            <div class="field">
              <label>${escapeHtml(t("editor_on_finish"))}</label>
              <select data-ref="switch1Finish">${actionOptions(config.switch_1_on_finish)}</select>
            </div>
          </div>
        </div>
        <div class="switch-block">
          <div class="field">
            <label>${escapeHtml(t("editor_switch_2"))}</label>
            <ha-entity-picker data-ref="switch2Entity"></ha-entity-picker>
          </div>
          <div class="row">
            <div class="field">
              <label>${escapeHtml(t("editor_on_start"))}</label>
              <select data-ref="switch2Start">${actionOptions(config.switch_2_on_start)}</select>
            </div>
            <div class="field">
              <label>${escapeHtml(t("editor_on_finish"))}</label>
              <select data-ref="switch2Finish">${actionOptions(config.switch_2_on_finish)}</select>
            </div>
          </div>
        </div>
        <div class="helper">${escapeHtml(t("editor_switches_helper"))}</div>
        <div class="row">
          <div class="field">
            <label>${escapeHtml(t("editor_default_mode"))}</label>
            <select data-ref="defaultMode">
              <option value="duration">${escapeHtml(t("mode_duration"))}</option>
              <option value="until">${escapeHtml(t("mode_until"))}</option>
            </select>
          </div>
          <div class="field">
            <label>${escapeHtml(t("editor_max_minutes"))}</label>
            <input data-ref="maxMinutes" type="number" min="1" step="1" placeholder="1440">
          </div>
        </div>
        <div class="helper">${escapeHtml(t("editor_max_minutes_helper"))}</div>
        <div class="field">
          <label>${escapeHtml(t("editor_style"))}</label>
          <select data-ref="style">
            <option value="default">${escapeHtml(t("editor_style_default"))}</option>
            <option value="home-assistant">${escapeHtml(t("editor_style_home_assistant"))}</option>
          </select>
          <div class="helper">${escapeHtml(t("editor_style_helper"))}</div>
        </div>
        <div class="field">
          <label>${escapeHtml(t("editor_time_format"))}</label>
          <select data-ref="timeFormat">
            <option value="auto">${escapeHtml(t("editor_time_format_auto"))}</option>
            <option value="24">${escapeHtml(t("editor_time_format_24"))}</option>
            <option value="12">${escapeHtml(t("editor_time_format_12"))}</option>
          </select>
          <div class="helper">${escapeHtml(t("editor_time_format_helper"))}</div>
        </div>
        <div class="field">
          <label>${escapeHtml(t("editor_theme"))}</label>
          <select data-ref="theme">
            <option value="default">${escapeHtml(t("editor_theme_default"))}</option>
            <option value="home-assistant-light">${escapeHtml(t("editor_theme_ha_light"))}</option>
            <option value="home-assistant-dark">${escapeHtml(t("editor_theme_ha_dark"))}</option>
          </select>
          <div class="helper">${escapeHtml(t("editor_theme_helper"))}</div>
        </div>
        <div class="field">
          <label>${escapeHtml(t("editor_presets"))}</label>
          <input data-ref="presets" type="text" value="${escapeHtml(presets)}" placeholder="15, 30, 60, 120">
        </div>
        <div class="field">
          <label>${escapeHtml(t("editor_name"))}</label>
          <input data-ref="name" type="text" value="${escapeHtml(config.name)}" placeholder="${escapeHtml(t("editor_name_placeholder"))}">
        </div>
        <div class="field">
          <label>${escapeHtml(t("editor_chips"))}</label>
          <div class="chip-list">${chipRows}</div>
          <button type="button" class="action secondary-style" data-action="add-chip">${escapeHtml(t("editor_chip_add"))}</button>
          <div class="helper">${escapeHtml(t("editor_chips_helper"))}</div>
        </div>
        <div class="field">
          <button type="button" class="action secondary-style" data-action="save-automation"${this._automationBusy ? " disabled" : ""}>${escapeHtml(t(this._automationBusy ? "wizard_creating" : "editor_save_automation"))}</button>
          <div class="helper">${escapeHtml(t(isHassAdmin(this._hass) ? "editor_save_automation_helper" : "editor_automation_admin_only"))}</div>
          ${this._automationMessage ? `<div class="banner ${this._automationMessage.type}">${escapeHtml(this._automationMessage.text)}</div>` : ""}
        </div>
      </div>
      ${
        this._wizardOpen
          ? this._renderWizard(t, data)
          : ""
      }
    `;

    const pickerFor = (name, domains) => {
      const picker = this.shadowRoot.querySelector(`[data-ref="${name}"]`);
      picker.hass = this._hass;
      picker.includeDomains = domains;
      picker.allowCustomEntity = false;
      return picker;
    };

    const bindPicker = (ref, domains, value, key) => {
      const picker = pickerFor(ref, domains);
      picker.value = value || "";
      picker.addEventListener("value-changed", (event) => {
        this._emit({ [key]: event.detail.value || "" });
      });
    };

    bindPicker("timerEntity", SUPPORTED_DOMAINS, config.timer_entity, "timer_entity");
    bindPicker("switch1Entity", SWITCH_DOMAINS, config.switch_1_entity, "switch_1_entity");
    bindPicker("switch2Entity", SWITCH_DOMAINS, config.switch_2_entity, "switch_2_entity");

    const bindActionSelect = (ref, key) => {
      const select = this.shadowRoot.querySelector(`[data-ref="${ref}"]`);
      select.value = config[key];
      select.addEventListener("change", () => {
        this._emit({ [key]: select.value });
      });
    };

    bindActionSelect("switch1Start", "switch_1_on_start");
    bindActionSelect("switch1Finish", "switch_1_on_finish");
    bindActionSelect("switch2Start", "switch_2_on_start");
    bindActionSelect("switch2Finish", "switch_2_on_finish");

    const defaultMode = this.shadowRoot.querySelector('[data-ref="defaultMode"]');
    defaultMode.value = config.default_mode;
    defaultMode.addEventListener("change", () => {
      this._emit({ default_mode: defaultMode.value });
    });

    const maxMinutes = this.shadowRoot.querySelector('[data-ref="maxMinutes"]');
    maxMinutes.value = maxMinutesValue(config.max_minutes);
    maxMinutes.addEventListener("change", () => {
      const value = Number.parseInt(maxMinutes.value, 10);
      this._emit({ max_minutes: Number.isFinite(value) && value > 0 ? value : undefined });
    });

    const style = this.shadowRoot.querySelector('[data-ref="style"]');
    style.value = config.style;
    style.addEventListener("change", () => {
      this._emit({ style: style.value });
    });

    const timeFormat = this.shadowRoot.querySelector('[data-ref="timeFormat"]');
    timeFormat.value = config.time_format;
    timeFormat.addEventListener("change", () => {
      this._emit({ time_format: timeFormat.value });
    });

    const theme = this.shadowRoot.querySelector('[data-ref="theme"]');
    theme.value = config.theme;
    theme.addEventListener("change", () => {
      this._emit({ theme: theme.value });
    });

    const presetsInput = this.shadowRoot.querySelector('[data-ref="presets"]');
    presetsInput.addEventListener("change", () => {
      const parsed = normalizePresets(presetsInput.value);
      presetsInput.value = parsed.join(", ");
      this._emit({ presets: parsed });
    });

    const nameInput = this.shadowRoot.querySelector('[data-ref="name"]');
    nameInput.addEventListener("change", () => {
      this._emit({ name: nameInput.value.trim() });
    });

    config.chips.forEach((chip, index) => {
      const picker = this.shadowRoot.querySelector(`[data-ref="chipEntity${index}"]`);
      picker.hass = this._hass;
      picker.allowCustomEntity = false;
      picker.value = chip.entity || "";
      picker.addEventListener("value-changed", (event) => {
        const next = config.chips.map((item) => ({ ...item }));
        next[index] = { ...next[index], entity: event.detail.value || "" };
        this._emit({ chips: normalizeChips(next) });
      });
      const checkbox = this.shadowRoot.querySelector(`[data-ref="chipShowName${index}"]`);
      checkbox.checked = Boolean(chip.show_name);
      checkbox.addEventListener("change", () => {
        const next = config.chips.map((item) => ({ ...item }));
        next[index] = { ...next[index], show_name: checkbox.checked };
        this._emit({ chips: normalizeChips(next) });
      });
    });

    const addChip = this.shadowRoot.querySelector('[data-action="add-chip"]');
    if (addChip) {
      addChip.addEventListener("click", () => {
        this._emit({
          chips: normalizeChips([...config.chips, { entity: "", show_name: false }]),
        });
      });
    }
    this.shadowRoot.querySelectorAll('[data-action="remove-chip"]').forEach((button) => {
      button.addEventListener("click", () => {
        const index = Number.parseInt(button.dataset.chipIndex, 10);
        this._emit({
          chips: normalizeChips(config.chips.filter((_, itemIndex) => itemIndex !== index)),
        });
      });
    });

    const openWizard = this.shadowRoot.querySelector('[data-action="open-wizard"]');
    if (openWizard) openWizard.addEventListener("click", () => this._openWizard());
    const saveAutomation = this.shadowRoot.querySelector('[data-action="save-automation"]');
    if (saveAutomation) {
      saveAutomation.addEventListener("click", () => this._saveAutomationFromConfig());
    }

    if (this._wizardOpen && this._wizardData) {
      const wdata = this._wizardData;
      const wizardName = this.shadowRoot.querySelector('[data-ref="wizardName"]');
      wizardName.addEventListener("input", () => {
        wdata.name = wizardName.value;
      });
      for (const index of [1, 2]) {
        const picker = this.shadowRoot.querySelector(`[data-ref="wizardSwitch${index}"]`);
        picker.hass = this._hass;
        picker.includeDomains = SWITCH_DOMAINS;
        picker.allowCustomEntity = false;
        picker.value = wdata[`switch_${index}_entity`] || "";
        picker.addEventListener("value-changed", (event) => {
          wdata[`switch_${index}_entity`] = event.detail.value || "";
        });
        for (const suffix of ["Start", "Finish"]) {
          const key = `switch_${index}_on_${suffix.toLowerCase()}`;
          const select = this.shadowRoot.querySelector(`[data-ref="wizardSwitch${index}${suffix}"]`);
          select.value = wdata[key] || (suffix === "Start" && index === 1 ? "turn_on" : "turn_off");
          select.addEventListener("change", () => {
            wdata[key] = select.value;
          });
        }
      }
      const backdrop = this.shadowRoot.querySelector('[data-ref="wizardBackdrop"]');
      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) this._closeWizard();
      });
      const cancelWizard = this.shadowRoot.querySelector('[data-action="close-wizard"]');
      cancelWizard.addEventListener("click", () => this._closeWizard());
      const runWizard = this.shadowRoot.querySelector('[data-action="run-wizard"]');
      runWizard.addEventListener("click", () => this._runWizard());
    }
  }
}

function maxMinutesValue(value) {
  return Number.isFinite(Number(value)) && Number(value) > 0 ? String(value) : "";
}

class AdvancedTimerCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = null;
    this._hass = null;
    this._mode = "duration";
    this._hours = 0;
    this._minutes = 0;
    this._untilValue = defaultUntilValue(Date.now(), getTimeZone(this._hass));
    this._error = null;
    this._busy = false;
    this._rendered = false;
    this._language = "en";
    this._refs = {};
    this._interval = null;
    this._numericDirty = false;
    this._numericTimer = null;
    this._pendingSeconds = null;
    this._activeSignature = "idle";
    this._syncHoldUntil = 0;
  }

  static getConfigElement() {
    return document.createElement("advanced-timer-card-editor");
  }

  static getStubConfig() {
    return {
      timer_entity: "",
      default_mode: "duration",
      presets: [...DEFAULT_PRESETS],
      theme: "default",
      style: "default",
      time_format: "auto",
      chips: [],
    };
  }

  setConfig(config) {
    this._config = normalizeConfig(config);
    this._mode = this._config.default_mode;
    this._hours = 0;
    this._minutes = 0;
    this._untilValue = defaultUntilValue(Date.now(), getTimeZone(this._hass));
    this._error = null;
    this._pendingSeconds = null;
    this._numericDirty = false;
    this._activeSignature = "idle";
    this._syncHoldUntil = 0;
    this._clearNumericTimer();
    this._rendered = false;
    this._fullRender();
  }

  set hass(hass) {
    const previousTimeZone = getTimeZone(this._hass);
    this._hass = hass;
    if (!this._config) return;
    const timeZone = getTimeZone(hass);
    if (
      this._rendered &&
      previousTimeZone &&
      timeZone &&
      previousTimeZone !== timeZone &&
      this._activeSignature === "idle" &&
      !this._numericDirty
    ) {
      this._untilValue = defaultUntilValue(Date.now(), timeZone);
    }
    const language = getLanguage(hass);
    if (language !== this._language && this._rendered) {
      this._fullRender();
    } else {
      this._updateDynamic();
    }
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return 6;
  }

  getGridOptions() {
    return { rows: 6, columns: 12, min_rows: 5 };
  }

  connectedCallback() {
    if (this._config && !this._rendered) this._fullRender();
    if (!this._interval) {
      this._interval = window.setInterval(() => this._updateDynamic(), 500);
    }
  }

  disconnectedCallback() {
    if (this._interval) {
      window.clearInterval(this._interval);
      this._interval = null;
    }
    this._clearNumericTimer();
  }

  _clearNumericTimer() {
    if (this._numericTimer) {
      window.clearTimeout(this._numericTimer);
      this._numericTimer = null;
    }
  }

  _fullRender() {
    if (!this.shadowRoot || !this._config) return;
    this._language = getLanguage(this._hass);
    this._clearNumericTimer();
    this._numericDirty = false;
    this._refs = {};
    const entityId = this._config.timer_entity;
    const domain = getTimerDomain(entityId);

    const themeStyle = getThemeStyleAttribute(this._config.theme);
    const styleClass =
      this._config.style === "home-assistant"
        ? "style-home-assistant"
        : "style-default";
    this._displayChips = this._config.chips.filter((chip) => chip.entity);
    const chipsHtml = this._displayChips
      .map(
        (chip, index) =>
          `<div class="chip" data-chip-index="${index}"><span class="chip-name" hidden></span><span class="chip-state"></span></div>`
      )
      .join("");

    if (!entityId) {
      this.shadowRoot.innerHTML = `<style>${CARD_STYLES}</style><div class="message"${themeStyle}>${escapeHtml(localize(this._hass, "required_config"))}</div>`;
      this._rendered = false;
      return;
    }
    if (!domain) {
      this.shadowRoot.innerHTML = `<style>${CARD_STYLES}</style><div class="message"${themeStyle}>${escapeHtml(localize(this._hass, "unsupported_entity"))}</div>`;
      this._rendered = false;
      return;
    }

    const stateObj = this._hass && this._hass.states ? this._hass.states[entityId] : null;
    const title =
      this._config.name ||
      (stateObj && stateObj.attributes && stateObj.attributes.friendly_name) ||
      entityId;
    const isNative = this._config.style === "home-assistant";
    const presetsHtml = this._config.presets
      .map((minutes) => {
        const label = formatDurationShort(minutes * 60, this._language);
        if (isNative) {
          return `<ha-button class="native-preset" appearance="outlined" variant="neutral" data-preset="${minutes}">${escapeHtml(label)}</ha-button>`;
        }
        return `<button type="button" class="preset" data-preset="${minutes}">${escapeHtml(label)}</button>`;
      })
      .join("");
    const presetsAria = escapeHtml(localize(this._hass, "presets_aria"));
    const modeAria = escapeHtml(localize(this._hass, "mode_label"));
    const durationLabel = escapeHtml(localize(this._hass, "mode_duration"));
    const untilLabel = escapeHtml(localize(this._hass, "mode_until"));
    const iconHtml = isNative
      ? `<ha-tile-icon class="native-header-icon" icon="mdi:timer-outline"></ha-tile-icon>`
      : `<div class="header-icon">${renderIcon("timer", 21)}</div>`;
    const modeHtml = isNative
      ? `<div class="native-mode-switch" role="tablist" aria-label="${modeAria}">
          <button type="button" class="native-mode-btn" role="tab" data-mode="duration" aria-selected="false">${durationLabel}</button>
          <button type="button" class="native-mode-btn" role="tab" data-mode="until" aria-selected="false">${untilLabel}</button>
        </div>`
      : `<div class="mode-switch" role="tablist" aria-label="${modeAria}">
          <button type="button" class="mode-btn" role="tab" data-mode="duration" aria-selected="false">${durationLabel}</button>
          <button type="button" class="mode-btn" role="tab" data-mode="until" aria-selected="false">${untilLabel}</button>
        </div>`;
    const stepperButton = (action, labelKey, nativeIcon) => {
      const aria = escapeHtml(localize(this._hass, labelKey));
      if (isNative) {
        return `<ha-icon-button class="native-stepper-btn" data-action="${action}" label="${aria}"><ha-icon icon="${nativeIcon}"></ha-icon></ha-icon-button>`;
      }
      const glyph = action.endsWith("-dec") ? "−" : "+";
      return `<button type="button" class="stepper-btn" data-action="${action}" aria-label="${aria}">${glyph}</button>`;
    };
    const cancelHtml = isNative
      ? `<ha-button class="native-cancel" data-ref="cancel" data-action="cancel" appearance="outlined" variant="neutral"><ha-icon slot="start" icon="mdi:stop-circle-outline"></ha-icon>${escapeHtml(localize(this._hass, "cancel_timer"))}</ha-button>`
      : `<button type="button" class="secondary" data-ref="cancel" data-action="cancel">${renderIcon("stop", 16)}${escapeHtml(localize(this._hass, "cancel_timer"))}</button>`;
    const wrapperOpen = isNative
      ? `<ha-card class="native-card style-home-assistant"${themeStyle}>`
      : `<div class="card ${styleClass}"${themeStyle}>`;
    const wrapperClose = isNative ? `</ha-card>` : `</div>`;

    this.shadowRoot.innerHTML = `
      <style>${CARD_STYLES}</style>
      ${wrapperOpen}
        <div class="header">
          ${iconHtml}
          <div class="title" data-ref="title">${escapeHtml(title)}</div>
          <div class="chips" data-ref="chips">${chipsHtml}</div>
        </div>
        <div class="presets" data-ref="presets" aria-label="${presetsAria}">${presetsHtml}</div>
        ${modeHtml}
        <div class="panel" data-ref="durationPanel">
          <div class="stepper-row">
            <span class="stepper-label">${escapeHtml(localize(this._hass, "hours"))}</span>
            ${stepperButton("hours-dec", "decrease_hours", "mdi:minus")}
            <input class="stepper-input" data-ref="hours" type="number" inputmode="numeric" min="0" step="1" aria-label="${escapeHtml(localize(this._hass, "hours"))}">
            ${stepperButton("hours-inc", "increase_hours", "mdi:plus")}
            <span class="unit">${escapeHtml(localize(this._hass, "hour_short"))}</span>
          </div>
          <div class="stepper-row">
            <span class="stepper-label">${escapeHtml(localize(this._hass, "minutes"))}</span>
            ${stepperButton("minutes-dec", "decrease_minutes", "mdi:minus")}
            <input class="stepper-input" data-ref="minutes" type="number" inputmode="numeric" min="0" max="59" step="1" aria-label="${escapeHtml(localize(this._hass, "minutes"))}">
            ${stepperButton("minutes-inc", "increase_minutes", "mdi:plus")}
            <span class="unit">${escapeHtml(localize(this._hass, "minute_short"))}</span>
          </div>
          <div class="hint" data-ref="maxHint"></div>
        </div>
        <div class="panel until-panel" data-ref="untilPanel" hidden>
          <label class="until-label" for="advanced-timer-until">${escapeHtml(localize(this._hass, "until_label"))}</label>
          <input class="until-input" id="advanced-timer-until" data-ref="until" type="time" step="60">
          <div class="hint" data-ref="untilHint"></div>
        </div>
        <div class="footer-row">
          <div class="footer">
            <div class="footer-main" data-ref="footerMain"></div>
            <div class="footer-sub" data-ref="footerSub"></div>
          </div>
          <div class="footer-actions">
            <div class="error" data-ref="error" hidden></div>
            ${cancelHtml}
          </div>
        </div>
      ${wrapperClose}
    `;

    const ref = (name) => this.shadowRoot.querySelector(`[data-ref="${name}"]`);
    this._refs = {
      root: this.shadowRoot.querySelector(".card, .native-card"),
      title: ref("title"),
      presets: ref("presets"),
      durationPanel: ref("durationPanel"),
      untilPanel: ref("untilPanel"),
      hours: ref("hours"),
      minutes: ref("minutes"),
      until: ref("until"),
      maxHint: ref("maxHint"),
      untilHint: ref("untilHint"),
      footerMain: ref("footerMain"),
      footerSub: ref("footerSub"),
      error: ref("error"),
      cancel: ref("cancel"),
      chipEls: Array.from(this.shadowRoot.querySelectorAll(".chip")),
    };

    this._refs.until.value = this._untilValue;
    this._bindEvents();
    this._rendered = true;
    this._syncModeUI();
    this._syncInputs(true);
    this._updateDynamic();
  }

  _bindEvents() {
    const root = this._refs.root;
    root.addEventListener("click", (event) => {
      const modeButton = event.target.closest("[data-mode]");
      if (modeButton) {
        this._switchMode(modeButton.dataset.mode);
        return;
      }
      const presetButton = event.target.closest("[data-preset]");
      if (presetButton && !presetButton.disabled) {
        this._applyPreset(Number.parseInt(presetButton.dataset.preset, 10));
        return;
      }
      const actionButton = event.target.closest("[data-action]");
      if (!actionButton || actionButton.disabled) return;
      const action = actionButton.dataset.action;
      if (action === "hours-dec") this._adjustDuration(-60);
      else if (action === "hours-inc") this._adjustDuration(60);
      else if (action === "minutes-dec") this._adjustDuration(-5);
      else if (action === "minutes-inc") this._adjustDuration(5);
      else if (action === "cancel") this._cancelTimer();
    });

    const commitNumericInputs = () => {
      if (!this._numericDirty) return;
      this._numericDirty = false;
      this._clearNumericTimer();
      this._syncInputs(true);
      if (this._mode !== "duration") return;
      const seconds = (this._hours * 60 + this._minutes) * 60;
      this._applySeconds(seconds);
    };

    const onNumericInput = () => {
      this._error = null;
      const maxSeconds = this._maxSeconds();
      const maxHours = Math.max(0, Math.floor(maxSeconds / 3600));
      const hoursRaw = this._refs.hours.value;
      const minutesRaw = this._refs.minutes.value;
      if (hoursRaw !== "") {
        const parsed = Number.parseInt(hoursRaw, 10);
        if (Number.isFinite(parsed)) this._hours = clamp(parsed, 0, maxHours);
      } else {
        this._hours = 0;
      }
      if (minutesRaw !== "") {
        const parsed = Number.parseInt(minutesRaw, 10);
        if (Number.isFinite(parsed)) this._minutes = clamp(parsed, 0, 59);
      } else {
        this._minutes = 0;
      }
      this._numericDirty = true;
      this._clearNumericTimer();
      this._numericTimer = window.setTimeout(commitNumericInputs, 600);
      this._updateDynamic();
    };

    this._refs.hours.addEventListener("input", onNumericInput);
    this._refs.minutes.addEventListener("input", onNumericInput);
    this._refs.hours.addEventListener("change", commitNumericInputs);
    this._refs.minutes.addEventListener("change", commitNumericInputs);
    this._refs.hours.addEventListener("blur", commitNumericInputs);
    this._refs.minutes.addEventListener("blur", commitNumericInputs);

    const commitUntilInput = () => {
      this._untilValue = this._refs.until.value;
      this._error = null;
      if (this._mode !== "until" || !this._untilValue) {
        this._updateDynamic();
        return;
      }
      this._applyUntilSelection();
    };

    this._refs.until.addEventListener("input", () => {
      this._untilValue = this._refs.until.value;
      this._error = null;
      this._updateDynamic();
    });
    this._refs.until.addEventListener("change", commitUntilInput);
  }

  _maxSeconds() {
    return getMaxSeconds(this._config);
  }

  _syncModeUI() {
    if (!this._refs.root) return;
    this._refs.root.querySelectorAll("[data-mode]").forEach((button) => {
      const selected = button.dataset.mode === this._mode;
      button.setAttribute("aria-selected", String(selected));
    });
    this._refs.durationPanel.hidden = this._mode !== "duration";
    this._refs.untilPanel.hidden = this._mode !== "until";
  }

  _syncInputs(force = false) {
    if (!this._refs.hours || !this._refs.minutes || !this._refs.until) return;
    const maxSeconds = this._maxSeconds();
    const maxHours = Math.max(0, Math.floor(maxSeconds / 3600));
    const active = this.shadowRoot.activeElement;
    this._refs.hours.max = String(maxHours);
    this._refs.minutes.max = "59";
    if (force || active !== this._refs.hours) {
      this._refs.hours.value = String(this._hours);
    }
    if (force || active !== this._refs.minutes) {
      this._refs.minutes.value = String(this._minutes);
    }
    if (force || active !== this._refs.until) {
      this._refs.until.value = this._untilValue;
    }
  }

  _adjustDuration(deltaMinutes) {
    const maxMinutes = Math.floor(this._maxSeconds() / 60);
    const current = this._hours * 60 + this._minutes;
    const next = clamp(current + deltaMinutes, 0, Math.max(0, maxMinutes));
    this._hours = Math.floor(next / 60);
    this._minutes = next % 60;
    this._numericDirty = false;
    this._clearNumericTimer();
    this._error = null;
    this._syncInputs(true);
    if (next > 0) {
      this._applySeconds(next * 60);
    } else {
      this._error = { key: "error_zero" };
      this._updateDynamic();
    }
  }

  _switchMode(mode) {
    if (mode === this._mode) return;
    const nowMs = Date.now();
    const timeZone = getTimeZone(this._hass);
    const entityId = this._config.timer_entity;
    const stateObj =
      this._hass && this._hass.states ? this._hass.states[entityId] : null;
    const active = stateToActiveTimer(stateObj, nowMs);
    const maxMinutes = Math.floor(this._maxSeconds() / 60);

    if (mode === "until") {
      if (active.active && Number.isFinite(active.endMs)) {
        this._untilValue = dateToHourMinute(new Date(active.endMs), timeZone);
      } else {
        const seconds = (this._hours * 60 + this._minutes) * 60;
        this._untilValue =
          seconds > 0
            ? durationToUntilValue(seconds, nowMs, timeZone)
            : defaultUntilValue(nowMs, timeZone);
      }
    } else {
      let minutes = null;
      if (active.active && active.remainingMs > 0) {
        minutes = Math.min(
          Math.ceil(active.remainingMs / 60000),
          maxMinutes
        );
      } else {
        minutes = untilToDurationMinutes(
          this._untilValue,
          nowMs,
          maxMinutes,
          timeZone
        );
      }
      if (minutes !== null) {
        this._hours = Math.floor(minutes / 60);
        this._minutes = minutes % 60;
      }
    }
    this._mode = mode;
    this._numericDirty = false;
    this._clearNumericTimer();
    this._error = null;
    this._syncModeUI();
    this._syncInputs(true);
    this._updateDynamic();
  }

  _getSelection(nowMs = Date.now()) {
    const maxSeconds = this._maxSeconds();
    if (this._mode === "duration") {
      const seconds = (this._hours * 60 + this._minutes) * 60;
      if (seconds <= 0) {
        return { valid: false, errorKey: "error_zero" };
      }
      if (seconds > maxSeconds) {
        return { valid: false, errorKey: "error_max", maxSeconds };
      }
      return {
        valid: true,
        seconds,
        endMs: nowMs + seconds * 1000,
        maxSeconds,
      };
    }

    const end = getNextOccurrence(
      this._untilValue,
      nowMs,
      getTimeZone(this._hass)
    );
    if (!end) {
      return { valid: false, errorKey: "error_invalid_time" };
    }
    const seconds = Math.round((end.getTime() - nowMs) / 1000);
    if (seconds <= 0) {
      return { valid: false, errorKey: "error_invalid_time" };
    }
    if (seconds > maxSeconds) {
      return { valid: false, errorKey: "error_until_max", maxSeconds };
    }
    return {
      valid: true,
      seconds,
      endMs: end.getTime(),
      maxSeconds,
    };
  }

  _formatError(error) {
    if (!error) return "";
    if (error.text !== undefined) {
      return localize(this._hass, "error_service", { error: error.text });
    }
    if (error.key) {
      const vars = { ...(error.vars || {}) };
      if (vars.maxSeconds !== undefined) {
        vars.duration = formatDurationLong(
          vars.maxSeconds,
          getLanguage(this._hass)
        );
      }
      return localize(this._hass, error.key, vars);
    }
    return "";
  }

  _updateDynamic() {
    if (!this._rendered || !this._config || !this._refs.root) return;
    const refs = this._refs;
    const nowMs = Date.now();
    const entityId = this._config.timer_entity;
    const stateObj =
      this._hass && this._hass.states ? this._hass.states[entityId] : null;
    const unavailable = isUnavailableState(stateObj);
    const maxSeconds = this._maxSeconds();
    const language = getLanguage(this._hass);
    const timeZone = getTimeZone(this._hass);

    if (refs.title) {
      refs.title.textContent =
        this._config.name ||
        (stateObj && stateObj.attributes && stateObj.attributes.friendly_name) ||
        entityId;
    }

    refs.maxHint.textContent = localize(this._hass, "max_hint", {
      duration: formatDurationLong(maxSeconds, language),
    });

    refs.presets.querySelectorAll("[data-preset]").forEach((button) => {
      const presetMinutes = Number.parseInt(button.dataset.preset, 10);
      button.disabled = unavailable || presetMinutes * 60 > maxSeconds;
    });

    refs.cancel.disabled = unavailable || this._busy;
    refs.hours.disabled = unavailable;
    refs.minutes.disabled = unavailable;
    refs.until.disabled = unavailable;
    refs.root
      .querySelectorAll(".stepper-btn, .mode-btn, .native-stepper-btn, .native-mode-btn")
      .forEach((button) => {
        button.disabled = unavailable;
      });

    const active = stateToActiveTimer(stateObj, nowMs);
    const hasTimer = active.rawSeconds > 0 || active.active;
    if (!unavailable && !this._busy) {
      refs.cancel.disabled = !hasTimer;
    }

    const visibleChips = this._displayChips || [];
    (refs.chipEls || []).forEach((el, index) => {
      const chip = visibleChips[index];
      if (!chip) return;
      const chipStateObj =
        this._hass && this._hass.states ? this._hass.states[chip.entity] : null;
      const nameEl = el.querySelector(".chip-name");
      const stateEl = el.querySelector(".chip-state");
      if (nameEl) {
        if (chip.show_name) {
          const friendly =
            chipStateObj &&
            chipStateObj.attributes &&
            chipStateObj.attributes.friendly_name;
          nameEl.textContent = friendly || chip.entity;
          nameEl.hidden = false;
        } else {
          nameEl.textContent = "";
          nameEl.hidden = true;
        }
      }
      if (stateEl) {
        stateEl.textContent = formatEntityState(chipStateObj, this._hass);
      }
      el.classList.toggle("unavailable", isUnavailableState(chipStateObj));
    });

    const activeSignature = !active.active
      ? "idle"
      : active.paused
        ? `paused:${active.rawSeconds}`
        : `end:${Math.round(active.endMs)}`;
    const focused = this.shadowRoot.activeElement;
    const editing =
      focused === refs.hours || focused === refs.minutes || focused === refs.until;
    if (
      !this._numericDirty &&
      !editing &&
      !this._busy &&
      nowMs >= (this._syncHoldUntil || 0)
    ) {
      if (active.active) {
        if (Number.isFinite(active.endMs)) {
          const activeUntil = dateToHourMinute(
            new Date(active.endMs),
            timeZone
          );
          if (activeUntil !== this._untilValue && focused !== refs.until) {
            this._untilValue = activeUntil;
          }
        }
        const maxMinutes = Math.max(1, Math.floor(maxSeconds / 60));
        const minutes = Math.min(
          maxMinutes,
          Math.max(1, Math.ceil(active.remainingMs / 60000))
        );
        this._hours = Math.floor(minutes / 60);
        this._minutes = minutes % 60;
      } else if (this._activeSignature !== "idle") {
        this._hours = 0;
        this._minutes = 0;
        this._untilValue = defaultUntilValue(nowMs, timeZone);
      }
      this._activeSignature = activeSignature;
    }

    let selection = null;
    let errorText = "";

    if (unavailable) {
      errorText = localize(this._hass, "unavailable");
      refs.untilHint.textContent = "";
    } else {
      selection = this._getSelection(nowMs);
      if (selection.valid) {
        refs.untilHint.textContent =
          this._mode === "until"
            ? localize(this._hass, "until_hint", {
                duration: formatDurationLong(selection.seconds, language),
              })
            : "";
      } else {
        refs.untilHint.textContent = "";
      }

      if (this._error) {
        errorText = this._formatError(this._error);
      } else if (
        !selection.valid &&
        !(selection.errorKey === "error_zero" && !hasTimer && !this._busy)
      ) {
        errorText = this._formatError({
          key: selection.errorKey,
          vars: { maxSeconds: selection.maxSeconds },
        });
      }
    }

    if (active.active) {
      refs.footerMain.textContent = formatOnUntil(
        active.endMs,
        this._hass,
        nowMs,
        this._config.time_format
      );
      refs.footerSub.textContent = active.paused
        ? localize(this._hass, "time_left_paused", {
            remaining: formatRemaining(active.remainingMs),
          })
        : localize(this._hass, "time_left", {
            remaining: formatRemaining(active.remainingMs),
          });
    } else if (this._busy && selection && selection.valid) {
      refs.footerMain.textContent = formatOnUntil(
        selection.endMs,
        this._hass,
        nowMs,
        this._config.time_format
      );
      refs.footerSub.textContent = localize(this._hass, "for_duration", {
        duration: formatDurationLong(selection.seconds, language),
      });
    } else {
      refs.footerMain.textContent = localize(this._hass, "footer_idle");
      refs.footerSub.textContent = "";
    }

    if (errorText) {
      refs.error.textContent = errorText;
      refs.error.hidden = false;
    } else {
      refs.error.textContent = "";
      refs.error.hidden = true;
    }

    this._syncInputs(false);
  }

  async _runStartActions() {
    const actions = [
      [this._config.switch_1_entity, this._config.switch_1_on_start],
      [this._config.switch_2_entity, this._config.switch_2_on_start],
    ];
    for (const [entityId, action] of actions) {
      if (!entityId || action === "none") continue;
      await this._hass.callService("homeassistant", action, {
        entity_id: entityId,
      });
    }
  }

  async _setTimer(seconds) {
    const entityId = this._config.timer_entity;
    const wholeSeconds = Math.max(1, Math.round(seconds));
    await this._hass.callService("timer", "start", {
      entity_id: entityId,
      duration: wholeSeconds,
    });
  }

  async _cancelCurrentTimer() {
    await this._hass.callService("timer", "cancel", {
      entity_id: this._config.timer_entity,
    });
  }

  _applyPreset(minutes) {
    if (!this._hass) return;
    const seconds = minutes * 60;
    this._mode = "duration";
    this._hours = Math.floor(seconds / 3600);
    this._minutes = Math.floor((seconds % 3600) / 60);
    this._numericDirty = false;
    this._clearNumericTimer();
    this._syncModeUI();
    this._syncInputs(true);
    this._applySeconds(seconds);
  }

  _applyUntilSelection() {
    const selection = this._getSelection(Date.now());
    if (!selection.valid) {
      this._error = {
        key: selection.errorKey,
        vars: { maxSeconds: selection.maxSeconds },
      };
      this._updateDynamic();
      return;
    }
    this._applySeconds(selection.seconds);
  }

  _applySeconds(seconds) {
    if (!this._hass) return;
    const wholeSeconds = Math.round(Number(seconds) || 0);
    if (wholeSeconds <= 0) {
      this._error = { key: "error_zero" };
      this._updateDynamic();
      return;
    }
    const maxSeconds = this._maxSeconds();
    if (wholeSeconds > maxSeconds) {
      this._error = { key: "error_max", vars: { maxSeconds } };
      this._updateDynamic();
      return;
    }
    this._error = null;
    this._runApply(wholeSeconds);
  }

  async _runApply(seconds) {
    if (this._busy) {
      this._pendingSeconds = seconds;
      return;
    }
    this._busy = true;
    this._error = null;
    this._updateDynamic();
    try {
      await this._runStartActions();
      await this._setTimer(seconds);
      this._syncHoldUntil = Date.now() + 1500;
    } catch (error) {
      this._error = {
        text: error && error.message ? error.message : String(error),
      };
    } finally {
      this._busy = false;
      const pending = this._pendingSeconds;
      this._pendingSeconds = null;
      if (pending !== null) {
        await this._runApply(pending);
      } else {
        this._updateDynamic();
      }
    }
  }

  async _cancelTimer() {
    if (this._busy || !this._hass) return;
    this._busy = true;
    this._error = null;
    this._updateDynamic();
    try {
      await this._cancelCurrentTimer();
    } catch (error) {
      this._error = {
        text: error && error.message ? error.message : String(error),
      };
    } finally {
      this._busy = false;
      this._updateDynamic();
    }
  }
}

if (typeof customElements !== "undefined") {
  if (!customElements.get("advanced-timer-card-editor")) {
    customElements.define("advanced-timer-card-editor", AdvancedTimerCardEditor);
  }
  if (!customElements.get("advanced-timer-card")) {
    customElements.define("advanced-timer-card", AdvancedTimerCard);
  }
}

if (typeof window !== "undefined") {
  window.customCards = window.customCards || [];
  if (
    !window.customCards.some(
      (card) => card && card.type === "advanced-timer-card"
    )
  ) {
    window.customCards.push({
      type: "advanced-timer-card",
      name: "Advanced Timer Card",
      description: "One-tap timer for a Home Assistant timer helper.",
      preview: false,
      documentationURL:
        "https://github.com/KecskeTech/advanced-timer-card",
    });
  }
}
}
