import { test } from "node:test";
import assert from "node:assert/strict";
import { ORDERS } from "../orders/orders.js";
import { orderPage } from "./order.js";

test("the page of an order says until when it can be sent back", () => {
  assert.match(orderPage(ORDERS[0]), /until 2026-03-31/);
});
test("an order that is on its way says so", () => {
  assert.match(orderPage(ORDERS[2]), /on its way/);
});
test("the page of a gift says it can be sent back for 60 days", () => {
  assert.match(orderPage(ORDERS[1]), /until 2026-05-01/);
});
test("the page of a gift says why it can be sent back for longer", () => {
  assert.match(orderPage(ORDERS[1]), /This is a gift, so it can be sent back for longer: 60 days instead of 30/);
});
test("the page of an order that is not a gift does not say so", () => {
  assert.doesNotMatch(orderPage(ORDERS[0]), /This is a gift/);
});
