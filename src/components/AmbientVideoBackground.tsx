"use client";

import { useEffect, useRef, useState } from "react";

export default function AmbientVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (motionQuery.matches) {
        video.pause();
      } else {
        video.play().catch(() => {
          // Autoplay may be blocked by browser power-saving policies; fallback grid remains visible.
        });
      }
    };

    syncPlayback();
    motionQuery.addEventListener("change", syncPlayback);
    return () => {
      motionQuery.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle ambient depth backdrop behind the floating video frame */}
      <div className="floating-video-ambient" />

      {/* Responsive floating cinematic video container */}
      <div className="floating-video-frame absolute inset-2.5 sm:inset-4 md:inset-6 lg:inset-8 xl:inset-10 rounded-2xl sm:rounded-3xl overflow-hidden">
        {/* Fallback dot grid when video is unavailable or loading */}
        <div className="absolute inset-0 hero-bg-grid" />

        {!videoFailed && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            className="floating-video-media absolute inset-0 w-full h-full object-cover object-[70%_center] sm:object-[65%_center] lg:object-center"
          >
            <source src="/videos/it-support-hero.mp4" type="video/mp4" />
          </video>
        )}

        {/* Directional readability scrim + soft edge vignette */}
        <div className="floating-video-scrim absolute inset-0" />
        <div className="floating-video-vignette absolute inset-0" />
      </div>
    </div>
  );
}
