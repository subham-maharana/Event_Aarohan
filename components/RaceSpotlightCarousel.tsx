"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { RaceItem } from "@/data/listings";

interface RaceSpotlightCarouselProps {
  races: readonly RaceItem[];
  onSelectRace?: (id: string) => void;
}

function computeDaysToDate(isoDate: string): number {
  const targetMs = new Date(isoDate).getTime();
  return Math.max(0, Math.ceil((targetMs - Date.now()) / 86400000));
}

export function RaceSpotlightCarousel({ races, onSelectRace }: RaceSpotlightCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  const safeIndex = activeIndex < races.length ? activeIndex : 0;
  const activeRace = races[safeIndex];

  useEffect(() => {
    setActiveIndex(0);
  }, [races.length]);

  useEffect(() => {
    if (!activeRace?.targetDateIso) {
      setDaysLeft(null);
      return;
    }
    const refresh = () => setDaysLeft(computeDaysToDate(activeRace.targetDateIso!));
    refresh();
    const timer = window.setInterval(refresh, 60 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, [activeRace?.targetDateIso]);

  if (!activeRace) return null;

  const hasMultiple = races.length > 1;
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + races.length) % races.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % races.length);

  const eyebrowParts = [activeRace.venue, activeRace.dates].filter(Boolean);
  const countdownText =
    activeRace.targetDateIso && daysLeft !== null ? `${daysLeft} days to go` : null;
  const summaryLine = [countdownText, activeRace.dates, activeRace.venue].filter(Boolean).join(" · ");

  return (
    <div className="race-banner-stage">
      <div className="race-banner-frame">
        <article
          className="race-banner-card"
          data-listing-id={activeRace.id}
          onClick={() => onSelectRace?.(activeRace.id)}
        >
          <div className="race-banner-bg" aria-hidden="true">
            {activeRace.image ? (
              <Image
                src={activeRace.image}
                alt={activeRace.imageAlt || activeRace.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1440px) 92vw, 1416px"
                className="race-banner-photo"
              />
            ) : null}
            <div className="race-banner-scrim" />
          </div>

          <div className="race-banner-content">
            {eyebrowParts.length > 0 ? (
              <div className="race-banner-eyebrow">{eyebrowParts.join(" · ")}</div>
            ) : null}

            <h3 className="race-banner-title">{activeRace.name}</h3>

            {summaryLine ? <p className="race-banner-desc">{summaryLine}</p> : null}

            <a
              className="btn-inverse race-banner-cta"
              href={activeRace.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
            >
              {activeRace.ctaLabel} →
            </a>
          </div>
        </article>

        {hasMultiple ? (
          <div className="race-banner-footer-controls">
            <button
              type="button"
              className="race-banner-arrow race-banner-arrow--inline"
              aria-label="Previous race"
              onClick={goPrev}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M16.414 4.586a2 2 0 0 1 0 2.828L11.828 12l4.586 4.586a2 2 0 1 1-2.828 2.828l-6-6a2 2 0 0 1 0-2.828l6-6a2 2 0 0 1 2.828 0z"
                />
              </svg>
            </button>

            <div className="race-banner-dots" role="tablist" aria-label="Upcoming HYROX races">
              {races.map((race, idx) => (
                <button
                  key={race.id}
                  type="button"
                  role="tab"
                  className="race-banner-dot"
                  aria-selected={idx === safeIndex}
                  aria-label={`Show ${race.name} (${idx + 1} of ${races.length})`}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>

            <button
              type="button"
              className="race-banner-arrow race-banner-arrow--inline"
              aria-label="Next race"
              onClick={goNext}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M7.586 19.414a2 2 0 0 1 0-2.828L12.172 12 7.586 7.414a2 2 0 1 1 2.828-2.828l6 6a2 2 0 0 1 0 2.828l-6 6a2 2 0 0 1-2.828 0z"
                />
              </svg>
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
