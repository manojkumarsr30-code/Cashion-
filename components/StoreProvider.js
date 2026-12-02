"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { menuPageImagePath } from "@/lib/menu-page-images";

const StoreContext = createContext(null);

const normalizeCartItem = (item) =>
  item?.id ? { ...item, image: menuPageImagePath(item.id) } : item;

export default function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("cck-cart") || "[]").map(normalizeCartItem));
      setProfile(JSON.parse(localStorage.getItem("cck-profile") || "null"));
      setOrders(JSON.parse(localStorage.getItem("cck-orders") || "[]"));
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("cck-cart", JSON.stringify(cart));
  }, [cart, ready]);

  useEffect(() => {
    if (ready) localStorage.setItem("cck-profile", JSON.stringify(profile));
  }, [profile, ready]);

  useEffect(() => {
    if (ready) localStorage.setItem("cck-orders", JSON.stringify(orders));
  }, [orders, ready]);

  const addItem = (item, quantity = 1, customization = "") => {
    const cartItem = normalizeCartItem(item);
    setCart((current) => {
      const key = `${cartItem.id}:${customization}`;
      const found = current.find((row) => row.key === key);
      if (found) return current.map((row) => row.key === key ? { ...row, quantity: row.quantity + quantity } : row);
      return [...current, { key, id: cartItem.id, name: cartItem.name, price: cartItem.price, image: cartItem.image, quantity, customization }];
    });
  };

  const updateQuantity = (key, quantity) => {
    setCart((current) => quantity < 1 ? current.filter((row) => row.key !== key) : current.map((row) => row.key === key ? { ...row, quantity } : row));
  };

  const removeItem = (key) => setCart((current) => current.filter((row) => row.key !== key));
  const clearCart = () => setCart([]);
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
  const deliveryCharges = subtotal > 0 && subtotal < 499 ? 40 : 0;
  const taxAmount = 0;
  const discount = subtotal >= 999 ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + taxAmount + deliveryCharges - discount;
  const value = { cart, addItem, updateQuantity, removeItem, clearCart, subtotal, taxAmount, deliveryCharges, discount, total, profile, setProfile, orders, setOrders, ready };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
