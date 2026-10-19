"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowDown,
  Download,
  Mail,
  Briefcase,
  FolderOpen,
  Award,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-center min-h-screen"
      style={{
        background: "var(--color-bg-primary)",
      }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Subtle background pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--color-border) 1px, transparent 0)`,
            backgroundSize: "48px 48px",
          }}
        />

        {/* Accent glow */}
        <div
          className="absolute opacity-20"
          style={{
            top: "10%",
            right: "10%",
            width: 500,
            height: 500,
            background:
              "radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="section-container relative z-10 w-full">
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-center pt-24 pb-12 lg:py-20">
          {/* Left — Content */}
          <div className="max-w-2xl">
            {/* Mobile Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:hidden flex items-center gap-3.5 p-3 mb-6 rounded-2xl w-full max-w-md"
              style={{
                background: "var(--color-bg-card)",
                border: "1px solid var(--color-border)",
                boxShadow: "var(--shadow-md)",
              }}
            >
              <div
                className="relative rounded-xl overflow-hidden shrink-0 border"
                style={{
                  width: 76,
                  height: 90,
                  borderColor: "var(--color-border)",
                }}
              >
                {profile.photoUrl ? (
                  <Image
                    src={profile.photoUrl}
                    alt={profile.name}
                    fill
                    className="object-cover object-top"
                    sizes="76px"
                    priority
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center font-bold text-sm"
                    style={{
                      color: "var(--color-accent)",
                      background: "var(--color-bg-tertiary)",
                    }}
                  >
                    SC
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium mb-1.5"
                  style={{
                    background: "var(--color-accent-subtle)",
                    border: "1px solid var(--color-accent-border)",
                    color: "var(--color-accent-light)",
                  }}
                >
                  <div className="status-dot" />
                  {profile.availability}
                </div>
                <div
                  className="font-bold text-sm truncate"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {profile.name}
                </div>
                <div
                  className="text-xs font-medium truncate mb-1"
                  style={{ color: "var(--color-accent)" }}
                >
                  {profile.title}
                </div>
                <div
                  className="text-[11px] flex items-center gap-1 truncate"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  <MapPin size={10} style={{ color: "var(--color-accent)" }} />
                  {profile.location}
                </div>
              </div>
            </motion.div>

            {/* Desktop Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
              style={{
                background: "var(--color-accent-subtle)",
                border: "1px solid var(--color-accent-border)",
              }}
            >
              <div className="status-dot" />
              <span
                className="text-xs font-medium"
                style={{ color: "var(--color-accent-light)" }}
              >
                {profile.availability}
              </span>
              <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                •
              </span>
              <span className="text-xs flex items-center gap-1" style={{ color: "var(--color-text-tertiary)" }}>
                <MapPin size={10} />
                {profile.location}
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-extrabold leading-tight mb-3"
              style={{ fontSize: "clamp(2.25rem, 5vw, 3.5rem)" }}
            >
              {profile.firstName}{" "}
              <span className="gradient-text">{profile.lastName}</span>
            </motion.h1>

            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg lg:text-xl font-semibold mb-4"
              style={{ color: "var(--color-accent-light)" }}
            >
              {profile.title}
            </motion.p>

            {/* Hero statement */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base lg:text-lg leading-relaxed mb-8"
              style={{ color: "var(--color-text-secondary)", maxWidth: 560 }}
            >
              {profile.heroStatement}
            </motion.p>

            {/* Quick badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {[
                { icon: Briefcase, text: "8+ Years Experience" },
                { icon: Award, text: "CCNA Certified" },
                { icon: GraduationCap, text: "BSc (Hons) — 2:1" },
              ].map((badge) => (
                <span
                  key={badge.text}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium"
                  style={{
                    background: "var(--color-bg-tertiary)",
                    color: "var(--color-text-secondary)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <badge.icon size={12} style={{ color: "var(--color-accent)" }} />
                  {badge.text}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              <a href="#experience" className="btn-primary">
                <Briefcase size={16} />
                View My Experience
              </a>
              <a href="#projects" className="btn-secondary">
                <FolderOpen size={16} />
                View Projects
              </a>
              <a href={profile.cvPath} download className="btn-secondary">
                <Download size={16} />
                Download CV
              </a>
              <a href="#contact" className="btn-secondary">
                <Mail size={16} />
                Contact Me
              </a>
            </motion.div>
          </div>

          {/* Right — Profile Card (Desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden lg:block relative group"
          >
            {/* Ambient glow effect */}
            <div
              className="absolute -inset-1.5 rounded-3xl opacity-30 blur-xl transition-all duration-500 group-hover:opacity-50"
              style={{
                background: "linear-gradient(135deg, var(--color-accent), #06b6d4)",
              }}
              aria-hidden="true"
            />

            <div
              className="relative rounded-3xl p-5 text-center transition-transform duration-300 hover:-translate-y-1"
              style={{
                background: "var(--color-bg-card)",
                border: "1px solid var(--color-border)",
                width: 320,
                boxShadow: "var(--shadow-xl)",
              }}
            >
              {/* Profile image with floating availability badge */}
              <div
                className="mx-auto mb-4 rounded-2xl overflow-hidden relative shadow-inner"
                style={{
                  width: "100%",
                  height: 310,
                  background:
                    "linear-gradient(135deg, var(--color-bg-tertiary), var(--color-bg-elevated))",
                  border: "1px solid var(--color-border)",
                }}
              >
                {profile.photoUrl ? (
                  <Image
                    src={profile.photoUrl}
                    alt={profile.name}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="320px"
                    priority
                  />
                ) : (
                  <div className="text-center h-full flex flex-col items-center justify-center">
                    <div
                      className="text-4xl font-bold mb-1"
                      style={{ color: "var(--color-accent)" }}
                    >
                      SC
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      Profile Photo
                    </div>
                  </div>
                )}

                {/* Floating badge on photo */}
                <div
                  className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium backdrop-blur-md shadow-md"
                  style={{
                    background: "rgba(10, 15, 29, 0.75)",
                    border: "1px solid rgba(16, 185, 129, 0.4)",
                    color: "#34d399",
                  }}
                >
                  <div className="status-dot" />
                  Available
                </div>
              </div>

              <h2
                className="font-bold text-lg mb-0.5 tracking-tight"
                style={{ color: "var(--color-text-primary)" }}
              >
                {profile.name}
              </h2>
              <p
                className="text-xs font-semibold mb-2"
                style={{ color: "var(--color-accent)" }}
              >
                {profile.title}
              </p>
              <div className="flex items-center justify-center gap-1.5 mb-3">
                <MapPin
                  size={12}
                  style={{ color: "var(--color-accent)" }}
                />
                <span
                  className="text-xs"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  {profile.location}
                </span>
              </div>
              <div
                className="pt-3 text-xs leading-relaxed"
                style={{
                  borderTop: "1px solid var(--color-border)",
                  color: "var(--color-text-secondary)",
                }}
              >
                {profile.subtitle.split(" | ").slice(0, 3).join(" • ")}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator (only shown on large viewports with abundant vertical space) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="hidden 2xl:flex absolute bottom-6 left-1/2 -translate-x-1/2"
        >
          <a
            href="#about"
            className="flex flex-col items-center gap-1"
            style={{ color: "var(--color-text-muted)" }}
            aria-label="Scroll down"
          >
            <span className="text-xs">Scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowDown size={16} />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
