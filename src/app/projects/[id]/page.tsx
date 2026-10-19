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
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-blue-400 transition-colors mb-8 lg:mb-12"
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>

          {/* Hero */}
          <div className="mb-12 lg:mb-20">
            <h1 className="text-3xl lg:text-5xl font-black text-slate-100 mb-4">
              {project.title}
            </h1>
            <h2 className="text-xl lg:text-2xl text-blue-400 font-medium mb-8">
              {project.subtitle}
            </h2>

            <p className="text-lg text-slate-300 leading-relaxed max-w-3xl">
              {project.description}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {project.problem && (
                <section>
                  <h3 className="text-2xl font-bold text-slate-100 mb-4 flex items-center gap-3">
                    <span className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-slate-400 text-sm">01</span>
                    The Problem
                  </h3>
                  <div className="p-6 rounded-2xl bg-slate-800/30 border border-slate-700/50">
                    <p className="text-slate-300 leading-relaxed">
                      {project.problem}
                    </p>
                  </div>
                </section>
              )}

              {project.solution && (
                <section>
                  <h3 className="text-2xl font-bold text-slate-100 mb-4 flex items-center gap-3">
                    <span className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center text-blue-400 text-sm">02</span>
                    The Solution
                  </h3>
                  <div className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20">
                    <p className="text-slate-300 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </section>
              )}

              {project.architecture && (
                <section>
                  <h3 className="text-2xl font-bold text-slate-100 mb-4 flex items-center gap-3">
                    <Server className="text-blue-500" />
                    Architecture & Implementation
                  </h3>
                  <div className="p-6 rounded-2xl bg-slate-800/30 border border-slate-700/50 text-slate-300 leading-relaxed font-mono text-sm">
                    {project.architecture}
                  </div>
                </section>
              )}

              {project.features && (
                <section>
                  <h3 className="text-2xl font-bold text-slate-100 mb-4 flex items-center gap-3">
                    <Layers className="text-blue-500" />
                    Key Features
                  </h3>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50">
                        <div className="mt-1 w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                        <span className="text-slate-300 text-sm font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Technology Stack */}
              <div className="p-6 rounded-2xl bg-slate-800/30 border border-slate-700/50">
                <h4 className="font-bold text-slate-100 mb-4 flex items-center gap-2">
                  <Code2 size={20} className="text-blue-500" />
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-md bg-slate-900 border border-slate-700 text-sm font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              {(project.githubUrl || project.liveUrl) && (
                <div className="p-6 rounded-2xl bg-slate-800/30 border border-slate-700/50 flex flex-col gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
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
                      className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium transition-colors"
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
