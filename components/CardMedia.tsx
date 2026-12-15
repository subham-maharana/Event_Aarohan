"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

interface CardMediaProps {
  image?: StaticImageData | null;
  alt: string;
  sizes: string;
  orientation: "vertical" | "horizontal";
  fallbackPrimary?: string | number | null;
  fallbackSecondary?: string | null;
  centerOverlayPrimary?: string | number | null;
  centerOverlaySecondary?: string | null;
  topLeft?: ReactNode;
  topRight?: ReactNode;
}

/** Shared 16:10 card visual container with dark gradient fallback, photo scrim, and load fade-in. */
export function CardMedia({
  image,
  alt,
  sizes,
  orientation,
  fallbackPrimary,
  fallbackSecondary,
  centerOverlayPrimary,
  centerOverlaySecondary,
  topLeft,
  topRight,
}: CardMediaProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!image) return;
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [image]);

  const hasCenterOverlay =
    centerOverlayPrimary !== undefined && centerOverlayPrimary !== null;

  return (
    <div
      className={`card-media-slot card-media-slot--${orientation}${
        image ? " has-photo" : " is-gradient"
      }`}
    >
      {image ? (
        <Image
          ref={imgRef}
          src={image}
          alt={alt}
          fill
          sizes={sizes}
          className={`card-photo card-photo--fade${isLoaded ? " is-loaded" : ""}`}
          onLoad={() => setIsLoaded(true)}
        />
      ) : (
        <div className="card-media-fallback" aria-hidden="true">
          {fallbackPrimary !== undefined && fallbackPrimary !== null ? (
            <span className="card-media-fallback-main">{fallbackPrimary}</span>
          ) : null}
          {fallbackSecondary ? (
            <span className="card-media-fallback-sub">{fallbackSecondary}</span>
          ) : null}
        </div>
      )}

      {image && (topLeft || topRight || hasCenterOverlay) ? (
        <div
          className={`card-media-scrim${hasCenterOverlay ? " card-media-scrim--strong" : ""}`}
          aria-hidden="true"
        />
      ) : null}

      {hasCenterOverlay ? (
        <div className="card-media-center-overlay">
          <span className="card-media-center-main">{centerOverlayPrimary}</span>
          {centerOverlaySecondary ? (
            <span className="card-media-center-sub">{centerOverlaySecondary}</span>
          ) : null}
        </div>
      ) : null}

      {topLeft || topRight ? (
        <div className="card-media-overlay">
          <div className="card-media-corner">{topLeft}</div>
          <div className="card-media-corner">{topRight}</div>
        </div>
      ) : null}
    </div>
  );
}

export function CardLineIcon({ kind }: { kind: "pin" | "clock" | "format" | "calendar" }) {
  if (kind === "pin") {
    return (
      <svg viewBox="0 0 16 16" width="15" height="15" fill="none" className="card-row-icon" aria-hidden="true">
        <path
          d="M8 14s-4.5-3.8-4.5-7.4a4.5 4.5 0 1 1 9 0C12.5 10.2 8 14 8 14z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="8" cy="6.6" r="1.4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (kind === "clock") {
    return (
      <svg viewBox="0 0 16 16" width="15" height="15" fill="none" className="card-row-icon" aria-hidden="true">
        <circle cx="8" cy="8" r="5.6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 4.8V8l2.2 1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "calendar") {
    return (
      <svg viewBox="0 0 16 16" width="15" height="15" fill="none" className="card-row-icon" aria-hidden="true">
        <rect x="2.2" y="3.2" width="11.6" height="10.4" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2.2 6.4h11.6M5.2 2v2.2M10.8 2v2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" className="card-row-icon" aria-hidden="true">
      <path d="M2.5 5.2L8 2.5l5.5 2.7L8 8 2.5 5.2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M2.5 8.5L8 11.2l5.5-2.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.5 11.5L8 14l5.5-2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
