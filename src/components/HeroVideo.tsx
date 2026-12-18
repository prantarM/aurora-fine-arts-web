"use client";

import { useEffect, useRef } from "react";

interface HeroVideoProps {
  src?: string;
  poster?: string;
}

export default function HeroVideo({
  src = "/images/home/aurora-hero-press.mp4.mp4",
  poster = "/images/home/01-offset-printing-1200w.webp",
}: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const mql = typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
    let inView = true;

    const syncPlayback = () => {
      if (mql?.matches || !inView) video.pause();
      else video.play().catch(() => {});
    };

    syncPlayback();

    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          if (!entry) return;
          inView = entry.isIntersecting;
          syncPlayback();
        }, { threshold: 0.05 })
      : null;

    observer?.observe(video);
    mql?.addEventListener("change", syncPlayback);

    return () => {
      observer?.disconnect();
      mql?.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      aria-hidden="true"
      className="block h-full w-full object-cover object-center"
    />
  );
}
