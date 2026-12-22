"use client";

import { motion } from "framer-motion";
import { metrics } from "@/data/profile";

export default function Metrics() {
  return (
    <section
      aria-label="Key career metrics"
      className="relative z-20 py-8 lg:py-12 mb-12 lg:mb-16 px-4"
    >
      <div className="section-container">
        <div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6 p-6 lg:p-8 rounded-2xl"
          style={{
            background: "var(--color-bg-elevated)",
            border: "1px solid var(--color-border)",
            boxShadow: "var(--shadow-lg)",
          }}
        >
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center p-2"
            >
              <div
                className="text-3xl lg:text-4xl font-extrabold mb-1"
                style={{ color: "var(--color-accent)" }}
              >
                {metric.value}
              </div>
              <div
                className="text-xs lg:text-sm font-medium uppercase tracking-wider"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
