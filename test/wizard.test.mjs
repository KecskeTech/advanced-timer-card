import test from "node:test";
import assert from "node:assert/strict";

globalThis.HTMLElement = class {};
const defined = {};
globalThis.customElements = {
  get: () => null,
  define: (name, klass) => {
    defined[name] = klass;
  },
};
globalThis.window = { customCards: [] };

const { BLUEPRINT_PATH, BLUEPRINT_URL } = await import(
  "../src/advanced-timer-card.js"
);

const editorPrototype = defined["advanced-timer-card-editor"].prototype;

function makeHass({ admin = true, timers = [], blueprints = {} } = {}) {
  const calls = { ws: [], api: [] };
  return {
    calls,
    states: {},
    locale: { language: "en" },
    user: { is_admin: admin },
    async callWS(message) {
      calls.ws.push(message);
      if (message.type === "timer/list") return timers;
      if (message.type === "timer/create") {
        const name = message.name;
        return {
          id: name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""),
          name,
        };
      }
      if (message.type === "blueprint/list") return blueprints;
      if (message.type === "blueprint/import") {
        return {
          suggested_filename: "KecskeTech/advanced_timer_card_switches",
          raw_data: "blueprint:\n  name: test\n",
        };
      }
      if (message.type === "blueprint/save") return { overrides_existing: false };
      throw new Error(`Unexpected WS message: ${message.type}`);
    },
    async callApi(method, path, body) {
      calls.api.push({ method, path, body });
      return { result: "ok" };
    },
  };
}

function makeEditor(hass) {
  const editor = Object.create(editorPrototype);
  editor._hass = hass;
  editor._config = {};
  editor._wizardOpen = false;
  editor._wizardBusy = false;
  editor._wizardData = null;
  editor._wizardError = "";
  editor._wizardSuccess = "";
  editor._automationBusy = false;
  editor._automationMessage = null;
  editor._rendered = false;
  editor._emitted = [];
  editor._render = () => {};
  editor._emit = (patch) => editor._emitted.push(patch);
  return editor;
}

test("wizard imports blueprint, creates timer, automation and fills config", async () => {
  const hass = makeHass();
  const editor = makeEditor(hass);
  editor._openWizard();
  editor._wizardData.name = "Boiler Timer";
  editor._wizardData.switch_1_entity = "switch.boiler";
  editor._wizardData.switch_1_on_start = "turn_on";
  editor._wizardData.switch_1_on_finish = "turn_off";

  await editor._runWizard();

  assert.equal(editor._wizardOpen, false);
  assert.equal(editor._wizardBusy, false);
  assert.equal(editor._wizardError, "");
  assert.match(editor._wizardSuccess, /timer\.boiler_timer/);
  assert.match(editor._wizardSuccess, /advanced_timer_card_boiler_timer/);

  assert.deepEqual(
    hass.calls.ws.map((m) => m.type),
    [
      "timer/list",
      "timer/create",
      "blueprint/list",
      "blueprint/import",
      "blueprint/save",
    ]
  );
  assert.equal(
    hass.calls.ws.find((m) => m.type === "timer/create").name,
    "Boiler Timer"
  );
  assert.equal(
    hass.calls.ws.find((m) => m.type === "blueprint/save").path,
    BLUEPRINT_PATH
  );
  assert.equal(
    hass.calls.ws.find((m) => m.type === "blueprint/import").url,
    BLUEPRINT_URL
  );
  assert.equal(hass.calls.api.length, 1);
  assert.equal(
    hass.calls.api[0].path,
    "config/automation/config/advanced_timer_card_boiler_timer"
  );
  assert.deepEqual(hass.calls.api[0].body, {
    alias: "Boiler Timer switches",
    description: "Switch actions for Advanced Timer Card.",
    use_blueprint: {
      path: BLUEPRINT_PATH,
      input: {
        timer_entity: "timer.boiler_timer",
        switch_1_entity: "switch.boiler",
        switch_1_on_start: "turn_on",
        switch_1_on_finish: "turn_off",
      },
    },
  });
  assert.equal(editor._emitted.length, 1);
  assert.equal(editor._emitted[0].timer_entity, "timer.boiler_timer");
  assert.equal(editor._emitted[0].switch_1_entity, "switch.boiler");
});

test("wizard skips automation when no switch actions are selected", async () => {
  const hass = makeHass();
  const editor = makeEditor(hass);
  editor._openWizard();
  editor._wizardData.name = "Fan Timer";

  await editor._runWizard();

  assert.equal(hass.calls.api.length, 0);
  assert.match(editor._wizardSuccess, /No switch automation needed/);
  assert.equal(editor._emitted[0].timer_entity, "timer.fan_timer");
  assert.equal(editor._emitted[0].switch_1_entity, "");
});

test("wizard skips blueprint import when blueprint already exists", async () => {
  const hass = makeHass({
    blueprints: {
      [BLUEPRINT_PATH]: { metadata: { name: "Advanced Timer Card switches" } },
    },
  });
  const editor = makeEditor(hass);
  editor._openWizard();
  editor._wizardData.name = "Heater Timer";
  editor._wizardData.switch_1_entity = "switch.heater";

  await editor._runWizard();

  const types = hass.calls.ws.map((m) => m.type);
  assert.ok(!types.includes("blueprint/import"));
  assert.ok(!types.includes("blueprint/save"));
  assert.equal(hass.calls.api.length, 1);
  assert.equal(hass.calls.api[0].body.use_blueprint.input.switch_1_on_start, "turn_on");
  assert.equal(hass.calls.api[0].body.use_blueprint.input.switch_1_on_finish, "turn_off");
});

test("wizard rejects duplicate timer name and non-admin user", async () => {
  const hass = makeHass({ timers: [{ id: "boiler_timer", name: "Boiler Timer" }] });
  const editor = makeEditor(hass);
  editor._openWizard();
  editor._wizardData.name = "boiler timer";

  await editor._runWizard();
  assert.match(editor._wizardError, /Timer helper already exists/);
  assert.equal(editor._emitted.length, 0);
  assert.ok(!hass.calls.ws.some((m) => m.type === "timer/create"));

  const nonAdminHass = makeHass({ admin: false });
  const nonAdmin = makeEditor(nonAdminHass);
  nonAdmin._openWizard();
  nonAdmin._wizardData.name = "Boiler Timer";
  await nonAdmin._runWizard();
  assert.match(nonAdmin._wizardError, /admin/);
  assert.equal(nonAdminHass.calls.ws.length, 0);
});

test("wizard keeps created timer and reports automation error", async () => {
  const hass = makeHass();
  hass.callApi = async () => {
    throw new Error("automation denied");
  };
  const editor = makeEditor(hass);
  editor._openWizard();
  editor._wizardData.name = "Boiler Timer";
  editor._wizardData.switch_1_entity = "switch.boiler";

  await editor._runWizard();

  assert.match(editor._wizardError, /timer\.boiler_timer/);
  assert.match(editor._wizardError, /automation denied/);
  assert.equal(editor._wizardOpen, false);
  assert.equal(editor._emitted[0].timer_entity, "timer.boiler_timer");
});

test("editor saves or updates the finish automation from current config", async () => {
  const hass = makeHass();
  const editor = makeEditor(hass);
  editor._config = {
    timer_entity: "timer.pump_timer",
    switch_1_entity: "switch.pump",
    switch_1_on_start: "turn_off",
    switch_1_on_finish: "turn_on",
  };

  await editor._saveAutomationFromConfig();

  assert.equal(editor._automationMessage.type, "success");
  assert.match(editor._automationMessage.text, /advanced_timer_card_pump_timer/);
  assert.deepEqual(hass.calls.api[0].body.use_blueprint.input, {
    timer_entity: "timer.pump_timer",
    switch_1_entity: "switch.pump",
    switch_1_on_start: "turn_off",
    switch_1_on_finish: "turn_on",
  });
});

test("wizard render includes fields, switches, and action buttons", () => {
  const t = (key) => key;
  const html = editorPrototype._renderWizard.call(
    { _hass: { user: { is_admin: true } }, _wizardError: "", _wizardBusy: false },
    t,
    {
      name: "Boiler Timer",
      switch_1_entity: "switch.boiler",
      switch_1_on_start: "turn_on",
      switch_1_on_finish: "turn_off",
      switch_2_entity: "",
      switch_2_on_start: "turn_off",
      switch_2_on_finish: "turn_off",
    }
  );
  assert.match(html, /data-ref="wizardName"/);
  assert.match(html, /value="Boiler Timer"/);
  assert.match(html, /data-ref="wizardSwitch1"/);
  assert.match(html, /data-ref="wizardSwitch2"/);
  assert.match(html, /data-action="run-wizard"/);
  assert.match(html, /data-action="close-wizard"/);
  assert.match(html, /wizard_create/);
});
