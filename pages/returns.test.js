import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

test("the page says how long there is", () => {
  assert.match(readFileSync("pages/returns.html", "utf8"), /30 days/);
});
test("the page says gifts have 60 days from arrival", () => {
  assert.match(readFileSync("pages/returns.html", "utf8"), /Gifts can be sent back within 60 days of arrival/);
});
