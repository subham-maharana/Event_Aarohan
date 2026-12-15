"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { GymItem } from "@/data/listings";
import type { CardLayoutMode } from "./SessionCard";

interface GymCardProps {
  gym: GymItem;
  layout: CardLayoutMode;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function GymCard({ gym, layout, isSelected, onSelect }: GymCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!gym.image) return;
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setImageLoaded(true);
    }
  }, [gym.image]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(gym.id);
    }
  };

  return (
    <article
      className={`ds-card ds-gym-card ds-gym-card--overlay ds-gym-card--overlay-${layout}${
        isSelected ? " is-selected" : ""
      }`}
      data-listing-id={gym.id}
      tabIndex={0}
      aria-selected={isSelected}
      onClick={() => onSelect(gym.id)}
      onKeyDown={handleKeyDown}
    >
      {gym.image ? (
        <Image
          ref={imgRef}
          src={gym.image}
          alt={gym.imageAlt || gym.name}
          fill
          sizes={
            layout === "horizontal"
              ? "(max-width: 640px) 100vw, 560px"
              : "(max-width: 640px) 100vw, (max-width: 1180px) 50vw, 350px"
          }
          className={`ds-gym-bg-photo${imageLoaded ? " is-loaded" : ""}`}
          onLoad={() => setImageLoaded(true)}
        />
      ) : null}

      <div className="ds-gym-bg-scrim" aria-hidden="true" />

      <div className="ds-gym-overlay-top">
        {gym.area ? (
          <span className="ds-gym-area-pill">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" aria-hidden="true">
              <path
                d="M12 2C7.58 2 4 5.58 4 10c0 5.66 8 12 8 12s8-6.34 8-12c0-4.42-3.58-8-8-8z"
                fill="#D0342C"
              />
              <circle cx="12" cy="10" r="3" fill="#FFFFFF" />
            </svg>
            <span>{gym.area}</span>
          </span>
        ) : (
          <span />
        )}
        <span className="ds-gym-initials-pill" aria-hidden="true">
          {gym.initials}
        </span>
      </div>

      <div className="ds-gym-overlay-body">
        <div className="ds-gym-overlay-copy">
          <h3 className="ds-card-title ds-gym-title--light">
            <Link
              href={`/gyms/${gym.id}`}
              className="ds-card-title-link"
              onClick={(event) => event.stopPropagation()}
            >
              {gym.name}
            </Link>
          </h3>

          {gym.offer ? (
            <p className="ds-card-sub ds-card-sub--light ds-card-sub--clamp">{gym.offer}</p>
          ) : null}

          {gym.lastSim ? (
            <div className="ds-card-last-sim ds-card-last-sim--light">
              Last sim · {gym.lastSim}
            </div>
          ) : null}
        </div>

        <div className="ds-gym-overlay-footer">
          <Link
            className="ds-gym-btn-ghost ds-card-details-cta"
            href={`/gyms/${gym.id}`}
            onClick={(event) => event.stopPropagation()}
          >
            Details
          </Link>
          <a
            className="btn-inverse ds-card-cta"
            href={gym.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            {gym.ctaLabel} →
          </a>
        </div>
      </div>
    </article>
  );
}
