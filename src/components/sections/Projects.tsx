"use client";

import { motion } from "framer-motion";
import {
  Network,
  Zap,
  ShieldCheck,
  Layers,
  Activity,
  ArrowRight,
  FolderOpen,
  Code2,
  Database,
  Palette,
  ExternalLink,
} from "lucide-react";
import { projects } from "@/data/profile";
import Link from "next/link";

export default function Projects() {
  const campusNetwork = projects.find((p) => p.id === "campus-network");
  const softwareProjects = projects.filter((p) => p.id !== "campus-network");

  return (
    <section id="projects" className="py-20 lg:py-32 relative">
      <div className="section-container">
        {/* Section Heading */}
        <div className="mb-14 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3 bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Network size={13} />
            <span>Infrastructure &amp; Engineering Showcase</span>
          </div>
          <h2 className="section-title text-3xl sm:text-4xl font-extrabold tracking-tight">
            Featured Projects &amp; Implementations
          </h2>
          <p className="section-description mt-3 text-base sm:text-lg">
            Production-grade IT infrastructure deployments, campus networking architectures, and software engineering solutions.
          </p>
        </div>

        {/* ===================================================================== */}
        {/* FLAGSHIP INFRASTRUCTURE PROJECT: Campus-Wide Fiber Network            */}
        {/* ===================================================================== */}
        {campusNetwork && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <div
              className="relative rounded-3xl p-6 sm:p-8 lg:p-10 overflow-hidden border transition-all duration-300 interactive-card"
              style={{
                background:
                  "linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(10, 18, 35, 0.98) 100%)",
                borderColor: "rgba(59, 130, 246, 0.35)",
                boxShadow:
                  "0 20px 40px -15px rgba(59, 130, 246, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
              }}
            >
              {/* Subtle background circuit/grid pattern */}
              <div
                className="absolute inset-0 pointer-events-none opacity-15"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 10% 20%, rgba(59, 130, 246, 0.25) 0%, transparent 40%), linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)",
                  backgroundSize: "100% 100%, 32px 32px, 32px 32px",
                }}
              />

              {/* Glowing decorative orb in corner */}
              <div
                className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)",
                  filter: "blur(40px)",
                }}
              />

              <div className="relative z-10">
                {/* Header Badge & Tag */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-3 w-3 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500" />
                    </span>
                    <span className="text-xs font-mono font-bold tracking-wider uppercase text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded-md border border-cyan-800/60">
                      FLAGSHIP INFRASTRUCTURE IMPLEMENTATION
                    </span>
                  </div>

                  <span className="text-xs font-medium text-slate-400 flex items-center gap-1.5 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700/60">
                    <Activity size={13} className="text-emerald-400" />
                    Production Environment &bull; NIBM Campus
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div className="max-w-3xl mb-6">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-2">
                    {campusNetwork.title}
                  </h3>
                  <p className="text-base sm:text-lg font-medium text-blue-400">
                    {campusNetwork.subtitle}
                  </p>
                  <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                    {campusNetwork.description}
                  </p>
                </div>

                {/* Key Architecture Metrics Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
                  {[
                    {
                      label: "Campus Scale",
                      value: "250+ Endpoints",
                      icon: ShieldCheck,
                      desc: "Staff workstations & computer labs",
                    },
                    {
                      label: "Fiber Connectivity",
                      value: "Primary & Backup",
                      icon: Zap,
                      desc: "Dual physical fiber links",
                    },
                    {
                      label: "Resilience Strategy",
                      value: "Routing Failover",
                      icon: Activity,
                      desc: "Automated route switching",
                    },
                    {
                      label: "Traffic Management",
                      value: "VLAN Segmented",
                      icon: Layers,
                      desc: "Admin, staff, labs & VoIP",
                    },
                  ].map((stat, i) => (
                    <div
                      key={i}
                      className="p-3.5 sm:p-4 rounded-xl bg-slate-900/80 border border-slate-800/90 backdrop-blur-sm"
                    >
                      <stat.icon size={18} className="text-blue-400 mb-1.5" />
                      <div className="text-base sm:text-lg font-bold text-slate-100">
                        {stat.value}
                      </div>
                      <div className="text-xs font-medium text-slate-400">
                        {stat.label}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 hidden sm:block">
                        {stat.desc}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Visual Network Architecture Flow */}
                <div className="mb-8 p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
                  <div className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Network size={14} className="text-blue-400" />
                    Network Topology Architecture Pipeline
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded bg-blue-950/80 text-blue-300 border border-blue-800/60">
                      ISP Primary Fiber
                    </span>
                    <span className="text-slate-500 font-bold">&rarr;</span>
                    <span className="px-2.5 py-1 rounded bg-indigo-950/80 text-indigo-300 border border-indigo-800/60">
                      Secondary Backup (Failover)
                    </span>
                    <span className="text-slate-500 font-bold">&rarr;</span>
                    <span className="px-2.5 py-1 rounded bg-slate-900 text-cyan-300 border border-cyan-800/60">
                      Core Routing &amp; Switching
                    </span>
                    <span className="text-slate-500 font-bold">&rarr;</span>
                    <span className="px-2.5 py-1 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-800/60">
                      VLANs (Labs, AD, ERP, VoIP)
                    </span>
                    <span className="text-slate-500 font-bold">&rarr;</span>
                    <span className="px-2.5 py-1 rounded bg-slate-900 text-slate-200 border border-slate-700">
                      250+ Users
                    </span>
                  </div>
                </div>

                {/* Footer: Technologies & CTA */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-slate-800">
                  <div className="flex flex-wrap gap-2">
                    {campusNetwork.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-3 py-1 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/projects/${campusNetwork.id}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md hover:shadow-blue-500/25 shrink-0"
                  >
                    <span>View Case Study &amp; Technical Specs</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ===================================================================== */}
        {/* SUBSECTION: Software Engineering & Development Projects              */}
        {/* ===================================================================== */}
        <div>
          <div className="mb-8">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: "var(--color-text-primary)" }}>
              Software Development &amp; Systems Engineering
            </h3>
            <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>
              Full-stack software engineering, desktop applications, databases, and UI/UX design.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {softwareProjects.map((project, index) => {
              const isNutriGuard = project.id === "nutriguard";
              const isDb = project.id.includes("db") || project.id.includes("payroll");

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="interactive-card h-full"
                >
                  <div className="card h-full flex flex-col hover:border-blue-500/40 hover:shadow-lg transition-all duration-300">
                    <div className="mb-5 flex items-center justify-between">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors"
                        style={{
                          background: "var(--color-bg-secondary)",
                          color: "var(--color-accent)",
                        }}
                      >
                        {isNutriGuard ? (
                          <Code2 size={24} />
                        ) : isDb ? (
                          <Database size={24} />
                        ) : (
                          <FolderOpen size={24} />
                        )}
                      </div>

                      <Link
                        href={`/projects/${project.id}`}
                        aria-label={`View details for ${project.title}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-600 hover:text-white transition-all duration-200"
                      >
                        <span>Details</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>

                    <h4
                      className="text-xl font-bold mb-1 tracking-tight"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {project.title}
                    </h4>
                    <p
                      className="text-sm font-medium mb-3"
                      style={{ color: "var(--color-accent-light)" }}
                    >
                      {project.subtitle}
                    </p>

                    <p
                      className="text-sm leading-relaxed mb-6 flex-grow"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {project.description}
                    </p>

                    <div
                      className="flex flex-wrap gap-2 mt-auto pt-5 border-t"
                      style={{ borderColor: "var(--color-border)" }}
                    >
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-medium px-2.5 py-1 rounded-md"
                          style={{
                            background: "var(--color-bg-secondary)",
                            color: "var(--color-text-tertiary)",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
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
