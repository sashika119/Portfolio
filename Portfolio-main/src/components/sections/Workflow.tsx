"use client";

import { motion } from "framer-motion";
import { workflow } from "@/data/profile";

export default function Workflow() {
  return (
    <section className="py-20 lg:py-32 border-y" style={{ background: "var(--color-bg-secondary)", borderColor: "var(--color-border)" }}>
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="section-heading">Professional Workflow</h2>
          <h3 className="section-title">Enterprise IT Operations</h3>
          <p className="section-description mx-auto">
            A structured, methodical approach to diagnosing, resolving, and documenting complex IT infrastructure incidents.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {workflow.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="card text-center group"
            >
              <div
                className="text-4xl lg:text-5xl font-black mb-4 transition-colors"
                style={{
                  color: "var(--color-bg-elevated)",
                  WebkitTextStroke: "1px var(--color-border-strong)",
                }}
              >
                {step.step}
              </div>
              <h4
                className="font-semibold text-sm lg:text-base group-hover:text-blue-400 transition-colors"
                style={{ color: "var(--color-text-primary)" }}
              >
                {step.title}
              </h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
