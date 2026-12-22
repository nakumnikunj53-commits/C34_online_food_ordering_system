import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Auth from "./pages/Auth";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Admin from "./pages/Admin";
import { useApp } from "./context/AppContext";

function Protected({ children, admin = false }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/login" replace/>;
  if (admin && user.role !== "admin") return <Navigate to="/" replace/>;
  return children;
}

function AppRoutes() {
  return <BrowserRouter><Layout><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/menu" element={<Menu/>}/>
    <Route path="/login" element={<Auth/>}/>
    <Route path="/register" element={<Auth mode="register"/>}/>
    <Route path="/cart" element={<Cart/>}/>
    <Route path="/orders" element={<Protected><Orders/></Protected>}/>
    <Route path="/admin" element={<Protected admin><Admin/></Protected>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></Layout></BrowserRouter>;
}
export default function App() { return <AppRoutes/>; }
