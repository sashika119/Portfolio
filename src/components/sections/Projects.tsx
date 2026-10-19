"use client";

import { motion } from "framer-motion";
import { FolderOpen, GitBranch, ExternalLink } from "lucide-react";
import { projects } from "@/data/profile";
import Link from "next/link";

export default function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-32">
      <div className="section-container">
        <div className="mb-16 max-w-3xl">
          <h2 className="section-heading">Featured Projects</h2>
          <h3 className="section-title">Software Engineering Capabilities</h3>
          <p className="section-description">
            Applying software development skills to build robust applications and automation solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="card h-full flex flex-col hover:border-blue-500/30 transition-colors">
                <div className="mb-6 flex items-center justify-between">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ background: "var(--color-bg-secondary)", color: "var(--color-accent)" }}
                  >
                    <FolderOpen size={24} />
                  </div>

                  <div className="flex gap-3">
                    <Link
                      href={`/projects/${project.id}`}
                      className="text-xs font-medium px-3 py-1.5 rounded bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>

                <h4 className="text-xl font-bold mb-1" style={{ color: "var(--color-text-primary)" }}>
                  {project.title}
                </h4>
                <p className="text-sm font-medium mb-4" style={{ color: "var(--color-accent-light)" }}>
                  {project.subtitle}
                </p>

                <p className="text-sm leading-relaxed mb-6 flex-grow" style={{ color: "var(--color-text-secondary)" }}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t" style={{ borderColor: "var(--color-border)" }}>
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium px-2 py-1 rounded"
                      style={{ background: "var(--color-bg-secondary)", color: "var(--color-text-tertiary)" }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
