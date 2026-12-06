# Food Delivery

> Project #89 - [Manzi's 100 GitHub Projects Roadmap](https://github.com/Manzi-ol)

A food delivery demo: browse a menu, build a cart, check out with delivery and tax, then follow the order status.

## Features

['Restaurant menu with categories', 'Cart with quantities and a running total', 'Delivery fee and 18% VAT calculation', 'Checkout with customer name and address', 'Order status progression and order history', 'Cart persisted in localStorage']

## Stack

Next.js 14 (App Router), React 18, plain CSS. All data is local or seeded; no API key is required to run or test.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Test and build

```bash
npm test
npm run build
```

`npm test` runs the pure logic with `node --test`; no browser or server is needed.

## Layout

| File | Purpose |
|------|---------|
| `app/page.js` | Interactive page |
| `lib/logic.mjs` | Pure, tested business logic |
| `tests/logic.test.mjs` | Tests |

## How it works

`cartTotals()` is the single source of truth for money: subtotal, delivery fee and tax are rounded independently and then summed. The checkout button is disabled for an empty cart, and the server-free demo keeps orders in localStorage.

---

Built by [Manzi](https://github.com/Manzi-ol) - Phase 5: Flagship & Portfolio-Level.
