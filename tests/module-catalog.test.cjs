const assert = require("node:assert/strict");
const test = require("node:test");
const { moduleCatalog } = require("../packages/domain/dist/module-catalog.js");

test("module catalog keys are unique", () => {
  const keys = moduleCatalog.map((module) => module.key);
  assert.equal(new Set(keys).size, keys.length);
});

test("platform core is the only initialized module family", () => {
  const initialized = moduleCatalog.filter((module) => module.status === "foundation");
  assert.deepEqual(
    initialized.map((module) => module.key),
    ["platform-core"],
  );
});

test("every module has a delivery stage and meaningful description", () => {
  for (const module of moduleCatalog) {
    assert.ok(module.stage.length > 0);
    assert.ok(module.description.length >= 40);
  }
});
