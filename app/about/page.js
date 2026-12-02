"use client";

import { Check, Utensils } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { AntigravityBackground, FloatingElement, PageTransition, ScrollReveal } from "@/components/Motion";
import deliveryPromiseStyles from "./delivery-promise.module.css";

const foodPromise = [
  "Fresh vegetables for our food preparation.",
  "Fresh and quality meat.",
  "Quality original cooking oils.",
  "Our own specially prepared masala blends.",
  "Careful preparation with attention to taste and quality.",
];

const cateringServices = [
  "Traditional Banana Leaf Catering.",
  "Bottle Catering.",
  "Customised function food arrangements.",
  "Catering for different occasions and celebrations.",
];

export default function AboutPage() {
  const reduceMotion = useReducedMotion();

  return (
    <PageTransition className="inner-page about-page">
      <AntigravityBackground variant="about" />

      <section className="about-story-hero container">
        <ScrollReveal className="about-story-copy">
          <span className="eyebrow">Our Story</span>
          <h1>Our Story,<br /><em>Our Passion</em></h1>
          <h2>A Journey Built on Passion, Freshness and Trust.</h2>
          <p>Cashion Cloud Kitchen started in <strong>2023</strong>, founded by Manoj with a simple vision: to bring homemade food taste, quality ingredients and customer satisfaction together.</p>
          <div className="about-stat-row">
            <div className="about-stat"><strong>2023</strong><span>Our beginning</span></div>
            <div className="about-stat"><strong>2,000+</strong><span>Functions served</span></div>
          </div>
        </ScrollReveal>
        <ScrollReveal className="about-story-image">
          <FloatingElement duration={8} distance={9}>
            <img src="/lunch.jpg" alt="Freshly prepared Cashion Cloud Kitchen biryani" />
          </FloatingElement>
        </ScrollReveal>
      </section>

      <section className="section container about-journey">
        <ScrollReveal>
          <span className="eyebrow">Our Story</span>
          <h2>A journey built through hard work and trust.</h2>
        </ScrollReveal>
        <ScrollReveal className="about-journey-copy">
          <p>Our journey was not easy. Through hard work, dedication and commitment, we built a food business that has proudly prepared meals for customers and served food for <strong>2,000+ functions</strong>.</p>
          <p>From the beginning, our promise has remained the same: never compromise on freshness, taste or quality.</p>
        </ScrollReveal>
      </section>

      <section className="section warm-section">
        <div className="container about-promise-grid">
          <ScrollReveal className="about-promise-photo">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
              animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
              whileHover={reduceMotion ? undefined : { scale: 1.02, y: -4 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                opacity: { duration: 0.8, ease: "easeOut" },
                scale: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              <img src="/menu-page/lunch-vegetarian-meals.jpg" alt="A freshly prepared South Indian vegetarian meal served on a banana leaf" loading="lazy" />
            </motion.div>
            <span>Care in every preparation</span>
          </ScrollReveal>
          <ScrollReveal className="about-promise-content">
            <span className="eyebrow">Our Food Promise</span>
            <h2>Homemade Taste.<br /><em>Healthy Choices.</em><br />No Compromise.</h2>
            <ul>{foodPromise.map((promise) => <li key={promise}><Check size={17} strokeWidth={2} aria-hidden="true" /><span>{promise}</span></li>)}</ul>
            <p className="about-promise-note">We believe good food starts with good ingredients.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section container about-catering">
        <ScrollReveal className="about-catering-copy">
          <span className="eyebrow">Our Catering Services</span>
          <h2>Every Celebration Deserves Great Food.</h2>
          <p>Cashion Cloud Kitchen provides catering services for different occasions and functions.</p>
          <ul className="about-service-list">{cateringServices.map((service) => <li key={service}><Utensils size={16} strokeWidth={1.8} aria-hidden="true" /><span>{service}</span></li>)}</ul>
          <p>We have a dedicated team of men and women to support catering requirements and serve functions professionally.</p>
        </ScrollReveal>
        <ScrollReveal className="about-catering-photo">
          <FloatingElement duration={9} distance={8}>
            <img src="/function-feast.jpg" alt="A generous spread of freshly prepared food for a gathering" loading="lazy" />
          </FloatingElement>
          <span>Made for sharing</span>
        </ScrollReveal>
      </section>

      <section className="section warm-section">
        <div className="container">
          <ScrollReveal className="about-section-intro">
            <span className="eyebrow">Our Delivery Promise</span>
            <h2>Fresh food, delivered with care.</h2>
          </ScrollReveal>
          <div className="about-delivery-grid">
            <ScrollReveal className={`about-delivery-card ${deliveryPromiseStyles.card}`}>
              <div className={deliveryPromiseStyles.photo}>
                <motion.img
                  src="/about-tamil-veg-feast.jpg"
                  alt="A traditional Tamil Nadu vegetarian feast with rice, appalam, payasam, and vegetable sides served on a banana leaf"
                  loading="lazy"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1.04 }}
                  animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
                  whileHover={reduceMotion ? undefined : { scale: 1.09 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    opacity: { duration: 0.75 },
                    scale: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                    y: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
                  }}
                />
              </div>
              <span className="eyebrow">Function catering</span>
              <h3>Free Delivery</h3>
              <p>Free delivery within a 25 km radius from our office location for eligible function orders.</p>
              <p>For locations beyond 25 km, delivery charges may apply. We will confirm charges with you before order confirmation.</p>
              <div className="about-radius">Within 25 km</div>
            </ScrollReveal>
            <ScrollReveal className={`about-delivery-card ${deliveryPromiseStyles.card}`} delay={0.1}>
              <div className={`${deliveryPromiseStyles.photo} ${deliveryPromiseStyles.takeaway}`}>
                <motion.img
                  src="/about-food-delivery-handoff.jpg"
                  alt="A food courier handing packed takeaway orders to a customer at their doorway"
                  loading="lazy"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1.04 }}
                  animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
                  whileHover={reduceMotion ? undefined : { scale: 1.09 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    opacity: { duration: 0.75, delay: 0.2 },
                    scale: { duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
                    y: { duration: 6.5, delay: 0.2, repeat: Infinity, ease: "easeInOut" },
                  }}
                />
              </div>
              <span className="eyebrow">Online food orders</span>
              <h3>Free Delivery</h3>
              <p>No delivery charge for online food orders within a 5 km radius.</p>
              <p>For locations beyond 5 km, applicable delivery charges will be communicated before order confirmation.</p>
              <div className="about-radius">Within 5 km</div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className={deliveryPromiseStyles.satisfactionSection}>
        <motion.h2
          className={deliveryPromiseStyles.satisfactionTitle}
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          YOUR SATISFACTION IS OUR MOTIVATION.
        </motion.h2>
      </section>
    </PageTransition>
  );
}
