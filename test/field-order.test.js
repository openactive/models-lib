const assert = require("node:assert/strict");
const test = require("node:test");
const Generator = require("../src/generator");

const { compareFields } = Generator.prototype;

test("extension fields sort alphabetically regardless of vocabulary order", () => {
  const fields = [
    { fieldName: "url", extensionPrefix: "schema" },
    { fieldName: "location", extensionPrefix: "beta" },
    { fieldName: "address", extensionPrefix: "schema" }
  ];

  for (const input of [fields.slice(), fields.slice().reverse()]) {
    assert.deepEqual(input.sort(compareFields).map(field => field.fieldName), [
      "address", "location", "url"
    ]);
  }
});

test("priority fields and date pairs keep their positions before extensions", () => {
  const fields = [
    { fieldName: "address", extensionPrefix: "schema" },
    { fieldName: "endDate" },
    { fieldName: "location" },
    { fieldName: "startDate" },
    { fieldName: "name" }
  ];

  assert.deepEqual(fields.sort(compareFields).map(field => field.fieldName), [
    "name", "location", "startDate", "endDate", "address"
  ]);
});

test("a field compares equal to itself", () => {
  for (const field of [
    { fieldName: "endDate" },
    { fieldName: "url", extensionPrefix: "schema" }
  ]) {
    assert.equal(compareFields(field, field), 0);
  }
});
