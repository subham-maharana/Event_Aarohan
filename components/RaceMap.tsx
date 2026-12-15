"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import { toast } from "sonner";
import {
  CITY_HUBS,
  type CityId,
  type GymItem,
  type HubId,
  type RaceItem,
  type SessionItem,
} from "@/data/listings";

export interface MapViewportOverride {
  label: string;
  coordinates: [number, number];
  zoom: number;
  nonce: number;
}

interface RaceMapProps {
  cityKey: CityId;
  sessions: SessionItem[];
  races: RaceItem[];
  gyms: GymItem[];
  selectedId: string | null;
  focusRequest: { id: string; nonce: number } | null;
  viewportOverride: MapViewportOverride | null;
  isVisible: boolean;
  onSelectPin: (id: string) => void;
  onLocateUser: (coords: [number, number]) => void;
}

interface MappableEntry {
  id: string;
  title: string;
  venue: string;
  ctaLabel: string;
  url: string;
  pinLabel: string;
  kind: "sim" | "race" | "gym";
  coordinates: [number, number] | null;
  displayCoords: [number, number] | null;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function createRedPinIcon(
  label: string,
  _kind: "sim" | "race" | "gym",
  isActive: boolean,
): L.DivIcon {
  const fill = isActive ? "#B91C1C" : "#D0342C";
  const ring = isActive
    ? '<circle cx="16" cy="15" r="14" fill="none" stroke="#15161A" stroke-width="2" />'
    : "";

  return L.divIcon({
    className: "",
    html: `
      <div class="helm-red-pin${isActive ? " is-active" : ""}">
        <svg viewBox="0 0 32 42" width="32" height="42" aria-hidden="true">
          ${ring}
          <path
            d="M16 2C8.82 2 3 7.82 3 15c0 9.6 13 24 13 24s13-14.4 13-24C29 7.82 23.18 2 16 2z"
            fill="${fill}"
            stroke="#FFFFFF"
            stroke-width="2.2"
          />
          <text
            x="16"
            y="18.5"
            text-anchor="middle"
            fill="#FFFFFF"
            font-family="Geist, system-ui, sans-serif"
            font-size="10.5"
            font-weight="700"
          >${escapeHtml(label)}</text>
        </svg>
      </div>
    `,
    iconSize: [32, 42],
    iconAnchor: [16, 40],
    popupAnchor: [0, -36],
  });
}

export default function RaceMap({
  cityKey,
  sessions,
  races,
  gyms,
  selectedId,
  focusRequest,
  viewportOverride,
  isVisible,
  onSelectPin,
  onLocateUser,
}: RaceMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersByIdRef = useRef<Map<string, L.Marker>>(new Map());
  const onSelectPinRef = useRef(onSelectPin);
  onSelectPinRef.current = onSelectPin;
  const [locating, setLocating] = useState(false);

  const entries = useMemo<MappableEntry[]>(() => {
    const rawEntries: Omit<MappableEntry, "displayCoords">[] = [
      ...sessions.map((item, idx) => ({
        id: item.id,
        title: item.title,
        venue: item.venue || "",
        ctaLabel: item.ctaLabel,
        url: item.url,
        pinLabel: String(idx + 1),
        kind: "sim" as const,
        coordinates: item.coordinates,
      })),
      ...races.map((race, idx) => ({
        id: race.id,
        title: race.name,
        venue: race.venue || race.dates || "",
        ctaLabel: race.ctaLabel,
        url: race.url,
        pinLabel: `R${idx + 1}`,
        kind: "race" as const,
        coordinates: race.coordinates,
      })),
      ...gyms.map((gym) => ({
        id: gym.id,
        title: gym.name,
        venue: gym.area || "",
        ctaLabel: gym.ctaLabel,
        url: gym.url,
        pinLabel: gym.initials,
        kind: "gym" as const,
        coordinates: gym.coordinates,
      })),
    ];

    const seenCoords = new Map<string, number>();

    return rawEntries.map((entry) => {
      if (!Array.isArray(entry.coordinates)) {
        return { ...entry, displayCoords: null };
      }

      const coordKey = entry.coordinates.join(",");
      const duplicateIndex = seenCoords.get(coordKey) || 0;
      seenCoords.set(coordKey, duplicateIndex + 1);

      const displayCoords: [number, number] =
        duplicateIndex === 0
          ? entry.coordinates
          : [entry.coordinates[0], entry.coordinates[1] + duplicateIndex * 0.00045];

      return { ...entry, displayCoords };
    });
  }, [sessions, races, gyms]);

  const pinCount = useMemo(
    () => entries.filter((entry) => entry.displayCoords !== null).length,
    [entries],
  );

  const selectedEntry = useMemo(
    () => entries.find((entry) => entry.id === selectedId) ?? null,
    [entries, selectedId],
  );

  const statusText = useMemo(() => {
    if (selectedEntry) {
      return selectedEntry.title;
    }
    if (pinCount === 0 && cityKey !== "all") {
      const hub = CITY_HUBS[cityKey as HubId];
      return `Showing ${hub?.label || cityKey} · no listings yet`;
    }
    if (viewportOverride && !selectedEntry) {
      return `Centered near ${viewportOverride.label}`;
    }
    return "Showing verified locations on OpenStreetMap";
  }, [selectedEntry, pinCount, cityKey, viewportOverride]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      scrollWheelZoom: false,
    }).setView([20.5937, 78.9629], 5);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18,
    }).addTo(map);

    mapRef.current = map;

    return () => {
      markersByIdRef.current.clear();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersByIdRef.current.forEach((marker) => marker.remove());
    markersByIdRef.current.clear();

    const bounds: [number, number][] = [];

    entries.forEach((entry) => {
      if (!entry.displayCoords) return;

      const isActive = entry.id === selectedId;
      const marker = L.marker(entry.displayCoords, {
        icon: createRedPinIcon(entry.pinLabel, entry.kind, isActive),
        zIndexOffset: isActive ? 1000 : 0,
      }).addTo(map);

      const popupHtml = `
        <div class="map-popup">
          <div class="map-popup-title">${escapeHtml(entry.title)}</div>
          ${entry.venue ? `<div class="map-popup-meta">${escapeHtml(entry.venue)}</div>` : ""}
          <a class="map-popup-link" href="${escapeHtml(entry.url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(entry.ctaLabel)} →
          </a>
        </div>
      `;

      marker.bindPopup(popupHtml);
      marker.on("click", () => {
        if (typeof window !== "undefined" && window.innerWidth <= 1024) {
          marker.closePopup();
        }
        onSelectPinRef.current(entry.id);
      });

      markersByIdRef.current.set(entry.id, marker);
      bounds.push(entry.displayCoords);
    });

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    map.stop();

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13, animate: !prefersReduced });
    } else if (cityKey !== "all") {
      const hub = CITY_HUBS[cityKey as HubId];
      if (hub) {
        map.setView(hub.coordinates, hub.zoom, { animate: !prefersReduced });
      }
    }
  }, [cityKey, entries]);

  useEffect(() => {
    entries.forEach((entry) => {
      const marker = markersByIdRef.current.get(entry.id);
      if (!marker) return;
      const isActive = entry.id === selectedId;
      marker.setIcon(createRedPinIcon(entry.pinLabel, entry.kind, isActive));
      marker.setZIndexOffset(isActive ? 1000 : 0);
    });
  }, [entries, selectedId]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !focusRequest || !isVisible) return;

    const entry = entries.find((item) => item.id === focusRequest.id);
    if (!entry || !entry.displayCoords) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const marker = markersByIdRef.current.get(entry.id);
    map.stop();
    map.setView(entry.displayCoords, 14, { animate: !prefersReduced });
    if (marker && typeof window !== "undefined" && window.innerWidth > 1024) {
      marker.openPopup();
    }
  }, [entries, focusRequest, isVisible]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !viewportOverride || !isVisible) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    map.stop();
    map.setView(viewportOverride.coordinates, viewportOverride.zoom, { animate: !prefersReduced });
  }, [viewportOverride, isVisible]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isVisible) return;
    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isVisible]);

  const handleNearMe = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation || locating) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        onLocateUser([pos.coords.latitude, pos.coords.longitude]);
      },
      () => {
        setLocating(false);
        toast.error("Location permission unavailable");
      },
      { enableHighAccuracy: false, timeout: 6000 },
    );
  };

  return (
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
            <span>{statusText}</span>
          </span>
          <span className="map-status-right">
            <button
              type="button"
              className="map-near-btn"
              onClick={handleNearMe}
              disabled={locating}
            >
              {locating ? "Locating…" : "Near me"}
            </button>
            <span>
              <strong>{pinCount}</strong> pin{pinCount === 1 ? "" : "s"}
            </span>
          </span>
        </div>
        <div
          ref={containerRef}
          id="race-map"
          className="race-map-canvas"
          role="region"
          aria-label="HYROX sims map"
        />
      </div>
    </aside>
  );
}
