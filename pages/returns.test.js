import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

test("the page says how long there is", () => {
  assert.match(readFileSync("pages/returns.html", "utf8"), /30 days of delivery/);
});
test("the page states the 90-day gift window from delivery", () => {
  assert.match(readFileSync("pages/returns.html", "utf8"), /90 days of delivery/);
});
