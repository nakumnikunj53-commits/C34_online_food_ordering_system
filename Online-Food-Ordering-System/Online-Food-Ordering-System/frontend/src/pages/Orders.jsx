import React from 'react';
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import api, { getError } from "../api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  useEffect(() => {
    api.get("/orders/my").then(r => setOrders(r.data)).catch(e => setError(getError(e))).finally(() => setLoading(false));
  }, []);
  return <div className="content-page"><div className="page-title"><span className="eyebrow">YOUR FOOD JOURNEY</span><h1>My <em>orders</em></h1><p>Track your delicious moments.</p></div>
    {location.state?.placed && <div className="notice success">Your order has been placed successfully! Order ID: {location.state.placed}</div>}
    {error && <div className="notice error">{error}</div>}
    {loading ? <div className="loading">Loading your orders...</div> : orders.length ? <div className="orders-list">{orders.map(order => <article className="order-card" key={order._id}><div className="order-head"><div><small>ORDER #{order._id.slice(-8).toUpperCase()}</small><h3>{new Date(order.createdAt).toLocaleString()}</h3></div><span className={`status status-${order.status.toLowerCase().replaceAll(" ", "-")}`}>{order.status}</span></div><div className="order-foods">{order.items.map((item,i)=><span key={i}>{item.name} × {item.quantity}</span>)}</div><div className="order-foot"><span>Deliver to: {order.address}</span><b>₹{order.total}</b></div></article>)}</div> : <div className="empty-state">You haven't placed an order yet. <Link to="/">Explore menu</Link></div>}
  </div>;
}

