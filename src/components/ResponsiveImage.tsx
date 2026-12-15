/* eslint-disable @next/next/no-img-element */
import React from "react";

export interface ResponsiveImageProps {
  basePath: string;
  has1200?: boolean;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

export default function ResponsiveImage({
  basePath,
  has1200 = false,
  alt,
  sizes,
  className = "",
  priority = false,
  width = 960,
  height = 717,
}: ResponsiveImageProps) {
  const cleanBase = basePath.replace(/-(?:480|960|1200)w\.webp$/, "");
  const srcSet = has1200
    ? `${cleanBase}-480w.webp 480w, ${cleanBase}-960w.webp 960w, ${cleanBase}-1200w.webp 1200w`
    : `${cleanBase}-480w.webp 480w, ${cleanBase}-960w.webp 960w`;

  return (
    <img
      src={`${cleanBase}-960w.webp`}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding={priority ? "sync" : "async"}
      className={className}
    />
  );
}
