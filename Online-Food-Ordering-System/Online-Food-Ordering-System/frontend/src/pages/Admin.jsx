import React from 'react';
import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil, Package, ClipboardList, Users } from "lucide-react";
import api, { getError } from "../api";

const blank = { name: "", description: "", category: "Pizza", price: "", image: "", isAvailable: true, isFeatured: false };
export default function Admin() {
  const [tab, setTab] = useState("foods");
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const load = async () => {
    try {
      const [f,o,u] = await Promise.all([api.get("/foods", { params: { available: false } }), api.get("/orders"), api.get("/users")]);
      setFoods(f.data); setOrders(o.data); setUsers(u.data);
    } catch (e) { setError(getError(e)); }
  };
  useEffect(() => { load(); }, []);
  const saveFood = async e => {
    e.preventDefault(); setError(""); setMessage("");
    try {
      if (editing) await api.put(`/foods/${editing}`, form);
      else await api.post("/foods", form);
      setForm(blank); setEditing(null); setMessage("Food item saved."); await load();
    } catch (e) { setError(getError(e)); }
  };
  const editFood = food => { setEditing(food._id); setForm({ ...food }); setTab("foods"); window.scrollTo({top:0,behavior:"smooth"}); };
  const deleteFood = async id => {
    if (!confirm("Delete this food item?")) return;
    try { await api.delete(`/foods/${id}`); setMessage("Food item deleted."); await load(); } catch(e) { setError(getError(e)); }
  };
  const updateStatus = async (id,status) => {
    try { await api.patch(`/orders/${id}/status`,{status}); setMessage("Order status updated."); await load(); } catch(e) { setError(getError(e)); }
  };
  return <div className="content-page admin-page"><div className="page-title"><span className="eyebrow">CONTROL CENTRE</span><h1>Admin <em>dashboard</em></h1><p>Manage your menu and keep orders moving.</p></div>
    <div className="admin-stats"><div><Package/><span>{foods.length}</span><small>Food items</small></div><div><ClipboardList/><span>{orders.length}</span><small>Total orders</small></div><div><Users/><span>{users.length}</span><small>Customers</small></div></div>
    <div className="admin-tabs"><button className={tab==="foods"?"selected":""} onClick={()=>setTab("foods")}>Manage menu</button><button className={tab==="orders"?"selected":""} onClick={()=>setTab("orders")}>Orders</button><button className={tab==="users"?"selected":""} onClick={()=>setTab("users")}>Customers</button></div>
    {error && <div className="notice error">{error}</div>}{message && <div className="notice success">{message}</div>}
    {tab==="foods" && <div className="admin-grid"><form className="admin-form" onSubmit={saveFood}><h2>{editing?"Edit food item":"Add food item"}</h2><label>Food name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></label><label>Description<textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label><label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{["Pizza","Burgers","Indian","Snacks","Drinks","Desserts"].map(x=><option key={x}>{x}</option>)}</select></label><label>Price (₹)<input type="number" min="1" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} required/></label><label>Image URL<input value={form.image} onChange={e=>setForm({...form,image:e.target.value})}/></label><label className="check-label"><input type="checkbox" checked={form.isFeatured} onChange={e=>setForm({...form,isFeatured:e.target.checked})}/> Featured item</label><button className="primary-btn full-btn"><Plus size={17}/>{editing?"Update item":"Add item"}</button>{editing && <button type="button" className="clear-btn" onClick={()=>{setEditing(null);setForm(blank)}}>Cancel edit</button>}</form>
      <div className="admin-table-wrap"><h2>Menu items</h2>{foods.map(food=><div className="admin-food-row" key={food._id}><img src={food.image} alt=""/><div><b>{food.name}</b><small>{food.category} · ₹{food.price}</small></div><button onClick={()=>editFood(food)}><Pencil size={16}/></button><button onClick={()=>deleteFood(food._id)}><Trash2 size={16}/></button></div>)}</div></div>}
    {tab==="orders" && <div className="admin-table-wrap"><h2>All orders</h2>{orders.map(order=><div className="admin-order-row" key={order._id}><div><b>{order.customerName}</b><small>{order.items.map(x=>`${x.name} × ${x.quantity}`).join(", ")}</small><small>₹{order.total} · {order.phone}</small></div><select value={order.status} onChange={e=>updateStatus(order._id,e.target.value)}>{["Placed","Preparing","Out for delivery","Delivered","Cancelled"].map(s=><option key={s}>{s}</option>)}</select></div>)}</div>}
    {tab==="users" && <div className="admin-table-wrap"><h2>Registered customers</h2>{users.map(u=><div className="admin-order-row" key={u._id}><div><b>{u.name}</b><small>{u.email}</small></div><span className="role-tag">{u.role}</span></div>)}</div>}
  </div>;
}

