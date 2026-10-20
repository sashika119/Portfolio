"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ----- Dynamic High-Tech Cyber Network Canvas -----
function NetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const nodes: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      pulse: number;
      pulseSpeed: number;
    }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const NODE_COUNT = 36;
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.5 + 1.2,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.02,
      });
    }

    const CONNECTION_DIST = 140;
    const accentColor = { r: 59, g: 130, b: 246 };

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        a.pulse += a.pulseSpeed;

        if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
        if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DIST) {
            const opacity = (1 - dist / CONNECTION_DIST) * 0.22;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${accentColor.r}, ${accentColor.g}, ${accentColor.b}, ${opacity})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        const pulseScale = 1 + Math.sin(a.pulse) * 0.25;
        const nodeRadius = a.radius * pulseScale;

        ctx.beginPath();
        ctx.arc(a.x, a.y, nodeRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${accentColor.r}, ${accentColor.g}, ${accentColor.b}, ${0.5 + Math.sin(a.pulse) * 0.25})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.55 }}
    />
  );
}

// ----- Infrastructure Domain Icons -----
const infraIcons = [
  {
    name: "Servers",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
        <rect x="2" y="2" width="20" height="8" rx="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" />
        <circle cx="6" cy="6" r="1" fill="currentColor" />
        <circle cx="6" cy="18" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Network",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    name: "Security",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    name: "Cloud",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
  },
];

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  const dismiss = () => {
    setIsVisible(false);
  };

  useEffect(() => {
    setMounted(true);

    if (typeof window === "undefined") return;

    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setIsVisible(false);
      return;
    }

    // Keydown (Esc, Space, Enter, or any key) or click dismisses immediately
    const handleKeyDown = () => dismiss();
    window.addEventListener("keydown", handleKeyDown);

    // Smooth auto-dismiss timer (1.8s gives the visitor time to enjoy the animation while remaining snappy)
    const timer = setTimeout(() => {
      dismiss();
    }, 1800);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(timer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          key="portfolio-splash-screen"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: "-100%",
            opacity: 0.9,
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center select-none cursor-pointer overflow-hidden"
          style={{ background: "#050914" }}
          aria-hidden="true"
          onClick={dismiss}
        >
          {/* Subtle network mesh background */}
          <NetworkCanvas />

          {/* Vignette glow overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at center, transparent 35%, #050914 85%)",
            }}
          />

          {/* Skip Button Top Right */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="absolute top-6 right-6 z-20"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                dismiss();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono font-medium text-slate-400 bg-slate-900/60 border border-slate-700/60 hover:text-white hover:border-blue-400/60 hover:bg-slate-800/80 transition-all backdrop-blur-md"
              aria-label="Skip splash screen"
            >
              <span>Skip</span>
              <span className="text-slate-500 text-[10px]">✕</span>
            </button>
          </motion.div>

          {/* Central Console */}
          <motion.div
            exit={{ opacity: 0, y: -30, transition: { duration: 0.3 } }}
            className="relative z-10 flex flex-col items-center px-4 max-w-sm w-full text-center"
          >
            {/* The Signature <SC/> Badge with Glowing Halo and Orbital Icons */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative mb-6 flex items-center justify-center"
            >
              {/* Pulsing neon halo glow behind the card (Signature older splash element) */}
              <div
                className="absolute w-40 h-40 blur-3xl rounded-full pointer-events-none animate-pulse"
                style={{
                  background:
                    "radial-gradient(circle, rgba(59, 130, 246, 0.45) 0%, rgba(99, 102, 241, 0.2) 60%, transparent 80%)",
                }}
              />

              {/* Rotating orbital dotted cyber ring */}
              <motion.div
                className="absolute w-36 h-36 rounded-full pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                style={{
                  border: "1px dashed rgba(59, 130, 246, 0.35)",
                }}
              />

              {/* 4 Infrastructure Icons stationed around the badge */}
              {infraIcons.map((item, i) => {
                const angle = (i / infraIcons.length) * Math.PI * 2 - Math.PI / 2;
                const radius = 66;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <div
                    key={item.name}
                    className="absolute flex items-center justify-center w-6 h-6 rounded-md shadow-sm"
                    style={{
                      left: `calc(50% + ${x}px - 12px)`,
                      top: `calc(50% + ${y}px - 12px)`,
                      background: "rgba(10, 18, 38, 0.95)",
                      border: "1px solid rgba(59, 130, 246, 0.35)",
                      color: "rgba(96, 165, 250, 0.95)",
                    }}
                    title={item.name}
                  >
                    {item.svg}
                  </div>
                );
              })}

              {/* The Beloved <SC/> Monogram Badge (from older design, modernized with glassmorphism) */}
              <div
                className="relative z-10 flex items-center justify-center rounded-2xl w-24 h-24 backdrop-blur-md transition-transform hover:scale-105"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(15, 23, 42, 0.92) 0%, rgba(30, 58, 138, 0.4) 100%)",
                  border: "2px solid rgba(59, 130, 246, 0.55)",
                  boxShadow:
                    "0 12px 35px -8px rgba(59, 130, 246, 0.55), inset 0 0 18px rgba(59, 130, 246, 0.2)",
                }}
              >
                <span
                  className="text-3xl sm:text-4xl font-black tracking-tight"
                  style={{
                    background:
                      "linear-gradient(135deg, #60a5fa 0%, #38bdf8 50%, #818cf8 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: "drop-shadow(0 2px 10px rgba(59, 130, 246, 0.5))",
                  }}
                >
                  &lt;SC/&gt;
                </span>
              </div>
            </motion.div>

            {/* Engineer Name & Title */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="mb-5 text-center"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Sashika Chandrasekara
              </h2>
              <div className="text-xs sm:text-sm font-mono text-blue-400 mt-1.5 font-medium flex items-center justify-center gap-1.5">
                <span className="text-blue-500 font-bold">&gt;</span>
                <span>IT Infrastructure &amp; Systems Engineer</span>
              </div>
            </motion.div>

            {/* The Signature Gliding Laser Beam Loader (from older splash design) */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="flex flex-col items-center gap-2 mb-3"
            >
              {/* Laser track */}
              <div
                className="h-1.5 w-44 rounded-full overflow-hidden relative"
                style={{
                  background: "rgba(30, 41, 59, 0.9)",
                  border: "1px solid rgba(59, 130, 246, 0.3)",
                  boxShadow: "inset 0 0 6px rgba(0, 0, 0, 0.5)",
                }}
              >
                {/* Gliding laser beam */}
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{
                    repeat: Infinity,
                    duration: 1,
                    ease: "easeInOut",
                  }}
                  className="h-full w-full rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(59, 130, 246, 0.8) 40%, #38bdf8 70%, #60a5fa 90%, transparent 100%)",
                    boxShadow: "0 0 12px #38bdf8",
                  }}
                />
              </div>

              {/* Status text */}
              <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 mt-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="uppercase tracking-widest text-[10px] text-slate-300 font-medium">
                  Initializing Infrastructure
                </span>
              </div>
            </motion.div>

            {/* Hint to enter */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="text-[10px] font-mono text-slate-500 mt-2 tracking-wider uppercase hover:text-slate-300 transition-colors"
            >
              Click anywhere or press any key to enter
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
