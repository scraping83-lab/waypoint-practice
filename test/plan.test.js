import { test } from "node:test";
import assert from "node:assert/strict";
import { estimateMinutes, formatDuration, describe } from "../src/plan.js";

test("Naismith's rule: 3.1 mi and 350 ft is about 104 minutes", () => {
  assert.equal(estimateMinutes({ distanceMi: 3.1, gainFt: 350 }), 104);
});

test("durations render as hours and minutes", () => {
  assert.equal(formatDuration(104), "1h 44m");
  assert.equal(formatDuration(45), "45m");
});

test("a route description names distance, gain, time and difficulty", () => {
  assert.equal(describe({ name: "Ridge Traverse", distanceMi: 7.4, gainFt: 2100, difficulty: "hard" }), "Ridge Traverse: 7.4 mi, 2100 ft, about 4h 45m (hard)");
});
