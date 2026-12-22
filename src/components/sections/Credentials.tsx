"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, CheckCircle, ShieldCheck } from "lucide-react";
import { education, certifications } from "@/data/profile";

const iconMap: Record<string, React.ElementType> = {
  Award,
  GraduationCap,
  BookOpen,
};

export default function Credentials() {
  return (
    <section
      id="credentials"
      className="py-20 lg:py-32"
      style={{ background: "var(--color-bg-secondary)" }}
    >
      <div className="section-container">
        {/* Section Heading */}
        <div className="mb-16 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3 bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <GraduationCap size={13} />
            <span>Verified Qualifications</span>
          </div>
          <h2 className="section-title text-3xl sm:text-4xl font-extrabold tracking-tight">
            Education &amp; Professional Certifications
          </h2>
          <p className="section-description mt-3 text-base sm:text-lg">
            Confirmed academic qualifications and industry credentials backed by official certifications and institutional transcripts.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Education Column */}
          <div>
            <h3
              className="text-xl font-bold mb-8 flex items-center gap-2.5"
              style={{ color: "var(--color-text-primary)" }}
            >
              <GraduationCap size={22} className="text-blue-500" />
              <span>Academic Degrees</span>
            </h3>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="p-6 rounded-2xl border transition-all duration-300"
                  style={{
                    background: "var(--color-bg-card)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  {/* Status chip */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60">
                      <CheckCircle size={12} />
                      {edu.status}
                    </span>
                    {edu.grade && (
                      <span className="text-xs font-mono font-bold text-blue-400 bg-blue-950/50 px-2.5 py-1 rounded border border-blue-800/40">
                        {edu.grade}
                      </span>
                    )}
                  </div>

                  <h4
                    className="text-lg font-bold mb-1"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {edu.degree}
                  </h4>

                  <div
                    className="text-sm font-medium mb-3"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    Major: {edu.field}
                  </div>

                  <div className="text-xs space-y-1 pt-3 border-t border-slate-800 text-slate-400">
                    {edu.period && (
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 font-medium">Period:</span>
                        <span className="text-slate-300">{edu.period}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500 font-medium">Awarding Body:</span>
                      <span className="font-semibold text-slate-200">{edu.institution}</span>
                    </div>
                    {edu.campus && (
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 font-medium">Study Institution:</span>
                        <span className="text-slate-300">{edu.campus}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div>
            <h3
              className="text-xl font-bold mb-8 flex items-center gap-2.5"
              style={{ color: "var(--color-text-primary)" }}
            >
              <Award size={22} className="text-blue-500" />
              <span>Professional Certifications</span>
            </h3>

            <div className="space-y-4">
              {certifications.map((cert, index) => {
                const Icon = iconMap[cert.icon] || Award;
                const isCcna = cert.title.includes("CCNA");

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className={`p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-4 ${
                      isCcna ? "ring-1 ring-blue-500/30" : ""
                    }`}
                    style={{
                      background: "var(--color-bg-card)",
                      borderColor: isCcna ? "rgba(59, 130, 246, 0.4)" : "var(--color-border)",
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: isCcna ? "rgba(59, 130, 246, 0.15)" : "var(--color-bg-tertiary)",
                          color: isCcna ? "var(--color-accent-light)" : "var(--color-text-secondary)",
                          border: isCcna ? "1px solid rgba(59, 130, 246, 0.3)" : "1px solid var(--color-border)",
                        }}
                      >
                        <Icon size={20} />
                      </div>
                      <div>
                        <h4
                          className="font-bold text-sm sm:text-base"
                          style={{ color: "var(--color-text-primary)" }}
                        >
                          {cert.title}
                        </h4>
                        <div
                          className="text-xs mt-0.5"
                          style={{ color: "var(--color-text-muted)" }}
                        >
                          {cert.issuer}
                        </div>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 whitespace-nowrap">
                      <ShieldCheck size={12} />
                      {cert.status}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
