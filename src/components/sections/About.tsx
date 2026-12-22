"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { profile, strengths } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="section-container">
        <div className="mb-12">
          <p className="section-heading">About Me</p>
          <h2 className="section-title">
            {profile.name} — {profile.title}
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - Professional Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-5">
              <p
                className="text-base lg:text-lg leading-relaxed"
                style={{ color: "var(--color-text-secondary)" }}
              >
                <strong>{profile.name}</strong> (also known professionally as{" "}
                <strong>{profile.alternateName}</strong>) is an IT Support,
                Systems Administration, Network Infrastructure, and Software
                Engineering Professional based in {profile.location}. With over
                eight years of IT-related experience, he specializes in managing
                Active Directory environments, Microsoft 365 tenancies, VMware
                ESXi and Hyper-V virtualization platforms, and campus-wide fiber
                network infrastructure.
              </p>
              <p
                className="text-base lg:text-lg leading-relaxed"
                style={{ color: "var(--color-text-secondary)" }}
              >
                His day-to-day responsibilities cover first and second level
                enterprise IT support for more than 250 staff members, diagnosing
                and resolving hardware, software, and connectivity incidents, and
                maintaining reliable operations with structured troubleshooting
                and technical documentation. Explore his{" "}
                <a
                  href="#experience"
                  className="underline decoration-blue-500/40 hover:text-blue-400 transition-colors"
                >
                  career experience
                </a>{" "}
                and{" "}
                <a
                  href="#skills"
                  className="underline decoration-blue-500/40 hover:text-blue-400 transition-colors"
                >
                  technical skills
                </a>
                .
              </p>
              <p
                className="text-base lg:text-lg leading-relaxed"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Alongside infrastructure operations, he holds a confirmed BSc
                (Hons) in Computer Science (Software Engineering) from the
                University of Wolverhampton with Second Class Upper Division
                (2:1), completed at CINEC Campus, Malabe, plus a Pearson BTEC
                Level 5 HND in Computing (Software Engineering) and Cisco
                Certified Network Associate (CCNA) certification. View verified{" "}
                <a
                  href="#credentials"
                  className="underline decoration-blue-500/40 hover:text-blue-400 transition-colors"
                >
                  qualifications
                </a>{" "}
                and{" "}
                <a
                  href="#projects"
                  className="underline decoration-blue-500/40 hover:text-blue-400 transition-colors"
                >
                  featured projects
                </a>
                .
              </p>
            </div>

            {/* Current Role */}
            <div
              className="mt-8 p-6 rounded-xl"
              style={{
                background: "var(--color-bg-secondary)",
                border: "1px solid var(--color-border)",
              }}
            >
              <h3
                className="font-semibold mb-2"
                style={{ color: "var(--color-text-primary)" }}
              >
                Current Role
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--color-text-secondary)" }}
              >
                System Support Assistant at the National Institute of Business
                Management (NIBM), Kurunegala — managing campus IT
                infrastructure, Active Directory, Microsoft 365, virtualization,
                ERP systems, and fiber network operations for 250+ users.
              </p>
              <Link
                href="/about-sashika-chandrasekara"
                className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
              >
                <span>View official profile — {profile.name} ({profile.alternateName})</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column - Professional Strengths */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3
              className="text-lg font-bold mb-6 pb-4"
              style={{
                color: "var(--color-text-primary)",
                borderBottom: "1px solid var(--color-border)",
              }}
            >
              Professional Strengths
            </h3>
            <div className="grid gap-4">
              {strengths.map((strength, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0"
                    style={{ color: "var(--color-accent)" }}
                  />
                  <span
                    className="font-medium"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {strength}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
