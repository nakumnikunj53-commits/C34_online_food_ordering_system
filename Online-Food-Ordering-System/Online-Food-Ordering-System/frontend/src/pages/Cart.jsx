import React from 'react';
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import api, { getError } from "../api";

export default function Cart() {
  const { cart, subtotal, changeQuantity, clearCart, user } = useApp();
  const [form, setForm] = useState({ customerName: user?.name || "", phone: "", address: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const delivery = subtotal >= 499 || subtotal === 0 ? 0 : 30;
  const placeOrder = async e => {
    e.preventDefault(); setError("");
    if (!user) return navigate("/login");
    if (!/^[6-9]\d{9}$/.test(form.phone)) return setError("Enter a valid 10-digit Indian mobile number.");
    setBusy(true);
    try {
      const { data } = await api.post("/orders", {
        ...form, items: cart.map(item => ({ foodId: item._id, quantity: item.quantity }))
      });
      clearCart(); navigate("/orders", { state: { placed: data._id } });
    } catch (err) { setError(getError(err)); } finally { setBusy(false); }
  };
  if (!cart.length) return <div className="empty-cart"><div className="empty-cart-icon"><ShoppingBag size={34}/></div><h1>Your cart is waiting</h1><p>Add something delicious from our menu.</p><Link className="primary-btn" to="/">Explore menu</Link></div>;
  return <div className="content-page"><div className="page-title"><span className="eyebrow">YOUR SELECTION</span><h1>Shopping <em>cart</em></h1><p>{cart.length} delicious item(s) in your cart</p></div>
    <div className="cart-layout"><section className="cart-items">{cart.map(item => <article className="cart-item" key={item._id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><b>{item.name}</b><small>{item.category}</small><strong>₹{item.price}</strong></div><div className="qty-control"><button onClick={() => changeQuantity(item._id, -1)}><Minus size={14}/></button><b>{item.quantity}</b><button onClick={() => changeQuantity(item._id, 1)}><Plus size={14}/></button></div><button className="remove-btn" onClick={() => changeQuantity(item._id, -item.quantity)}><Trash2 size={17}/></button></article>)}<button className="clear-btn" onClick={clearCart}>Clear cart</button></section>
    <aside className="checkout-card"><h2>Order summary</h2><div className="summary-line"><span>Subtotal</span><b>₹{subtotal}</b></div><div className="summary-line"><span>Delivery fee</span><b>{delivery ? `₹${delivery}` : "FREE"}</b></div><div className="summary-line total"><span>Total</span><b>₹{subtotal + delivery}</b></div><p className="delivery-hint">{subtotal >= 499 ? "You've unlocked free delivery!" : `Add ₹${499 - subtotal} more for free delivery.`}</p>
      <form onSubmit={placeOrder} className="checkout-form"><h3>Delivery details</h3><label>Name<input value={form.customerName} onChange={e => setForm({...form, customerName:e.target.value})} required/></label><label>Mobile number<input value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} placeholder="10-digit number" required/></label><label>Delivery address<textarea value={form.address} onChange={e => setForm({...form, address:e.target.value})} placeholder="House, street, area, city" required/></label>{error && <div className="notice error">{error}</div>}<button className="primary-btn full-btn" disabled={busy}>{busy ? "Placing order..." : user ? "Place order · ₹" + (subtotal + delivery) : "Login to checkout"}</button></form>
    </aside></div>
  </div>;
}

