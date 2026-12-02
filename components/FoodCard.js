"use client";

import Link from "next/link";
import { TiltCard } from "./Motion";
import { useStore } from "./StoreProvider";
import { useToast } from "./ToastProvider";
import FoodImage from "./FoodImage";

export default function FoodCard({ item, imageSrc = item.image }) {
  const { addItem } = useStore();
  const { notify } = useToast();
  const add = () => {
    addItem(item);
    notify(`${item.name} added to cart`);
  };
  return (
    <TiltCard className="food-card">
      <Link href={`/food/${item.id}`} className="food-card-image">
        <FoodImage src={imageSrc} alt={item.imageAlt || item.name} />
        {item.offer && <span className="offer-chip">{item.offer}</span>}
        <span className={`veg-dot ${item.type === "Veg" ? "veg" : "nonveg"}`}>{item.type === "Veg" ? "V" : "N"}</span>
      </Link>
      <div className="food-card-body">
        <div className="food-card-title"><Link href={`/food/${item.id}`}><h3>{item.name}</h3></Link><span>{item.rating ? `★ ${item.rating}` : "New"}</span></div>
        <p>{item.category} • {item.portion}</p>
        <div className="food-card-status"><span className={`food-type-label ${item.type === "Veg" ? "veg" : "nonveg"}`}>{item.type}</span><span className={`availability-status ${item.availability === "Available" ? "is-available" : "is-unavailable"}`}>{item.availability}</span></div>
        <div className="food-card-footer"><span className="food-price"><strong>₹{item.price}</strong><small>Sample price</small></span><button type="button" onClick={add} disabled={item.availability !== "Available"} aria-label={`Add ${item.name} to cart`}>{item.availability === "Available" ? "+ Add" : "Unavailable"}</button></div>
      </div>
    </TiltCard>
  );
}
