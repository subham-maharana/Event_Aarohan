"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import type { RaceItem } from "@/data/listings";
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
      <div className="ds-card-top">
        <div className="ds-card-meta-row">
          <span className="meta-chip">Official race</span>
          {race.targetDateIso ? (
            <span className="ds-days-pill">
              <strong>{daysLeft === null ? "--" : daysLeft}</strong> days to go
            </span>
          ) : null}
        </div>
        <h3 className="ds-card-title">{race.name}</h3>
        {race.dates ? <div className="ds-card-sub">{race.dates}</div> : null}
        {race.venue ? <div className="ds-card-muted">{race.venue}</div> : null}
      </div>

      <div className="ds-card-footer">
        <a
          className="btn-primary ds-card-cta"
          href={race.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
        >
          {race.ctaLabel} →
        </a>
      </div>
    </article>
  );
}
