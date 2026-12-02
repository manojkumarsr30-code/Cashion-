"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MapPin, Phone } from "lucide-react";
import HomeBrandLink from "./HomeBrandLink";

const quickLinks = [
  ["Home", "/"],
  ["About", "/about"],
  ["Menu", "/menu"],
  ["Contact", "/contact"],
  ["Cart", "/cart"],
];

function SocialMark({ network }) {
  if (network === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5.2" />
        <circle cx="12" cy="12" r="4.1" />
        <circle className="mk-footer-social-dot" cx="17.7" cy="6.7" r="1" />
      </svg>
    );
  }

  if (network === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="mk-footer-social-fill" d="M13.55 21v-8.2h2.76l.41-3.2h-3.17V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.3-.04-1.35-.14-2.57-.14-2.55 0-4.3 1.55-4.3 4.4V9.6H7.08v3.2h2.89V21z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.8a9.1 9.1 0 0 0-7.75 13.87L3 21l4.48-1.18A9.2 9.2 0 1 0 12 2.8Z" />
      <path d="M9.15 7.7c-.2-.45-.4-.46-.6-.47h-.52c-.18 0-.47.07-.72.34s-.94.92-.94 2.24.96 2.6 1.1 2.78 1.86 2.98 4.58 4.06c2.27.9 2.73.72 3.22.67s1.57-.64 1.8-1.25.22-1.13.16-1.24-.25-.18-.53-.32-1.57-.77-1.81-.85-.43-.13-.6.14-.69.85-.84 1.02-.31.2-.58.07a7.25 7.25 0 0 1-2.13-1.32 8 8 0 0 1-1.47-1.83c-.15-.27-.02-.41.11-.55s.27-.32.4-.48.18-.27.27-.45.04-.34-.02-.47-.57-1.4-.8-1.89Z" />
    </svg>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);
  const [expandedSections, setExpandedSections] = useState({ links: false, contact: false });

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 760px)");
    const syncViewport = () => setIsMobile(mobileQuery.matches);
    syncViewport();
    mobileQuery.addEventListener("change", syncViewport);
    return () => mobileQuery.removeEventListener("change", syncViewport);
  }, []);

  const toggleSection = (section) => {
    if (!isMobile) return;
    setExpandedSections((current) => ({ ...current, [section]: !current[section] }));
  };

  return (
    <footer className="footer mk-footer">
      <div className="mk-footer-shell">
        <div className="mk-footer-layout">
          <section className="mk-footer-brand-column" aria-label="Cashion Cloud Kitchen">
            <HomeBrandLink className="mk-footer-brand" label="Cashion Cloud Kitchen home">
              <Image className="mk-footer-logo" src="/cashion-cloud-kitchen-full-logo.png" alt="Cashion Cloud Kitchen logo" width={84} height={56} />
              <span className="mk-footer-brand-name brand-name-lockup">
                <span className="brand-name-signature">Cashion</span>
                <span className="brand-name-caption">CLOUD KITCHEN</span>
              </span>
            </HomeBrandLink>
            <p className="mk-footer-tagline">Fresh Flavours.<br /><em>Homemade Love.</em><br />Delivered Fresh.</p>
            <p className="mk-footer-description">Every meal is prepared with care, bringing fresh ingredients and homestyle flavours to your everyday table.</p>
          </section>

          <section className="mk-footer-links-column" aria-labelledby="mk-footer-links-heading">
            <h2 className="mk-footer-heading" id="mk-footer-links-heading">
              <button
                className="mk-footer-accordion-trigger"
                type="button"
                tabIndex={isMobile ? 0 : -1}
                aria-expanded={isMobile ? expandedSections.links : true}
                aria-controls="mk-footer-links-panel"
                onClick={() => toggleSection("links")}
              >
                QUICK LINKS
                <span className="mk-footer-accordion-indicator" aria-hidden="true" />
              </button>
            </h2>
            <div
              className={`mk-footer-accordion-panel${expandedSections.links ? " is-open" : ""}`}
              id="mk-footer-links-panel"
              aria-labelledby="mk-footer-links-heading"
              aria-hidden={isMobile && !expandedSections.links}
            >
              <nav aria-label="Footer quick links">
                <ul className="mk-footer-link-list">
                  {quickLinks.map(([label, href]) => (
                    <li key={href}>
                      <Link className="mk-footer-link" href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </section>

          <section className="mk-footer-contact-column" aria-labelledby="mk-footer-contact-heading">
            <h2 className="mk-footer-heading" id="mk-footer-contact-heading">
              <button
                className="mk-footer-accordion-trigger"
                type="button"
                tabIndex={isMobile ? 0 : -1}
                aria-expanded={isMobile ? expandedSections.contact : true}
                aria-controls="mk-footer-contact-panel"
                onClick={() => toggleSection("contact")}
              >
                FIND US
                <span className="mk-footer-accordion-indicator" aria-hidden="true" />
              </button>
            </h2>
            <div
              className={`mk-footer-accordion-panel${expandedSections.contact ? " is-open" : ""}`}
              id="mk-footer-contact-panel"
              aria-labelledby="mk-footer-contact-heading"
              aria-hidden={isMobile && !expandedSections.contact}
            >
              <address className="mk-footer-address">
                <MapPin size={19} strokeWidth={1.7} aria-hidden="true" />
                <span>No: 45, 7th Cross, Thillai Nagar, Trichy, Tamil Nadu - 620 001</span>
              </address>
              <div className="mk-footer-phone">
                <Phone size={18} strokeWidth={1.7} aria-hidden="true" />
                <a href="tel:+916381243416">+91 63812 43416</a>
              </div>
              <div className="mk-footer-follow">
                <h3 className="mk-footer-follow-heading">FOLLOW US</h3>
                <div className="mk-footer-social-list">
                  {["Instagram", "Facebook"].map((network) => (
                    <span className="mk-footer-social" role="img" aria-label={network} key={network}>
                      <SocialMark network={network} />
                    </span>
                  ))}
                  <a className="mk-footer-social" href="https://wa.me/916381243416" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                    <SocialMark network="WhatsApp" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="mk-footer-copyright">
        <div className="container">
          <p>© 2026 CASHION CLOUD KITCHEN. ALL RIGHTS RESERVED.</p>
          <p>MADE WITH CARE, SERVED WITH LOVE.</p>
        </div>
      </div>
    </footer>
  );
}
