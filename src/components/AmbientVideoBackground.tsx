"use client";

import { useEffect, useRef, useState } from "react";

export default function AmbientVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPlayback = async () => {
      if (motionQuery.matches) {
        video.pause();
        return;
      }

      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;

      try {
        await video.play();
      } catch {
        // Mobile browsers may delay autoplay; the dark background remains visible.
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void syncPlayback();
      } else {
        video.pause();
      }
    };

    void syncPlayback();
    motionQuery.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pointerdown", syncPlayback, { passive: true });

    return () => {
      motionQuery.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pointerdown", syncPlayback);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div className="floating-video-ambient" />

      <div className="floating-video-frame absolute inset-2.5 sm:inset-4 md:inset-6 lg:inset-8 xl:inset-10 rounded-2xl sm:rounded-3xl overflow-hidden">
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

        <div className="floating-video-scrim absolute inset-0" />
        <div className="floating-video-vignette absolute inset-0" />
      </div>
    </div>
  );
}
