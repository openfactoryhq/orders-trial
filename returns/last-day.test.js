import { test } from "node:test";
import assert from "node:assert/strict";
import { lastDay } from "./last-day.js";

test("an order can be sent back for 30 days", () => {
  assert.equal(lastDay("2026-03-01"), "2026-03-31");
});
