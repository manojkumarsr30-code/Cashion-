"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { AntigravityBackground, MagneticButton, PageTransition } from "@/components/Motion";
import FoodImage from "@/components/FoodImage";

const initial = { customerName:"", phone:"", email:"", doorNumber:"", street:"", address:"", landmark:"", district:"", state:"", pincode:"" };

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, subtotal, taxAmount, deliveryCharges, discount, total, clearCart, setOrders, orders } = useStore();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [apiError, setApiError] = useState("");
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const validate = () => {
    const next = {};
    if (!/^[A-Za-z][A-Za-z\s.'-]{1,79}$/.test(form.customerName.trim())) next.customerName = "Enter a valid customer name.";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, ""))) next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    ["doorNumber","street","address","district","state","pincode"].forEach((field) => { if (!form[field].trim()) next[field] = "This field is required."; });
    if (form.pincode && !/^\d{6}$/.test(form.pincode)) next.pincode = "Enter a six-digit PIN code.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    setApiError("");
    if (!validate()) return;
    if (!cart.length) { setApiError("Your cart is empty."); return; }
    setLoading(true);
    const orderId = `CCK-${new Date().getFullYear()}-${String(Date.now()).slice(-6).padStart(6,"0")}`;
    try {
      const response = await fetch("/api/orders", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ ...form, orderId, paymentMethod:"COD", items:cart.map((item) => ({ id:item.id, quantity:item.quantity, customization:item.customization })) }) });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || "Order submission failed.");
      const confirmed = { ...form, orderId:data.orderId || orderId, items:cart, totalAmount:data.totalAmount, subtotal:data.subtotal, taxAmount:data.taxAmount, deliveryCharges:data.deliveryCharges, discount:data.discount, paymentMethod:"COD", status:"Order Placed", createdAt:new Date().toISOString() };
      setOrders([confirmed, ...orders]);
      clearCart();
      setSuccess(confirmed);
    } catch (error) {
      setApiError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) return (
    <PageTransition className="inner-page confirmation-page"><section className="container confirmation-card"><div className="success-ring">✓</div><span className="eyebrow">Order confirmed</span><h1>Thank you, {success.customerName.split(" ")[0]}!</h1><p>Your order <strong>{success.orderId}</strong> has been submitted for confirmation.</p><div className="confirmation-actions"><button type="button" className="primary-button" onClick={() => router.push(`/tracking/${success.orderId}`)}>Track order</button><button type="button" className="secondary-button" onClick={() => router.push("/menu")}>Order again</button></div></section></PageTransition>
  );

  return (
    <PageTransition className="inner-page checkout-page">
      <AntigravityBackground variant="checkout" />
      <section className="page-hero compact container"><span className="eyebrow">Almost there</span><h1>Checkout</h1></section>
      <section className="container checkout-layout">
        <form className="checkout-form" onSubmit={submit} noValidate>
          <h2>Delivery details</h2>
          <div className="form-grid">
            {[["customerName","Customer name","text"],["phone","Phone number","tel"],["email","Email address","email"],["doorNumber","Door / house number","text"],["street","Street","text"],["address","Full delivery address","text"],["landmark","Landmark","text"],["district","District","text"],["state","State","text"],["pincode","PIN code","text"]].map(([name,label,type]) => (
              <label className={name === "address" ? "span-two" : ""} key={name}><span>{label}{["landmark"].includes(name) ? " (optional)" : ""}</span><input name={name} type={type} value={form[name]} onChange={update} inputMode={name === "phone" || name === "pincode" ? "numeric" : "text"} maxLength={name === "phone" ? 10 : name === "pincode" ? 6 : 100} aria-invalid={!!errors[name]} />{errors[name] && <small className="field-error">{errors[name]}</small>}</label>
            ))}
          </div>
          <h2>Payment</h2>
          <label className="cod-option"><input type="radio" checked readOnly /><span><strong>Cash on Delivery</strong><small>Pay when your order arrives</small></span><b>COD</b></label>
          {apiError && <div className="api-error" role="alert">{apiError}</div>}
          <MagneticButton type="submit" className="primary-button place-order" disabled={loading}>{loading ? "Submitting order…" : `Place order • ₹${total}`}</MagneticButton>
        </form>
        <aside className="order-summary checkout-summary"><h2>Order summary</h2><p className="sample-price-note">Menu prices are sample placeholders pending owner review.</p>{cart.map((item) => <div className="summary-item" key={item.key}><FoodImage src={item.image} alt="" /><span><strong>{item.name}</strong><small>Qty {item.quantity}</small></span><b>₹{item.price * item.quantity}</b></div>)}<dl><div><dt>Subtotal</dt><dd>₹{subtotal}</dd></div><div><dt>Tax</dt><dd>₹{taxAmount}</dd></div><div><dt>Delivery</dt><dd>₹{deliveryCharges}</dd></div>{discount > 0 && <div><dt>Discount</dt><dd>−₹{discount}</dd></div>}<div className="summary-total"><dt>Total</dt><dd>₹{total}</dd></div></dl></aside>
      </section>
    </PageTransition>
  );
}
