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
import { buildAboutProfileJsonLd, PERSON_ID, SITE_URL } from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/about-sashika-chandrasekara`;

export const metadata: Metadata = {
  title: {
    absolute:
      "Sashika Chandrasekara (Sashika Sameera) | Official Professional Profile",
  },
  description:
    "Official professional profile of Sashika Chandrasekara (also known as Sashika Sameera) — IT Support, Systems Administration, Network Infrastructure and Enterprise IT Operations professional in Kurunegala, Sri Lanka. NIBM, CCNA, BSc (Hons) Computer Science (2:1), HND, skills & projects.",
  keywords: [
    "Sashika Chandrasekara",
    "Sashika Sameera",
    "Sashika Chandrasekara Sri Lanka",
    "Sashika Sameera NIBM",
    "Sashika Sameera IT Infrastructure",
    "Sashika Chandrasekara IT Support",
    "Sashika Sameera Education",
    "Sashika Sameera University of Wolverhampton",
    "Sashika Sameera CCNA",
    "Sashika Sameera Portfolio",
    "Sashika Chandrasekara LinkedIn",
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
      "Sashika Chandrasekara (Sashika Sameera) | Official Professional Profile",
    description:
      "Verified professional profile of Sashika Chandrasekara (Sashika Sameera) — System Support Assistant at NIBM, 8+ years IT experience, CCNA, BSc (Hons) Computer Science (2:1), HND, and projects.",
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
      "Sashika Chandrasekara (Sashika Sameera) | Official Professional Profile",
    description:
      "Official professional profile — IT Support, Systems Administration, Network Infrastructure, NIBM, CCNA, BSc (Hons) 2:1 & projects.",
    images: [`${SITE_URL}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AboutSashikaChandrasekaraPage() {
  const jsonLd = buildAboutProfileJsonLd();
  const currentRole = experience.find((item) => item.current);

  const identityFacts = [
    { label: "Full Name", value: profile.name },
    { label: "Alternative Name", value: profile.alternateName },
    { label: "Location", value: profile.location },
    {
      label: "Current Organization",
      value: "National Institute of Business Management (NIBM)",
    },
    { label: "Current Position", value: "System Support Assistant (November 2023 – Present)" },
    { label: "Experience", value: "8+ years in IT Support, Systems Administration & Network Infrastructure" },
    {
      label: "University Degree",
      value: "BSc (Hons) Computer Science — University of Wolverhampton (2:1, 2025–2026)",
    },
    {
      label: "Higher National Diploma",
      value: "Pearson BTEC Level 5 HND in Computing (Software Engineering), ESOFT Metro Campus (2023–2025)",
    },
    { label: "Certification", value: "Cisco Certified Network Associate (CCNA)" },
    { label: "Official Website", value: `${SITE_URL}/`, href: `${SITE_URL}/` },
    { label: "Verified LinkedIn", value: profile.linkedin, href: profile.linkedin },
    { label: "Verified GitHub", value: profile.github, href: profile.github },
  ];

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
              About {profile.name}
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
            id="identity"
            className="rounded-3xl p-6 sm:p-10 mb-10 border"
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
                  Also known as {profile.alternateName} &bull; {profile.title}
                </p>
                <p
                  className="text-sm sm:text-base leading-relaxed mb-5"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  IT Professional with over 8 years of hands-on experience in IT
                  Support, Systems Administration, Network Infrastructure, and
                  Enterprise IT Operations. Based in {profile.location},
                  currently serving as a System Support Assistant at the
                  National Institute of Business Management (NIBM).
                </p>

                {/* Jump Navigation */}
                <nav
                  aria-label="Profile sections"
                  className="flex flex-wrap gap-2 text-xs font-medium"
                >
                  {[
                    { label: "Verified Facts", href: "#verified-facts" },
                    { label: "Experience", href: "#experience" },
                    { label: "Education", href: "#education" },
                    { label: "CCNA & Certifications", href: "#certifications" },
                    { label: "Technical Skills", href: "#skills" },
                    { label: "Projects", href: "#projects" },
                  ].map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="px-2.5 py-1 rounded-md border transition-colors hover:border-blue-500/40 hover:text-blue-400"
                      style={{
                        background: "var(--color-bg-tertiary)",
                        borderColor: "var(--color-border)",
                        color: "var(--color-text-secondary)",
                      }}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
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
                Verified LinkedIn Profile
                <ExternalLink size={13} aria-hidden="true" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs sm:text-sm"
              >
                <GithubIcon size={16} />
                Verified GitHub ({profile.githubDisplay})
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

          {/* Verified Identity & Disambiguation Table */}
          <section id="verified-facts" className="mb-12">
            <h2
              className="text-2xl font-bold mb-4"
              style={{ color: "var(--color-text-primary)" }}
            >
              Verified Identity &amp; Entity Clarification
            </h2>
            <div
              className="p-6 rounded-2xl border space-y-5"
              style={{
                background: "var(--color-bg-card)",
                borderColor: "var(--color-border)",
              }}
            >
              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: "var(--color-text-secondary)" }}
              >
                <strong>{profile.name}</strong> (primary professional name) and{" "}
                <strong>{profile.alternateName}</strong> (alternative name)
                refer to the <strong>same individual</strong> — an IT Support,
                Systems Administration, Network Infrastructure, and Software
                Engineering Professional based in {profile.location}. Only the
                official portfolio, LinkedIn profile, and GitHub profile listed
                below belong to this professional identity (canonical entity ID:{" "}
                <code className="text-xs px-1.5 py-0.5 rounded bg-slate-800 text-blue-300">
                  {PERSON_ID}
                </code>
                ). Unrelated accounts sharing similar names are not associated
                with {profile.name}.
              </p>

              <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-slate-800 text-sm">
                {identityFacts.map((fact) => (
                  <div key={fact.label} className="min-w-0">
                    <dt
                      className="text-xs font-semibold uppercase tracking-wider mb-0.5"
                      style={{ color: "var(--color-text-tertiary)" }}
                    >
                      {fact.label}
                    </dt>
                    <dd
                      className="break-words"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {fact.href ? (
                        <a
                          href={fact.href}
                          target={fact.href.startsWith(SITE_URL) ? undefined : "_blank"}
                          rel={fact.href.startsWith(SITE_URL) ? undefined : "noopener noreferrer"}
                          className="text-blue-400 hover:underline"
                        >
                          {fact.value}
                        </a>
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* Employment History */}
          <section id="experience" className="mb-12">
            <h2
              className="text-2xl font-bold mb-4 flex items-center gap-2.5"
              style={{ color: "var(--color-text-primary)" }}
            >
              <Briefcase size={22} style={{ color: "var(--color-accent)" }} />
              Work Experience
            </h2>

            {currentRole && (
              <article
                className="p-6 rounded-2xl border-2 mb-5"
                style={{
                  background: "var(--color-bg-card)",
                  borderColor: "var(--color-accent-border)",
                }}
              >
                <div className="flex flex-wrap justify-between gap-2 mb-3">
                  <div>
                    <p
                      className="text-xs font-semibold uppercase tracking-wider mb-1"
                      style={{ color: "var(--color-accent-light)" }}
                    >
                      Current Role
                    </p>
                    <h3
                      className="text-xl font-bold"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {currentRole.role}
                    </h3>
                    <p
                      className="text-sm font-medium flex items-center gap-1.5 mt-0.5"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      <Building2 size={14} aria-hidden="true" />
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
                  className="list-disc pl-5 space-y-1.5 text-sm sm:text-base"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {currentRole.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            )}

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
            <div className="grid md:grid-cols-2 gap-6">
              <div id="education" className="space-y-4">
                <h2
                  className="text-2xl font-bold flex items-center gap-2.5"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  <GraduationCap size={22} style={{ color: "var(--color-accent)" }} />
                  Education
                </h2>
                {education.map((edu) => (
                  <article
                    key={edu.degree}
                    className="p-5 rounded-2xl border"
                    style={{
                      background: "var(--color-bg-card)",
                      borderColor: "var(--color-border)",
                    }}
                  >
                    <h3
                      className="font-bold text-base mb-1"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {edu.degree}
                    </h3>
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

              <div id="certifications" className="space-y-4">
                <h2
                  className="text-2xl font-bold flex items-center gap-2.5"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  <Award size={22} style={{ color: "var(--color-accent)" }} />
                  Certifications
                </h2>
                <div className="space-y-3">
                  {certifications.map((cert) => (
                    <div
                      key={cert.title}
                      className="p-4 rounded-2xl border flex items-start justify-between gap-3"
                      style={{
                        background: "var(--color-bg-card)",
                        borderColor: cert.title.includes("CCNA")
                          ? "var(--color-accent-border)"
                          : "var(--color-border)",
                      }}
                    >
                      <div>
                        <h3
                          className="font-bold text-sm sm:text-base"
                          style={{ color: "var(--color-text-primary)" }}
                        >
                          {cert.title}
                        </h3>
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
          <section id="skills" className="mb-12">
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
          <section id="projects" className="mb-12">
            <h2
              className="text-2xl font-bold mb-4"
              style={{ color: "var(--color-text-primary)" }}
            >
              IT Infrastructure &amp; Software Projects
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

          {/* Direct Contact */}
          <section
            id="contact"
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
              <span className="flex items-center gap-2">
                <MapPin size={16} style={{ color: "var(--color-accent)" }} />
                {profile.location}
              </span>
              <a
                href={`${SITE_URL}/`}
                className="flex items-center gap-2 hover:text-blue-400 transition-colors"
              >
                <ExternalLink size={16} style={{ color: "var(--color-accent)" }} />
                sashika-sameera.vercel.app
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
