"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import type { RaceItem } from "@/data/listings";
import { CardLineIcon, CardMedia } from "./CardMedia";
import type { CardLayoutMode } from "./SessionCard";

interface RaceCardProps {
  race: RaceItem;
  layout: CardLayoutMode;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

function computeDaysToDate(isoDate: string): number {
  const targetMs = new Date(isoDate).getTime();
  return Math.max(0, Math.ceil((targetMs - Date.now()) / 86400000));
}

export function RaceCard({ race, layout, isSelected, onSelect }: RaceCardProps) {
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    if (!race.targetDateIso) return;
    const refresh = () => setDaysLeft(computeDaysToDate(race.targetDateIso!));
    refresh();
    const timer = window.setInterval(refresh, 60 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, [race.targetDateIso]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(race.id);
    }
  };

  return (
    <article
      className={`ds-card ds-race-card ds-race-card--${layout}${isSelected ? " is-selected" : ""}`}
      data-listing-id={race.id}
      tabIndex={0}
      aria-selected={isSelected}
      onClick={() => onSelect(race.id)}
      onKeyDown={handleKeyDown}
    >
      <CardMedia
        image={race.image}
        alt={race.imageAlt || race.name}
        orientation={layout}
        sizes={
          layout === "horizontal"
            ? "(max-width: 640px) 100vw, 204px"
            : "(max-width: 640px) 100vw, (max-width: 1180px) 50vw, 350px"
        }
        fallbackPrimary={daysLeft === null ? "--" : daysLeft}
        fallbackSecondary="days to go"
        centerOverlayPrimary={daysLeft === null ? "--" : daysLeft}
        centerOverlaySecondary="days to go"
      />

      <div className="ds-card-body">
        <div className="ds-card-top">
          <h3 className="ds-card-title">{race.name}</h3>

          <div className="card-meta-list">
            {race.dates ? (
              <div className="card-meta-row">
                <CardLineIcon kind="calendar" />
                <span>{race.dates}</span>
              </div>
            ) : null}
            {race.venue ? (
              <div className="card-meta-row">
                <CardLineIcon kind="pin" />
                <span>{race.venue}</span>
              </div>
            ) : null}
          </div>
        </div>

        <div className="ds-card-footer ds-card-footer--split">
          <span className="ds-card-kicker">Official race</span>
          <a
            className="btn-primary ds-card-cta"
            href={race.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            Race page →
          </a>
        </div>
      </div>
    </article>
  );
}
