"use client";

import { createContext, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const ToastContext = createContext(null);

export default function ToastProvider({ children }) {
  const [toast, setToast] = useState("");
  const notify = (message) => {
    setToast(message);
    window.clearTimeout(window.cckToastTimer);
    window.cckToastTimer = window.setTimeout(() => setToast(""), 2800);
  };
  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <AnimatePresence>
        {toast && (
          <motion.div className="toast" role="status" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
