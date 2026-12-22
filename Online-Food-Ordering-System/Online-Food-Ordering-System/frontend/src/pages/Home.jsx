import React from 'react';
import { useEffect, useState } from "react";
import { ArrowRight, Clock3, Bike, ShieldCheck, Search } from "lucide-react";
import { Link } from "react-router-dom";
import api, { getError } from "../api";
import FoodCard from "../components/FoodCard";

const categories = [{ name: "All", emoji: "✨" }, { name: "Pizza", emoji: "🍕" }, { name: "Burgers", emoji: "🍔" }, { name: "Indian", emoji: "🍛" }, { name: "Snacks", emoji: "🍟" }, { name: "Drinks", emoji: "🥤" }, { name: "Desserts", emoji: "🍰" }];

export default function Home() {
  const [foods, setFoods] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    setLoading(true);
    api.get("/foods", { params: { category, search } })
      .then(res => { if (active) { setFoods(res.data); setError(""); } })
      .catch(err => { if (active) setError(getError(err)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [category, search]);

  return <div className="page-shell">
    <section className="hero">
      <div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot"/> FRESH · FAST · DELICIOUS</span>
        <h1>Cravings?<br/><em>We've got</em> you.</h1>
        <p>From your favourite comfort food to little treats, find something delicious for every mood.</p>
        <Link to="/menu" className="primary-btn">Explore menu <ArrowRight size={18}/></Link>
        <div className="hero-perks"><span><Clock3 size={16}/> 30 min delivery</span><span><ShieldCheck size={16}/> Fresh & hygienic</span></div>
      </div>
      <div className="hero-art"><div className="hero-circle"/><img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000" alt="Delicious pizza"/><div className="floating-note"><span>⭐ 4.9/5</span><small>Loved by foodies</small></div><div className="delivery-note"><Bike size={18}/><span>Free delivery</span></div></div>
    </section>
    <section className="benefit-row">
      <div><span className="benefit-icon">🥗</span><div><b>Fresh ingredients</b><small>Quality in every bite</small></div></div>
      <div><span className="benefit-icon">⚡</span><div><b>Quick delivery</b><small>At your doorstep</small></div></div>
      <div><span className="benefit-icon">❤️</span><div><b>Made with love</b><small>Food that feels good</small></div></div>
    </section>
    <section className="menu-section" id="menu">
      <div className="section-heading"><div><span className="eyebrow">OUR MENU</span><h2>Explore our <em>tasty</em> picks</h2></div><Link to="/menu" className="text-link">View all <ArrowRight size={16}/></Link></div>
      <div className="filter-bar"><div className="category-pills">{categories.map(c => <button key={c.name} className={category === c.name ? "pill active" : "pill"} onClick={() => setCategory(c.name)}>{c.emoji} {c.name}</button>)}</div><label className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search food..."/></label></div>
      {error && <div className="notice error">{error} — Start the backend and connect MongoDB to load the menu.</div>}
      {loading ? <div className="loading">Preparing your menu...</div> : foods.length ? <div className="food-grid">{foods.slice(0, 6).map(food => <FoodCard key={food._id} food={food}/>)}</div> : <div className="empty-state">No food items found. Try another category.</div>}
    </section>
  </div>;
}

