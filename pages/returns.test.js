import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

test("the page says how long there is", () => {
  assert.match(readFileSync("pages/returns.html", "utf8"), /30 days/);
});
test("the page says how long gifts have", () => {
  assert.match(readFileSync("pages/returns.html", "utf8"), /Gifts can be sent back within 60 days/);
});
test("the page says when it was last checked at the foot", () => {
  const html = readFileSync("pages/returns.html", "utf8").trimEnd();
  assert.match(html, /<p>Last checked on 27 December 2026 at 13:40<\/p>$/);
});
