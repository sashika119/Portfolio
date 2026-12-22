"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import {
  ArrowDown,
  Download,
  Mail,
  FolderOpen,
  Award,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { LinkedinIcon, GithubIcon } from "@/components/icons";
import { profile } from "@/data/profile";

// ---- IT Roles Constant for Typewriter ----
const IT_ROLES = [
  "IT Infrastructure Specialist",
  "Systems Administrator",
  "Network Engineer",
  "Enterprise IT Operations",
  "Virtualization & Support Specialist",
] as const;

// ---- Ultra-Reliable Typewriter Hook ----
function useTypewriter(
  roles: readonly string[] = IT_ROLES,
  typingSpeed = 65,
  deletingSpeed = 35,
  pauseTime = 2200
) {
  const [displayText, setDisplayText] = useState<string>(roles[0] || "");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const current = roles[roleIndex];

    if (!isDeleting) {
      if (displayText.length < current.length) {
        timer = setTimeout(() => {
          setDisplayText(current.slice(0, displayText.length + 1));
        }, typingSpeed);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, pauseTime);
      }
    } else {
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(current.slice(0, displayText.length - 1));
        }, deletingSpeed);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, roles, typingSpeed, deletingSpeed, pauseTime]);

  return displayText;
}

// ---- Deterministic Static Particles (Prevents Hydration Mismatch) ----
const STATIC_PARTICLES = [
  { size: 2.5, left: 12, top: 18, opacity: 0.25, dx: 8, duration: 6, delay: 0.2 },
  { size: 3.2, left: 28, top: 72, opacity: 0.18, dx: -12, duration: 7.5, delay: 1.1 },
  { size: 1.8, left: 42, top: 35, opacity: 0.22, dx: 14, duration: 5.5, delay: 0.6 },
  { size: 2.8, left: 58, top: 82, opacity: 0.28, dx: -6, duration: 6.8, delay: 1.8 },
  { size: 3.5, left: 74, top: 24, opacity: 0.15, dx: 10, duration: 8, delay: 0.4 },
  { size: 2.0, left: 86, top: 65, opacity: 0.24, dx: -10, duration: 5.8, delay: 2.2 },
  { size: 1.6, left: 20, top: 48, opacity: 0.20, dx: 7, duration: 6.4, delay: 1.5 },
  { size: 3.0, left: 65, top: 12, opacity: 0.26, dx: -15, duration: 7.2, delay: 0.9 },
  { size: 2.2, left: 92, top: 40, opacity: 0.16, dx: 6, duration: 6.1, delay: 2.5 },
  { size: 2.7, left: 8, top: 85, opacity: 0.23, dx: 11, duration: 7.0, delay: 1.3 },
  { size: 1.9, left: 34, top: 90, opacity: 0.19, dx: -8, duration: 5.6, delay: 0.7 },
  { size: 3.4, left: 50, top: 55, opacity: 0.27, dx: 13, duration: 8.2, delay: 1.9 },
  { size: 2.1, left: 80, top: 88, opacity: 0.21, dx: -9, duration: 6.7, delay: 2.7 },
  { size: 2.6, left: 95, top: 15, opacity: 0.17, dx: 8, duration: 7.4, delay: 0.3 },
  { size: 1.7, left: 4, top: 32, opacity: 0.25, dx: -11, duration: 6.2, delay: 1.6 },
  { size: 3.1, left: 62, top: 44, opacity: 0.18, dx: 12, duration: 7.8, delay: 2.1 },
  { size: 2.3, left: 24, top: 62, opacity: 0.22, dx: -7, duration: 5.9, delay: 0.8 },
  { size: 2.9, left: 46, top: 22, opacity: 0.26, dx: 9, duration: 6.9, delay: 2.4 },
  { size: 1.5, left: 70, top: 70, opacity: 0.20, dx: -14, duration: 5.7, delay: 1.0 },
  { size: 3.3, left: 88, top: 52, opacity: 0.24, dx: 10, duration: 7.6, delay: 1.7 },
] as const;

function FloatingParticles() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {STATIC_PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            top: `${p.top}%`,
            background: `rgba(59, 130, 246, ${p.opacity})`,
          }}
          animate={{
            y: [0, -28, 0],
            x: [0, p.dx, 0],
            opacity: [p.opacity * 0.7, p.opacity * 1.5, p.opacity * 0.7],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// ---- Stagger animation variants (visible by default for SSR/crawlers) ----
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 1, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true });

  // Ultra-reliable typewriter roles
  const typedText = useTypewriter(IT_ROLES, 60, 30, 2200);

  // Cursor-following spotlight on desktop
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!spotlightRef.current || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotlightRef.current.style.left = `${x}px`;
    spotlightRef.current.style.top = `${y}px`;
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mediaQuery.matches) return;

    section.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
    };
  }, [handleMouseMove]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex items-center min-h-screen overflow-hidden"
      style={{ background: "var(--color-bg-primary)" }}
    >
      {/* Background decorations */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        {/* Dot grid */}
        <div className="absolute inset-0 hero-bg-grid" />

        {/* Animated gradient orbs */}
        <motion.div
          className="absolute"
          style={{
            top: "5%",
            right: "5%",
            width: 600,
            height: 600,
            background:
              "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
          animate={{
            opacity: [0.15, 0.25, 0.15],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute"
          style={{
            bottom: "10%",
            left: "5%",
            width: 400,
            height: 400,
            background:
              "radial-gradient(circle, rgba(129,140,248,0.1) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
          animate={{
            opacity: [0.08, 0.18, 0.08],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      {/* Floating particles */}
      <FloatingParticles />

      {/* Cursor-following spotlight */}
      <div ref={spotlightRef} className="hero-spotlight" aria-hidden="true" />

      <div className="section-container relative z-10 w-full">
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-center pt-24 pb-12 lg:py-20">
          {/* Left — Content */}
          <motion.div
            className="max-w-2xl"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {/* Mobile Profile Card */}
            <motion.div
              variants={itemVariants}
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
                    alt={profile.photoAlt}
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
              variants={itemVariants}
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
              <span
                className="text-xs"
                style={{ color: "var(--color-text-muted)" }}
              >
                •
              </span>
              <span
                className="text-xs flex items-center gap-1"
                style={{ color: "var(--color-text-tertiary)" }}
              >
                <MapPin size={10} />
                {profile.location}
              </span>
            </motion.div>

            {/* Headline (Semantic H1 with primary identity & alternate name) */}
            <motion.h1
              variants={itemVariants}
              className="font-extrabold leading-tight mb-4"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
            >
              <span className="block text-base sm:text-lg lg:text-xl font-bold mb-2">
                <span className="gradient-text">{profile.name}</span>{" "}
                <span
                  className="text-sm sm:text-base font-medium"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  ({profile.alternateName})
                </span>
              </span>
              <span style={{ color: "var(--color-text-primary)" }}>
                {profile.heroHeadline}
              </span>
            </motion.h1>

            {/* Typewriter Title with IT Terminal Styling */}
            <motion.div
              variants={itemVariants}
              className="mb-5 flex items-center"
            >
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border backdrop-blur-md"
                style={{
                  background: "rgba(59, 130, 246, 0.08)",
                  borderColor: "rgba(59, 130, 246, 0.25)",
                  boxShadow: "0 0 15px rgba(59, 130, 246, 0.1)",
                }}
              >
                <span
                  className="font-mono text-xs font-bold select-none"
                  style={{ color: "var(--color-accent)" }}
                >
                  &gt;_
                </span>
                <span
                  className="text-sm sm:text-base font-semibold tracking-tight"
                  style={{ color: "var(--color-accent-light)" }}
                >
                  {typedText}
                </span>
                <motion.span
                  className="inline-block w-1.5 h-4 rounded-xs"
                  style={{ background: "var(--color-accent)" }}
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </motion.div>

            {/* Hero statement */}
            <motion.p
              variants={itemVariants}
              className="text-base leading-relaxed mb-8"
              style={{ color: "var(--color-text-secondary)", maxWidth: 560 }}
            >
              {profile.heroStatement}
            </motion.p>

            {/* Quick badges */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-2.5 mb-8"
            >
              {[
                { icon: Award, text: "CCNA Certified" },
                { icon: GraduationCap, text: "BSc (Hons) Computer Science — 2:1" },
              ].map((badge) => (
                <motion.span
                  key={badge.text}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold"
                  style={{
                    background: "var(--color-bg-tertiary)",
                    color: "var(--color-text-secondary)",
                    border: "1px solid var(--color-border)",
                  }}
                  whileHover={{
                    scale: 1.04,
                    borderColor: "var(--color-accent-border)",
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <badge.icon
                    size={13}
                    style={{ color: "var(--color-accent)" }}
                  />
                  {badge.text}
                </motion.span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3 mb-8"
            >
              <motion.a
                href={profile.cvPath}
                download="Sashika-Chandrasekara-CV.pdf"
                className="btn-primary"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                aria-label="Download Sashika Chandrasekara CV as PDF"
              >
                <Download size={16} />
                Download CV
              </motion.a>
              <motion.a
                href="#projects"
                className="btn-secondary"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                aria-label="Jump to Projects and Case Studies Section"
              >
                <FolderOpen size={16} />
                View Projects
              </motion.a>
              <motion.a
                href="#contact"
                className="btn-secondary"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                aria-label="Jump to Contact Form Section"
              >
                <Mail size={16} />
                Contact Me
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3"
            >
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors social-link"
                style={{ color: "var(--color-text-tertiary)" }}
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon size={18} />
                <span className="hidden sm:inline">LinkedIn</span>
              </a>
              <span
                className="text-xs"
                style={{ color: "var(--color-text-muted)" }}
              >
                •
              </span>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors social-link"
                style={{ color: "var(--color-text-tertiary)" }}
                aria-label="GitHub profile"
              >
                <GithubIcon size={18} />
                <span className="hidden sm:inline">GitHub</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right — Profile Card (Desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="hidden lg:block relative group"
            style={{ perspective: 1000 }}
          >
            {/* Ambient glow effect */}
            <motion.div
              className="absolute -inset-1.5 rounded-3xl blur-xl"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-accent), #06b6d4)",
              }}
              animate={{
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            />

            <motion.div
              className="relative rounded-3xl p-5 text-center"
              style={{
                background: "var(--color-bg-card)",
                border: "1px solid var(--color-border)",
                width: 300,
                boxShadow: "var(--shadow-xl)",
              }}
              whileHover={{ y: -6, rotateY: 2, rotateX: -2 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              {/* Profile image */}
              <div
                className="mx-auto mb-4 rounded-2xl overflow-hidden relative shadow-inner"
                style={{
                  width: "100%",
                  height: 290,
                  background:
                    "linear-gradient(135deg, var(--color-bg-tertiary), var(--color-bg-elevated))",
                  border: "1px solid var(--color-border)",
                }}
              >
                {profile.photoUrl ? (
                  <Image
                    src={profile.photoUrl}
                    alt={profile.photoAlt}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="300px"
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

                {/* Available badge */}
                <motion.div
                  className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium backdrop-blur-md shadow-md"
                  style={{
                    background: "rgba(10, 15, 29, 0.75)",
                    border: "1px solid rgba(16, 185, 129, 0.4)",
                    color: "#34d399",
                  }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="status-dot" />
                  Available
                </motion.div>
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
                <MapPin size={12} style={{ color: "var(--color-accent)" }} />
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
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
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
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown size={16} />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
