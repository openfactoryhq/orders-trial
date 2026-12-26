import { test } from "node:test";
import assert from "node:assert/strict";
import { lastDay } from "./last-day.js";

test("an order can be sent back for 30 days", () => {
  assert.equal(lastDay({ gift: false, arrived: "2026-03-01" }), "2026-03-31");
});
test("a gift can be sent back for 90 days from delivery", () => {
  assert.equal(lastDay({ gift: true, arrived: "2026-03-01" }), "2026-05-30");
});
