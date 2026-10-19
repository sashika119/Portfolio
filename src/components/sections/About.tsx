"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { profile, strengths } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="section-container">
        <div className="mb-12">
          <h2 className="section-heading">Professional Snapshot</h2>
          <h3 className="section-title">Experienced Enterprise IT Support</h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p
                className="text-lg leading-relaxed mb-6"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {profile.summary}
              </p>
              <p
                className="text-lg leading-relaxed"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {profile.education}
              </p>
            </div>
            
            <div className="mt-8 p-6 rounded-xl" style={{ background: "var(--color-bg-secondary)", border: "1px solid var(--color-border)" }}>
              <h4 className="font-semibold mb-2" style={{ color: "var(--color-text-primary)" }}>Current Role Focus</h4>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                Currently serving as a System Support Assistant at the National Institute of Business Management (NIBM), providing 1st and 2nd level IT support for over 250 staff members and managing critical campus infrastructure.
              </p>
            </div>
          </motion.div>

          {/* Right Column - Strengths */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4
              className="text-lg font-bold mb-6 pb-4"
              style={{
                color: "var(--color-text-primary)",
                borderBottom: "1px solid var(--color-border)",
              }}
            >
              Professional Strengths
            </h4>
            <div className="grid gap-4">
              {strengths.map((strength, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0"
                    style={{ color: "var(--color-accent)" }}
                  />
                  <span
                    className="font-medium"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {strength}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
