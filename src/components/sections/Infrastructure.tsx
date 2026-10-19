"use client";

import { motion } from "framer-motion";
import { Server, Globe, Users, Activity, Network, Laptop, ChevronDown, RefreshCw } from "lucide-react";

export default function Infrastructure() {
  return (
    <section id="infrastructure" className="py-20 lg:py-32" style={{ background: "var(--color-bg-primary)" }}>
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="section-heading">Infrastructure Project Showcase</h2>
          <h3 className="section-title">Campus-Wide Fiber Network</h3>
          <p className="section-description mx-auto">
            Designed and configured a campus-wide Fiber Network Project with a secondary backup fiber connection and failover strategy to improve business continuity.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div
            className="p-8 lg:p-12 rounded-3xl relative overflow-hidden"
            style={{
              background: "var(--color-bg-card)",
              border: "1px solid var(--color-border)",
            }}
          >
            {/* Background grid */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)`,
                backgroundSize: "24px 24px",
              }}
            />

            <div className="relative z-10 flex flex-col items-center">
              <span
                className="text-xs font-bold tracking-widest uppercase mb-8"
                style={{ color: "var(--color-text-muted)" }}
              >
                Conceptual Infrastructure Representation
              </span>

              {/* Internet */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-center mb-8"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-2"
                  style={{
                    background: "var(--color-accent-subtle)",
                    color: "var(--color-accent)",
                    border: "1px solid var(--color-accent-border)",
                    boxShadow: "0 0 15px var(--color-accent-subtle)",
                  }}
                >
                  <Globe size={28} />
                </div>
                <span className="font-semibold text-sm" style={{ color: "var(--color-text-primary)" }}>Internet</span>
              </motion.div>

              {/* Connections (Primary & Secondary) */}
              <div className="flex w-full max-w-md justify-between items-center px-8 relative mb-8">
                {/* Horizontal connection line */}
                <div
                  className="absolute top-1/2 left-[10%] right-[10%] h-px -translate-y-1/2"
                  style={{ background: "var(--color-border-strong)" }}
                />
                
                {/* Primary */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col items-center px-4 py-3 rounded-lg z-10"
                  style={{
                    background: "var(--color-bg-elevated)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <Activity size={20} className="mb-1" style={{ color: "var(--color-success)" }} />
                  <span className="text-xs font-medium" style={{ color: "var(--color-success)" }}>Primary Fiber</span>
                </motion.div>

                {/* Failover indicator */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="z-10 rounded-full p-1"
                  style={{
                    background: "var(--color-bg-primary)",
                    border: "1px solid var(--color-border)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  <RefreshCw size={16} />
                </motion.div>

                {/* Secondary */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-col items-center px-4 py-3 rounded-lg z-10"
                  style={{
                    background: "var(--color-bg-elevated)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <Network size={20} className="mb-1" style={{ color: "var(--color-accent-light)" }} />
                  <span className="text-xs font-medium" style={{ color: "var(--color-accent-light)" }}>Secondary Fiber</span>
                  <span className="text-[10px]" style={{ color: "var(--color-text-muted)" }}>(Failover)</span>
                </motion.div>
              </div>

              <div className="flex flex-col items-center mb-8" style={{ color: "var(--color-text-muted)" }}>
                <ChevronDown size={24} />
              </div>

              {/* Core Network */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="w-full max-w-lg rounded-xl p-6 text-center mb-8 relative"
                style={{
                  background: "var(--color-bg-elevated)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <div className="flex justify-center mb-3">
                  <Server size={32} style={{ color: "var(--color-accent-light)" }} />
                </div>
                <h4 className="font-bold text-lg mb-1" style={{ color: "var(--color-text-primary)" }}>Core Network</h4>
                <p className="text-sm" style={{ color: "var(--color-text-tertiary)" }}>Routing & Switching Infrastructure</p>
                
                {/* Connecting lines downward */}
                <div className="absolute -bottom-8 left-1/4 w-px h-8" style={{ background: "var(--color-border-strong)" }} />
                <div className="absolute -bottom-8 left-1/2 w-px h-8" style={{ background: "var(--color-border-strong)" }} />
                <div className="absolute -bottom-8 left-3/4 w-px h-8" style={{ background: "var(--color-border-strong)" }} />
                <div className="absolute -bottom-8 left-1/4 right-1/4 h-px" style={{ background: "var(--color-border-strong)" }} />
              </motion.div>

              {/* End Users / Infrastructure */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl mt-8">
                {[
                  { icon: Users, label: "Users & Staff", desc: "250+ End Users" },
                  { icon: Laptop, label: "Computer Labs", desc: "Multiple Labs" },
                  { icon: Server, label: "Campus Services", desc: "AD, ERP, Virtualization" },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="rounded-lg p-4 text-center flex flex-col items-center"
                    style={{
                      background: "var(--color-bg-tertiary)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <item.icon size={20} className="mb-2" style={{ color: "var(--color-text-tertiary)" }} />
                    <span className="font-medium text-sm mb-1" style={{ color: "var(--color-text-secondary)" }}>{item.label}</span>
                    <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>{item.desc}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
