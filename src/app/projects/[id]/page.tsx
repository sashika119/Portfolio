import type { Metadata } from "next";
import { profile, projects } from "@/data/profile";
import { buildProjectJsonLd, SITE_URL } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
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

export async function generateMetadata(props: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await props.params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  const projectUrl = `${SITE_URL}/projects/${project.id}`;
  const rawDesc = `${project.subtitle}. ${project.description}`;
  const description =
    rawDesc.length > 160 ? `${rawDesc.slice(0, 157).trimEnd()}...` : rawDesc;
  const ogImageUrl = `${SITE_URL}/opengraph-image`;

  return {
    title: project.title,
    description,
    keywords: [
      project.title,
      profile.name,
      profile.alternateName,
      ...project.technologies,
    ],
    alternates: {
      canonical: projectUrl,
    },
    openGraph: {
      type: "article",
      url: projectUrl,
      title: `${project.title} | ${profile.name}`,
      description,
      siteName: `${profile.name} Portfolio`,
      authors: [profile.name, profile.alternateName],
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${project.title} — ${profile.name} (${profile.alternateName})`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${profile.name}`,
      description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ProjectPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  const isInfrastructure = project.id === "campus-network";
  const otherProjects = projects.filter((p) => p.id !== project.id);
  const projectJsonLd = buildProjectJsonLd(project);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <Navbar />
      <main id="main-content" suppressHydrationWarning className="pt-24 pb-20 lg:pt-32 lg:pb-32 min-h-screen">
        <div className="section-container">
          {/* Semantic Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm"
            style={{ color: "var(--color-text-tertiary)" }}
          >
            <Link href="/" className="hover:text-blue-400 transition-colors">
              Home
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link
              href="/#projects"
              className="hover:text-blue-400 transition-colors"
            >
              Projects
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span
              aria-current="page"
              className="font-medium"
              style={{ color: "var(--color-text-primary)" }}
            >
              {project.title}
            </span>
          </nav>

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

            <p
              className="text-lg lg:text-xl font-medium mb-6"
              style={{ color: "var(--color-accent-light)" }}
            >
              {project.subtitle}
            </p>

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
                  <h2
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
                  </h2>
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
                  <h2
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
                  </h2>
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
                  <h2
                    className="text-xl font-bold mb-4 flex items-center gap-2.5"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    <Server size={20} className="text-blue-500" />
                    <span>My Role &amp; Technical Responsibilities</span>
                  </h2>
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
                  <h2
                    className="text-xl font-bold mb-4 flex items-center gap-2.5"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    <AlertTriangle size={20} className="text-amber-400" />
                    <span>Challenges Encountered &amp; Troubleshooting</span>
                  </h2>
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
                  <h2
                    className="text-xl font-bold mb-4 flex items-center gap-2.5"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    <Layers size={20} className="text-blue-500" />
                    <span>Verified Project Features</span>
                  </h2>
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
                  <h2
                    className="text-xl font-bold mb-4 flex items-center gap-2.5"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    <Lightbulb size={20} className="text-indigo-400" />
                    <span>Lessons Learned &amp; Operational Takeaways</span>
                  </h2>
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

              {/* Related Projects */}
              <section
                className="pt-8 border-t"
                style={{ borderColor: "var(--color-border)" }}
              >
                <h2
                  className="text-lg font-bold mb-4"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  Other Projects &amp; Case Studies
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {otherProjects.map((other) => (
                    <Link
                      key={other.id}
                      href={`/projects/${other.id}`}
                      className="flex items-center justify-between gap-3 p-4 rounded-xl border transition-colors hover:border-blue-500/40"
                      style={{
                        background: "var(--color-bg-card)",
                        borderColor: "var(--color-border)",
                      }}
                    >
                      <div className="min-w-0">
                        <div
                          className="text-sm font-semibold truncate"
                          style={{ color: "var(--color-text-primary)" }}
                        >
                          {other.title}
                        </div>
                        <div
                          className="text-xs truncate"
                          style={{ color: "var(--color-text-tertiary)" }}
                        >
                          {other.subtitle}
                        </div>
                      </div>
                      <ArrowRight
                        size={15}
                        className="shrink-0"
                        style={{ color: "var(--color-accent)" }}
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar Column */}
            <aside className="space-y-6">
              {/* Technology Stack Card */}
              <div
                className="p-6 rounded-2xl border"
                style={{
                  background: "var(--color-bg-card)",
                  borderColor: "var(--color-border)",
                }}
              >
                <h3
                  className="font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  <Code2 size={18} style={{ color: "var(--color-accent)" }} />
                  Technologies &amp; Equipment
                </h3>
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
                <h3
                  className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  <Cpu size={18} style={{ color: "var(--color-accent)" }} />
                  Project Classification
                </h3>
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
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-500">Author:</span>
                    <Link href="/" className="font-semibold text-blue-400 hover:underline">
                      {profile.name}
                    </Link>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">Status:</span>
                    <span className="font-semibold text-emerald-400">Verified &amp; Operational</span>
                  </div>
                </div>
              </div>

              {/* Quick Navigation */}
              <div
                className="p-6 rounded-2xl border flex flex-col gap-2.5"
                style={{
                  background: "var(--color-bg-card)",
                  borderColor: "var(--color-border)",
                }}
              >
                <h3
                  className="font-bold text-sm uppercase tracking-wider mb-1"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  Explore More
                </h3>
                <Link href="/#experience" className="text-sm text-blue-400 hover:underline">
                  Professional Experience
                </Link>
                <Link href="/#skills" className="text-sm text-blue-400 hover:underline">
                  Technical Skills
                </Link>
                <Link href="/#credentials" className="text-sm text-blue-400 hover:underline">
                  Education &amp; Certifications
                </Link>
                <Link href="/#contact" className="text-sm text-blue-400 hover:underline">
                  Contact {profile.firstName}
                </Link>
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
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
