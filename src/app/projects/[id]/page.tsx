import { projects } from "@/data/profile";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  GitBranch,
  Layers,
  Code2,
  Server,
  Network,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Cpu,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  const isInfrastructure = project.id === "campus-network";

  return (
    <>
      <Navbar />
      <main suppressHydrationWarning className="pt-24 pb-20 lg:pt-32 lg:pb-32 min-h-screen">
        <div className="section-container">
          {/* Back button */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors mb-8 lg:mb-12 hover:text-blue-400"
            style={{ color: "var(--color-text-tertiary)" }}
          >
            <ArrowLeft size={16} />
            Back to Projects &amp; Implementations
          </Link>

          {/* Hero Header */}
          <div className="mb-12 lg:mb-16">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono font-bold tracking-wider uppercase text-blue-400 bg-blue-950/60 border border-blue-800/60">
                {isInfrastructure ? "ENTERPRISE INFRASTRUCTURE CASE STUDY" : "SOFTWARE ENGINEERING PROJECT"}
              </span>
              {isInfrastructure && (
                <span className="text-xs font-medium text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-md border border-emerald-800/60 flex items-center gap-1">
                  <ShieldCheck size={13} />
                  Production Campus Deployment
                </span>
              )}
            </div>

            <h1
              className="text-3xl lg:text-5xl font-black mb-3 tracking-tight"
              style={{ color: "var(--color-text-primary)" }}
            >
              {project.title}
            </h1>

            <h2
              className="text-lg lg:text-xl font-medium mb-6"
              style={{ color: "var(--color-accent-light)" }}
            >
              {project.subtitle}
            </h2>

            <p
              className="text-base lg:text-lg leading-relaxed max-w-3xl"
              style={{ color: "var(--color-text-secondary)" }}
            >
              {project.description}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 items-start">
            {/* Main Content Column */}
            <div className="lg:col-span-2 space-y-12">
              
              {/* Requirements & Problem */}
              {project.problem && (
                <section>
                  <h3
                    className="text-xl font-bold mb-4 flex items-center gap-3"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    <span
                      className="w-7 h-7 rounded flex items-center justify-center text-xs font-mono font-bold"
                      style={{
                        background: "var(--color-bg-tertiary)",
                        color: "var(--color-accent)",
                        border: "1px solid var(--color-border)",
                      }}
                    >
                      01
                    </span>
                    Business &amp; Technical Requirements
                  </h3>
                  <div
                    className="p-6 rounded-2xl"
                    style={{
                      background: "var(--color-bg-card)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <p
                      className="leading-relaxed text-sm sm:text-base"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {project.problem}
                    </p>
                  </div>
                </section>
              )}

              {/* Solution Design & Engineering */}
              {project.solution && (
                <section>
                  <h3
                    className="text-xl font-bold mb-4 flex items-center gap-3"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    <span
                      className="w-7 h-7 rounded flex items-center justify-center text-xs font-mono font-bold"
                      style={{
                        background: "var(--color-accent-subtle)",
                        color: "var(--color-accent)",
                        border: "1px solid var(--color-accent-border)",
                      }}
                    >
                      02
                    </span>
                    Implementation &amp; Solution Architecture
                  </h3>
                  <div
                    className="p-6 rounded-2xl"
                    style={{
                      background: "var(--color-bg-card)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <p
                      className="leading-relaxed text-sm sm:text-base mb-4"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {project.solution}
                    </p>

                    {/* High-Level Architecture Flow / Sanitized Diagram */}
                    {project.architecture && (
                      <div className="mt-4 p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                        <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                          <Network size={14} className="text-blue-400" />
                          High-Level Architecture Pipeline (Sanitized)
                        </div>
                        <p className="font-mono text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-900/90 p-3 rounded-lg border border-slate-800/80">
                          {project.architecture}
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* Role & Specific Responsibilities (Item 5) */}
              {project.roleAndResponsibilities && (
                <section>
                  <h3
                    className="text-xl font-bold mb-4 flex items-center gap-2.5"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    <Server size={20} className="text-blue-500" />
                    <span>My Role &amp; Technical Responsibilities</span>
                  </h3>
                  <div
                    className="p-6 rounded-2xl space-y-3"
                    style={{
                      background: "var(--color-bg-card)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    {project.roleAndResponsibilities.map((resp, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 size={16} className="text-emerald-400 mt-1 shrink-0" />
                        <span className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                          {resp}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Challenges & Troubleshooting (Item 5) */}
              {project.challengesAndTroubleshooting && (
                <section>
                  <h3
                    className="text-xl font-bold mb-4 flex items-center gap-2.5"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    <AlertTriangle size={20} className="text-amber-400" />
                    <span>Challenges Encountered &amp; Troubleshooting</span>
                  </h3>
                  <div
                    className="p-6 rounded-2xl space-y-3"
                    style={{
                      background: "var(--color-bg-card)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    {project.challengesAndTroubleshooting.map((challenge, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                        <span className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                          {challenge}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Key Features & Capabilities */}
              {project.features && (
                <section>
                  <h3
                    className="text-xl font-bold mb-4 flex items-center gap-2.5"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    <Layers size={20} className="text-blue-500" />
                    <span>Verified Project Features</span>
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {project.features.map((feature, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 p-3.5 rounded-xl border"
                        style={{
                          background: "var(--color-bg-card)",
                          borderColor: "var(--color-border)",
                        }}
                      >
                        <div
                          className="mt-1 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: "var(--color-accent)" }}
                        />
                        <span
                          className="text-xs sm:text-sm font-medium"
                          style={{ color: "var(--color-text-secondary)" }}
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Lessons Learned (Item 5) */}
              {project.lessonsLearned && (
                <section>
                  <h3
                    className="text-xl font-bold mb-4 flex items-center gap-2.5"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    <Lightbulb size={20} className="text-indigo-400" />
                    <span>Lessons Learned &amp; Operational Takeaways</span>
                  </h3>
                  <div
                    className="p-6 rounded-2xl space-y-2.5"
                    style={{
                      background: "var(--color-bg-card)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    {project.lessonsLearned.map((lesson, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                        <span className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                          {lesson}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar Column */}
            <div className="space-y-6">
              {/* Technology Stack Card */}
              <div
                className="p-6 rounded-2xl border"
                style={{
                  background: "var(--color-bg-card)",
                  borderColor: "var(--color-border)",
                }}
              >
                <h4
                  className="font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  <Code2 size={18} style={{ color: "var(--color-accent)" }} />
                  Technologies &amp; Equipment
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-medium"
                      style={{
                        background: "var(--color-bg-tertiary)",
                        border: "1px solid var(--color-border)",
                        color: "var(--color-text-secondary)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Implementation Environment Card */}
              <div
                className="p-6 rounded-2xl border"
                style={{
                  background: "var(--color-bg-card)",
                  borderColor: "var(--color-border)",
                }}
              >
                <h4
                  className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  <Cpu size={18} style={{ color: "var(--color-accent)" }} />
                  Project Classification
                </h4>
                <div className="text-xs space-y-2 text-slate-400">
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-500">Domain:</span>
                    <span className="font-semibold text-slate-200">
                      {isInfrastructure ? "Campus Network Infrastructure" : "Software Engineering"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-500">Scope:</span>
                    <span className="font-semibold text-slate-200">
                      {isInfrastructure ? "Enterprise Production" : "Academic / Practical"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">Status:</span>
                    <span className="font-semibold text-emerald-400">Verified &amp; Operational</span>
                  </div>
                </div>
              </div>

              {/* Links if available */}
              {(project.githubUrl || project.liveUrl) && (
                <div
                  className="p-6 rounded-2xl flex flex-col gap-3 border"
                  style={{
                    background: "var(--color-bg-card)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl font-medium text-sm btn-primary"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl font-medium text-sm btn-secondary"
                    >
                      <GitBranch size={16} />
                      View Source Code
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
