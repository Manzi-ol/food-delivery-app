"use client";

import { useEffect, useState } from "react";
import { MENU, ORDER_STATES, addToCart, cartTotals, nextOrderState, placeOrder, setQuantity } from "@/lib/logic";

export default function Page() {
  const [cart, setCart] = useState({});
  const [orders, setOrders] = useState([]);
  const [customer, setCustomer] = useState({ name: "", address: "" });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("food-cart");
    const savedOrders = localStorage.getItem("food-orders");
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("food-cart", JSON.stringify(cart));
  }, [cart, ready]);

  useEffect(() => {
    if (ready) localStorage.setItem("food-orders", JSON.stringify(orders));
  }, [orders, ready]);

  const totals = cartTotals(cart);

  function checkout(event) {
    event.preventDefault();
    const next = placeOrder(cart, customer, orders);
    if (!next) return;
    setOrders(next);
    setCart({});
    setCustomer({ name: "", address: "" });
  }

  function advance(id) {
    setOrders(orders.map((order) => order.id === id ? { ...order, state: nextOrderState(order.state) } : order));
  }

  return (
    <div>
      <header className="top"><span className="brand">Kigali Eats</span><nav><a href="#menu">Menu</a><a href="#orders">Orders</a></nav></header>
      <main className="wrap">
        <h1>Order food</h1>
        <p className="muted">Delivery fee 1,500 RWF. VAT 18%.</p>
        <div className="grid" style={{ gridTemplateColumns: "minmax(0,2fr) minmax(280px,1fr)" }} id="menu">
          <div className="grid">
            {MENU.map((item) => (
              <div className="card" key={item.id}>
                <span className="badge">{item.category}</span>
                <h2 style={{ marginTop: 10 }}>{item.name}</h2>
                <p className="gold">{item.price.toLocaleString()} RWF</p>
                <button onClick={() => setCart(addToCart(cart, item.id))}>Add to cart</button>
              </div>
            ))}
          </div>

          <div className="card" style={{ alignSelf: "start", position: "sticky", top: 16 }}>
            <h2>Cart ({totals.count})</h2>
            {!totals.lines.length ? <p className="muted">Your cart is empty.</p> : null}
            {totals.lines.map((line) => (
              <div key={line.id} style={{ borderBottom: "1px solid #2a3441", padding: "10px 0" }}>
                <strong>{line.name}</strong>
                <div className="row" style={{ alignItems: "center", marginTop: 6 }}>
                  <input type="number" min="0" value={line.quantity} onChange={(event) => setCart(setQuantity(cart, line.id, event.target.value))} style={{ maxWidth: 70 }} />
                  <span>{line.line.toLocaleString()} RWF</span>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 12 }}>
              <p>Subtotal: {totals.subtotal.toLocaleString()} RWF</p>
              <p>Delivery: {totals.delivery.toLocaleString()} RWF</p>
              <p>VAT: {totals.tax.toLocaleString()} RWF</p>
              <h3>Total: {totals.total.toLocaleString()} RWF</h3>
            </div>
            <form onSubmit={checkout}>
              <label>Name</label><input value={customer.name} onChange={(event) => setCustomer({ ...customer, name: event.target.value })} required />
              <label>Address</label><input value={customer.address} onChange={(event) => setCustomer({ ...customer, address: event.target.value })} />
              <button type="submit" style={{ marginTop: 12 }} disabled={!totals.lines.length}>Place order</button>
            </form>
          </div>
        </div>

        <h2 style={{ marginTop: 30 }} id="orders">Orders</h2>
        {!orders.length ? <div className="card muted">No orders yet.</div> : null}
        {orders.map((order) => (
          <div className="card" key={order.id}>
            <div className="toolbar"><h3>Order #{order.id} - {order.customer.name}</h3><span className={"badge " + (order.state === "delivered" ? "ok" : "warn")}>{order.state}</span></div>
            <p className="muted">{order.items.map((item) => item.quantity + "x " + item.name).join(", ")}</p>
            <p>Total: {order.total.toLocaleString()} RWF</p>
            <div className="timeline">{ORDER_STATES.map((state) => <div className="event" key={state} style={{ opacity: ORDER_STATES.indexOf(state) <= ORDER_STATES.indexOf(order.state) ? 1 : 0.35 }}>{state}</div>)}</div>
            {order.state !== "delivered" ? <button className="btn soft" onClick={() => advance(order.id)}>Mark {nextOrderState(order.state)}</button> : null}
          </div>
        ))}
      </main>
      <footer>Project #89 - Built by Manzi</footer>
    </div>
  );
}
