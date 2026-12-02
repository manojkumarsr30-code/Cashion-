"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

function smoothScrollToTop() {
  if (window.scrollY === 0) return;

  let finished = false;
  let fallbackTimer;
  const finish = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(fallbackTimer);
    window.removeEventListener("scrollend", finish);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  window.addEventListener("scrollend", finish);
  window.scrollTo({ top: 0, behavior: "smooth" });
  fallbackTimer = window.setTimeout(finish, 2500);
}

export default function HomeBrandLink({ children, className, label }) {
  const pathname = usePathname();
  const pendingHomeScroll = useRef(false);

  useEffect(() => {
    if (pathname === "/" && pendingHomeScroll.current) {
      pendingHomeScroll.current = false;
      window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
    }
  }, [pathname]);

  const handleClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (pathname === "/") {
      event.preventDefault();
      smoothScrollToTop();
      return;
    }
    pendingHomeScroll.current = true;
  };

  return (
    <Link className={className} href="/" aria-label={label} onClick={handleClick}>
      {children}
    </Link>
  );
}
