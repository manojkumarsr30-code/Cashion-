"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { categories, menuItems } from "@/lib/menu";
import { menuPageImagePath } from "@/lib/menu-page-images";
import FoodCard from "@/components/FoodCard";
import { AntigravityBackground, PageTransition } from "@/components/Motion";
import { useStore } from "@/components/StoreProvider";

const removedCategories = new Set(["Beverages", "Snacks", "Desserts", "Starters", "Chinese", "Main Course"]);
const removedMenuItemNames = new Set(["Idly", "Oothappam"]);
const removedMenuItemIds = new Set(menuItems.filter((item) => removedMenuItemNames.has(item.name)).map((item) => item.id));
const retainedBiryaniItemNames = new Set(["Mushroom Biryani", "Chicken Biryani", "Mutton Biryani"]);
const dinnerMenuItemNames = new Set(["Plain Dosa", "Masala Dosa", "Idli & Vada"]);
const visibleCategories = categories.filter((category) => !removedCategories.has(category));
const visibleMenuItems = menuItems
  .filter((item) =>
    !removedCategories.has(item.category) &&
    !removedMenuItemNames.has(item.name) &&
    (item.category !== "Biryani" || retainedBiryaniItemNames.has(item.name))
  )
  .map((item) => dinnerMenuItemNames.has(item.name) ? { ...item, category: "Dinner" } : item);

function MenuContent() {
  const params = useSearchParams();
  const requestedCategory = params.get("category");
  const initialCategory = visibleCategories.includes(requestedCategory) ? requestedCategory : "All Foods";
  const requestedType = params.get("type");
  const initialType = ["Veg", "Non-Veg"].includes(requestedType) ? requestedType : "All";
  const initialSearch = params.get("search") || "";

  return (
    <MenuContentView
      key={params.toString()}
      initialCategory={initialCategory}
      initialType={initialType}
      initialSearch={initialSearch}
    />
  );
}

function MenuContentView({ initialCategory, initialType, initialSearch }) {
  const [category, setCategory] = useState(initialCategory);
  const [type, setType] = useState(initialType);
  const [price, setPrice] = useState("All");
  const [sort, setSort] = useState("popular");
  const [search, setSearch] = useState(initialSearch);
  const { cart, ready, removeItem } = useStore();

  useEffect(() => {
    if (!ready) return;
    cart.filter((item) => removedMenuItemNames.has(item.name) || removedMenuItemIds.has(item.id))
      .forEach((item) => removeItem(item.key));
  }, [cart, ready, removeItem]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    let items = visibleMenuItems.filter((item) =>
      (category === "All Foods" || item.category === category) &&
      (type === "All" || item.type === type) &&
      (!query || `${item.name} ${item.category} ${item.description}`.toLowerCase().includes(query))
    );
    if (price === "under150") items = items.filter((item) => item.price < 150);
    if (price === "150to200") items = items.filter((item) => item.price >= 150 && item.price <= 200);
    if (price === "over200") items = items.filter((item) => item.price > 200);
    if (sort === "popular") items = [...items].sort((a, b) => Number(b.popular) - Number(a.popular));
    if (sort === "low") items = [...items].sort((a, b) => a.price - b.price);
    if (sort === "high") items = [...items].sort((a, b) => b.price - a.price);
    if (sort === "rating") items = [...items].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return items;
  }, [category, type, price, sort, search]);

  return (
    <PageTransition className="inner-page menu-page">
      <AntigravityBackground variant="menu" />
      <section className="page-hero compact container"><span className="eyebrow">Cooked for every craving</span><h1>The menu</h1><p>Fresh flavours, familiar favourites and a little room for discovery.</p></section>
      <section className="container menu-shell">
        <div className="menu-toolbar">
          <div className="menu-search"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search dishes" aria-label="Search menu" /></div>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort menu"><option value="popular">Popular</option><option value="rating">Top rated</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
        </div>
        <div className="category-tabs" role="tablist">{visibleCategories.map((name) => <button type="button" role="tab" aria-selected={category === name} className={category === name ? "active" : ""} onClick={() => setCategory(name)} key={name}>{name}</button>)}</div>
        <div className="filter-row"><div><span>Food type</span>{["All","Veg","Non-Veg"].map((name) => <button type="button" className={type === name ? "active" : ""} onClick={() => setType(name)} key={name}>{name}</button>)}</div><label><span>Price</span><select value={price} onChange={(event) => setPrice(event.target.value)}><option value="All">All prices</option><option value="under150">Under ₹150</option><option value="150to200">₹150 – ₹200</option><option value="over200">Above ₹200</option></select></label></div>
        {filtered.length ? <div className="food-grid menu-grid">{filtered.map((item, index) => <div className="menu-card-delay" key={item.id} style={{ "--delay": `${index * 55}ms` }}><FoodCard item={item} imageSrc={menuPageImagePath(item.id)} /></div>)}</div> : <div className="empty-state animated-empty"><span>🍽️</span><h2>No dishes found</h2><p>Clear a filter or try a different search.</p><button type="button" onClick={() => { setCategory("All Foods"); setType("All"); setPrice("All"); setSearch(""); }}>Reset filters</button></div>}
      </section>
    </PageTransition>
  );
}

export default function MenuPage() {
  return <Suspense fallback={<div className="container page-spacer"><div className="empty-state">Loading menu…</div></div>}><MenuContent /></Suspense>;
}
