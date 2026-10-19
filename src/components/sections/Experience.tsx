"use client";

import { motion } from "framer-motion";
import { Building2, Calendar, ChevronRight } from "lucide-react";
import { experience } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-32 relative">
      <div className="section-container">
        <div className="mb-16 max-w-3xl">
          <h2 className="section-heading">Career Timeline</h2>
          <h3 className="section-title">Enterprise IT Experience</h3>
          <p className="section-description">
            Over 8 years of progression in IT support, systems administration, and infrastructure management roles.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div
            className="absolute left-0 md:left-8 top-0 bottom-0 w-px"
            style={{ background: "var(--color-border-strong)" }}
          />

          <div className="space-y-12">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative pl-8 md:pl-24"
              >
                {/* Timeline Dot */}
                <div
                  className="absolute left-[-4px] md:left-[28px] top-1.5 w-2 h-2 rounded-full"
                  style={{
                    background: exp.current ? "var(--color-accent)" : "var(--color-text-muted)",
                    boxShadow: exp.current ? "0 0 0 4px var(--color-accent-subtle)" : "0 0 0 4px var(--color-bg-primary)",
                  }}
                />

                <div
                  className={`p-6 md:p-8 rounded-2xl transition-all ${
                    exp.current ? "border-2" : "border"
                  }`}
                  style={{
                    background: "var(--color-bg-card)",
                    borderColor: exp.current
                      ? "var(--color-accent-border)"
                      : "var(--color-border)",
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                    <div>
                      <h4
                        className="text-xl md:text-2xl font-bold mb-2"
                        style={{ color: "var(--color-text-primary)" }}
                      >
                        {exp.role}
                      </h4>
                      <div
                        className="flex items-center gap-2 text-sm md:text-base font-medium"
                        style={{ color: "var(--color-text-secondary)" }}
                      >
                        <Building2 size={16} />
                        {exp.company}
                      </div>
                    </div>
                    <div
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap"
                      style={{
                        background: exp.current
                          ? "var(--color-accent-subtle)"
                          : "var(--color-bg-secondary)",
                        color: exp.current
                          ? "var(--color-accent-light)"
                          : "var(--color-text-muted)",
                      }}
                    >
                      <Calendar size={14} />
                      {exp.period}
                    </div>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {exp.highlights.map((highlight, hIndex) => (
                      <li
                        key={hIndex}
                        className="flex items-start gap-3 text-sm md:text-base"
                        style={{ color: "var(--color-text-secondary)" }}
                      >
                        <ChevronRight
                          size={18}
                          className="shrink-0 mt-0.5"
                          style={{ color: "var(--color-text-muted)" }}
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.infrastructureHighlights && (
                    <div
                      className="mt-8 pt-6 border-t"
                      style={{ borderColor: "var(--color-border)" }}
                    >
                      <h5
                        className="text-xs font-bold uppercase tracking-wider mb-4"
                        style={{ color: "var(--color-text-tertiary)" }}
                      >
                        Enterprise Infrastructure Highlights
                      </h5>
                      <div className="flex flex-wrap items-center gap-2">
                        {exp.infrastructureHighlights.map((tech, tIndex) => (
                          <div key={tIndex} className="flex items-center">
                            <span className="skill-tag">{tech}</span>
                            {tIndex < exp.infrastructureHighlights!.length - 1 && (
                              <ChevronRight
                                size={14}
                                className="mx-1"
                                style={{ color: "var(--color-text-muted)" }}
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
