"use client";

import { useEffect, useRef, useState } from "react";

interface HeroVideoProps {
  src?: string;
  poster?: string;
}

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: IdleRequestCallback,
    options?: IdleRequestOptions
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

type NetworkNavigator = Navigator & {
  connection?: {
    saveData?: boolean;
  };
};

export default function HeroVideo({
  src = "/images/home/aurora-hero-press.mp4.mp4",
  poster = "/images/home/01-offset-printing-1200w.webp",
}: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);

  const posterBaseMatch = poster.match(/^(.*)-(?:480|960|1200)w\.webp$/);
  const posterSrcSet = posterBaseMatch
    ? `${posterBaseMatch[1]}-480w.webp 480w, ${posterBaseMatch[1]}-960w.webp 960w, ${posterBaseMatch[1]}-1200w.webp 1200w`
    : undefined;

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isDesktop =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(min-width: 768px)").matches;
    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = Boolean((navigator as NetworkNavigator).connection?.saveData);

    if (!isDesktop || prefersReducedMotion || saveData) return;

    const idleWindow = window as IdleWindow;
    if (typeof idleWindow.requestIdleCallback === "function") {
      const idleId = idleWindow.requestIdleCallback(
        () => {
          setShouldLoadVideo(true);
        },
        { timeout: 1500 }
      );
      return () => {
        idleWindow.cancelIdleCallback?.(idleId);
      };
    }

    const timerId = window.setTimeout(() => {
      setShouldLoadVideo(true);
    }, 200);

    return () => {
      window.clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    if (!shouldLoadVideo) return;

    const video = videoRef.current;
    if (!video) return;

    if (video.readyState >= 3) {
      setIsVideoReady(true);
    }

    const mql =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    let inView = true;

    const syncPlayback = () => {
      if (mql?.matches || !inView) video.pause();
      else video.play().catch(() => {});
    };

    syncPlayback();

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              if (!entry) return;
              inView = entry.isIntersecting;
              syncPlayback();
            },
            { threshold: 0.05 }
          )
        : null;

    observer?.observe(video);
    mql?.addEventListener("change", syncPlayback);

    return () => {
      observer?.disconnect();
      mql?.removeEventListener("change", syncPlayback);
    };
  }, [shouldLoadVideo]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        srcSet={posterSrcSet}
        sizes="100vw"
        alt="Komori sheetfed offset printing press operating at Aurora Fine Arts in Guwahati"
        width={1200}
        height={675}
        loading="eager"
        fetchPriority="high"
        decoding="sync"
        className="block h-full w-full object-cover object-center"
      />
      {shouldLoadVideo && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          aria-hidden="true"
          onCanPlay={() => setIsVideoReady(true)}
          className={`absolute inset-0 block h-full w-full object-cover object-center transition-opacity duration-500 ${
            isVideoReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
