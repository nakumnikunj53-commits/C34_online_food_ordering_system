import React from 'react';
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShoppingBag, UserRound, LogOut, UtensilsCrossed } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Layout({ children }) {
  const { user, logout, cartCount } = useApp();
  const navigate = useNavigate();
  const signOut = () => { logout(); navigate("/"); };
  return <>
    <header className="topbar">
      <div className="nav-wrap">
        <Link to="/" className="brand"><span className="brand-icon"><UtensilsCrossed size={21}/></span> foodie<span className="brand-dot">.</span></Link>
        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/menu">Menu</NavLink>
          {user && <NavLink to="/orders">My Orders</NavLink>}
          {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
        </nav>
        <div className="nav-actions">
          <Link to="/cart" className="cart-link"><ShoppingBag size={19}/> <span>Cart</span><b>{cartCount}</b></Link>
          {user ? <button className="icon-user" title="Logout" onClick={signOut}><LogOut size={18}/></button> : <Link className="login-link" to="/login"><UserRound size={17}/> Login</Link>}
        </div>
      </div>
    </header>
    <main>{children}</main>
    <footer className="footer"><div><Link to="/" className="brand footer-brand">foodie<span className="brand-dot">.</span></Link><p>Good food. Good mood. Delivered with love.</p></div><span>© {new Date().getFullYear()} Foodie · MCA Full Stack Project</span></footer>
  </>;
}
