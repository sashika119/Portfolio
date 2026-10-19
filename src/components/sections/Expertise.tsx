"use client";

import { motion } from "framer-motion";
import { Server, Network, Monitor, Shield, Code, BarChart } from "lucide-react";
import { expertise } from "@/data/profile";

const iconMap: Record<string, React.ElementType> = {
  Server,
  Network,
  Monitor,
  Shield,
  Code,
  BarChart,
};

export default function Expertise() {
  return (
    <section id="expertise" className="py-20 lg:py-32" style={{ background: "var(--color-bg-secondary)" }}>
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="section-heading">Core Expertise</h2>
          <h3 className="section-title">Technical Capabilities</h3>
          <p className="section-description mx-auto">
            A comprehensive skill set spanning IT infrastructure, systems administration, and software engineering.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertise.map((category, index) => {
            const Icon = iconMap[category.icon] || Server;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card group"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-6 transition-colors"
                  style={{
                    background: "var(--color-accent-subtle)",
                    color: "var(--color-accent)",
                  }}
                >
                  <Icon size={24} />
                </div>
                <h4
                  className="text-xl font-bold mb-4"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {category.title}
                </h4>
                <ul className="space-y-2.5">
                  {category.skills.map((skill, skillIndex) => (
                    <li
                      key={skillIndex}
                      className="flex items-center gap-2 text-sm"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: "var(--color-accent-light)", opacity: 0.7 }}
                      />
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
