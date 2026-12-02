"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { menuItems } from "@/lib/menu";
import { menuPageImagePath } from "@/lib/menu-page-images";

const menuItemsByName = new Map(menuItems.map((item) => [item.name, item]));

function createMenuMeal(period, itemName, displayName = itemName, expectedType = "Veg") {
  const item = menuItemsByName.get(itemName);
  if (!item || item.type !== expectedType) {
    throw new Error(`Daily food schedule requires an existing ${expectedType} menu item: ${itemName}`);
  }

  return {
    period,
    dish: displayName,
    itemId: item.id,
    image: menuPageImagePath(item.id),
    alt: item.imageAlt,
  };
}

const days = [
  {
    name: "Monday",
    meals: [
      createMenuMeal("Breakfast", "Idli & Vada", "Idly + Vada"),
      createMenuMeal("Lunch", "Vegetarian Meals"),
      createMenuMeal("Dinner", "Parotta"),
    ],
  },
  {
    name: "Tuesday",
    meals: [
      createMenuMeal("Breakfast", "Onion Dosa"),
      createMenuMeal("Lunch", "Mushroom Biryani"),
      createMenuMeal("Dinner", "Plain Dosa"),
    ],
  },
  {
    name: "Wednesday",
    meals: [
      createMenuMeal("Breakfast", "Ghee Roast Dosa"),
      createMenuMeal("Lunch", "Veg Kothu Parotta"),
      createMenuMeal("Dinner", "Kal Dosa"),
    ],
  },
  {
    name: "Thursday",
    meals: [
      createMenuMeal("Breakfast", "Poori Masala"),
      createMenuMeal("Lunch", "Vegetable Pulao"),
      createMenuMeal("Dinner", "Chapati"),
    ],
  },
  {
    name: "Friday",
    meals: [
      createMenuMeal("Breakfast", "Pongal"),
      createMenuMeal("Lunch", "Upma"),
      createMenuMeal("Dinner", "Idiyappam"),
    ],
  },
  {
    name: "Saturday",
    meals: [
      createMenuMeal("Breakfast", "Ven Pongal"),
      createMenuMeal("Lunch", "Appam"),
      createMenuMeal("Dinner", "Masala Dosa"),
    ],
  },
];

const muttonBiryaniMeal = createMenuMeal("Lunch", "Mutton Biryani", "Mutton Biryani", "Non-Veg");
const scheduledItemIds = days.flatMap((day) => day.meals.map((meal) => meal.itemId));
if (new Set(scheduledItemIds).size !== scheduledItemIds.length || scheduledItemIds.includes(muttonBiryaniMeal.itemId)) {
  throw new Error("Daily food schedule menu items must be unique.");
}

const plans = [
  { name: "Veg Weekly Plan", price: "₹1,000", period: "/ Week" },
  { name: "Non-Veg Weekly Plan", price: "₹1,250", period: "/ Week" },
  { name: "Veg Monthly Plan", price: "₹5,000", period: "/ Month", savings: "Save ₹200" },
  { name: "Non-Veg Monthly Plan", price: "₹6,300", period: "/ Month", savings: "Save ₹200" },
];

export default function DailyFoodSchedule() {
  const [category, setCategory] = useState("Veg");
  const [selectedDay, setSelectedDay] = useState(days[0].name);
  const reduceMotion = useReducedMotion();
  const day = days.find((item) => item.name === selectedDay);
  const meals = day.meals.map((meal) => (
    category === "Non-Veg" && day.name === "Wednesday" && meal.period === "Lunch"
      ? muttonBiryaniMeal
      : meal
  ));

  return (
    <section className="section daily-schedule-section" aria-labelledby="daily-schedule-title">
      <div className="container">
        <header className="daily-schedule-heading">
          <div>
            <span className="daily-schedule-eyebrow">Freshly planned for your week</span>
            <h2 id="daily-schedule-title">Daily Food Schedule</h2>
            <p>Home-style South Indian favourites, Monday to Saturday.</p>
          </div>
        </header>

        <div className="daily-schedule-controls">
          <div className="daily-schedule-categories" role="group" aria-label="Choose food category">
            {["Veg", "Non-Veg"].map((item) => (
              <button
                type="button"
                className="daily-schedule-category"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                key={item}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="daily-schedule-days" role="group" aria-label="Choose a day">
            {days.map((item) => (
              <button
                type="button"
                className="daily-schedule-day"
                aria-pressed={selectedDay === item.name}
                onClick={() => setSelectedDay(item.name)}
                key={item.name}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          className="daily-schedule-meals"
          key={`${category}-${day.name}`}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.35 }}
          aria-live="polite"
        >
          {meals.map((meal, index) => (
            <motion.article
              className="daily-schedule-meal"
              key={meal.period}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.3, delay: reduceMotion ? 0 : index * 0.07 }}
            >
              <Image
                className="daily-schedule-meal-image"
                src={meal.image}
                alt={meal.alt}
                width={160}
                height={120}
                sizes="(max-width: 760px) 96px, (max-width: 980px) 30vw, 120px"
              />
              <div className="daily-schedule-meal-copy">
                <span>{meal.period}</span>
                <h3>{meal.dish}</h3>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className="daily-schedule-plans">
          <div className="daily-schedule-plans-heading">
            <span className="daily-schedule-eyebrow">Make every day delicious</span>
            <h3>Weekly &amp; Monthly Plans</h3>
          </div>
          <div className="daily-schedule-plan-grid">
            {plans.map((plan) => (
              <article className={`daily-schedule-plan${plan.savings ? " has-savings" : ""}`} key={plan.name}>
                {plan.savings && <span className="daily-schedule-savings">{plan.savings}</span>}
                <h4>{plan.name}</h4>
                <p><strong>{plan.price}</strong><span>{plan.period}</span></p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
