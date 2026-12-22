import React from 'react';
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { getError } from "../api";
import { useApp } from "../context/AppContext";

export default function Auth({ mode = "login" }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login } = useApp();
  const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError("");
    if (!form.email || !form.password || (isRegister && !form.name.trim())) return setError("Please fill all required fields.");
    if (form.password.length < 8) return setError("Password must be at least 8 characters.");
    setBusy(true);
    try {
      const { data } = await api.post(`/auth/${isRegister ? "register" : "login"}`, form);
      login(data); navigate(data.user.role === "admin" ? "/admin" : "/");
    } catch (err) { setError(getError(err)); } finally { setBusy(false); }
  };
  return <div className="auth-page"><div className="auth-card"><div className="auth-mark">🍽️</div><span className="eyebrow">{isRegister ? "JOIN THE FOODIE FAMILY" : "WELCOME BACK"}</span><h1>{isRegister ? "Create account" : "Login to Foodie"}</h1><p>{isRegister ? "A delicious experience is just a few clicks away." : "Sign in and get back to the good stuff."}</p>
    <form onSubmit={submit}>
      {isRegister && <label>Full name<input name="name" value={form.name} onChange={change} placeholder="Your name" required minLength="2"/></label>}
      <label>Email address<input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" required/></label>
      <label>Password<input name="password" type="password" value={form.password} onChange={change} placeholder="At least 8 characters" required minLength="8"/></label>
      {error && <div className="notice error">{error}</div>}
      <button className="primary-btn full-btn" disabled={busy}>{busy ? "Please wait..." : isRegister ? "Create account" : "Login"}</button>
    </form>
    <div className="auth-switch">{isRegister ? "Already have an account?" : "New to Foodie?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Login" : "Create an account"}</Link></div>
  </div></div>;
}

