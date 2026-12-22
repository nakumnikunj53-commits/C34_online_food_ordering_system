import React from 'react';
import { Plus, Star } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function FoodCard({ food }) {
  const { addToCart } = useApp();
  return <article className="food-card">
    <div className="food-image-wrap">
      <img src={food.image || "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=900"} alt={food.name} onError={e => { e.currentTarget.src = "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=900"; }}/>
      {food.isFeatured && <span className="featured-tag">Bestseller</span>}
    </div>
    <div className="food-info">
      <div className="food-meta"><span>{food.category}</span><span className="rating"><Star size={13} fill="currentColor"/> 4.8</span></div>
      <h3>{food.name}</h3><p>{food.description}</p>
      <div className="food-bottom"><strong>₹{food.price}</strong><button className="add-btn" onClick={() => addToCart(food)} aria-label={`Add ${food.name} to cart`}><Plus size={18}/></button></div>
    </div>
  </article>;
}

