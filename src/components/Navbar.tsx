"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Moon,
  Sun,
  Download,
  ChevronUp,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { navigation, profile } from "@/data/profile";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const resolveHref = (href: string) => (isHome ? href : `/${href}`);
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Scroll progress
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);

      // Active section detection
      const sections = navigation.map((n) => n.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Scroll Progress */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={scrollProgress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Page scroll progress"
      />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "backdrop-blur-xl border-b"
            : ""
        }`}
        style={{
          backgroundColor: isScrolled
            ? "color-mix(in srgb, var(--color-bg-primary) 85%, transparent)"
            : "transparent",
          borderColor: isScrolled ? "var(--color-border)" : "transparent",
        }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="section-container">
          <div className="flex items-center justify-between" style={{ height: "var(--nav-height)" }}>
            {/* Logo */}
            <Link
              href={resolveHref("#home")}
              className="flex items-center gap-2 text-decoration-none group"
              aria-label="Go to homepage"
            >
              <div
                className="relative rounded-lg overflow-hidden shrink-0 border border-[var(--color-border)] shadow-sm"
                style={{
                  width: 36,
                  height: 36,
                }}
              >
                {profile.photoUrl ? (
                  <Image
                    src={profile.photoUrl}
                    alt={profile.photoAlt}
                    fill
                    className="object-cover object-top"
                    sizes="36px"
                    priority
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center font-bold text-white text-xs"
                    style={{ background: "var(--color-accent)" }}
                  >
                    SC
                  </div>
                )}
              </div>
              <div className="hidden sm:block">
                <div
                  className="font-semibold leading-tight"
                  style={{ color: "var(--color-text-primary)", fontSize: "0.9375rem" }}
                >
                  {profile.firstName}
                  <span style={{ color: "var(--color-accent)" }}>
                    {" "}
                    {profile.lastName}
                  </span>
                </div>
                <div
                  className="leading-tight"
                  style={{
                    color: "var(--color-text-tertiary)",
                    fontSize: "0.6875rem",
                  }}
                >
                  IT Infrastructure Professional
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={resolveHref(item.href)}
                  className="relative px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  style={{
                    color:
                      activeSection === item.href.replace("#", "")
                        ? "var(--color-accent)"
                        : "var(--color-text-secondary)",
                  }}
                  onMouseEnter={(e) => {
                    if (activeSection !== item.href.replace("#", "")) {
                      e.currentTarget.style.color = "var(--color-text-primary)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeSection !== item.href.replace("#", "")) {
                      e.currentTarget.style.color = "var(--color-text-secondary)";
                    }
                  }}
                >
                  {item.label}
                  {activeSection === item.href.replace("#", "") && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-3 right-3"
                      style={{
                        height: 2,
                        background: "var(--color-accent)",
                        borderRadius: 1,
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <a
                href={profile.cvPath}
                download
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all"
                style={{
                  background: "var(--color-accent-subtle)",
                  color: "var(--color-accent)",
                  border: "1px solid var(--color-accent-border)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--color-accent)";
                  e.currentTarget.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--color-accent-subtle)";
                  e.currentTarget.style.color = "var(--color-accent)";
                }}
                aria-label="Download CV"
              >
                <Download size={13} />
                CV
              </a>

              <button
                onClick={toggleTheme}
                className="p-2 rounded-md transition-colors"
                style={{
                  color: "var(--color-text-secondary)",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--color-text-primary)";
                  e.currentTarget.style.background = "var(--color-bg-tertiary)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--color-text-secondary)";
                  e.currentTarget.style.background = "transparent";
                }}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden p-2 rounded-md transition-colors"
                style={{
                  color: "var(--color-text-secondary)",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
                aria-label="Toggle navigation menu"
                aria-expanded={isMobileOpen}
              >
                {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden border-t"
              style={{
                background: "var(--color-bg-secondary)",
                borderColor: "var(--color-border)",
              }}
            >
              <div className="section-container py-4 flex flex-col gap-1">
                {/* Mobile Menu Profile Header */}
                <div
                  className="flex items-center gap-3 p-2.5 mb-2 rounded-xl"
                  style={{
                    background: "var(--color-bg-card)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <div className="relative w-10 h-11 rounded-lg overflow-hidden shrink-0 border border-[var(--color-border)]">
                    <Image
                      src={profile.photoUrl}
                      alt={profile.photoAlt}
                      fill
                      className="object-cover object-top"
                      sizes="40px"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-xs truncate" style={{ color: "var(--color-text-primary)" }}>
                      {profile.name}
                    </div>
                    <div className="text-[11px] truncate" style={{ color: "var(--color-accent-light)" }}>
                      {profile.title}
                    </div>
                  </div>
                </div>

                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={resolveHref(item.href)}
                    onClick={() => setIsMobileOpen(false)}
                    className="px-4 py-2.5 rounded-md text-sm font-medium transition-colors"
                    style={{
                      color:
                        activeSection === item.href.replace("#", "")
                          ? "var(--color-accent)"
                          : "var(--color-text-secondary)",
                      background:
                        activeSection === item.href.replace("#", "")
                          ? "var(--color-accent-subtle)"
                          : "transparent",
                    }}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={profile.cvPath}
                  download
                  className="flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium mt-2"
                  style={{
                    color: "var(--color-accent)",
                    background: "var(--color-accent-subtle)",
                    border: "1px solid var(--color-accent-border)",
                  }}
                >
                  <Download size={14} />
                  Download CV
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Back to Top */}
      <AnimatePresence>
        {isScrolled && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 p-3 rounded-full shadow-lg transition-colors"
            style={{
              background: "var(--color-accent)",
              color: "white",
              border: "none",
              cursor: "pointer",
              boxShadow: "var(--shadow-accent)",
            }}
            aria-label="Scroll to top"
          >
            <ChevronUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
