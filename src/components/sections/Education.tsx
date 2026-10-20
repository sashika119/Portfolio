"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen } from "lucide-react";
import { education, certifications, skillGroups } from "@/data/profile";

const iconMap: Record<string, React.ElementType> = {
  Award,
  GraduationCap,
  BookOpen,
};

export default function Education() {
  return (
    <section id="education" className="py-20 lg:py-32" style={{ background: "var(--color-bg-secondary)" }}>
      <div className="section-container">
        
        <div className="mb-16">
          <h2 className="section-heading">Academic Background</h2>
          <h3 className="section-title">Education & Certifications</h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
          {/* Education Timeline */}
          <div>
            <h4
              className="text-xl font-bold mb-8 flex items-center gap-3"
              style={{ color: "var(--color-text-primary)" }}
            >
              <GraduationCap style={{ color: "var(--color-accent)" }} />
              Academic Degrees
            </h4>
            
            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-6"
                  style={{ borderLeft: "2px solid var(--color-border-strong)" }}
                >
                  <div
                    className="absolute w-3 h-3 rounded-full -left-[7px] top-1.5"
                    style={{
                      background: "var(--color-accent)",
                      boxShadow: "0 0 0 4px var(--color-bg-secondary)",
                    }}
                  />
                  <div className="card">
                    <div className="text-xs font-semibold mb-2" style={{ color: "var(--color-accent-light)" }}>{edu.period || edu.status}</div>
                    <h5 className="text-lg font-bold mb-1" style={{ color: "var(--color-text-primary)" }}>{edu.degree}</h5>
                    <div className="text-sm font-medium mb-3" style={{ color: "var(--color-text-secondary)" }}>{edu.field}</div>
                    
                    <div className="text-sm" style={{ color: "var(--color-text-tertiary)" }}>
                      {edu.institution}
                      {edu.campus && <span> • {edu.campus}</span>}
                    </div>
                    
                    {edu.grade && (
                      <div
                        className="mt-3 inline-block px-3 py-1 text-xs font-medium rounded-md"
                        style={{
                          background: "rgba(16, 185, 129, 0.1)",
                          color: "#34d399",
                          border: "1px solid rgba(16, 185, 129, 0.2)",
                        }}
                      >
                        {edu.grade}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h4
              className="text-xl font-bold mb-8 flex items-center gap-3"
              style={{ color: "var(--color-text-primary)" }}
            >
              <Award style={{ color: "var(--color-accent)" }} />
              Professional Certifications
            </h4>
            
            <div className="grid gap-4">
              {certifications.map((cert, index) => {
                const Icon = iconMap[cert.icon] || Award;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center gap-4 p-5 rounded-xl transition-all"
                    style={{
                      background: "var(--color-bg-card)",
                      border: "1px solid var(--color-border)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "var(--color-accent-border)";
                      e.currentTarget.style.background = "var(--color-bg-card-hover)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "var(--color-border)";
                      e.currentTarget.style.background = "var(--color-bg-card)";
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: "var(--color-accent-subtle)",
                        color: "var(--color-accent-light)",
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <div className="font-bold" style={{ color: "var(--color-text-primary)" }}>{cert.title}</div>
                      {cert.issuer && (
                        <div className="text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>{cert.issuer}</div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Skills Map */}
        <div id="skills" className="pt-12" style={{ borderTop: "1px solid var(--color-border)" }}>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h3 className="text-2xl font-bold" style={{ color: "var(--color-text-primary)" }}>Technical Skills Mapping</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillGroups.map((group, index) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <h5
                  className="font-bold mb-4 pb-2"
                  style={{
                    color: "var(--color-text-secondary)",
                    borderBottom: "1px solid var(--color-border)",
                  }}
                >
                  {group.category}
                </h5>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-medium rounded-md"
                      style={{
                        color: "var(--color-text-tertiary)",
                        background: "var(--color-bg-tertiary)",
                        border: "1px solid var(--color-border)",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}
