"use client";

import { motion, useReducedMotion } from "framer-motion";

export function PageTransition({ children, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function ScrollReveal({ children, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduce ? 0 : 0.6, delay }}>
      {children}
    </motion.div>
  );
}

export function FloatingElement({ children, className = "", duration = 7, distance = 14, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} animate={reduce ? {} : { y: [0, -distance, 0], x: [0, distance * 0.35, 0], rotate: [0, 3, 0] }} transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}>
      {children}
    </motion.div>
  );
}

export function AntigravityBackground({ variant = "default" }) {
  return (
    <div className={`antigravity-bg antigravity-${variant}`} aria-hidden="true">
      <span className="orb orb-one" /><span className="orb orb-two" /><span className="orb orb-three" />
      <span className="particle particle-one" /><span className="particle particle-two" /><span className="particle particle-three" />
    </div>
  );
}

export function TiltCard({ children, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} whileHover={reduce ? {} : { y: -8, rotateX: 1.5, rotateY: -1.5 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
      {children}
    </motion.div>
  );
}

export function MagneticButton({ children, className = "", ...props }) {
  const reduce = useReducedMotion();
  return (
    <motion.button className={className} whileHover={reduce ? {} : { scale: 1.025 }} whileTap={{ scale: 0.96 }} transition={{ type: "spring", stiffness: 260, damping: 18 }} {...props}>
      {children}
    </motion.button>
  );
}
