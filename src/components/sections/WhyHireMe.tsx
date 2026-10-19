"use client";

import { motion } from "framer-motion";
import { Headphones, Server, Wrench, ShieldCheck, Users, TrendingUp, CheckCircle } from "lucide-react";
import { careerValue, whyHireMe } from "@/data/profile";

const iconMap: Record<string, React.ElementType> = {
  Headphones,
  Server,
  Wrench,
  ShieldCheck,
  Users,
  TrendingUp,
};

export default function WhyHireMe() {
  return (
    <section className="py-20 lg:py-32">
      <div className="section-container">
        
        {/* Career Value Grid */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="section-heading">What I Bring to an IT Team</h2>
            <h3 className="section-title">Enterprise Value</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {careerValue.map((value, index) => {
              const Icon = iconMap[value.icon] || CheckCircle;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card"
                >
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                    style={{
                      background: "var(--color-accent-subtle)",
                      color: "var(--color-accent-light)",
                    }}
                  >
                    <Icon size={24} />
                  </div>
                  <h4 className="font-bold text-lg mb-2" style={{ color: "var(--color-text-primary)" }}>
                    {value.title}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Why Hire Me List */}
        <div
          className="max-w-4xl mx-auto rounded-3xl p-8 lg:p-12 relative overflow-hidden"
          style={{
            background: "var(--color-bg-card)",
            border: "1px solid var(--color-border)",
          }}
        >
          {/* Subtle gradient background */}
          <div
            className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full blur-3xl"
            style={{ background: "var(--color-accent-subtle)" }}
          />
          <div
            className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 rounded-full blur-3xl"
            style={{ background: "rgba(99, 102, 241, 0.05)" }}
          />
          
          <div className="relative z-10">
            <h3
              className="text-2xl lg:text-3xl font-bold mb-8 text-center"
              style={{ color: "var(--color-text-primary)" }}
            >
              Why Organizations Can Rely on Me
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              {whyHireMe.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <div
                    className="mt-1 w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      background: "var(--color-accent-subtle)",
                      color: "var(--color-accent-light)",
                    }}
                  >
                    <CheckCircle size={12} />
                  </div>
                  <span className="text-sm font-medium" style={{ color: "var(--color-text-secondary)" }}>
                    {reason}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
