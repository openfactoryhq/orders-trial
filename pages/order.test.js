import { test } from "node:test";
import assert from "node:assert/strict";
import { ORDERS } from "../orders/orders.js";
import { orderPage } from "./order.js";

test("the page of an order says until when it can be sent back", () => {
  assert.match(orderPage(ORDERS[0]), /until 2026-03-31/);
});
test("the page of a gift says it can be sent back for 60 days from arrival", () => {
  assert.match(orderPage(ORDERS[1]), /until 2026-05-01/);
});
test("the page of a gift says why its return day is later", () => {
  assert.match(orderPage(ORDERS[1]), /This is a gift, so it can be sent back for longer: 60 days from arrival\./);
});
test("the page of a non-gift does not say it is a gift", () => {
  assert.doesNotMatch(orderPage(ORDERS[0]), /This is a gift/);
});
test("an order that is on its way says so", () => {
  assert.match(orderPage(ORDERS[2]), /on its way/);
});
