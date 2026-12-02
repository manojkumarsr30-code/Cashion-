"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { useStore } from "./StoreProvider";
import HomeBrandLink from "./HomeBrandLink";
import DeliveryScooter from "./DeliveryScooter";

const links = [
  ["Home", "/"], ["About", "/about"], ["Menu", "/menu"], ["Contact", "/contact"],
];

export default function Header() {
  const pathname = usePathname();
  const { cart } = useStore();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
      <DeliveryScooter />
      <div className="header-inner">
        <HomeBrandLink className="brand" label="Cashion Cloud Kitchen home">
          <img className="brand-logo" src="/cashion-cloud-kitchen-full-logo.png" alt="Cashion Cloud Kitchen logo" />
          <span className="brand-name brand-name-lockup">
            <span className="brand-name-signature">Cashion</span>
            <span className="brand-name-caption">CLOUD KITCHEN</span>
          </span>
        </HomeBrandLink>
        <div className="header-navigation">
          <nav id="site-navigation" className={open ? "nav nav-open" : "nav"} aria-label="Main navigation">
            {links.map(([label, href]) => (
              <Link
                className={pathname === href ? "nav-link active" : "nav-link"}
                href={href}
                key={href}
                aria-current={pathname === href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link className="icon-button cart-button" href="/cart" aria-label={`Cart with ${count} items`} title="Shopping cart" onClick={() => setOpen(false)}>
              <ShoppingCart size={20} strokeWidth={1.8} />
              {count > 0 && <span className="cart-count">{count}</span>}
            </Link>
            <button
              className={open ? "menu-button menu-button-open" : "menu-button"}
              type="button"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-controls="site-navigation"
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
            <span /><span /><span />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
