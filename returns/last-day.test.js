import { test } from "node:test";
import assert from "node:assert/strict";
import { lastDay } from "./last-day.js";

test("an order can be sent back for 30 days", () => {
  assert.equal(lastDay("2026-03-01"), "2026-03-31");
});
test("a gift can be sent back for 60 days from arrival", () => {
  assert.equal(lastDay("2026-03-01", true), "2026-04-30");
});
test("a non-gift order is not given the gift window", () => {
  assert.equal(lastDay("2026-03-01", false), "2026-03-31");
});
