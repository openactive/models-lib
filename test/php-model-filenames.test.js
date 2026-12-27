const assert = require("node:assert/strict");
const test = require("node:test");
const PHP = require("../src/generators/php");

test("PHP model files match the class name without changing the vocabulary type", async () => {
  const generator = new PHP("", {});
  const model = { type: "schema:3DModel", extension: "schema", fields: {} };
  const output = await generator.createModelFile(model, {});

  assert.match(output, /class ThreeDModel extends /);
  assert.match(output, /return "schema:3DModel";/);
  assert.equal(generator.getModelFilename(model), "/Models/SchemaOrg/ThreeDModel.php");
});

test("PHP model references use the same class name as the declaration", () => {
  const generator = new PHP("", {});
  generator.models["schema:3DModel"] = { type: "schema:3DModel" };
  const name = "\\OpenActive\\Models\\SchemaOrg\\ThreeDModel";

  assert.equal(
    generator.getValidationType("ArrayOf#schema:3DModel", true, {}),
    name + "[]"
  );
  assert.equal(generator.calculateInherits("schema:3DModel"), name);
  assert.equal(generator.calculateInherits(null, "schema:3DModel"), name);
});

test("PHP models with the same local name keep their own namespace", () => {
  const generator = new PHP("", {});
  assert.equal(generator.getModelFilename({ type: "Place" }), "/Models/OA/Place.php");
  assert.equal(
    generator.getModelFilename({ type: "schema:Place" }),
    "/Models/SchemaOrg/Place.php"
  );
});
