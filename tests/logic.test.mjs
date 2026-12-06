import test from "node:test";
import assert from "node:assert/strict";
import { DELIVERY_FEE, MENU, TAX_RATE, addToCart, cartTotals, nextOrderState, placeOrder, setQuantity } from "../lib/logic.mjs";

test("adding items increments quantity", () => {
  const cart = addToCart(addToCart({}, 1), 1);
  assert.equal(cart[1], 2);
});

test("setting quantity to zero removes the line", () => {
  assert.deepEqual(setQuantity({ 1: 2 }, 1, 0), {});
});

test("empty cart has no delivery fee", () => {
  const totals = cartTotals({});
  assert.equal(totals.total, 0);
  assert.equal(totals.delivery, 0);
});

test("totals include delivery and tax", () => {
  const totals = cartTotals({ 1: 2 });
  assert.equal(totals.subtotal, 9000);
  assert.equal(totals.delivery, DELIVERY_FEE);
  assert.equal(totals.tax, Math.round(9000 * TAX_RATE));
  assert.equal(totals.total, 9000 + DELIVERY_FEE + Math.round(9000 * TAX_RATE));
});

test("state machine reaches delivered", () => {
  assert.equal(nextOrderState("placed"), "preparing");
  assert.equal(nextOrderState("on the way"), "delivered");
  assert.equal(nextOrderState("delivered"), "delivered");
});

test("placeOrder rejects empty cart or missing name", () => {
  assert.equal(placeOrder({}, { name: "Aline" }, []), null);
  assert.equal(placeOrder({ 1: 1 }, { name: "" }, []), null);
});

test("placeOrder creates an order with totals", () => {
  const orders = placeOrder({ 1: 1 }, { name: "Aline", address: "Kigali" }, []);
  assert.equal(orders[0].state, "placed");
  assert.equal(orders[0].total, cartTotals({ 1: 1 }).total);
  assert.equal(orders[0].items[0].name, MENU[0].name);
});
