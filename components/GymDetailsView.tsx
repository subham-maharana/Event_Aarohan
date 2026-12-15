"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { GymDetailData, GymOverviewFact } from "@/data/gymDetails";
import { AarohanFooter } from "./AarohanFooter";
import { BrandLogo } from "./BrandLogo";
import { SiteHeader } from "./SiteHeader";

const VenueMiniMap = dynamic(
  () => import("./VenueMiniMap").then((mod) => mod.VenueMiniMap),
  {
    ssr: false,
    loading: () => (
      <div className="gym-map-loading">Loading OpenStreetMap…</div>
    ),
  },
);

function FactIcon({ kind }: { kind: GymOverviewFact["icon"] }) {
  switch (kind) {
    case "area":
      return (
        <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
          <path
            d="M10 17.5s-5.2-4.4-5.2-8.7a5.2 5.2 0 1 1 10.4 0c0 4.3-5.2 8.7-5.2 8.7z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="8.8" r="1.8" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "format":
      return (
        <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
          <path d="M3 6.5L10 3l7 3.5-7 3.5-7-3.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M3 10.5l7 3.5 7-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3 14.2l7 3.3 7-3.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "calendar":
      return (
        <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="14" height="13" rx="2.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M3 8h14M6.8 2.5V5M13.2 2.5V5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "price":
      return (
        <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
          <path
            d="M5 4.5h9M5 8h9M8.5 4.5c2.2 0 3.5 1.3 3.5 3.3 0 2-1.4 3.4-3.7 3.4H6.5l4.8 4.8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "source":
      return (
        <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
          <path
            d="M8.5 11.5l3-3M7 8.5l1.6-1.6a3 3 0 0 1 4.3 4.3L11.3 13M13 11.5L11.4 13a3 3 0 0 1-4.3-4.3L8.7 7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "checked":
      return (
        <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7.2 10.2l1.9 1.9 3.8-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="14" height="11" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7 5V3.8A1.8 1.8 0 0 1 8.8 2h2.4A1.8 1.8 0 0 1 13 3.8V5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
  }
}

export function GymDetailsView({ detail }: { detail: GymDetailData }) {
  const [showMap, setShowMap] = useState(Boolean(detail.coordinates));
  const [directionsOpen, setDirectionsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);

  useEffect(() => {
    if (!galleryOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setGalleryOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [galleryOpen]);

  const osmDirectionsHref = detail.coordinates
    ? `https://www.openstreetmap.org/?mlat=${detail.coordinates[0]}&mlon=${detail.coordinates[1]}#map=16/${detail.coordinates[0]}/${detail.coordinates[1]}`
    : null;

  const hasPhotos = detail.galleryImages.length > 0;

  return (
    <>
      <SiteHeader activeNav="gyms" basePath="/" />

      <div className="gym-detail-shell">
        <main className="gym-detail-container">
          <nav className="gym-breadcrumb" aria-label="Breadcrumb">
            <Link href="/#gyms" className="gym-back-link">
              ← Back to gyms
            </Link>
            <span className="gym-breadcrumb-sep" aria-hidden="true">
              /
            </span>
            <span className="gym-breadcrumb-current">{detail.name}</span>
          </nav>

          <header className="gym-detail-heading">
            <h1 className="gym-detail-title">{detail.name}</h1>
            {detail.area ? <p className="gym-detail-subtitle-line">{detail.area}</p> : null}
          </header>

          {/* Hero Gallery Mosaic (matches Paper aA8 5-photo 4-column layout) */}
          {hasPhotos ? (
            <section className="gym-gallery-wrap" aria-label={`${detail.name} gallery`}>
              <div className="gym-gallery-grid">
                <div className="gym-gallery-tile">
                  <Image
                    src={detail.galleryImages[0].src}
                    alt={detail.galleryImages[0].alt}
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="gym-gallery-img"
                  />
                </div>

                <div className="gym-gallery-tile">
                  <Image
                    src={(detail.galleryImages[1] || detail.galleryImages[0]).src}
                    alt={(detail.galleryImages[1] || detail.galleryImages[0]).alt}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="gym-gallery-img"
                  />
                </div>

                <div className="gym-gallery-subcol">
                  <div className="gym-gallery-tile">
                    <Image
                      src={(detail.galleryImages[2] || detail.galleryImages[0]).src}
                      alt={(detail.galleryImages[2] || detail.galleryImages[0]).alt}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="gym-gallery-img"
                    />
                  </div>
                  <div className="gym-gallery-tile">
                    <Image
                      src={(detail.galleryImages[3] || detail.galleryImages[0]).src}
                      alt={(detail.galleryImages[3] || detail.galleryImages[0]).alt}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="gym-gallery-img"
                    />
                  </div>
                </div>

                <div className="gym-gallery-tile">
                  <Image
                    src={(detail.galleryImages[4] || detail.galleryImages[0]).src}
                    alt={(detail.galleryImages[4] || detail.galleryImages[0]).alt}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="gym-gallery-img"
                  />
                </div>
              </div>

              <button
                type="button"
                className="gym-see-all-btn"
                onClick={() => setGalleryOpen(true)}
              >
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                  <rect x="2" y="3" width="12" height="10" rx="2" stroke="currentColor" strokeWidth="1.4" />
                  <circle cx="5.6" cy="6.6" r="1.1" fill="currentColor" />
                  <path d="M3.5 11.5l3-3 2.3 2.1 1.8-1.6 2 2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>See all ({detail.galleryImages.length})</span>
              </button>
            </section>
          ) : (
            <section className="gym-gallery-fallback-banner" aria-label={`${detail.name} venue summary`}>
              <div className="gym-gallery-fallback-left">
                <span className="gym-gallery-fallback-badge">{detail.initials}</span>
                <div>
                  <div className="gym-gallery-fallback-kicker">{detail.cityLabel} · TRAINING CLUB</div>
                  <div className="gym-gallery-fallback-name">{detail.name}</div>
                  {detail.area ? <div className="gym-gallery-fallback-area">{detail.area}</div> : null}
                </div>
              </div>
              <div className="gym-gallery-fallback-mark" aria-hidden="true">
                <BrandLogo width={40} height={36} stroke="#FFFFFF" secondaryOpacity={0.38} />
              </div>
            </section>
          )}

          {/* Split Layout matching Paper aAR (808px Left + 384px Sticky Right) */}
          <div className="gym-split-layout">
            <div className="gym-left-column">
              <div className="gym-surface-panel">
                {/* About the gym (aAT) */}
                <section className="gym-detail-section" aria-labelledby="gym-about-heading">
                  <h2 id="gym-about-heading" className="gym-section-heading">
                    About the gym
                  </h2>
                  {detail.subtitle ? <p className="gym-about-subtitle">{detail.subtitle}</p> : null}
                  {detail.aboutText ? <p className="gym-about-body">{detail.aboutText}</p> : null}
                  <a href={detail.primaryAnchorHref} className="gym-inline-anchor">
                    {detail.primaryAnchorLabel}
                  </a>
                </section>

                <hr className="gym-divider" />

                {/* Gym overview (aAZ) */}
                <section id="gym-overview" className="gym-detail-section" aria-labelledby="gym-overview-heading">
                  <h2 id="gym-overview-heading" className="gym-section-heading">
                    Gym overview
                  </h2>
                  <div className="gym-overview-grid">
                    {detail.overviewFacts.map((fact) => (
                      <div key={fact.label} className="gym-overview-item">
                        <span className="gym-overview-icon">
                          <FactIcon kind={fact.icon} />
                        </span>
                        <div className="gym-overview-copy">
                          <div className="gym-overview-label">{fact.label}</div>
                          <div className="gym-overview-value">{fact.value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <hr className="gym-divider" />

                {/* Upcoming sessions / gym activity (aC7) */}
                <section id="hosted-sessions" className="gym-detail-section" aria-labelledby="gym-schedule-heading">
                  <div className="gym-schedule-header">
                    <h2 id="gym-schedule-heading" className="gym-section-heading">
                      {detail.scheduleHeading}
                    </h2>
                    {detail.scheduleBadge ? (
                      <span className="gym-schedule-pill">{detail.scheduleBadge}</span>
                    ) : null}
                  </div>

                  <div className="gym-timeline-card">
                    {detail.scheduleRows.map((row, idx) => (
                      <div
                        key={`${row.label}-${idx}`}
                        className="gym-timeline-row"
                      >
                        <div className={`gym-timeline-key${row.accent ? " is-accent" : ""}`}>
                          {row.label}
                        </div>
                        <div className="gym-timeline-val-wrap">
                          <div className={`gym-timeline-val${row.accent ? " is-strong" : ""}`}>
                            {row.value}
                          </div>
                          {row.url && row.ctaLabel ? (
                            <a
                              href={row.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="gym-timeline-link"
                            >
                              {row.ctaLabel} →
                            </a>
                          ) : null}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <hr className="gym-divider" />

                {/* Gym & Host (aCQ) */}
                <section className="gym-detail-section" aria-labelledby="gym-host-heading">
                  <h2 id="gym-host-heading" className="gym-section-heading">
                    Gym &amp; Host
                  </h2>

                  <div className="gym-host-card">
                    <div className="gym-host-emblem-col">
                      <div className="gym-host-circle" aria-hidden="true">
                        <BrandLogo width={30} height={28} stroke="#FFFFFF" secondaryOpacity={0.4} />
                      </div>
                      <div className="gym-host-short-name">{detail.name.toUpperCase()}</div>
                    </div>
                    <div className="gym-host-meta">
                      {detail.hostLines.map((line) => (
                        <div key={line} className="gym-host-meta-line">
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                <hr className="gym-divider" />

                {/* Venue & Location (aD4) */}
                <section id="venue-location" className="gym-detail-section" aria-labelledby="gym-venue-heading">
                  <h2 id="gym-venue-heading" className="gym-section-heading">
                    Venue &amp; Location
                  </h2>

                  <div className="gym-venue-top-row">
                    {detail.venueHeading ? (
                      <div className="gym-venue-address-label">{detail.venueHeading}</div>
                    ) : null}
                    {detail.coordinates ? (
                      <button
                        type="button"
                        className="gym-view-map-pill"
                        onClick={() => setShowMap((prev) => !prev)}
                      >
                        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
                          <path
                            d="M12 2C7.58 2 4 5.58 4 10c0 5.66 8 12 8 12s8-6.34 8-12c0-4.42-3.58-8-8-8z"
                            fill="#D0342C"
                          />
                          <circle cx="12" cy="10" r="3" fill="#FFFFFF" />
                        </svg>
                        <span>{showMap ? "Hide Map" : "View on Map"}</span>
                      </button>
                    ) : null}
                  </div>

                  <div className="gym-venue-map-card">
                    {detail.coordinates && showMap ? (
                      <div className="gym-venue-map-slot">
                        <VenueMiniMap
                          name={detail.name}
                          area={detail.area}
                          coordinates={detail.coordinates}
                        />
                      </div>
                    ) : (
                      <div className="gym-venue-placeholder-slot">
                        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" aria-hidden="true">
                          <path
                            d="M12 2C7.58 2 4 5.58 4 10c0 5.66 8 12 8 12s8-6.34 8-12c0-4.42-3.58-8-8-8z"
                            fill="#D0342C"
                          />
                          <circle cx="12" cy="10" r="3" fill="#FFFFFF" />
                        </svg>
                        <div className="gym-venue-placeholder-title">
                          {detail.name}
                          {detail.area ? ` · ${detail.area}` : ""}
                        </div>
                        {detail.pinWarning ? (
                          <p className="gym-venue-warning">{detail.pinWarning}</p>
                        ) : null}
                      </div>
                    )}

                    <button
                      type="button"
                      className="gym-venue-accordion-trigger"
                      aria-expanded={directionsOpen}
                      onClick={() => setDirectionsOpen((prev) => !prev)}
                    >
                      <span>Venue directions &amp; map</span>
                      <svg
                        viewBox="0 0 24 24"
                        width="16"
                        height="16"
                        fill="none"
                        className={`gym-chevron${directionsOpen ? " is-open" : ""}`}
                        aria-hidden="true"
                      >
                        <path
                          d="M6 9l6 6 6-6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    {directionsOpen ? (
                      <div className="gym-venue-accordion-body">
                        <p>
                          Confirmed area: <strong>{detail.area || detail.cityLabel}</strong>. Check
                          the external organiser page for entry instructions before travelling.
                        </p>
                        {osmDirectionsHref ? (
                          <a
                            href={osmDirectionsHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gym-inline-anchor"
                          >
                            Open location in OpenStreetMap →
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </section>

                <hr className="gym-divider" />

                {/* More (aDK) */}
                <section className="gym-detail-section" aria-labelledby="gym-more-heading">
                  <h2 id="gym-more-heading" className="gym-section-heading">
                    More
                  </h2>

                  <div className="gym-more-card">
                    <button
                      type="button"
                      className="gym-more-trigger"
                      aria-expanded={moreOpen}
                      onClick={() => setMoreOpen((prev) => !prev)}
                    >
                      <span className="gym-more-left">
                        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
                          <rect x="4" y="2.5" width="12" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" />
                          <path d="M7 7.5h6M7 10.5h6M7 13.5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                        <span>
                          {detail.sourceLabel
                            ? `Booking details on ${detail.sourceLabel}`
                            : "Listing source & gym disclaimer"}
                        </span>
                      </span>
                      <svg
                        viewBox="0 0 24 24"
                        width="16"
                        height="16"
                        fill="none"
                        className={`gym-chevron${moreOpen ? " is-open" : ""}`}
                        aria-hidden="true"
                      >
                        <path
                          d="M9 6l6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    {moreOpen ? (
                      <div className="gym-more-body">
                        <p>
                          Race Prep is a free calendar from Aarohan and is not affiliated with HYROX.
                          Times, formats, and prices come from the linked source; confirm directly
                          with {detail.name} before booking or travelling.
                        </p>
                        <a
                          href={detail.ctaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="gym-inline-anchor"
                        >
                          {detail.ctaLabel} →
                        </a>
                      </div>
                    ) : null}
                  </div>
                </section>
              </div>
            </div>

            {/* Right Sticky Column (aDS) */}
            <aside className="gym-right-sticky" aria-label="Booking and quick info">
              <div className="gym-sticky-stack">
                <div className="gym-action-card">
                  <div className="gym-action-price-row">
                    <div className="gym-action-price-copy">
                      <div className="gym-action-price-main">{detail.priceSummary}</div>
                      {detail.priceSub ? (
                        <div className="gym-action-price-sub">{detail.priceSub}</div>
                      ) : null}
                    </div>
                    {detail.currencyBadge ? (
                      <span className="gym-currency-pill">{detail.currencyBadge}</span>
                    ) : null}
                  </div>

                  <a
                    href={detail.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary gym-sticky-cta"
                  >
                    {detail.ctaLabel} →
                  </a>
                </div>

                <div className="gym-quick-card">
                  <a href="#venue-location" className="gym-quick-row">
                    <span className="gym-quick-row-left">
                      <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
                        <path
                          d="M10 17.5s-5.2-4.4-5.2-8.7a5.2 5.2 0 1 1 10.4 0c0 4.3-5.2 8.7-5.2 8.7z"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinejoin="round"
                        />
                        <circle cx="10" cy="8.8" r="1.8" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                      <span className="gym-quick-copy">
                        <strong>{detail.quickVenueTitle}</strong>
                        {detail.quickVenueSub ? <span>{detail.quickVenueSub}</span> : null}
                      </span>
                    </span>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
                      <path
                        d="M9 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>

                  {detail.quickScheduleTitle ? (
                    <>
                      <hr className="gym-divider" />
                      <a href="#hosted-sessions" className="gym-quick-row">
                        <span className="gym-quick-row-left">
                          <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
                            <rect x="3" y="4" width="14" height="13" rx="2.2" stroke="currentColor" strokeWidth="1.6" />
                            <path d="M3 8h14M6.8 2.5V5M13.2 2.5V5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                          </svg>
                          <span className="gym-quick-copy">
                            <strong>{detail.quickScheduleTitle}</strong>
                            {detail.quickScheduleSub ? <span>{detail.quickScheduleSub}</span> : null}
                          </span>
                        </span>
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
                          <path
                            d="M9 6l6 6-6 6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    </>
                  ) : null}
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>

      <AarohanFooter basePath="/" />

      {galleryOpen && hasPhotos ? (
        <div
          className="gym-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${detail.name} photos`}
          onClick={() => setGalleryOpen(false)}
        >
          <div className="gym-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="gym-lightbox-header">
              <strong>{detail.name}</strong>
              <button
                type="button"
                className="pin-sheet-close"
                aria-label="Close gallery"
                onClick={() => setGalleryOpen(false)}
              >
                ×
              </button>
            </div>
            <div className="gym-lightbox-grid">
              {detail.galleryImages.map((img, i) => (
                <div key={`${img.alt}-${i}`} className="gym-lightbox-item">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 720px"
                    className="gym-gallery-img"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
