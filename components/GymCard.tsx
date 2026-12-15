import type { KeyboardEvent } from "react";
import type { GymItem } from "@/data/listings";
import type { CardLayoutMode } from "./SessionCard";

interface GymCardProps {
  gym: GymItem;
  layout: CardLayoutMode;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function GymCard({ gym, layout, isSelected, onSelect }: GymCardProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(gym.id);
    }
  };

  return (
    <article
      className={`ds-card ds-gym-card ds-gym-card--${layout}${isSelected ? " is-selected" : ""}`}
      data-listing-id={gym.id}
      tabIndex={0}
      aria-selected={isSelected}
      onClick={() => onSelect(gym.id)}
      onKeyDown={handleKeyDown}
    >
      <div className="ds-card-top">
        <div className="ds-card-meta-row">
          <span className="ds-gym-badge" aria-hidden="true">
            {gym.initials}
          </span>
          {gym.area ? <span className="ds-card-muted">{gym.area}</span> : null}
        </div>
        <h3 className="ds-card-title">{gym.name}</h3>
        {gym.offer ? <p className="ds-card-sub">{gym.offer}</p> : null}
        {gym.lastSim ? <div className="ds-card-last-sim">Last sim · {gym.lastSim}</div> : null}
      </div>

      <div className="ds-card-footer">
        <a
          className="btn-secondary ds-card-cta"
          href={gym.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
        >
          {gym.ctaLabel} →
        </a>
      </div>
    </article>
  );
}
