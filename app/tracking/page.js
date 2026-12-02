"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/components/StoreProvider";
import { AntigravityBackground, PageTransition } from "@/components/Motion";

export default function TrackingPage() {
  const { orders } = useStore();
  const [orderId, setOrderId] = useState("");
  const [searched, setSearched] = useState(null);
  const find = (event) => { event.preventDefault(); setSearched(orders.find((order) => order.orderId.toLowerCase() === orderId.trim().toLowerCase()) || false); };
  return (
    <PageTransition className="inner-page tracking-page">
      <AntigravityBackground variant="tracking" />
      <section className="page-hero compact container"><span className="eyebrow">Follow the kitchen journey</span><h1>Track order</h1></section>
      <section className="container tracking-layout">
        <form className="tracking-search" onSubmit={find}><label htmlFor="order-id">Order ID</label><div><input id="order-id" value={orderId} onChange={(event) => setOrderId(event.target.value)} placeholder="CCK-2026-000000" /><button type="submit">Track</button></div></form>
        {orders.length === 0 && !searched && <div className="empty-state"><span>📦</span><h2>No demo orders yet</h2><p>Place an order, then it will appear here.</p><Link className="primary-button" href="/menu">Browse menu</Link></div>}
        {searched === false && <div className="api-error">No matching order was found in this browser&apos;s demo history.</div>}
        {(searched || orders[0]) && (() => { const order = searched || orders[0]; return <article className="tracking-card"><div className="tracking-header"><div><span>Order</span><h2>{order.orderId}</h2></div><b>{order.paymentMethod}</b></div><div className="timeline">{["Order Placed","Order Confirmed","Food Preparing","Out for Delivery","Delivered"].map((stage,index) => <div className={index === 0 ? "step complete" : "step"} key={stage}><span>{index === 0 ? "✓" : index + 1}</span><strong>{stage}</strong></div>)}</div><div className="tracking-details"><div><h3>Customer</h3><p>{order.customerName}<br />{order.phone}<br />{order.email}</p></div><div><h3>Delivery address</h3><p>{order.doorNumber}, {order.street}<br />{order.address}<br />{order.landmark && `${order.landmark}, `}{order.district}, {order.state} - {order.pincode}</p></div><div><h3>Items</h3>{order.items.map((item) => <p key={item.key}>{item.quantity} × {item.name}</p>)}</div><div><h3>Total</h3><strong>₹{order.totalAmount}</strong></div></div></article>; })()}
      </section>
    </PageTransition>
  );
}
