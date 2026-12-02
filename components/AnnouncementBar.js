"use client";

import { motion, useReducedMotion } from "framer-motion";

const announcement = "🍲 100% Pure | 🌿 Homemade Taste | ❤️ Healthy Choices";

export default function AnnouncementBar() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.aside
      className="announcement-bar"
      aria-label={announcement}
      initial={reduceMotion ? false : { opacity: 0, y: -5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="announcement-track" aria-hidden="true">
        <motion.p
          className="announcement-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.12 }}
        >
          {announcement}
        </motion.p>
        {[1, 2, 3, 4, 5, 6, 7].map((copy) => (
          <p className="announcement-copy announcement-copy-repeat" key={copy}>{announcement}</p>
        ))}
      </div>
    </motion.aside>
  );
}
