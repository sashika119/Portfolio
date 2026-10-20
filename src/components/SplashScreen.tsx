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

    // Create high-tech nodes
    const NODE_COUNT = 45;
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2 + 1.2,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.025 + Math.random() * 0.025,
      });
    }

    const CONNECTION_DIST = 170;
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
            const opacity = (1 - dist / CONNECTION_DIST) * 0.28;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${accentColor.r}, ${accentColor.g}, ${accentColor.b}, ${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();

            // Data packet pulse
            if (Math.random() < 0.005) {
              const t = (Date.now() % 1600) / 1600;
              const px = a.x + (b.x - a.x) * t;
              const py = a.y + (b.y - a.y) * t;
              ctx.beginPath();
              ctx.arc(px, py, 1.8, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(96, 165, 250, 0.9)`;
              ctx.fill();
            }
          }
        }

        const pulseScale = 1 + Math.sin(a.pulse) * 0.35;
        const nodeRadius = a.radius * pulseScale;

        // Glow ring
        ctx.beginPath();
        ctx.arc(a.x, a.y, nodeRadius * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${accentColor.r}, ${accentColor.g}, ${accentColor.b}, 0.05)`;
        ctx.fill();

        // Node center
        ctx.beginPath();
        ctx.arc(a.x, a.y, nodeRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${accentColor.r}, ${accentColor.g}, ${accentColor.b}, ${0.5 + Math.sin(a.pulse) * 0.3})`;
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
      style={{ opacity: 0.65 }}
    />
  );
}

// ----- Infrastructure Domain Icons -----
const infraIcons = [
  {
    name: "Servers",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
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
    name: "Network",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    name: "Security",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    name: "Cloud",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
  },
];

// ----- High-Tech Terminal Diagnostics Line -----
function TerminalText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.slice(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
          setTimeout(() => setShowCursor(false), 800);
        }
      }, 30);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(startTimeout);
  }, [text, delay]);

  return (
    <span className="font-mono">
      {displayed}
      {showCursor && (
        <span
          className="inline-block w-[2px] h-[1.1em] ml-0.5 align-middle bg-blue-400 animate-pulse"
        />
      )}
    </span>
  );
}

// ----- Main IT Splash Screen Component -----
export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [phase, setPhase] = useState(0); // 0: init, 1: icons, 2: telemetry, 3: exit
  const [progress, setProgress] = useState(0);

  const dismiss = () => {
    setIsVisible(false);
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setIsVisible(false);
      return;
    }

    // Keydown ESC to skip
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", handleKeyDown);

    // Smooth telemetry progress bar simulation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        const step = Math.floor(Math.random() * 12) + 6;
        return Math.min(100, prev + step);
      });
    }, 90);

    // Phases
    const t1 = setTimeout(() => setPhase(1), 180);
    const t2 = setTimeout(() => setPhase(2), 550);
    const t3 = setTimeout(() => setPhase(3), 2000);
    const t4 = setTimeout(() => setIsVisible(false), 2600);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearInterval(progressInterval);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center select-none"
          style={{ background: "#040810" }}
          aria-hidden="true"
          onClick={dismiss}
        >
          {/* Grid pattern overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(59, 130, 246, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.15) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* Network Node Canvas Background */}
          <NetworkCanvas />

          {/* Vignette glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at center, transparent 35%, #040810 80%)",
            }}
          />

          {/* Central Interactive IT Console */}
          <div className="relative z-10 flex flex-col items-center px-4 max-w-sm w-full text-center">
            
            {/* Monogram with animated orbital ring */}
            <div className="relative w-32 h-32 mb-6 flex items-center justify-center">
              {/* Outer rotating dashed ring */}
              <motion.div
                className="absolute inset-0 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                style={{
                  border: "1px dashed rgba(59, 130, 246, 0.35)",
                }}
              />

              {/* Counter-rotating subtle ring */}
              <motion.div
                className="absolute inset-2 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
                style={{
                  border: "1px solid rgba(99, 102, 241, 0.15)",
                }}
              />

              {/* Four Infrastructure orbital icons */}
              {infraIcons.map((item, i) => {
                const angle = (i / infraIcons.length) * Math.PI * 2 - Math.PI / 2;
                const radius = 54;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={phase >= 1 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: i * 0.08,
                      type: "spring",
                      stiffness: 240,
                    }}
                    className="absolute flex items-center justify-center w-8 h-8 rounded-lg shadow-lg"
                    style={{
                      left: `calc(50% + ${x}px - 16px)`,
                      top: `calc(50% + ${y}px - 16px)`,
                      background: "rgba(10, 20, 40, 0.85)",
                      border: "1px solid rgba(59, 130, 246, 0.35)",
                      color: "rgba(96, 165, 250, 0.95)",
                      backdropFilter: "blur(8px)",
                    }}
                    title={item.name}
                  >
                    {item.svg}
                  </motion.div>
                );
              })}

              {/* Center SC Logo Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: "spring", stiffness: 220 }}
                className="relative z-10 flex items-center justify-center rounded-2xl w-18 h-18 p-4"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(30, 58, 138, 0.4), rgba(15, 23, 42, 0.8))",
                  border: "1.5px solid rgba(59, 130, 246, 0.45)",
                  boxShadow:
                    "0 0 35px rgba(59, 130, 246, 0.25), inset 0 0 20px rgba(59, 130, 246, 0.15)",
                }}
              >
                <span
                  className="text-2xl font-black tracking-wider"
                  style={{
                    background: "linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  SC
                </span>
              </motion.div>
            </div>

            {/* Engineer Name & Title */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={phase >= 2 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4 }}
              className="mb-5 text-center"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight">
                Sashika Chandrasekara
              </h2>
              <div className="text-sm font-mono text-blue-400 mt-1.5 flex items-center justify-center font-medium">
                <TerminalText
                  text="IT Infrastructure & Systems Engineer"
                  delay={300}
                />
              </div>
            </motion.div>

            {/* IT Diagnostics HUD & Progress */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={phase >= 2 ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="w-full space-y-2 mt-2"
            >
              {/* Progress Bar Container */}
              <div className="w-full bg-slate-900/90 rounded-full h-1.5 overflow-hidden border border-blue-500/20 p-0.5">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>

              {/* Status Line */}
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 px-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  STATUS: OPERATIONAL
                </span>
                <span className="text-blue-400 font-semibold">{progress}%</span>
              </div>
            </motion.div>

            {/* Press to continue / skip hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 1 }}
              className="text-[10px] font-mono text-slate-500 mt-6 tracking-wider uppercase cursor-pointer hover:text-slate-300 transition-colors"
            >
              Click anywhere or press ESC to skip
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
