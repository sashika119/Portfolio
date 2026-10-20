"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [hoverType, setHoverType] = useState<"link" | "button" | "card" | "text" | null>(null);
  const [isFinePointer, setIsFinePointer] = useState(false);

  // Raw mouse coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for outer trailing ring
  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Only enable on desktop with fine pointer (mouse / trackpad)
    if (typeof window === "undefined") return;
    const fineQuery = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!fineQuery.matches || reducedMotion.matches) {
      return;
    }
    setIsFinePointer(true);

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    // Track hovered elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const clickable = target.closest("a, button, [role='button'], input, textarea, select, .interactive-card, .btn-primary, .btn-secondary, [data-cursor]");
      if (clickable) {
        setIsHovered(true);
        if (target.closest("a")) setHoverType("link");
        else if (target.closest("button, .btn-primary, .btn-secondary")) setHoverType("button");
        else if (target.closest(".interactive-card, [data-cursor='card']")) setHoverType("card");
        else setHoverType("link");
      } else {
        setIsHovered(false);
        setHoverType(null);
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isFinePointer) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      aria-hidden="true"
    >
      {/* Outer fluid trailing ring with cyber crosshair accents */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none flex items-center justify-center"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          width: isHovered ? (hoverType === "card" ? 64 : 48) : isClicked ? 24 : 32,
          height: isHovered ? (hoverType === "card" ? 64 : 48) : isClicked ? 24 : 32,
          scale: isClicked ? 0.9 : 1,
        }}
        transition={{ type: "spring", stiffness: 450, damping: 30 }}
      >
        <div
          className="w-full h-full rounded-full transition-all duration-200 relative flex items-center justify-center"
          style={{
            border: isHovered
              ? "1.5px solid rgba(59, 130, 246, 0.75)"
              : "1px solid rgba(59, 130, 246, 0.4)",
            background: isHovered
              ? "radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(59, 130, 246, 0.03) 70%, transparent 100%)"
              : "rgba(59, 130, 246, 0.04)",
            boxShadow: isHovered
              ? "0 0 16px rgba(59, 130, 246, 0.35), inset 0 0 10px rgba(59, 130, 246, 0.15)"
              : "0 0 8px rgba(59, 130, 246, 0.15)",
          }}
        >
          {/* Cyber crosshair corners when hovering */}
          {isHovered && (
            <>
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-0.5 bg-blue-400 rounded-full" />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-0.5 bg-blue-400 rounded-full" />
              <span className="absolute top-1/2 -left-1 -translate-y-1/2 h-1 w-0.5 bg-blue-400 rounded-full" />
              <span className="absolute top-1/2 -right-1 -translate-y-1/2 h-1 w-0.5 bg-blue-400 rounded-full" />
            </>
          )}
        </div>
      </motion.div>

      {/* Inner precise cursor dot (tracks cursor position without lag) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none rounded-full"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          width: isHovered ? 8 : isClicked ? 12 : 5,
          height: isHovered ? 8 : isClicked ? 12 : 5,
          backgroundColor: isHovered ? "#60a5fa" : "#3b82f6",
        }}
        transition={{ type: "spring", stiffness: 600, damping: 35 }}
      >
        {/* Subtle center point glow */}
        <div
          className="absolute inset-0 rounded-full -z-10"
          style={{
            boxShadow: "0 0 8px 2px rgba(59, 130, 246, 0.6)",
          }}
        />
      </motion.div>
    </div>
  );
}
