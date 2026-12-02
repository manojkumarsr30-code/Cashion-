"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useStore } from "@/components/StoreProvider";
import { AntigravityBackground, MagneticButton, PageTransition } from "@/components/Motion";
import FoodImage from "@/components/FoodImage";

export default function CartPage() {
  const router = useRouter();
  const { cart, updateQuantity, removeItem, subtotal, taxAmount, deliveryCharges, discount, total } = useStore();
  return (
    <PageTransition className="inner-page cart-page">
      <AntigravityBackground variant="cart" />
      <section className="page-hero compact container"><span className="eyebrow">Your selection</span><h1>Cart</h1></section>
      {cart.length === 0 ? (
        <section className="container empty-cart"><motion.div animate={{ y: [0,-12,0] }} transition={{ duration: 4, repeat: Infinity }}>🛒</motion.div><h2>Your cart is floating empty</h2><p>Add a dish to begin an order.</p><Link className="primary-button" href="/menu">Explore menu</Link></section>
      ) : (
        <section className="container cart-layout">
          <div className="cart-items">
            {cart.map((item, index) => <motion.article className="cart-item" key={item.key} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ delay: index * 0.06 }}><FoodImage src={item.image} alt={item.name} /><div className="cart-item-info"><h3>{item.name}</h3><p>{item.customization}</p><strong>₹{item.price}</strong></div><div className="cart-item-actions"><div className="quantity-control"><button type="button" onClick={() => updateQuantity(item.key, item.quantity - 1)}>−</button><span>{item.quantity}</span><button type="button" onClick={() => updateQuantity(item.key, item.quantity + 1)}>+</button></div><b>₹{item.price * item.quantity}</b><button className="remove-button" type="button" onClick={() => removeItem(item.key)}>Remove</button></div></motion.article>)}
          </div>
          <aside className="order-summary"><h2>Order summary</h2><p className="sample-price-note">Menu prices are sample placeholders pending owner review.</p><dl><div><dt>Subtotal</dt><dd>₹{subtotal}</dd></div><div><dt>Tax</dt><dd>₹{taxAmount}</dd></div><div><dt>Delivery</dt><dd>{deliveryCharges ? `₹${deliveryCharges}` : "Free"}</dd></div>{discount > 0 && <div className="discount-row"><dt>Discount</dt><dd>−₹{discount}</dd></div>}<div className="summary-total"><dt>Total</dt><dd>₹{total}</dd></div></dl><MagneticButton className="primary-button full-button" onClick={() => router.push("/checkout")} type="button">Proceed to checkout</MagneticButton><Link className="continue-link" href="/menu">Continue shopping</Link></aside>
        </section>
      )}
    </PageTransition>
  );
}
