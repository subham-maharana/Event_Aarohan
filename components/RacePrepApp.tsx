"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  CITY_FILTERS,
  CITY_HUBS,
  GYMS,
  RACES,
  SESSIONS,
  type CityId,
  type HubId,
  type SpecificCityId,
} from "@/data/listings";
import { AarohanFooter } from "./AarohanFooter";
import { GymCard } from "./GymCard";
import { HeroSection } from "./HeroSection";
import { ListSessionPanel } from "./ListSessionPanel";
import type { SheetItemPreview } from "./MapPinSheet";
import { RaceCard } from "./RaceCard";
import type { MapViewportOverride } from "./RaceMap";
import { SessionCard } from "./SessionCard";
import { SiteHeader, type NavKey } from "./SiteHeader";

const MapPinSheet = dynamic(
  () => import("./MapPinSheet").then((mod) => mod.MapPinSheet),
  { ssr: false },
);

export interface ViewerGeo {
  city?: string | null;
  coordinates?: [number, number] | null;
}

const RaceMap = dynamic(() => import("./RaceMap"), {
  ssr: false,
  loading: () => (
    <aside className="map-pane" aria-label="Interactive venue map">
      <div className="map-frame">
        <div className="map-status-bar">
          <span className="map-status-lead">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
              <path
                d="M12 2C7.58 2 4 5.58 4 10c0 5.66 8 12 8 12s8-6.34 8-12c0-4.42-3.58-8-8-8z"
                fill="#D0342C"
              />
              <circle cx="12" cy="10" r="3" fill="#FFFFFF" />
            </svg>
            <span>Showing verified locations on OpenStreetMap</span>
          </span>
          <span>
            <strong>--</strong> pins
          </span>
        </div>
        <div className="map-loading-fallback">Loading OpenStreetMap…</div>
      </div>
    </aside>
  ),
});

function haversineKm(a: [number, number], b: [number, number]): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLon = toRad(b[1] - a[1]);
  const lat1 = toRad(a[0]);
  const lat2 = toRad(b[0]);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

function getNearestHub(coords: [number, number]): { id: HubId; distanceKm: number } {
  let bestId: HubId = "bangalore";
  let bestDist = Infinity;
  (Object.keys(CITY_HUBS) as HubId[]).forEach((hubId) => {
    const d = haversineKm(coords, CITY_HUBS[hubId].coordinates);
    if (d < bestDist) {
      bestDist = d;
      bestId = hubId;
    }
  });
  return { id: bestId, distanceKm: bestDist };
}

function getCityCount(cityId: CityId): number {
  if (cityId === "all") return SESSIONS.length + RACES.length + GYMS.length;
  return (
    SESSIONS.filter((item) => item.city === cityId).length +
    RACES.filter((item) => item.city === cityId).length +
    GYMS.filter((item) => item.city === cityId).length
  );
}

function navKeyFromHash(hash: string): NavKey {
  if (hash === "#races") return "races";
  if (hash === "#gyms") return "gyms";
  if (hash === "#list") return "list";
  return "sims";
}

function matchesSearchText(query: string, fields: Array<string | undefined>): boolean {
  if (!query) return true;
  return fields.some((field) => field && field.toLowerCase().includes(query));
}

function findSheetPreview(id: string): SheetItemPreview | null {
  const sim = SESSIONS.find((s) => s.id === id);
  if (sim) {
    return {
      id: sim.id,
      kindLabel: "Hyrox sim",
      title: sim.title,
      location: sim.venue,
      primaryMeta: sim.price,
      secondaryMeta: [sim.dateLabel, sim.sessionLine].filter(Boolean).join(" · "),
      ctaLabel: sim.ctaLabel,
      url: sim.url,
      image: sim.image,
    };
  }

  const race = RACES.find((r) => r.id === id);
  if (race) {
    return {
      id: race.id,
      kindLabel: "Official race",
      title: race.name,
      location: race.venue,
      primaryMeta: race.dates,
      ctaLabel: race.ctaLabel,
      url: race.url,
    };
  }

  const gym = GYMS.find((g) => g.id === id);
  if (gym) {
    return {
      id: gym.id,
      kindLabel: "Gym",
      title: gym.name,
      location: gym.area,
      primaryMeta: gym.lastSim ? `Last sim · ${gym.lastSim}` : undefined,
      secondaryMeta: gym.offer,
      ctaLabel: gym.ctaLabel,
      url: gym.url,
    };
  }

  return null;
}

export function RacePrepApp({ initialViewerGeo }: { initialViewerGeo?: ViewerGeo }) {
  const [city, setCity] = useState<CityId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [activeNav, setActiveNav] = useState<NavKey>("sims");
  const [focusRequest, setFocusRequest] = useState<{ id: string; nonce: number } | null>(null);
  const [viewportOverride, setViewportOverride] = useState<MapViewportOverride | null>(null);
  const [mobileSheetItem, setMobileSheetItem] = useState<SheetItemPreview | null>(null);
  const listingsPaneRef = useRef<HTMLDivElement | null>(null);
  const hasFilterMountedRef = useRef(false);
  const hasUserFilteredRef = useRef(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = useMemo(() => {
    const matchesCity = (itemCity: SpecificCityId) => city === "all" || itemCity === city;
    return {
      sessions: SESSIONS.filter(
        (s) =>
          matchesCity(s.city) &&
          matchesSearchText(normalizedQuery, [s.title, s.venue, s.sessionLine, s.dateLabel, s.city]),
      ),
      races: RACES.filter(
        (r) =>
          matchesCity(r.city) &&
          matchesSearchText(normalizedQuery, [r.name, r.venue, r.dates, r.city]),
      ),
      gyms: GYMS.filter(
        (g) =>
          matchesCity(g.city) &&
          matchesSearchText(normalizedQuery, [g.name, g.area, g.offer, g.lastSim, g.city]),
      ),
    };
  }, [city, normalizedQuery]);

  const applyHash = useCallback((rawHash: string) => {
    const hash = rawHash || "#all";
    setActiveNav(navKeyFromHash(hash));

    const matchedCity = CITY_FILTERS.find((filter) => filter.hash === hash);
    if (matchedCity) {
      setCity(matchedCity.id);
      setSelectedId(null);
      setViewportOverride(null);
      setMobileSheetItem(null);
      return;
    }

    if (hash === "#gyms" || hash === "#races" || hash === "#list") {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, []);

  useEffect(() => {
    if (window.location.hash) {
      applyHash(window.location.hash);
    } else if (initialViewerGeo?.coordinates) {
      const nearest = getNearestHub(initialViewerGeo.coordinates);
      if (nearest.distanceKm <= 120) {
        const hub = CITY_HUBS[nearest.id];
        if (getCityCount(hub.filterId) > 0 || hub.id === "london") {
          setCity(hub.filterId);
        }
        setViewportOverride({
          label: initialViewerGeo.city || hub.label,
          coordinates: hub.coordinates,
          zoom: hub.zoom,
          nonce: 1,
        });
      }
    } else {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz === "Europe/London") {
        setCity("london");
        setViewportOverride({
          label: CITY_HUBS.london.label,
          coordinates: CITY_HUBS.london.coordinates,
          zoom: CITY_HUBS.london.zoom,
          nonce: 1,
        });
      }
    }

    const onHashChange = () => applyHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [applyHash, initialViewerGeo]);

  const handleCitySelect = (cityId: CityId, hash: string) => {
    if (window.location.hash !== hash) {
      window.history.replaceState(null, "", hash);
    }
    setActiveNav("sims");
    setCity(cityId);
    setSelectedId(null);
    setViewportOverride(null);
    setMobileSheetItem(null);
  };

  const handleSearchSubmit = () => {
    const target = document.querySelector("#split-view");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectCard = (id: string) => {
    setSelectedId(id);
    if (viewMode === "map") {
      setFocusRequest((prev) => ({ id, nonce: (prev?.nonce ?? 0) + 1 }));
    }
  };

  const handleSelectPin = useCallback((id: string) => {
    setSelectedId(id);
    if (typeof window !== "undefined" && window.innerWidth <= 1024) {
      const preview = findSheetPreview(id);
      if (preview) {
        setMobileSheetItem(preview);
      }
      return;
    }

    window.requestAnimationFrame(() => {
      const targetCard = document.querySelector(`[data-listing-id="${CSS.escape(id)}"]`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }, []);

  const handleLocateUser = useCallback((coords: [number, number]) => {
    const nearest = getNearestHub(coords);
    const hub = CITY_HUBS[nearest.id];
    if (nearest.distanceKm <= 120) {
      setCity(hub.filterId);
      setViewportOverride({
        label: hub.label,
        coordinates: hub.coordinates,
        zoom: hub.zoom,
        nonce: Date.now(),
      });
      toast.success(`Centered near ${hub.label}`);
      return;
    }
    setCity("all");
    setViewportOverride({
      label: "your location",
      coordinates: coords,
      zoom: 11,
      nonce: Date.now(),
    });
    toast.info(`Centered on your area — nearest hub is ${hub.label}`);
  }, []);

  useEffect(() => {
    const pane = listingsPaneRef.current;
    if (!pane || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || hasUserFilteredRef.current) return;

    const revealTargets: HTMLElement[] = [];
    pane.querySelectorAll<HTMLElement>(".section-group").forEach((group) => {
      const header = group.querySelector<HTMLElement>(".section-header");
      if (header) revealTargets.push(header);
      const cards = group.querySelectorAll<HTMLElement>(".cards-grid-3 > *, .cards-stack > *");
      cards.forEach((card, idx) => {
        const capped = Math.min(idx, 5);
        card.style.setProperty("--reveal-delay", `${capped * 40}ms`);
        revealTargets.push(card);
      });
    });

    const listPanel = document.querySelector<HTMLElement>(".list-session-panel");
    if (listPanel) revealTargets.push(listPanel);

    const belowFold = revealTargets.filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.94,
    );
    if (belowFold.length === 0) return;

    belowFold.forEach((el) => {
      el.setAttribute("data-reveal-item", "");
      el.setAttribute("data-reveal", "ready");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          target.setAttribute("data-reveal", "shown");
          observer.unobserve(target);
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" },
    );

    belowFold.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      belowFold.forEach((el) => {
        if (el.getAttribute("data-reveal") === "ready") {
          el.setAttribute("data-reveal", "shown");
        }
      });
    };
  }, []);

  useEffect(() => {
    if (!hasFilterMountedRef.current) {
      hasFilterMountedRef.current = true;
      return;
    }
    hasUserFilteredRef.current = true;
    const pane = listingsPaneRef.current;
    if (!pane) return;

    pane.querySelectorAll<HTMLElement>("[data-reveal-item]").forEach((el) => {
      el.removeAttribute("data-reveal-item");
      el.removeAttribute("data-reveal");
      el.style.removeProperty("--reveal-delay");
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    pane.classList.remove("is-filter-fade");
    void pane.offsetWidth;
    pane.classList.add("is-filter-fade");
  }, [city, normalizedQuery, viewMode]);

  const cardLayout = viewMode === "list" ? "vertical" : "horizontal";
  const gridOrStackClass = viewMode === "list" ? "cards-grid-3" : "cards-stack";
  const hasResults =
    filtered.sessions.length > 0 || filtered.races.length > 0 || filtered.gyms.length > 0;

  return (
    <>
      <SiteHeader activeNav={activeNav} onNavigate={applyHash} />
      <HeroSection
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        city={city}
        onCityChange={handleCitySelect}
        onSearchSubmit={handleSearchSubmit}
      />

      <div className="page-shell page-shell--after-hero">
        <main>
          <div className="directory-stats-bar" aria-label="Directory summary">
            <span className="directory-stat">
              <strong>{SESSIONS.length}</strong> sessions listed
            </span>
            <span className="directory-stat-sep" aria-hidden="true">·</span>
            <span className="directory-stat">
              <strong>{RACES.length}</strong> upcoming races
            </span>
            <span className="directory-stat-sep" aria-hidden="true">·</span>
            <span className="directory-stat">
              <strong>{GYMS.length}</strong> gyms that run sims
            </span>
          </div>

          <section className="toolbar" aria-label="City filters and view switch">
            <div className="city-filters" role="group" aria-label="Filter by city">
              {CITY_FILTERS.map((filter) => {
                const isActive = city === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    className="filter-pill"
                    aria-pressed={isActive}
                    onClick={() => handleCitySelect(filter.id, filter.hash)}
                  >
                    <span className="filter-pill-label">{filter.label}</span>
                    <span className="count">{getCityCount(filter.id)}</span>
                  </button>
                );
              })}
            </div>

            <div className="view-toggle" role="group" aria-label="View mode">
              <button
                type="button"
                className="toggle-btn"
                aria-pressed={viewMode === "list"}
                onClick={() => {
                  setMobileSheetItem(null);
                  setViewMode("list");
                }}
              >
                <span className="toggle-btn-content">
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                    <rect
                      x="1.5"
                      y="2"
                      width="5.5"
                      height="5.5"
                      rx="1.2"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="9"
                      y="2"
                      width="5.5"
                      height="5.5"
                      rx="1.2"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="1.5"
                      y="9"
                      width="5.5"
                      height="5.5"
                      rx="1.2"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="9"
                      y="9"
                      width="5.5"
                      height="5.5"
                      rx="1.2"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <span>List</span>
                </span>
              </button>
              <button
                type="button"
                className="toggle-btn"
                aria-pressed={viewMode === "map"}
                onClick={() => setViewMode("map")}
              >
                <span className="toggle-btn-content">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
                    <path
                      d="M12 2C7.58 2 4 5.58 4 10c0 5.66 8 12 8 12s8-6.34 8-12c0-4.42-3.58-8-8-8z"
                      fill="#D0342C"
                    />
                    <circle cx="12" cy="10" r="3" fill="#FFFFFF" />
                  </svg>
                  <span>Map</span>
                </span>
              </button>
            </div>
          </section>

          <section
            id="split-view"
            className={viewMode === "map" ? "split-view" : "list-only-view"}
            aria-label="Event listings and venue map"
          >
            <div ref={listingsPaneRef} className="listings-pane">
              {!hasResults ? (
                <div className="glass-panel empty-city-state">
                  <div>
                    <h2 className="section-title">
                      {normalizedQuery
                        ? `No matches found for "${searchQuery.trim()}".`
                        : `No sessions, races or gyms listed in ${
                            CITY_FILTERS.find((c) => c.id === city)?.label || city
                          } yet.`}
                    </h2>
                    <p className="section-subtitle">
                      Clear your search or switch to All cities to browse current listings.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      setSearchQuery("");
                      handleCitySelect("all", "#all");
                      toast("Filters reset");
                    }}
                  >
                    Reset filters
                  </button>
                </div>
              ) : null}

              {filtered.sessions.length > 0 ? (
                <section className="section-group" aria-labelledby="heading-sims">
                  <div className="section-header">
                    <h2 id="heading-sims" className="section-title">
                      Hyrox sims
                    </h2>
                    <p className="section-subtitle">
                      Practice HYROX races, half sims and coached prep sessions near you.
                    </p>
                  </div>
                  <div className={gridOrStackClass}>
                    {filtered.sessions.map((item) => (
                      <SessionCard
                        key={item.id}
                        item={item}
                        layout={cardLayout}
                        isSelected={selectedId === item.id}
                        onSelect={handleSelectCard}
                      />
                    ))}
                  </div>
                </section>
              ) : null}

              {filtered.races.length > 0 ? (
                <section id="races" className="section-group" aria-labelledby="heading-races">
                  <div className="section-header">
                    <h2 id="heading-races" className="section-title">
                      Upcoming HYROX races
                    </h2>
                    <p className="section-subtitle">
                      Official race calendar dates and live day countdowns.
                    </p>
                  </div>
                  <div className={gridOrStackClass}>
                    {filtered.races.map((race) => (
                      <RaceCard
                        key={race.id}
                        race={race}
                        layout={cardLayout}
                        isSelected={selectedId === race.id}
                        onSelect={handleSelectCard}
                      />
                    ))}
                  </div>
                </section>
              ) : null}

              {filtered.gyms.length > 0 ? (
                <section id="gyms" className="section-group" aria-labelledby="heading-gyms">
                  <div className="section-header">
                    <h2 id="heading-gyms" className="section-title">
                      Gyms
                    </h2>
                    <p className="section-subtitle">
                      Training clubs and studios offering HYROX race-prep classes.
                    </p>
                  </div>
                  <div className={gridOrStackClass}>
                    {filtered.gyms.map((gym) => (
                      <GymCard
                        key={gym.id}
                        gym={gym}
                        layout={cardLayout}
                        isSelected={selectedId === gym.id}
                        onSelect={handleSelectCard}
                      />
                    ))}
                  </div>
                </section>
              ) : null}
            </div>

            {viewMode === "map" ? (
              <RaceMap
                cityKey={city}
                sessions={filtered.sessions}
                races={filtered.races}
                gyms={filtered.gyms}
                selectedId={selectedId}
                focusRequest={focusRequest}
                viewportOverride={viewportOverride}
                isVisible={viewMode === "map"}
                onSelectPin={handleSelectPin}
                onLocateUser={handleLocateUser}
              />
            ) : null}
          </section>

          <ListSessionPanel />
        </main>
      </div>

      <AarohanFooter onNavigate={applyHash} />
      {viewMode === "map" || mobileSheetItem ? (
        <MapPinSheet item={mobileSheetItem} onClose={() => setMobileSheetItem(null)} />
      ) : null}
    </>
  );
}
