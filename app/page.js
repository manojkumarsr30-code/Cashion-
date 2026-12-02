"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { menuItems, categories } from "@/lib/menu";
import { categoryFeaturedImages, menuPageImagePath } from "@/lib/menu-page-images";
import FoodCard from "@/components/FoodCard";
import CustomerVideoTestimonials from "@/components/CustomerVideoTestimonials";
import DailyFoodSchedule from "@/components/DailyFoodSchedule";
import { AntigravityBackground, PageTransition, ScrollReveal } from "@/components/Motion";
import OrderPlatformBanner from "@/components/OrderPlatformBanner";
import testimonialStyles from "./customer-video-testimonials.module.css";

const faqs = [
  ["How fresh is the food?", "Every order is cooked after confirmation using fresh ingredients and careful preparation."],
  ["Do you deliver across Namakkal?", "Delivery coverage may vary by location. Confirm availability with the delivery team before placing an order."],
  ["Can I pay online?", "This website supports Cash on Delivery only."],
  ["Can I customize my order?", "Available customization choices can be selected on individual food detail pages."],
];

const heroFoods = [
  { id: "chicken-biryani" },
  { id: "chinese-chicken-fried-rice" },
  { id: "starters-gobi-65" },
  { id: "gulab-jamun" },
  { id: "snacks-french-fries" },
];

const excludedHomeCategories = new Set(["Desserts", "Snacks", "Starters", "Chinese", "Beverages"]);

export default function HomePage() {
  const [faq, setFaq] = useState(0);
  const [search, setSearch] = useState("");
  const reduceMotion = useReducedMotion();
  const foodXTarget = useMotionValue(0);
  const foodYTarget = useMotionValue(0);
  const foodRotateXTarget = useMotionValue(0);
  const foodRotateYTarget = useMotionValue(-7);
  const badgeXTarget = useMotionValue(0);
  const badgeYTarget = useMotionValue(0);
  const ctaXTarget = useMotionValue(0);
  const ctaYTarget = useMotionValue(0);
  const foodX = useSpring(foodXTarget, { stiffness: 90, damping: 22, mass: 0.7 });
  const foodY = useSpring(foodYTarget, { stiffness: 90, damping: 22, mass: 0.7 });
  const foodRotateX = useSpring(foodRotateXTarget, { stiffness: 90, damping: 22, mass: 0.7 });
  const foodRotateY = useSpring(foodRotateYTarget, { stiffness: 90, damping: 22, mass: 0.7 });
  const badgeX = useSpring(badgeXTarget, { stiffness: 100, damping: 24 });
  const badgeY = useSpring(badgeYTarget, { stiffness: 100, damping: 24 });
  const ctaX = useSpring(ctaXTarget, { stiffness: 260, damping: 22 });
  const ctaY = useSpring(ctaYTarget, { stiffness: 260, damping: 22 });
  const results = useMemo(() => menuItems.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())).slice(0, 8), [search]);

  const moveHeroScene = (event) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    foodXTarget.set(x * 4);
    foodYTarget.set(y * -3);
    foodRotateXTarget.set(y * -4);
    foodRotateYTarget.set(-7 + x * 5);
    badgeXTarget.set(x * -5);
    badgeYTarget.set(y * -3);
  };

  const resetHeroScene = () => {
    foodXTarget.set(0);
    foodYTarget.set(0);
    foodRotateXTarget.set(0);
    foodRotateYTarget.set(-7);
    badgeXTarget.set(0);
    badgeYTarget.set(0);
  };

  const moveHeroCta = (event) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    ctaXTarget.set(Math.max(-4, Math.min(4, (event.clientX - bounds.left - bounds.width / 2) * 0.12)));
    ctaYTarget.set(Math.max(-4, Math.min(4, (event.clientY - bounds.top - bounds.height / 2) * 0.12)));
  };

  const resetHeroCta = () => {
    ctaXTarget.set(0);
    ctaYTarget.set(0);
  };

  return (
    <PageTransition className="home-page">
      <section className="hero">
        <AntigravityBackground variant="hero" />
        <div className="container hero-grid">
          <motion.div className="hero-copy" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <span className="eyebrow">Freshly made • Thoughtfully served</span>
            <motion.h1>
              <motion.span
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                Comfort food,
              </motion.span>
              <motion.span
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : 0.14, ease: [0.22, 1, 0.36, 1] }}
              >
                <em>cloud-soft</em> moments.
              </motion.span>
            </motion.h1>
            <p>Discover vibrant, satisfying meals prepared with fresh ingredients and delivered straight to your door.</p>
            <form className="hero-search" onSubmit={(event) => event.preventDefault()}>
              <span>⌕</span>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search biryani, dosa, dessert..." aria-label="Search foods" />
              <Link href={`/menu${search ? `?search=${encodeURIComponent(search)}` : ""}`}>Search</Link>
            </form>
            <div className="hero-actions">
              <motion.div
                className="hero-cta-magnetic"
                style={{ x: ctaX, y: ctaY }}
                onPointerMove={moveHeroCta}
                onPointerLeave={resetHeroCta}
                whileHover={reduceMotion ? {} : { scale: 1.025 }}
                whileTap={reduceMotion ? {} : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <Link className="primary-button" href="/menu">Explore menu <span>→</span></Link>
              </motion.div>
              <span className="rating-line"><b>4.8</b> ★★★★★ <small>customer-loved</small></span>
            </div>
          </motion.div>
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.88, rotate: 4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            onPointerMove={moveHeroScene}
            onPointerLeave={resetHeroScene}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="hero-food"
              role="img"
              aria-label="Rotating selection of Cashion Cloud Kitchen dishes"
              style={{ x: foodX, y: foodY, rotateX: foodRotateX, rotateY: foodRotateY, transformPerspective: 900 }}
            >
              <div className="hero-food-scene">
                {heroFoods.map((food) => (
                  <img
                    className="hero-food-image"
                    src={menuPageImagePath(food.id)}
                    alt=""
                    aria-hidden="true"
                    loading="eager"
                    decoding="async"
                    key={food.id}
                  />
                ))}
              </div>
            </motion.div>
            <motion.div className="hero-badge" style={{ x: badgeX, y: badgeY, rotate: -8 }}>
              <strong>30 min</strong><small>fresh delivery</small>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {search && (
        <section className="section container search-results"><div className="section-heading"><div><span className="eyebrow">Quick search</span><h2>Results for “{search}”</h2></div></div>
          {results.length ?           <div className="food-grid">{results.map((item) => <FoodCard item={item} imageSrc={menuPageImagePath(item.id)} key={item.id} />)}</div> : <div className="empty-state"><b>No dishes found</b><p>Try another name or browse the full menu.</p></div>}
        </section>
      )}

      <section className="section container">
        <div className="section-heading"><div><span className="eyebrow">Cravings, sorted</span><h2>Explore categories</h2></div><Link className="text-link" href="/menu">View full menu →</Link></div>
        <div className="category-grid">{categories.slice(1).filter((category) => !excludedHomeCategories.has(category)).map((category, index) => {
          const image = categoryFeaturedImages[category];

          return (
            <motion.div className="category-grid-item" key={category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
              <Link className="category-card" href={`/menu?category=${encodeURIComponent(category)}`}>
                <Image
                  className="category-card-image"
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 760px) 50vw, (max-width: 980px) 33vw, 25vw"
                />
                <strong>{category}</strong>
                <span className="category-card-arrow" aria-hidden="true">↗</span>
              </Link>
            </motion.div>
          );
        })}</div>
      </section>

      <section className="section container">
        <OrderPlatformBanner />
      </section>

      <DailyFoodSchedule />

      <section className="section warm-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">Because you might love</span><h2>Recommended for you</h2></div></div>
          <div className="food-grid">{menuItems.slice(4, 8).map((item) => <FoodCard item={item} imageSrc={menuPageImagePath(item.id)} key={item.id} />)}</div>
        </div>
      </section>

      <section className={`section container ${testimonialStyles.homeSection}`}>
        <CustomerVideoTestimonials />
        <ScrollReveal className="faq-card"><span className="eyebrow">Questions, answered</span><h2>A few things to know</h2>{faqs.map(([question,answer],index) => <div className={`faq-item ${faq === index ? "open" : ""}`} key={question}><button type="button" onClick={() => setFaq(faq === index ? -1 : index)}><span>{question}</span><b>{faq === index ? "−" : "+"}</b></button>{faq === index && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>{answer}</motion.p>}</div>)}</ScrollReveal>
      </section>
    </PageTransition>
  );
}
