import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Calendar,
  ChevronRight,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Server,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  technicalCategories,
} from "@/data/profile";
import { buildAboutProfileJsonLd, SITE_URL } from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/about-sashika-sameera`;

export const metadata: Metadata = {
  title: {
    absolute:
      "About Sashika Sameera (Sashika Chandrasekara) | Official Professional Profile",
  },
  description:
    "Verified professional profile of Sashika Chandrasekara, also known as Sashika Sameera. 8+ years in IT Support, Systems Administration, Network Infrastructure, CCNA, BSc (Hons) Computer Science (2:1), HND, experience and projects.",
  keywords: [
    "Sashika Sameera",
    "Sashika Chandrasekara",
    "Sashika Sameera Sri Lanka",
    "Sashika Chandrasekara Sri Lanka",
    "Sashika Sameera Portfolio",
    "Sashika Chandrasekara Portfolio",
    "Sashika Sameera LinkedIn",
    "Sashika Sameera IT Support Engineer",
    "Sashika Sameera System Support Engineer",
    "Sashika Sameera System Administrator",
    "Sashika Sameera Network Engineer",
    "Sashika Sameera IT Infrastructure Engineer",
    "Sashika Sameera Software Engineer",
    "Sashika Chandrasekara IT Professional",
    "Sashika Sameera CCNA",
    "Sashika Sameera Microsoft 365",
    "Sashika Sameera Education",
    "Sashika Sameera Projects",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "profile",
    url: PAGE_URL,
    firstName: profile.firstName,
    lastName: profile.lastName,
    title:
      "About Sashika Sameera (Sashika Chandrasekara) | Official Professional Profile",
    description:
      "Complete verified profile of Sashika Chandrasekara (Sashika Sameera) — NIBM System Support Assistant, CCNA certified, BSc (Hons) Computer Science (2:1), Pearson BTEC HND, skills, career history, and projects.",
    siteName: `${profile.name} Portfolio`,
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${profile.name} (${profile.alternateName}) — Official Professional Profile`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "About Sashika Sameera (Sashika Chandrasekara) | Professional Profile",
    description:
      "8+ years in IT Support, Systems Administration, Network Infrastructure, CCNA certification, BSc (Hons) Computer Science (2:1) & projects.",
    images: [`${SITE_URL}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AboutSashikaSameeraPage() {
  const jsonLd = buildAboutProfileJsonLd();
  const currentRole = experience.find((item) => item.current);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main
        id="main-content"
        suppressHydrationWarning
        className="pt-24 pb-20 lg:pt-32 lg:pb-32 min-h-screen"
      >
        <div className="section-container max-w-5xl">
          {/* Semantic Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm"
            style={{ color: "var(--color-text-tertiary)" }}
          >
            <Link href="/" className="hover:text-blue-400 transition-colors">
              Home
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span
              aria-current="page"
              className="font-medium"
              style={{ color: "var(--color-text-primary)" }}
            >
              About {profile.alternateName}
            </span>
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors mb-8 hover:text-blue-400"
            style={{ color: "var(--color-text-tertiary)" }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Portfolio Homepage
          </Link>

          {/* Identity Header */}
          <header
            className="rounded-3xl p-6 sm:p-10 mb-12 border"
            style={{
              background: "var(--color-bg-card)",
              borderColor: "var(--color-border)",
              boxShadow: "var(--shadow-lg)",
            }}
          >
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
              <div
                className="relative w-28 h-36 sm:w-32 sm:h-40 rounded-2xl overflow-hidden shrink-0 border"
                style={{ borderColor: "var(--color-border)" }}
              >
                <Image
                  src={profile.photoUrl}
                  alt={profile.photoAlt}
                  fill
                  className="object-cover object-top"
                  sizes="128px"
                  priority
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="section-heading">Official Professional Profile</p>
                <h1
                  className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {profile.name}
                </h1>
                <p
                  className="text-base sm:text-lg font-semibold mb-3"
                  style={{ color: "var(--color-accent-light)" }}
                >
                  Also known as {profile.alternateName} &bull;{" "}
                  {profile.title}
                </p>
                <p
                  className="text-sm sm:text-base leading-relaxed mb-5"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {profile.summary}
                </p>

                <div className="flex flex-wrap gap-3 text-xs sm:text-sm">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
                    style={{
                      background: "var(--color-bg-tertiary)",
                      color: "var(--color-text-secondary)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <MapPin size={14} style={{ color: "var(--color-accent)" }} />
                    {profile.location}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
                    style={{
                      background: "var(--color-bg-tertiary)",
                      color: "var(--color-text-secondary)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <Briefcase size={14} style={{ color: "var(--color-accent)" }} />
                    8+ Years IT Experience
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
                    style={{
                      background: "var(--color-bg-tertiary)",
                      color: "var(--color-text-secondary)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <Award size={14} style={{ color: "var(--color-accent)" }} />
                    CCNA Certified
                  </span>
                </div>
              </div>
            </div>

            {/* Verified Profile Links */}
            <div
              className="mt-8 pt-6 border-t flex flex-wrap gap-3"
              style={{ borderColor: "var(--color-border)" }}
            >
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs sm:text-sm"
              >
                <LinkedinIcon size={16} />
                LinkedIn Profile
                <ExternalLink size={13} aria-hidden="true" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs sm:text-sm"
              >
                <GithubIcon size={16} />
                GitHub Profile
              </a>
              <a
                href={profile.cvPath}
                download="Sashika-Chandrasekara-CV.pdf"
                className="btn-secondary text-xs sm:text-sm"
              >
                <Download size={16} aria-hidden="true" />
                Download CV (PDF)
              </a>
              <Link href="/#contact" className="btn-secondary text-xs sm:text-sm">
                <Mail size={16} aria-hidden="true" />
                Contact
              </Link>
            </div>
          </header>

          {/* Identity Clarification */}
          <section className="mb-12">
            <h2
              className="text-2xl font-bold mb-4"
              style={{ color: "var(--color-text-primary)" }}
            >
              Verified Identity &amp; Career Focus
            </h2>
            <div
              className="p-6 rounded-2xl border space-y-4 text-sm sm:text-base leading-relaxed"
              style={{
                background: "var(--color-bg-card)",
                borderColor: "var(--color-border)",
                color: "var(--color-text-secondary)",
              }}
            >
              <p>
                <strong>{profile.name}</strong> and{" "}
                <strong>{profile.alternateName}</strong> refer to the same IT
                professional based in {profile.location}. This page serves as a
                consolidated, factual reference for his official portfolio (
                <a
                  href={`${SITE_URL}/`}
                  className="text-blue-400 hover:underline"
                >
                  sashika-sameera.vercel.app
                </a>
                ) and verified LinkedIn profile (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  linkedin.com/in/sashika-sameera
                </a>
                ).
              </p>
              <p>
                His career spans enterprise IT support, systems administration,
                network infrastructure, enterprise IT operations, technical
                troubleshooting, and IT service operations, supported by a
                software engineering academic background.
              </p>
            </div>
          </section>

          {/* Current Role */}
          {currentRole && (
            <section className="mb-12">
              <h2
                className="text-2xl font-bold mb-4 flex items-center gap-2.5"
                style={{ color: "var(--color-text-primary)" }}
              >
                <Building2 size={22} style={{ color: "var(--color-accent)" }} />
                Current Employment
              </h2>
              <div
                className="p-6 rounded-2xl border-2"
                style={{
                  background: "var(--color-bg-card)",
                  borderColor: "var(--color-accent-border)",
                }}
              >
                <div className="flex flex-wrap justify-between gap-2 mb-3">
                  <div>
                    <h3
                      className="text-xl font-bold"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {currentRole.role}
                    </h3>
                    <p
                      className="text-sm font-medium"
                      style={{ color: "var(--color-accent-light)" }}
                    >
                      {currentRole.company} &bull; {profile.location}
                    </p>
                  </div>
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold h-fit"
                    style={{
                      background: "var(--color-accent-subtle)",
                      color: "var(--color-accent-light)",
                    }}
                  >
                    <Calendar size={13} aria-hidden="true" />
                    {currentRole.period}
                  </span>
                </div>
                <ul
                  className="list-disc pl-5 space-y-2 text-sm sm:text-base"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {currentRole.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Previous Employment */}
          <section className="mb-12">
            <h2
              className="text-2xl font-bold mb-4 flex items-center gap-2.5"
              style={{ color: "var(--color-text-primary)" }}
            >
              <Briefcase size={22} style={{ color: "var(--color-accent)" }} />
              Previous Experience
            </h2>
            <div className="space-y-4">
              {experience
                .filter((item) => !item.current)
                .map((job) => (
                  <article
                    key={`${job.company}-${job.period}`}
                    className="p-6 rounded-2xl border"
                    style={{
                      background: "var(--color-bg-card)",
                      borderColor: "var(--color-border)",
                    }}
                  >
                    <div className="flex flex-wrap justify-between gap-2 mb-3">
                      <div>
                        <h3
                          className="text-lg font-bold"
                          style={{ color: "var(--color-text-primary)" }}
                        >
                          {job.role}
                        </h3>
                        <p
                          className="text-sm font-medium"
                          style={{ color: "var(--color-text-secondary)" }}
                        >
                          {job.company}
                        </p>
                      </div>
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium h-fit"
                        style={{
                          background: "var(--color-bg-tertiary)",
                          color: "var(--color-text-tertiary)",
                        }}
                      >
                        <Calendar size={13} aria-hidden="true" />
                        {job.period}
                      </span>
                    </div>
                    <ul
                      className="list-disc pl-5 space-y-1.5 text-sm"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {job.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
            </div>
          </section>

          {/* Education & Certifications */}
          <section className="mb-12">
            <h2
              className="text-2xl font-bold mb-4 flex items-center gap-2.5"
              style={{ color: "var(--color-text-primary)" }}
            >
              <GraduationCap size={22} style={{ color: "var(--color-accent)" }} />
              Education &amp; Certifications
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3
                  className="text-base font-bold uppercase tracking-wider"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  Academic Qualifications
                </h3>
                {education.map((edu) => (
                  <article
                    key={edu.degree}
                    className="p-5 rounded-2xl border"
                    style={{
                      background: "var(--color-bg-card)",
                      borderColor: "var(--color-border)",
                    }}
                  >
                    <h4
                      className="font-bold text-base mb-1"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {edu.degree}
                    </h4>
                    <p
                      className="text-sm mb-2"
                      style={{ color: "var(--color-accent-light)" }}
                    >
                      {edu.institution}
                      {edu.campus ? ` — ${edu.campus}` : ""}
                    </p>
                    <p
                      className="text-xs sm:text-sm"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {edu.period ? `${edu.period} • ` : ""}
                      {edu.grade} ({edu.status})
                    </p>
                  </article>
                ))}
              </div>

              <div className="space-y-4">
                <h3
                  className="text-base font-bold uppercase tracking-wider"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  Professional Certifications
                </h3>
                <div className="space-y-3">
                  {certifications.map((cert) => (
                    <div
                      key={cert.title}
                      className="p-4 rounded-2xl border flex items-start justify-between gap-3"
                      style={{
                        background: "var(--color-bg-card)",
                        borderColor: "var(--color-border)",
                      }}
                    >
                      <div>
                        <h4
                          className="font-bold text-sm sm:text-base"
                          style={{ color: "var(--color-text-primary)" }}
                        >
                          {cert.title}
                        </h4>
                        <p
                          className="text-xs mt-0.5"
                          style={{ color: "var(--color-text-tertiary)" }}
                        >
                          {cert.issuer}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 shrink-0">
                        <ShieldCheck size={12} aria-hidden="true" />
                        {cert.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Technical Expertise */}
          <section className="mb-12">
            <h2
              className="text-2xl font-bold mb-4 flex items-center gap-2.5"
              style={{ color: "var(--color-text-primary)" }}
            >
              <Server size={22} style={{ color: "var(--color-accent)" }} />
              Technical Expertise
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {technicalCategories.map((cat) => (
                <article
                  key={cat.category}
                  className="p-5 rounded-2xl border"
                  style={{
                    background: "var(--color-bg-card)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  <h3
                    className="font-bold text-base mb-1.5"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {cat.category}
                  </h3>
                  <p
                    className="text-xs sm:text-sm leading-relaxed mb-3"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {cat.description}
                  </p>
                  <p
                    className="text-xs font-medium leading-relaxed"
                    style={{ color: "var(--color-accent-light)" }}
                  >
                    {cat.skills.join(" • ")}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mb-12">
            <h2
              className="text-2xl font-bold mb-4"
              style={{ color: "var(--color-text-primary)" }}
            >
              Featured Projects &amp; Case Studies
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className="p-5 rounded-2xl border flex flex-col justify-between transition-colors hover:border-blue-500/40"
                  style={{
                    background: "var(--color-bg-card)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  <div>
                    <h3
                      className="font-bold text-base mb-1"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="text-xs font-medium mb-2"
                      style={{ color: "var(--color-accent-light)" }}
                    >
                      {project.subtitle}
                    </p>
                    <p
                      className="text-xs sm:text-sm leading-relaxed mb-4"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {project.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400">
                    Read project details
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Direct Contact Summary */}
          <section
            className="p-6 sm:p-8 rounded-2xl border"
            style={{
              background: "var(--color-bg-secondary)",
              borderColor: "var(--color-border)",
            }}
          >
            <h2
              className="text-xl font-bold mb-3"
              style={{ color: "var(--color-text-primary)" }}
            >
              Official Contact &amp; Verification Links
            </h2>
            <div
              className="grid sm:grid-cols-2 gap-3 text-sm"
              style={{ color: "var(--color-text-secondary)" }}
            >
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 hover:text-blue-400 transition-colors"
              >
                <Mail size={16} style={{ color: "var(--color-accent)" }} />
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phone}`}
                className="flex items-center gap-2 hover:text-blue-400 transition-colors"
              >
                <Phone size={16} style={{ color: "var(--color-accent)" }} />
                {profile.phone}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-blue-400 transition-colors"
              >
                <LinkedinIcon size={16} />
                {profile.linkedinDisplay}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-blue-400 transition-colors"
              >
                <GithubIcon size={16} />
                {profile.githubDisplay}
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
