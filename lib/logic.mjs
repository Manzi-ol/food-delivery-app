export const MENU = [
  { id: 1, name: "Brochette", price: 4500, category: "Grill" },
  { id: 2, name: "Isombe", price: 3500, category: "Local" },
  { id: 3, name: "Chips and chicken", price: 6000, category: "Fast food" },
  { id: 4, name: "Beans and plantain", price: 3000, category: "Local" },
  { id: 5, name: "Fanta 500ml", price: 1200, category: "Drinks" },
  { id: 6, name: "Rolex", price: 2500, category: "Fast food" }
];

export const ORDER_STATES = ["placed", "preparing", "on the way", "delivered"];
export const DELIVERY_FEE = 1500;
export const TAX_RATE = 0.18;

export function addToCart(cart, id) {
  const next = { ...cart };
  next[id] = (next[id] || 0) + 1;
  return next;
}

export function setQuantity(cart, id, quantity) {
  const next = { ...cart };
  const value = Math.max(0, Math.floor(Number(quantity) || 0));
  if (value === 0) delete next[id];
  else next[id] = value;
  return next;
}

export function cartTotals(cart) {
  const lines = Object.entries(cart).map(([id, quantity]) => {
    const item = MENU.find((entry) => entry.id === Number(id));
    return item ? { ...item, quantity, line: item.price * quantity } : null;
  }).filter(Boolean);
  const subtotal = lines.reduce((total, line) => total + line.line, 0);
  const delivery = lines.length ? DELIVERY_FEE : 0;
  const tax = Math.round(subtotal * TAX_RATE);
  return { lines, subtotal, delivery, tax, total: subtotal + delivery + tax, count: lines.reduce((total, line) => total + line.quantity, 0) };
}

export function nextOrderState(state) {
  const index = ORDER_STATES.indexOf(state);
  return index >= 0 && index < ORDER_STATES.length - 1 ? ORDER_STATES[index + 1] : state;
}

export function placeOrder(cart, customer, orders) {
  const totals = cartTotals(cart);
  if (!totals.lines.length || !String(customer.name || "").trim()) return null;
  return [{ id: (orders[0]?.id || 0) + 1, customer, items: totals.lines, total: totals.total, state: "placed", placed: new Date().toISOString().slice(0, 10) }, ...orders];
}
