import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

test("the page says how long there is", () => {
  assert.match(readFileSync("pages/returns.html", "utf8"), /30 days/);
});
