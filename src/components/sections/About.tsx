"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { profile, strengths } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="section-container">
        <div className="mb-12">
          <h2 className="section-heading">About Me</h2>
          <h3 className="section-title">
            IT Infrastructure &amp; Systems Professional
          </h3>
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
                With over eight years in the IT industry, I specialise in
                enterprise IT support, infrastructure management, and systems
                administration. I have hands-on experience managing Active
                Directory environments, Microsoft 365 tenancies, VMware and
                Hyper‑V virtualisation platforms, and campus-wide network
                infrastructure.
              </p>
              <p
                className="text-base lg:text-lg leading-relaxed"
                style={{ color: "var(--color-text-secondary)" }}
              >
                My day-to-day work involves providing first and second level
                support for over 250 staff members, diagnosing and resolving
                hardware, software, and connectivity issues, and ensuring
                reliable IT operations across enterprise environments.
                I approach every incident with structured troubleshooting and
                thorough documentation.
              </p>
              <p
                className="text-base lg:text-lg leading-relaxed"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Beyond infrastructure, I hold a confirmed BSc (Hons) in Computer Science
                (Software Engineering) from the University of Wolverhampton with Second
                Class Upper Division (2:1), completed at CINEC Campus, Malabe. I apply software
                engineering principles to automate operational workflows, build internal utilities,
                and strengthen systems resilience.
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
              <h4
                className="font-semibold mb-2"
                style={{ color: "var(--color-text-primary)" }}
              >
                Current Role
              </h4>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--color-text-secondary)" }}
              >
                System Support Assistant at the National Institute of Business
                Management (NIBM), Kurunegala — managing campus IT
                infrastructure, Active Directory, Microsoft 365, virtualisation,
                ERP systems, and network operations for 250+ users.
              </p>
            </div>
          </motion.div>

          {/* Right Column - Professional Strengths */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4
              className="text-lg font-bold mb-6 pb-4"
              style={{
                color: "var(--color-text-primary)",
                borderBottom: "1px solid var(--color-border)",
              }}
            >
              Professional Strengths
            </h4>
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
