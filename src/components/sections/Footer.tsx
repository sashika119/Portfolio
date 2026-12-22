"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LinkedinIcon, GithubIcon } from "@/components/icons";
import { profile, navigation } from "@/data/profile";

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const resolveHref = (href: string) => (isHome ? href : `/${href}`);
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="py-12"
      style={{
        background: "var(--color-bg-secondary)",
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <div className="section-container">
        <div
          className="grid md:grid-cols-2 gap-8 items-center mb-8 pb-8"
          style={{ borderBottom: "1px solid var(--color-border)" }}
        >
          <div>
            <div
              className="text-xl font-bold mb-1"
              style={{ color: "var(--color-text-primary)" }}
            >
              {profile.firstName}{" "}
              <span style={{ color: "var(--color-accent)" }}>
                {profile.lastName}
              </span>
            </div>
            <div
              className="text-sm mb-4"
              style={{ color: "var(--color-text-muted)" }}
            >
              {profile.title} &bull; {profile.alternateName} &bull; {profile.location}
            </div>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg transition-all"
                style={{
                  color: "var(--color-text-muted)",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--color-accent)";
                  e.currentTarget.style.background =
                    "var(--color-accent-subtle)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--color-text-muted)";
                  e.currentTarget.style.background = "transparent";
                }}
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg transition-all"
                style={{
                  color: "var(--color-text-muted)",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--color-accent)";
                  e.currentTarget.style.background =
                    "var(--color-accent-subtle)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--color-text-muted)";
                  e.currentTarget.style.background = "transparent";
                }}
                aria-label="GitHub"
              >
                <GithubIcon size={18} />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap md:justify-end items-center gap-4 md:gap-6">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={resolveHref(item.href)}
                className="text-sm transition-colors hover:text-blue-400"
                style={{ color: "var(--color-text-muted)" }}
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/about-sashika-chandrasekara"
              className="text-sm transition-colors hover:text-blue-400"
              style={{ color: "var(--color-text-muted)" }}
            >
              Profile
            </Link>
            <Link
              href="/llms.txt"
              className="text-sm transition-colors hover:text-blue-400"
              style={{ color: "var(--color-text-muted)" }}
            >
              llms.txt
            </Link>
            {/* Back to top button */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="ml-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{
                background: "var(--color-bg-tertiary)",
                border: "1px solid var(--color-border)",
                color: "var(--color-text-secondary)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--color-accent-border)";
                e.currentTarget.style.color = "var(--color-accent-light)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--color-border)";
                e.currentTarget.style.color = "var(--color-text-secondary)";
              }}
              aria-label="Back to top"
            >
              <span>Top</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5"
              >
                <path d="M18 15l-6-6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        <div
          className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs"
          style={{ color: "var(--color-text-muted)" }}
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
            <span>IT Infrastructure &bull; Systems Operations</span>
            <span className="mx-1 text-slate-600">|</span>
            <span>&copy; {currentYear} {profile.name}</span>
          </div>
          <div>IT Infrastructure &amp; Systems Professional</div>
        </div>
      </div>
    </footer>
  );
}
