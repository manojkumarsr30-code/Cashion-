"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/components/StoreProvider";
import { useToast } from "@/components/ToastProvider";
import { AntigravityBackground, PageTransition, ScrollReveal } from "@/components/Motion";

export default function ProfilePage() {
  const { profile, setProfile, orders, addItem } = useStore();
  const { notify } = useToast();
  const [form, setForm] = useState(profile || { name:"", phone:"", email:"" });
  const [saved, setSaved] = useState(false);
  const save = (event) => { event.preventDefault(); setProfile(form); setSaved(true); notify("Demo profile saved"); };
  const reorder = (order) => { order.items.forEach((item) => addItem(item, item.quantity, item.customization)); notify("Previous items added to cart"); };
  return (
    <PageTransition className="inner-page profile-page">
      <AntigravityBackground variant="profile" />
      <section className="page-hero compact container"><span className="eyebrow">Demo customer profile</span><h1>My profile</h1><p>No authentication is connected. Information remains in this browser only.</p></section>
      <section className="container profile-layout">
        <ScrollReveal className="profile-card"><div className="profile-avatar">{form.name ? form.name.charAt(0).toUpperCase() : "C"}</div><form onSubmit={save}><label><span>Name</span><input value={form.name} onChange={(event) => setForm({ ...form, name:event.target.value })} /></label><label><span>Phone</span><input value={form.phone} onChange={(event) => setForm({ ...form, phone:event.target.value })} /></label><label><span>Email</span><input type="email" value={form.email} onChange={(event) => setForm({ ...form, email:event.target.value })} /></label><button className="primary-button" type="submit">Save demo profile</button>{saved && <small className="success-text">Profile saved in this browser.</small>}</form></ScrollReveal>
        <div className="profile-content"><ScrollReveal className="profile-section"><h2>Saved addresses</h2><div className="saved-address"><span>⌂</span><div><strong>Delivery address</strong><p>{profile?.address || "No saved address yet. Delivery details are added during checkout."}</p></div></div></ScrollReveal><ScrollReveal className="profile-section"><h2>Order history</h2>{orders.length ? orders.map((order) => <article className="history-card" key={order.orderId}><div><strong>{order.orderId}</strong><span>{order.items.length} item(s) • ₹{order.totalAmount}</span></div><button type="button" onClick={() => reorder(order)}>Reorder</button></article>) : <div className="empty-state small"><p>No orders in this browser yet.</p><Link href="/menu">Start an order</Link></div>}</ScrollReveal><ScrollReveal className="profile-section"><h2>Demo session</h2><p>This profile interface does not use real authentication or synchronize across devices.</p><button type="button" className="secondary-button" onClick={() => { setProfile(null); setForm({ name:"", phone:"", email:"" }); notify("Demo profile cleared"); }}>Clear demo profile</button></ScrollReveal></div>
      </section>
    </PageTransition>
  );
}
