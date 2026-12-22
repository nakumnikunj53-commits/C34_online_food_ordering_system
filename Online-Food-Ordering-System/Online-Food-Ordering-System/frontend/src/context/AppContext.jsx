import React from 'react';
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("foodie_user")) || null; } catch { return null; }
  });
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("foodie_cart")) || []; } catch { return []; }
  });

  useEffect(() => localStorage.setItem("foodie_cart", JSON.stringify(cart)), [cart]);

  const login = (data) => {
    localStorage.setItem("foodie_token", data.token);
    localStorage.setItem("foodie_user", JSON.stringify(data.user));
    setUser(data.user);
  };
  const logout = () => {
    localStorage.removeItem("foodie_token");
    localStorage.removeItem("foodie_user");
    setUser(null);
  };
  const addToCart = (food) => setCart(current => {
    const found = current.find(item => item._id === food._id);
    return found
      ? current.map(item => item._id === food._id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...current, { ...food, quantity: 1 }];
  });
  const changeQuantity = (id, delta) => setCart(current =>
    current.map(item => item._id === id ? { ...item, quantity: item.quantity + delta } : item).filter(item => item.quantity > 0)
  );
  const clearCart = () => setCart([]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const value = useMemo(() => ({
    user, cart, cartCount, subtotal, login, logout, addToCart, changeQuantity, clearCart, api
  }), [user, cart, cartCount, subtotal]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
