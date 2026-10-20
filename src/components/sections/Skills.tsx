"use client";

import { motion } from "framer-motion";
import {
  Server,
  Network,
  Monitor,
  Shield,
  Code,
  Database,
  Wrench,
  Palette,
} from "lucide-react";
import { expertise, skillGroups } from "@/data/profile";

const iconMap: Record<string, React.ElementType> = {
  Server,
  Network,
  Monitor,
  Shield,
  Code,
  BarChart: Database,
};

const categoryIcons: Record<string, React.ElementType> = {
  Networking: Network,
  Systems: Server,
  "Cloud & Security": Shield,
  Software: Code,
  Database: Database,
  "Monitoring & Tools": Wrench,
  Design: Palette,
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
          <h2 className="section-heading">Core Expertise</h2>
          <h3 className="section-title">Technical Capabilities</h3>
          <p className="section-description mx-auto">
            A comprehensive skill set spanning IT infrastructure, networking,
            systems administration, and software engineering.
          </p>
        </div>

        {/* Expertise Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {expertise.map((category, index) => {
            const Icon = iconMap[category.icon] || Server;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="skill-category-card interactive-card transition-shadow"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: "var(--color-accent-subtle)",
                    color: "var(--color-accent)",
                  }}
                >
                  <Icon size={24} />
                </div>
                <h4
                  className="text-lg font-bold mb-4"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {category.title}
                </h4>
                <ul className="space-y-2.5">
                  {category.skills.map((skill, skillIndex) => (
                    <li
                      key={skillIndex}
                      className="flex items-center gap-2.5 text-sm"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{
                          background: "var(--color-accent-light)",
                          opacity: 0.7,
                        }}
                      />
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Skills Map */}
        <div
          className="pt-12"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h3
              className="text-xl font-bold"
              style={{ color: "var(--color-text-primary)" }}
            >
              Technical Skills Breakdown
            </h3>
            <p
              className="text-sm mt-2"
              style={{ color: "var(--color-text-tertiary)" }}
            >
              Technologies and tools used in professional and project work
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillGroups.map((group, index) => {
              const CategoryIcon =
                categoryIcons[group.category] || Server;
              return (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <h5
                    className="font-bold mb-4 pb-2 flex items-center gap-2"
                    style={{
                      color: "var(--color-text-secondary)",
                      borderBottom: "1px solid var(--color-border)",
                    }}
                  >
                    <CategoryIcon
                      size={16}
                      style={{ color: "var(--color-accent)" }}
                    />
                    {group.category}
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ scale: 1.06, y: -2 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        className="px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-default"
                        style={{
                          color: "var(--color-text-tertiary)",
                          background: "var(--color-bg-tertiary)",
                          border: "1px solid var(--color-border)",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor =
                            "var(--color-accent-border)";
                          e.currentTarget.style.color =
                            "var(--color-accent-light)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor =
                            "var(--color-border)";
                          e.currentTarget.style.color =
                            "var(--color-text-tertiary)";
                        }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
