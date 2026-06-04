import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const rules = JSON.parse(await readFile("shared/gameRules.json", "utf8"));

test("shared game rules expose the required round totals", () => {
  assert.equal(rules.roundTotals.round1, 30);
  assert.equal(rules.roundTotals.round2, 20);
});

test("shared game rules define the insurance and bonus adjustments", () => {
  assert.equal(rules.insurancePenaltyUnits, 1);
  assert.equal(rules.bonusIncomeUnits, 2);
  assert.equal(
    rules.healthInsuranceOptionId,
    "insurans-kesihatan-dan-perubatan"
  );
});

test("shared bucket limits cover every Flutter budget bucket", () => {
  assert.deepEqual(Object.keys(rules.bucketLimits).sort(), [
    "commitments",
    "savings",
    "spending"
  ]);
});
