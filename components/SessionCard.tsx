import Image from "next/image";
import type { KeyboardEvent } from "react";
import type { SessionItem } from "@/data/listings";

export type CardLayoutMode = "vertical" | "horizontal";

interface SessionCardProps {
  item: SessionItem;
  layout: CardLayoutMode;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function SessionCard({ item, layout, isSelected, onSelect }: SessionCardProps) {
  const isPrimaryButton = Boolean(item.isPrimaryDate);
  const subMeta = [item.dateLabel, item.sessionLine].filter(Boolean).join(" · ");

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(item.id);
    }
  };

  if (layout === "horizontal") {
    return (
      <article
        className={`peloton-card peloton-card--horizontal${isSelected ? " is-selected" : ""}`}
        data-listing-id={item.id}
        tabIndex={0}
        aria-selected={isSelected}
        onClick={() => onSelect(item.id)}
        onKeyDown={handleKeyDown}
      >
        {item.image ? (
          <div className="peloton-media peloton-media--horizontal">
            <Image
              src={item.image}
              alt={item.imageAlt || item.title}
              fill
              sizes="196px"
              className="card-photo"
            />
          </div>
        ) : null}

        <div className="peloton-h-content">
          <div className="peloton-head">
            <h3 className="peloton-title">{item.title}</h3>
            {item.venue ? <div className="peloton-subtitle">{item.venue}</div> : null}
          </div>

          <div className="peloton-footer">
            <div className="peloton-footer-copy">
              {item.price ? <div className="peloton-price">{item.price}</div> : null}
              {subMeta ? <div className="peloton-meta">{subMeta}</div> : null}
              {item.pinWarning ? <div className="card-pin-note">{item.pinWarning}</div> : null}
            </div>
            <a
              className={`${isPrimaryButton ? "btn-primary" : "btn-secondary"} peloton-cta`}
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

  return (
    <article
      className={`peloton-card peloton-card--vertical${isSelected ? " is-selected" : ""}`}
      data-listing-id={item.id}
      tabIndex={0}
      aria-selected={isSelected}
      onClick={() => onSelect(item.id)}
      onKeyDown={handleKeyDown}
    >
      <div className="peloton-head">
        <h3 className="peloton-title">{item.title}</h3>
        {item.venue ? <div className="peloton-subtitle">{item.venue}</div> : null}
      </div>

      {item.image ? (
        <div className="peloton-media">
          <Image
            src={item.image}
            alt={item.imageAlt || item.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 440px"
            className="card-photo"
          />
        </div>
      ) : null}

      <div className="peloton-footer">
        <div className="peloton-footer-copy">
          {item.price ? <div className="peloton-price">{item.price}</div> : null}
          {subMeta ? <div className="peloton-meta">{subMeta}</div> : null}
          {item.pinWarning ? <div className="card-pin-note">{item.pinWarning}</div> : null}
        </div>
        <a
          className={`${isPrimaryButton ? "btn-primary" : "btn-secondary"} peloton-cta`}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
        >
          {item.ctaLabel} →
        </a>
      </div>
    </article>
  );
}
