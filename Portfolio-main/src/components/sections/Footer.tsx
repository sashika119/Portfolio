"use client";

import { profile, navigation } from "@/data/profile";

export default function Footer() {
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
            <div className="text-xl font-bold mb-2" style={{ color: "var(--color-text-primary)" }}>
              {profile.firstName}{" "}
              <span style={{ color: "var(--color-accent)" }}>{profile.lastName}</span>
            </div>
            <div className="text-sm" style={{ color: "var(--color-text-muted)" }}>
              {profile.title}
            </div>
          </div>
          
          <div className="flex flex-wrap md:justify-end gap-4 md:gap-6">
            {navigation.map((item) => (
              <a 
                key={item.href}
                href={item.href}
                className="text-sm transition-colors"
                style={{ color: "var(--color-text-muted)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--color-text-secondary)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--color-text-muted)";
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs" style={{ color: "var(--color-text-muted)" }}>
          <div>
            &copy; {currentYear} {profile.name}. All rights reserved.
          </div>
          <div>
            Designed for Enterprise IT Professionals
          </div>
        </div>
      </div>
    </footer>
  );
}
