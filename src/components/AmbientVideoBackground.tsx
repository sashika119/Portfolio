"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const MOBILE_QUERY = "(max-width: 767px)";

function subscribeMobile(callback: () => void) {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getMobileSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export default function AmbientVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getServerSnapshot
  );

  const videoSrc = isMobile
    ? "/videos/it-support-hero-mobile.mp4"
    : "/videos/it-support-hero.mp4";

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
  }, [videoSrc]);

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
            key={videoSrc}
            ref={videoRef}
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            className={`floating-video-media absolute inset-0 w-full h-full object-cover ${
              isMobile ? "object-center" : "object-[65%_center] lg:object-center"
            }`}
          />
        )}

        <div className="floating-video-scrim absolute inset-0" />
        <div className="floating-video-vignette absolute inset-0" />
      </div>
    </div>
  );
}
