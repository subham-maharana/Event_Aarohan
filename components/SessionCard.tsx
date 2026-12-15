"use client";

import Link from "next/link";
import type { KeyboardEvent } from "react";
import { findVenuePageIdForSession } from "@/data/gymDetails";
import type { SessionItem } from "@/data/listings";
import { CardLineIcon, CardMedia } from "./CardMedia";

export type CardLayoutMode = "vertical" | "horizontal";

interface SessionCardProps {
  item: SessionItem;
  layout: CardLayoutMode;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

function buildDateTimeText(dateLabel?: string, timeLabel?: string): string {
  const date = dateLabel?.trim() || "";
  const time = timeLabel?.trim() || "";
  if (!date) return time;
  if (!time) return date;
  if (time.toLowerCase().startsWith(date.toLowerCase())) return time;
  return `${date} · ${time}`;
}

export function SessionCard({ item, layout, isSelected, onSelect }: SessionCardProps) {
  const dateTimeText = buildDateTimeText(item.dateLabel, item.timeLabel || item.sessionLine);
  const venuePageId = findVenuePageIdForSession(item.id);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(item.id);
    }
  };

  return (
    <article
      className={`sim-card sim-card--${layout}${isSelected ? " is-selected" : ""}`}
      data-listing-id={item.id}
      tabIndex={0}
      aria-selected={isSelected}
      onClick={() => onSelect(item.id)}
      onKeyDown={handleKeyDown}
    >
      <CardMedia
        image={item.image}
        alt={item.imageAlt || item.title}
        orientation={layout}
        sizes={
          layout === "horizontal"
            ? "(max-width: 640px) 100vw, 204px"
            : "(max-width: 640px) 100vw, (max-width: 1180px) 50vw, 350px"
        }
        fallbackPrimary={item.dateMain || item.dateLabel}
        fallbackSecondary={item.dateTop}
      />

      <div className="sim-card-body">
        <div className="sim-card-copy">
          <h3 className="sim-card-title">{item.title}</h3>

          <div className="card-meta-list">
            {item.venue ? (
              <div className="card-meta-row">
                <CardLineIcon kind="pin" />
                {venuePageId ? (
                  <Link
                    href={`/gyms/${venuePageId}`}
                    className="card-venue-link"
                    onClick={(event) => event.stopPropagation()}
                  >
                    {item.venue}
                  </Link>
                ) : (
                  <span>{item.venue}</span>
                )}
              </div>
            ) : null}
            {dateTimeText ? (
              <div className="card-meta-row">
                <CardLineIcon kind="calendar" />
                <span>{dateTimeText}</span>
              </div>
            ) : null}
            {item.formatLabel ? (
              <div className="card-meta-row">
                <CardLineIcon kind="format" />
                <span>{item.formatLabel}</span>
              </div>
            ) : null}
          </div>
        </div>

        <div className="sim-card-footer">
          {item.price ? (
            <div className={`sim-price${item.isQuietPrice ? " is-quiet" : ""}`}>{item.price}</div>
          ) : null}
          <a
            className="btn-primary sim-card-cta"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            {item.ctaLabel} →
          </a>
        </div>
      </div>
    </article>
  );
}
