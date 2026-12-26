import { test } from "node:test";
import assert from "node:assert/strict";
import { lastDay } from "./last-day.js";

test("an order can be sent back for 30 days", () => {
  assert.equal(lastDay("2026-03-01"), "2026-03-31");
});
test("a gift can be sent back for 60 days", () => {
  assert.equal(lastDay("2026-03-02", true), "2026-05-01");
});
test("an order not marked as a gift still gets 30 days", () => {
  assert.equal(lastDay("2026-03-02", false), "2026-04-01");
});
