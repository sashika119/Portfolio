import { projects } from "@/data/profile";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, GitBranch, Layers, Code2, Server } from "lucide-react";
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

  return (
    <>
      <Navbar />
      <main suppressHydrationWarning className="pt-24 pb-20 lg:pt-32 lg:pb-32 min-h-screen">
        <div className="section-container">
          {/* Back button */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors mb-8 lg:mb-12 back-link"
            style={{ color: "var(--color-text-tertiary)" }}
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>

          {/* Hero */}
          <div className="mb-12 lg:mb-20">
            <h1
              className="text-3xl lg:text-5xl font-black mb-4"
              style={{ color: "var(--color-text-primary)" }}
            >
              {project.title}
            </h1>
            <h2
              className="text-xl lg:text-2xl font-medium mb-8"
              style={{ color: "var(--color-accent-light)" }}
            >
              {project.subtitle}
            </h2>

            <p
              className="text-lg leading-relaxed max-w-3xl"
              style={{ color: "var(--color-text-secondary)" }}
            >
              {project.description}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {project.problem && (
                <section>
                  <h3
                    className="text-2xl font-bold mb-4 flex items-center gap-3"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    <span
                      className="w-8 h-8 rounded flex items-center justify-center text-sm"
                      style={{
                        background: "var(--color-bg-tertiary)",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      01
                    </span>
                    The Problem
                  </h3>
                  <div
                    className="p-6 rounded-2xl"
                    style={{
                      background: "var(--color-bg-card)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <p
                      className="leading-relaxed"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {project.problem}
                    </p>
                  </div>
                </section>
              )}

              {project.solution && (
                <section>
                  <h3
                    className="text-2xl font-bold mb-4 flex items-center gap-3"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    <span
                      className="w-8 h-8 rounded flex items-center justify-center text-sm"
                      style={{
                        background: "var(--color-accent-subtle)",
                        color: "var(--color-accent)",
                      }}
                    >
                      02
                    </span>
                    The Solution
                  </h3>
                  <div
                    className="p-6 rounded-2xl"
                    style={{
                      background: "var(--color-accent-subtle)",
                      border: "1px solid var(--color-accent-border)",
                    }}
                  >
                    <p
                      className="leading-relaxed"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {project.solution}
                    </p>
                  </div>
                </section>
              )}

              {project.architecture && (
                <section>
                  <h3
                    className="text-2xl font-bold mb-4 flex items-center gap-3"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    <Server
                      size={24}
                      style={{ color: "var(--color-accent)" }}
                    />
                    Architecture &amp; Implementation
                  </h3>
                  <div
                    className="p-6 rounded-2xl font-mono text-sm leading-relaxed"
                    style={{
                      background: "var(--color-bg-card)",
                      border: "1px solid var(--color-border)",
                      color: "var(--color-text-secondary)",
                    }}
                  >
                    {project.architecture}
                  </div>
                </section>
              )}

              {project.features && (
                <section>
                  <h3
                    className="text-2xl font-bold mb-4 flex items-center gap-3"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    <Layers
                      size={24}
                      style={{ color: "var(--color-accent)" }}
                    />
                    Key Features
                  </h3>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {project.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 p-4 rounded-xl"
                        style={{
                          background: "var(--color-bg-card)",
                          border: "1px solid var(--color-border)",
                        }}
                      >
                        <div
                          className="mt-1.5 w-2 h-2 rounded-full shrink-0"
                          style={{ background: "var(--color-accent)" }}
                        />
                        <span
                          className="text-sm font-medium"
                          style={{ color: "var(--color-text-secondary)" }}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Technology Stack */}
              <div
                className="p-6 rounded-2xl"
                style={{
                  background: "var(--color-bg-card)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <h4
                  className="font-bold mb-4 flex items-center gap-2"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  <Code2 size={20} style={{ color: "var(--color-accent)" }} />
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-md text-sm font-medium"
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

              {/* Links */}
              {(project.githubUrl || project.liveUrl) && (
                <div
                  className="p-6 rounded-2xl flex flex-col gap-3"
                  style={{
                    background: "var(--color-bg-card)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-lg font-medium transition-colors btn-primary"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-lg font-medium transition-colors btn-secondary"
                    >
                      <GitBranch size={18} />
                      View Source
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
