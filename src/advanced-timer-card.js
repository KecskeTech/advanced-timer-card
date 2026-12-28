/**
 * Advanced Timer Card
 * A Home Assistant Lovelace card for controlling countdown timer entities.
 *
 * Version: 0.2.0
 * License: MIT
 */

export const CARD_VERSION = "0.2.0";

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
    card_description: "Set a countdown or an end time for timer entities.",
    required_config: "Select a timer entity in the card editor.",
    unsupported_entity:
      "Unsupported timer entity. Use a number, input_number, time, or timer entity.",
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
    timer_set_feedback: "Timer set.",
    error_zero: "Choose a duration longer than zero.",
    error_max: "Maximum timer duration is {duration}.",
    error_until_max: "That end time is more than {duration} away.",
    error_target_required:
      "Choose a target entity in the card editor to turn it on or off.",
    error_service: "Could not update timer: {error}",
    error_invalid_time: "Choose a valid end time.",
    duration_hours: "{hours} h",
    duration_minutes: "{minutes} min",
    duration_seconds: "{seconds} s",
    duration_short_hm: "{hours}h {minutes}m",
    duration_short_h: "{hours}h",
    duration_short_m: "{minutes}m",
    duration_short_s: "{seconds}s",
    editor_timer_entity: "Timer entity",
    editor_timer_entity_helper:
      "Use a number, input_number, time, or timer entity.",
    editor_target_entity: "Target switch or device (optional)",
    editor_on_apply: "When the timer is applied",
    editor_on_apply_none: "Only set the timer",
    editor_on_apply_turn_on: "Turn target on",
    editor_on_apply_turn_off: "Turn target off",
    editor_default_mode: "Default mode",
    editor_presets: "Presets (minutes, comma separated)",
    editor_max_minutes: "Maximum minutes (optional cap)",
    editor_max_minutes_helper:
      "Leave empty to use the timer entity limit. Timer helpers default to 1440 minutes.",
    editor_name: "Card title (optional)",
    editor_name_placeholder: "Use the timer entity name",
    editor_theme: "Theme",
    editor_theme_default: "Current Home Assistant theme",
    editor_theme_ha_light: "Home Assistant vanilla light",
    editor_theme_ha_dark: "Home Assistant vanilla dark",
    editor_theme_helper:
      "Appearance only. Set here in the card editor, not inside the timer popup.",
    editor_target_required:
      "Select a target entity when using a turn on or turn off action.",
  },
};

const SUPPORTED_DOMAINS = ["number", "input_number", "time", "timer"];
const DEFAULT_PRESETS = [15, 30, 60, 120];
const DEFAULT_MAX_SECONDS = 86400;
const THEME_IDS = ["default", "home-assistant-light", "home-assistant-dark"];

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

export function normalizeConfig(config) {
  const source = config && typeof config === "object" ? config : {};
  const maxMinutes = Number.parseInt(source.max_minutes, 10);
  return {
    timer_entity: typeof source.timer_entity === "string" ? source.timer_entity.trim() : "",
    target_entity: typeof source.target_entity === "string" ? source.target_entity.trim() : "",
    on_apply: ["none", "turn_on", "turn_off"].includes(source.on_apply)
      ? source.on_apply
      : "none",
    default_mode: source.default_mode === "until" ? "until" : "duration",
    presets: normalizePresets(source.presets),
    max_minutes: Number.isFinite(maxMinutes) && maxMinutes > 0 ? maxMinutes : undefined,
    name: typeof source.name === "string" ? source.name.trim() : "",
    theme: THEME_IDS.includes(source.theme) ? source.theme : "default",
  };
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

export function secondsToHms(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return [hours, minutes, seconds].map((n) => String(n).padStart(2, "0")).join(":");
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function formatEndTime(date, hass, nowMs = Date.now()) {
  const locale = getLocaleCode(hass);
  const timeFormat = hass && hass.locale && hass.locale.time_format;
  const hour12 = timeFormat === "12" ? true : timeFormat === "24" ? false : undefined;
  const timeOptions = { hour: "2-digit", minute: "2-digit" };
  if (hour12 !== undefined) timeOptions.hour12 = hour12;

  let formatter;
  try {
    formatter = new Intl.DateTimeFormat(locale, timeOptions);
  } catch (error) {
    formatter = new Intl.DateTimeFormat("en", timeOptions);
  }

  const now = new Date(nowMs);
  const end = new Date(date);
  const sameDay =
    now.getFullYear() === end.getFullYear() &&
    now.getMonth() === end.getMonth() &&
    now.getDate() === end.getDate();

  if (sameDay) {
    return { text: formatter.format(end), tomorrow: false, sameDay: true };
  }

  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const isTomorrow =
    tomorrow.getFullYear() === end.getFullYear() &&
    tomorrow.getMonth() === end.getMonth() &&
    tomorrow.getDate() === end.getDate();

  if (isTomorrow) {
    return { text: formatter.format(end), tomorrow: true, sameDay: false };
  }

  let dateFormatter;
  try {
    dateFormatter = new Intl.DateTimeFormat(locale, {
      month: "short",
      day: "numeric",
      ...timeOptions,
    });
  } catch (error) {
    dateFormatter = new Intl.DateTimeFormat("en", {
      month: "short",
      day: "numeric",
      ...timeOptions,
    });
  }
  return { text: dateFormatter.format(end), tomorrow: false, sameDay: false };
}

export function formatOnUntil(endMs, hass, nowMs = Date.now()) {
  const language = getLanguage(hass);
  const formatted = formatEndTime(endMs, hass, nowMs);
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

export function getNextOccurrence(value, nowMs = Date.now()) {
  const parsed = parseHourMinute(value);
  if (!parsed) return null;
  const now = new Date(nowMs);
  const target = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  target.setHours(parsed.hours, parsed.minutes, 0, 0);
  if (target.getTime() <= nowMs) {
    target.setDate(target.getDate() + 1);
  }
  return target;
}

export function defaultUntilValue(nowMs = Date.now()) {
  const date = new Date(nowMs + 60 * 60 * 1000);
  date.setMinutes(Math.ceil(date.getMinutes() / 5) * 5, 0, 0);
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

export function dateToHourMinute(date) {
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

export function durationToUntilValue(seconds, nowMs = Date.now()) {
  const end = new Date(nowMs + Math.max(0, Number(seconds) || 0) * 1000);
  return dateToHourMinute(end);
}

export function untilToDurationMinutes(
  untilValue,
  nowMs = Date.now(),
  maxMinutes = Number.POSITIVE_INFINITY
) {
  const end = getNextOccurrence(untilValue, nowMs);
  if (!end) return null;
  const seconds = Math.max(0, Math.round((end.getTime() - nowMs) / 1000));
  const minutes = Math.ceil(seconds / 60);
  return Math.min(minutes, Math.max(0, Math.floor(maxMinutes)));
}

export function getMaxSeconds(domain, stateObj, config = {}) {
  let max = DEFAULT_MAX_SECONDS;
  if (domain === "number" || domain === "input_number") {
    const attributeMax = Number(stateObj && stateObj.attributes && stateObj.attributes.max);
    max = Number.isFinite(attributeMax) && attributeMax > 0 ? attributeMax : DEFAULT_MAX_SECONDS;
  } else if (domain === "time") {
    max = 86399;
  } else if (domain === "timer") {
    max = DEFAULT_MAX_SECONDS;
  }
  const configured = Number(config.max_minutes);
  if (Number.isFinite(configured) && configured > 0) {
    max = Math.min(max, configured * 60);
  }
  return Math.max(0, Math.floor(max));
}

export function stateToActiveTimer(stateObj, domain, nowMs = Date.now()) {
  if (!stateObj) {
    return { active: false, paused: false, endMs: null, remainingMs: 0, rawSeconds: 0 };
  }
  if (domain === "timer") {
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

  let rawSeconds = 0;
  if (domain === "time") {
    const parsed = parseTimeToSeconds(stateObj.state);
    rawSeconds = parsed === null ? 0 : parsed;
  } else {
    const parsed = Number(stateObj.state);
    rawSeconds = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }

  if (rawSeconds <= 0) {
    return { active: false, paused: false, endMs: null, remainingMs: 0, rawSeconds: 0 };
  }

  const updated = Date.parse(stateObj.last_updated || stateObj.last_changed || "");
  const anchor = Number.isFinite(updated) ? updated : nowMs;
  const endMs = anchor + rawSeconds * 1000;
  const remainingMs = Math.max(0, endMs - nowMs);
  return {
    active: remainingMs > 0,
    paused: false,
    endMs,
    remainingMs,
    rawSeconds,
  };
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
    font-size: 17px;
    font-weight: 600;
    line-height: 1.2;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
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
`;

if (typeof HTMLElement !== "undefined") {
class AdvancedTimerCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
  }

  set hass(hass) {
    this._hass = hass;
    if (!this.shadowRoot) return;
    this.shadowRoot.querySelectorAll("ha-entity-picker").forEach((picker) => {
      picker.hass = hass;
    });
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

  _render() {
    const language = getLanguage(this._hass);
    const t = (key, vars) => translate(language, key, vars);
    const config = this._config;
    const presets = normalizePresets(config.presets).join(", ");

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; color: var(--primary-text-color, #1c1c1c); }
        * { box-sizing: border-box; }
        .editor { display: flex; flex-direction: column; gap: 14px; padding: 4px 0 8px; }
        .field { display: flex; flex-direction: column; gap: 5px; }
        label { font-size: 13px; font-weight: 600; color: var(--primary-text-color, #1c1c1c); }
        .helper { font-size: 12px; line-height: 1.35; color: var(--secondary-text-color, #666); }
        .helper.warning { color: var(--warning-color, #ff9800); }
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
        @media (max-width: 420px) { .row { grid-template-columns: 1fr; } }
      </style>
      <div class="editor">
        <div class="field">
          <label>${escapeHtml(t("editor_timer_entity"))}</label>
          <ha-entity-picker data-ref="timerEntity"></ha-entity-picker>
          <div class="helper">${escapeHtml(t("editor_timer_entity_helper"))}</div>
        </div>
        <div class="field">
          <label>${escapeHtml(t("editor_target_entity"))}</label>
          <ha-entity-picker data-ref="targetEntity"></ha-entity-picker>
        </div>
        <div class="field">
          <label>${escapeHtml(t("editor_on_apply"))}</label>
          <select data-ref="onApply">
            <option value="none">${escapeHtml(t("editor_on_apply_none"))}</option>
            <option value="turn_on">${escapeHtml(t("editor_on_apply_turn_on"))}</option>
            <option value="turn_off">${escapeHtml(t("editor_on_apply_turn_off"))}</option>
          </select>
          <div class="helper warning" data-ref="targetWarning" hidden>${escapeHtml(t("editor_target_required"))}</div>
        </div>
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
          <input data-ref="name" type="text" value="${escapeHtml(config.name || "")}" placeholder="${escapeHtml(t("editor_name_placeholder"))}">
        </div>
      </div>
    `;

    const pickerFor = (name, domains) => {
      const picker = this.shadowRoot.querySelector(`[data-ref="${name}"]`);
      picker.hass = this._hass;
      picker.includeDomains = domains;
      picker.allowCustomEntity = false;
      return picker;
    };

    const timerPicker = pickerFor("timerEntity", SUPPORTED_DOMAINS);
    timerPicker.value = config.timer_entity || "";
    timerPicker.addEventListener("value-changed", (event) => {
      this._emit({ timer_entity: event.detail.value || "" });
    });

    const targetPicker = pickerFor("targetEntity", [
      "switch",
      "light",
      "fan",
      "input_boolean",
      "climate",
      "humidifier",
      "water_heater",
    ]);
    targetPicker.value = config.target_entity || "";
    targetPicker.addEventListener("value-changed", (event) => {
      this._emit({ target_entity: event.detail.value || "" });
      this._updateTargetWarning();
    });

    const onApply = this.shadowRoot.querySelector('[data-ref="onApply"]');
    onApply.value = config.on_apply || "none";
    onApply.addEventListener("change", () => {
      this._emit({ on_apply: onApply.value });
      this._updateTargetWarning();
    });

    const defaultMode = this.shadowRoot.querySelector('[data-ref="defaultMode"]');
    defaultMode.value = config.default_mode || "duration";
    defaultMode.addEventListener("change", () => {
      this._emit({ default_mode: defaultMode.value });
    });

    const maxMinutes = this.shadowRoot.querySelector('[data-ref="maxMinutes"]');
    maxMinutes.value = maxMinutesValue(config.max_minutes);
    maxMinutes.addEventListener("change", () => {
      const value = Number.parseInt(maxMinutes.value, 10);
      this._emit({ max_minutes: Number.isFinite(value) && value > 0 ? value : undefined });
    });

    const theme = this.shadowRoot.querySelector('[data-ref="theme"]');
    theme.value = THEME_IDS.includes(config.theme) ? config.theme : "default";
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

    this._updateTargetWarning();
  }

  _updateTargetWarning() {
    const warning = this.shadowRoot.querySelector('[data-ref="targetWarning"]');
    if (!warning) return;
    const action = this._config.on_apply || "none";
    warning.hidden = action === "none" || Boolean(this._config.target_entity);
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
    this._minutes = 15;
    this._untilValue = defaultUntilValue();
    this._error = null;
    this._busy = false;
    this._rendered = false;
    this._language = "en";
    this._refs = {};
    this._interval = null;
    this._numericDirty = false;
    this._numericTimer = null;
    this._pendingSeconds = null;
  }

  static getConfigElement() {
    return document.createElement("advanced-timer-card-editor");
  }

  static getStubConfig() {
    return {
      timer_entity: "",
      on_apply: "none",
      default_mode: "duration",
      presets: [...DEFAULT_PRESETS],
      theme: "default",
    };
  }

  setConfig(config) {
    this._config = normalizeConfig(config);
    this._mode = this._config.default_mode;
    const initialSeconds = Math.min(this._config.presets[0] * 60, DEFAULT_MAX_SECONDS);
    this._hours = Math.floor(initialSeconds / 3600);
    this._minutes = Math.floor((initialSeconds % 3600) / 60);
    this._untilValue = defaultUntilValue();
    this._error = null;
    this._pendingSeconds = null;
    this._numericDirty = false;
    this._clearNumericTimer();
    this._rendered = false;
    this._fullRender();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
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
    return 5;
  }

  getGridOptions() {
    return { rows: 5, columns: 12, min_rows: 4 };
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
    const presetsHtml = this._config.presets
      .map((minutes) => {
        const label = formatDurationShort(minutes * 60, this._language);
        return `<button type="button" class="preset" data-preset="${minutes}">${escapeHtml(label)}</button>`;
      })
      .join("");

    this.shadowRoot.innerHTML = `
      <style>${CARD_STYLES}</style>
      <div class="card"${themeStyle}>
        <div class="header">
          <div class="header-icon">${renderIcon("timer", 21)}</div>
          <div class="title" data-ref="title">${escapeHtml(title)}</div>
        </div>
        <div class="presets" data-ref="presets" aria-label="${escapeHtml(localize(this._hass, "presets_aria"))}">${presetsHtml}</div>
        <div class="mode-switch" role="tablist" aria-label="${escapeHtml(localize(this._hass, "mode_label"))}">
          <button type="button" class="mode-btn" role="tab" data-mode="duration" aria-selected="false">${escapeHtml(localize(this._hass, "mode_duration"))}</button>
          <button type="button" class="mode-btn" role="tab" data-mode="until" aria-selected="false">${escapeHtml(localize(this._hass, "mode_until"))}</button>
        </div>
        <div class="panel" data-ref="durationPanel">
          <div class="stepper-row">
            <span class="stepper-label">${escapeHtml(localize(this._hass, "hours"))}</span>
            <button type="button" class="stepper-btn" data-action="hours-dec" aria-label="${escapeHtml(localize(this._hass, "decrease_hours"))}">−</button>
            <input class="stepper-input" data-ref="hours" type="number" inputmode="numeric" min="0" step="1" aria-label="${escapeHtml(localize(this._hass, "hours"))}">
            <button type="button" class="stepper-btn" data-action="hours-inc" aria-label="${escapeHtml(localize(this._hass, "increase_hours"))}">+</button>
            <span class="unit">${escapeHtml(localize(this._hass, "hour_short"))}</span>
          </div>
          <div class="stepper-row">
            <span class="stepper-label">${escapeHtml(localize(this._hass, "minutes"))}</span>
            <button type="button" class="stepper-btn" data-action="minutes-dec" aria-label="${escapeHtml(localize(this._hass, "decrease_minutes"))}">−</button>
            <input class="stepper-input" data-ref="minutes" type="number" inputmode="numeric" min="0" max="59" step="1" aria-label="${escapeHtml(localize(this._hass, "minutes"))}">
            <button type="button" class="stepper-btn" data-action="minutes-inc" aria-label="${escapeHtml(localize(this._hass, "increase_minutes"))}">+</button>
            <span class="unit">${escapeHtml(localize(this._hass, "minute_short"))}</span>
          </div>
          <div class="hint" data-ref="maxHint"></div>
        </div>
        <div class="panel until-panel" data-ref="untilPanel" hidden>
          <label class="until-label" for="advanced-timer-until">${escapeHtml(localize(this._hass, "until_label"))}</label>
          <input class="until-input" id="advanced-timer-until" data-ref="until" type="time" step="60">
          <div class="hint" data-ref="untilHint"></div>
        </div>
        <div class="footer">
          <div class="footer-main" data-ref="footerMain"></div>
          <div class="footer-sub" data-ref="footerSub"></div>
        </div>
        <div class="error" data-ref="error" hidden></div>
        <button type="button" class="secondary" data-ref="cancel" data-action="cancel">${renderIcon("stop", 16)}${escapeHtml(localize(this._hass, "cancel_timer"))}</button>
      </div>
    `;

    const ref = (name) => this.shadowRoot.querySelector(`[data-ref="${name}"]`);
    this._refs = {
      root: this.shadowRoot.querySelector(".card"),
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
    const domain = getTimerDomain(this._config.timer_entity);
    const stateObj =
      this._hass && this._hass.states
        ? this._hass.states[this._config.timer_entity]
        : null;
    return getMaxSeconds(domain, stateObj, this._config);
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
    const entityId = this._config.timer_entity;
    const stateObj =
      this._hass && this._hass.states ? this._hass.states[entityId] : null;
    const active = stateToActiveTimer(stateObj, getTimerDomain(entityId), nowMs);
    const maxMinutes = Math.floor(this._maxSeconds() / 60);

    if (mode === "until") {
      if (active.active && Number.isFinite(active.endMs)) {
        this._untilValue = dateToHourMinute(new Date(active.endMs));
      } else {
        const seconds = (this._hours * 60 + this._minutes) * 60;
        this._untilValue =
          seconds > 0
            ? durationToUntilValue(seconds, nowMs)
            : defaultUntilValue(nowMs);
      }
    } else {
      let minutes = null;
      if (active.active && active.remainingMs > 0) {
        minutes = Math.min(
          Math.ceil(active.remainingMs / 60000),
          maxMinutes
        );
      } else {
        minutes = untilToDurationMinutes(this._untilValue, nowMs, maxMinutes);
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

    const end = getNextOccurrence(this._untilValue, nowMs);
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
    const domain = getTimerDomain(entityId);
    const stateObj =
      this._hass && this._hass.states ? this._hass.states[entityId] : null;
    const unavailable = isUnavailableState(stateObj);
    const maxSeconds = this._maxSeconds();
    const language = getLanguage(this._hass);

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
    refs.root.querySelectorAll(".stepper-btn, .mode-btn").forEach((button) => {
      button.disabled = unavailable;
    });

    const active = stateToActiveTimer(stateObj, domain, nowMs);
    const hasTimer = active.rawSeconds > 0 || active.active;
    if (!unavailable && !this._busy) {
      refs.cancel.disabled = !hasTimer;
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

      if (
        this._config.on_apply !== "none" &&
        !this._config.target_entity
      ) {
        errorText = localize(this._hass, "error_target_required");
      } else if (this._error) {
        errorText = this._formatError(this._error);
      } else if (!selection.valid) {
        errorText = this._formatError({
          key: selection.errorKey,
          vars: { maxSeconds: selection.maxSeconds },
        });
      }
    }

    if (active.active) {
      refs.footerMain.textContent = formatOnUntil(active.endMs, this._hass, nowMs);
      refs.footerSub.textContent = active.paused
        ? localize(this._hass, "time_left_paused", {
            remaining: formatRemaining(active.remainingMs),
          })
        : localize(this._hass, "time_left", {
            remaining: formatRemaining(active.remainingMs),
          });
    } else if (this._busy && selection && selection.valid) {
      refs.footerMain.textContent = formatOnUntil(selection.endMs, this._hass, nowMs);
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

  _targetService(service) {
    const target = this._config.target_entity;
    if (!target) return Promise.resolve();
    return this._hass.callService("homeassistant", service, {
      entity_id: target,
    });
  }

  async _setTimer(seconds) {
    const entityId = this._config.timer_entity;
    const domain = getTimerDomain(entityId);
    const wholeSeconds = Math.max(1, Math.round(seconds));
    if (domain === "number") {
      await this._hass.callService("number", "set_value", {
        entity_id: entityId,
        value: wholeSeconds,
      });
    } else if (domain === "input_number") {
      await this._hass.callService("input_number", "set_value", {
        entity_id: entityId,
        value: wholeSeconds,
      });
    } else if (domain === "time") {
      await this._hass.callService("time", "set_value", {
        entity_id: entityId,
        time: secondsToHms(Math.min(wholeSeconds, 86399)),
      });
    } else if (domain === "timer") {
      await this._hass.callService("timer", "start", {
        entity_id: entityId,
        duration: wholeSeconds,
      });
    }
  }

  async _cancelCurrentTimer() {
    const entityId = this._config.timer_entity;
    const domain = getTimerDomain(entityId);
    if (domain === "number") {
      await this._hass.callService("number", "set_value", {
        entity_id: entityId,
        value: 0,
      });
    } else if (domain === "input_number") {
      await this._hass.callService("input_number", "set_value", {
        entity_id: entityId,
        value: 0,
      });
    } else if (domain === "time") {
      await this._hass.callService("time", "set_value", {
        entity_id: entityId,
        time: "00:00:00",
      });
    } else if (domain === "timer") {
      await this._hass.callService("timer", "cancel", {
        entity_id: entityId,
      });
    }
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
    if (this._config.on_apply !== "none" && !this._config.target_entity) {
      this._error = { key: "error_target_required" };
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
      if (this._config.on_apply === "turn_on") {
        await this._targetService("turn_on");
      } else if (this._config.on_apply === "turn_off") {
        await this._targetService("turn_off");
      }
      await this._setTimer(seconds);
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
      description: "Set a countdown or an end time for timer entities.",
      preview: false,
      documentationURL:
        "https://github.com/KecskeTech/advanced-timer-card",
    });
  }
}
}
