"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useStore } from "@/components/StoreProvider";
import { PageTransition } from "@/components/Motion";

export default function TrackingDetailPage() {
  const { orderId } = useParams();
  const { orders } = useStore();
  const order = orders.find((row) => row.orderId === decodeURIComponent(orderId));
  if (!order) return <div className="container empty-state page-spacer"><h1>Order not found</h1><p>This browser does not have that demo order in its history.</p><Link className="primary-button" href="/tracking">Search orders</Link></div>;
  return (
    <PageTransition className="inner-page tracking-page"><section className="container page-spacer"><article className="tracking-card"><div className="tracking-header"><div><span>Order</span><h2>{order.orderId}</h2></div><b>COD</b></div><div className="timeline">{["Order Placed","Order Confirmed","Food Preparing","Out for Delivery","Delivered"].map((stage,index) => <div className={index === 0 ? "step complete" : "step"} key={stage}><span>{index === 0 ? "✓" : index + 1}</span><strong>{stage}</strong></div>)}</div><div className="tracking-details"><div><h3>Customer</h3><p>{order.customerName}<br />{order.phone}<br />{order.email}</p></div><div><h3>Delivery address</h3><p>{order.address}, {order.district}, {order.state} - {order.pincode}</p></div><div><h3>Items</h3>{order.items.map((item) => <p key={item.key}>{item.quantity} × {item.name}</p>)}</div><div><h3>Total</h3><strong>₹{order.totalAmount}</strong></div></div></article></section></PageTransition>
  );
}
