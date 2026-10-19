"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide splash screen after 2.5 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          suppressHydrationWarning
          style={{
            background: "var(--color-bg-primary)",
          }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            {/* Glowing effect behind */}
            <div
              className="absolute inset-0 blur-2xl opacity-50 rounded-full"
              style={{ background: "var(--color-accent)" }}
            />
            
            <div
              className="relative flex items-center justify-center rounded-2xl w-24 h-24 mb-6"
              style={{
                background: "var(--color-bg-secondary)",
                border: "2px solid var(--color-border)",
                boxShadow: "var(--shadow-elevated)",
              }}
            >
              <span
                className="text-4xl font-black tracking-tighter"
                style={{ color: "var(--color-accent)" }}
              >
                &lt;SC/&gt;
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-col items-center gap-3"
          >
            <h2
              className="text-xl font-bold tracking-wide"
              style={{ color: "var(--color-text-primary)" }}
            >
              Sashika Chandrasekara
            </h2>
            <div
              className="h-1 w-32 rounded-full overflow-hidden"
              style={{ background: "var(--color-border)" }}
            >
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  repeat: Infinity,
                  duration: 1,
                  ease: "linear",
                }}
                className="h-full w-full"
                style={{ background: "var(--color-accent)" }}
              />
            </div>
            <p
              className="text-xs uppercase tracking-[0.2em] mt-2 font-semibold"
              style={{ color: "var(--color-text-muted)" }}
            >
              Loading Portfolio
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
