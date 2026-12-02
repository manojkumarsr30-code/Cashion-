"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import styles from "@/app/customer-video-testimonials.module.css";

const reviewCards = [
  {
    id: "veerapan",
    name: "Mr. Veerapan",
    photo: "/customer-reviews/veerapan.jpeg",
    photoAlt: "Mr. Veerapan at a meal",
    rating: 4.5,
  },
  {
    id: "vignesh",
    name: "Mr. Vignesh",
    photo: "/customer-reviews/vignesh.jpeg",
    photoAlt: "Mr. Vignesh at a meal",
    rating: 4,
  },
];

const cardVariants = (index) => ({
  hidden: { opacity: 0, y: 30, scale: 0.975 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] },
  },
});

const ratingVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.16 } },
};

const starVariants = {
  hidden: { opacity: 0, scale: 0.55, y: 4 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 18 },
  },
};

function ReviewCard({ review, index, reduceMotion }) {
  const fullStars = Math.floor(review.rating);
  const hasHalfStar = review.rating % 1 !== 0;
  const emptyStars = 5 - fullStars - Number(hasHalfStar);
  const ratingText = Number.isInteger(review.rating) ? `${review.rating}` : review.rating.toFixed(1);
  const rotateXTarget = useMotionValue(0);
  const rotateYTarget = useMotionValue(0);
  const rotateX = useSpring(rotateXTarget, { stiffness: 150, damping: 22, mass: 0.7 });
  const rotateY = useSpring(rotateYTarget, { stiffness: 150, damping: 22, mass: 0.7 });

  const tiltCard = (event) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateXTarget.set(y * -7);
    rotateYTarget.set(x * 7);
  };

  const resetTilt = () => {
    rotateXTarget.set(0);
    rotateYTarget.set(0);
  };

  return (
    <motion.article
      className={styles.reviewCard}
      variants={reduceMotion ? undefined : cardVariants(index)}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={tiltCard}
      onPointerLeave={resetTilt}
      whileHover={reduceMotion ? undefined : { y: -5, scale: 1.012 }}
      transition={{ type: "spring", stiffness: 180, damping: 20 }}
    >
      <div className={styles.photoFrame}>
        <Image
          src={review.photo}
          alt={review.photoAlt}
          fill
          sizes="(max-width: 760px) 90vw, (max-width: 1180px) 42vw, 430px"
          style={{ objectPosition: "center top" }}
        />
      </div>
      <div className={styles.cardCopy}>
        <h4>{review.name}</h4>
        <div className={styles.rating} role="img" aria-label={`${ratingText} out of 5 stars`}>
          <motion.span
            className={styles.ratingStars}
            aria-hidden="true"
            variants={reduceMotion ? undefined : ratingVariants}
          >
            {Array.from({ length: fullStars }, (_, starIndex) => (
              <motion.span className={styles.fullStar} variants={reduceMotion ? undefined : starVariants} key={`full-${starIndex}`}>★</motion.span>
            ))}
            {hasHalfStar && <motion.span className={styles.halfStar} variants={reduceMotion ? undefined : starVariants} aria-hidden="true">★</motion.span>}
            {Array.from({ length: emptyStars }, (_, starIndex) => (
              <motion.span className={styles.emptyStar} variants={reduceMotion ? undefined : starVariants} key={`empty-${starIndex}`}>★</motion.span>
            ))}
          </motion.span>
          <span className={styles.ratingText}>{ratingText} / 5</span>
        </div>
      </div>
    </motion.article>
  );
}

export default function CustomerVideoTestimonials() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={styles.testimonials}
      role="region"
      aria-labelledby="customer-reviews-heading"
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.55 }}
    >
      <div className={styles.heading}>
        <span className={styles.eyebrow}>PEOPLE REVIEWS</span>
        <h2 id="customer-reviews-heading">Our Achievement</h2>
        <h3>Customer Review</h3>
      </div>
      <div className={styles.reviewGrid}>
        {reviewCards.map((review, index) => (
          <ReviewCard key={review.id} review={review} index={index} reduceMotion={reduceMotion} />
        ))}
      </div>
    </motion.div>
  );
}
