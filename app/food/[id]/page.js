"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { menuItems } from "@/lib/menu";
import { useStore } from "@/components/StoreProvider";
import { useToast } from "@/components/ToastProvider";
import FoodCard from "@/components/FoodCard";
import FoodImage from "@/components/FoodImage";
import { AntigravityBackground, FloatingElement, MagneticButton, PageTransition, ScrollReveal } from "@/components/Motion";

export default function FoodDetailPage() {
  const { id } = useParams();
  const item = menuItems.find((row) => row.id === id);
  const [quantity, setQuantity] = useState(1);
  const [customization, setCustomization] = useState("As prepared");
  const { addItem } = useStore();
  const { notify } = useToast();
  if (!item) return <div className="container empty-state page-spacer"><h1>Dish not found</h1><Link className="primary-button" href="/menu">Back to menu</Link></div>;
  const add = () => { addItem(item, quantity, customization); notify(`${item.name} added to cart`); };
  const related = menuItems.filter((row) => row.id !== item.id && (row.category === item.category || row.type === item.type)).slice(0, 4);
  return (
    <PageTransition className="inner-page detail-page">
      <AntigravityBackground variant="detail" />
      <div className="container detail-grid">
        <section className="detail-gallery">
          <FloatingElement className="detail-main-image" duration={6} distance={10}><FoodImage src={item.image} alt={item.imageAlt || item.name} loading="eager" /></FloatingElement>
          <div className="gallery-thumbs">{[0,1,2].map((number) => <button type="button" className={number === 0 ? "active" : ""} key={number}><FoodImage src={item.image} alt={`${item.name} view ${number + 1}`} /></button>)}</div>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        </section>
        <section className="detail-info">
          <span className="eyebrow">{item.category}</span>
          <h1>{item.name}</h1>
          <div className="detail-meta"><span className={`veg-dot ${item.type === "Veg" ? "veg" : "nonveg"}`}>{item.type === "Veg" ? "V" : "N"}</span><span>{item.type}</span><span className={`availability-status ${item.availability === "Available" ? "is-available" : "is-unavailable"}`}>{item.availability}</span>{item.rating && <b>★ {item.rating}</b>}</div>
          <p className="detail-description">{item.description}</p>
          <div className="detail-price"><strong>₹{item.price * quantity}</strong><span>₹{item.price} per portion • {item.portion}<small>Sample price — owner review required before publishing.</small></span></div>
          {item.ingredients.length > 0 && <div className="ingredients"><h3>Ingredients</h3><div>{item.ingredients.map((ingredient) => <span key={ingredient}>{ingredient}</span>)}</div></div>}
          <div className="custom-options"><h3>Preparation</h3>{["As prepared","Less spicy","Medium spicy"].map((option) => <button type="button" className={customization === option ? "active" : ""} onClick={() => setCustomization(option)} key={option}>{option}</button>)}</div>
          <div className="detail-actions"><div className="quantity-control"><button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button><span>{quantity}</span><button type="button" onClick={() => setQuantity((value) => value + 1)}>+</button></div><MagneticButton type="button" className="primary-button" disabled={item.availability !== "Available"} onClick={add}>{item.availability === "Available" ? `Add to cart • ₹${item.price * quantity}` : "Unavailable"}</MagneticButton></div>
        </section>
      </div>
      <section className="section container"><div className="section-heading"><div><span className="eyebrow">You may also like</span><h2>Related dishes</h2></div></div><div className="food-grid">{related.map((row) => <FoodCard item={row} key={row.id} />)}</div></section>
    </PageTransition>
  );
}
