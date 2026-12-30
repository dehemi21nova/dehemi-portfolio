"use client";

import Image from "next/image";
import { useState } from "react";

interface ProjectImageViewerProps {
  src: string;
  alt: string;
  className?: string;
}

export function ProjectImageViewer({
  src,
  alt,
  className = "",
}: ProjectImageViewerProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imageSrc = src.trim();
  const unavailable = !imageSrc || failedSrc === imageSrc;

  return (
    <div
      className={`relative aspect-video overflow-hidden rounded-xl bg-[var(--site-bg)] ${className}`}
    >
      {!unavailable ? (
        <Image
          src={imageSrc}
          alt={alt}
          fill
          sizes="(min-width: 1440px) 450px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain"
          onError={() => setFailedSrc(imageSrc)}
        />
      ) : (
        <div
          role="img"
          aria-label={`${alt} unavailable`}
          className="flex h-full items-center justify-center px-6 text-center text-sm text-muted"
        >
          Project screenshot unavailable
        </div>
      )}
    </div>
  );
}
