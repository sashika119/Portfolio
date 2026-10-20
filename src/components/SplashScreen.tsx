"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ----- Network Node Canvas Animation -----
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
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 1.8 + 1.2,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.02,
      });
    }

    const CONNECTION_DIST = 160;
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
            const opacity = (1 - dist / CONNECTION_DIST) * 0.25;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${accentColor.r}, ${accentColor.g}, ${accentColor.b}, ${opacity})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        const pulseScale = 1 + Math.sin(a.pulse) * 0.3;
        const nodeRadius = a.radius * pulseScale;

        ctx.beginPath();
        ctx.arc(a.x, a.y, nodeRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${accentColor.r}, ${accentColor.g}, ${accentColor.b}, 0.6)`;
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
      style={{ opacity: 0.6 }}
    />
  );
}

// ----- Infrastructure Domain Icons -----
const infraIcons = [
  {
    name: "Servers",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="2" y="2" width="20" height="8" rx="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" />
        <circle cx="6" cy="6" r="1" fill="currentColor" />
        <circle cx="6" cy="18" r="1" fill="currentColor" />
        <line x1="10" y1="6" x2="18" y2="6" />
        <line x1="10" y1="18" x2="18" y2="18" />
      </svg>
    ),
  },
  {
    name: "Networking",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    name: "Security",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    name: "Cloud",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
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
    if (typeof window !== "undefined") {
      try {
        sessionStorage.setItem("portfolio_splash_viewed", "true");
      } catch (_) {}
    }
  };

  useEffect(() => {
    setMounted(true);

    if (typeof window === "undefined") return;

    // Check reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setIsVisible(false);
      return;
    }

    // Check if already viewed in this browser session
    try {
      if (sessionStorage.getItem("portfolio_splash_viewed") === "true") {
        setIsVisible(false);
        return;
      }
    } catch (_) {}

    // Keyboard ESC to skip immediately
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", handleKeyDown);

    // Fast, comfortable duration (1.4s auto-exit)
    const timer = setTimeout(() => {
      dismiss();
    }, 1400);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(timer);
    };
  }, []);

  if (!mounted || !isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center select-none"
          style={{ background: "#040810" }}
          aria-hidden="true"
          onClick={dismiss}
        >
          {/* Subtle network mesh background */}
          <NetworkCanvas />

          {/* Vignette overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at center, transparent 30%, #040810 80%)",
            }}
          />

          {/* Center Console */}
          <div className="relative z-10 flex flex-col items-center px-4 max-w-sm w-full text-center">
            {/* Monogram emblem with rotating ring */}
            <div className="relative w-28 h-28 mb-5 flex items-center justify-center">
              <motion.div
                className="absolute inset-0 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                style={{
                  border: "1px dashed rgba(59, 130, 246, 0.35)",
                }}
              />

              {/* 4 Domain Icons */}
              {infraIcons.map((item, i) => {
                const angle = (i / infraIcons.length) * Math.PI * 2 - Math.PI / 2;
                const radius = 48;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <div
                    key={item.name}
                    className="absolute flex items-center justify-center w-7 h-7 rounded-lg shadow-sm"
                    style={{
                      left: `calc(50% + ${x}px - 14px)`,
                      top: `calc(50% + ${y}px - 14px)`,
                      background: "rgba(10, 20, 40, 0.9)",
                      border: "1px solid rgba(59, 130, 246, 0.3)",
                      color: "rgba(96, 165, 250, 0.95)",
                    }}
                    title={item.name}
                  >
                    {item.svg}
                  </div>
                );
              })}

              {/* Center SC Monogram */}
              <div
                className="relative z-10 flex items-center justify-center rounded-2xl w-16 h-16"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(30, 58, 138, 0.5), rgba(15, 23, 42, 0.9))",
                  border: "1.5px solid rgba(59, 130, 246, 0.45)",
                  boxShadow: "0 0 25px rgba(59, 130, 246, 0.2)",
                }}
              >
                <span
                  className="text-xl font-black tracking-wider"
                  style={{
                    background: "linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  SC
                </span>
              </div>
            </div>

            {/* Engineer Identity */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="mb-4 text-center"
            >
              <h2 className="text-xl font-bold text-slate-100 tracking-tight">
                Sashika Chandrasekara
              </h2>
              <div className="text-xs font-mono text-blue-400 mt-1 font-medium">
                IT Infrastructure &amp; Systems Professional
              </div>
            </motion.div>

            {/* Real System Readiness Indicator (Never fake 0% progress) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-blue-500/20 text-xs font-mono text-slate-300"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Systems Ready</span>
            </motion.div>

            {/* Hint */}
            <p className="text-[10px] font-mono text-slate-500 mt-4 tracking-wider uppercase cursor-pointer hover:text-slate-300 transition-colors">
              Click anywhere or press ESC to enter
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
