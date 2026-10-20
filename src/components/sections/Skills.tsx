"use client";

import { motion } from "framer-motion";
import {
  Headphones,
  Network,
  Server,
  Cpu,
  Shield,
  Activity,
  Code2,
  Database,
  CheckCircle2,
} from "lucide-react";
import { technicalCategories } from "@/data/profile";

const iconMap: Record<string, React.ElementType> = {
  Headphones,
  Network,
  Server,
  Cpu,
  Shield,
  Activity,
  Code: Code2,
  Database,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 lg:py-32"
      style={{ background: "var(--color-bg-secondary)" }}
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3 bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Server size={13} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="section-title text-3xl sm:text-4xl font-extrabold tracking-tight">
            Core Technical Skills &amp; Competencies
          </h2>
          <p className="section-description mx-auto mt-3 text-base sm:text-lg">
            Practical, interview-ready competencies focused on enterprise IT infrastructure, systems administration, network engineering, and supporting software capabilities.
          </p>
        </div>

        {/* 8 Technical Competency Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {technicalCategories.map((item, index) => {
            const Icon = iconMap[item.icon] || Server;
            const isInfrastructure = index < 6;

            return (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="interactive-card rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 border"
                style={{
                  background: "var(--color-bg-card)",
                  borderColor: isInfrastructure
                    ? "var(--color-border)"
                    : "rgba(99, 102, 241, 0.2)",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
                }}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: "var(--color-accent-subtle)",
                        color: "var(--color-accent)",
                      }}
                    >
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3
                        className="text-base font-bold tracking-tight leading-snug"
                        style={{ color: "var(--color-text-primary)" }}
                      >
                        {item.category}
                      </h3>
                      {index < 6 ? (
                        <span className="text-[11px] font-mono text-blue-400/90 font-medium">
                          Infrastructure Core
                        </span>
                      ) : (
                        <span className="text-[11px] font-mono text-indigo-400/90 font-medium">
                          Software Strength
                        </span>
                      )}
                    </div>
                  </div>

                  <p
                    className="text-xs mb-5 leading-relaxed"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {item.description}
                  </p>

                  {/* Skills Tag Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ scale: 1.05, y: -1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-default"
                        style={{
                          color: "var(--color-text-secondary)",
                          background: "var(--color-bg-tertiary)",
                          border: "1px solid var(--color-border)",
                        }}
                      >
                        <CheckCircle2 size={10} className="text-blue-400 shrink-0" />
                        <span>{skill}</span>
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
