"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";

interface VenueMiniMapProps {
  name: string;
  area?: string;
  coordinates: [number, number];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function VenueMiniMap({ name, area, coordinates }: VenueMiniMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const map = L.map(el, {
      center: coordinates,
      zoom: 14,
      zoomControl: true,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
      maxZoom: 19,
    }).addTo(map);

    const icon = L.divIcon({
      className: "",
      html: `
        <div class="helm-red-pin is-active">
          <svg viewBox="0 0 32 42" width="32" height="42" aria-hidden="true">
            <circle cx="16" cy="15" r="14" fill="none" stroke="#15161A" stroke-width="2" />
            <path
              d="M16 2C8.82 2 3 7.82 3 15c0 9.6 13 24 13 24s13-14.4 13-24C29 7.82 23.18 2 16 2z"
              fill="#D0342C"
              stroke="#FFFFFF"
              stroke-width="2.2"
            />
            <circle cx="16" cy="15" r="4" fill="#FFFFFF" />
          </svg>
        </div>
      `,
      iconSize: [32, 42],
      iconAnchor: [16, 42],
      popupAnchor: [0, -38],
    });

    const marker = L.marker(coordinates, { icon }).addTo(map);
    marker.bindPopup(
      `<div class="map-popup"><strong>${escapeHtml(name)}</strong>${
        area ? `<span>${escapeHtml(area)}</span>` : ""
      }</div>`,
    );

    const resizeTimer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      window.clearTimeout(resizeTimer);
      map.remove();
    };
  }, [area, coordinates, name]);

  return (
    <div
      ref={containerRef}
      className="gym-detail-leaflet-canvas"
      aria-label={`Map showing ${name}${area ? `, ${area}` : ""}`}
    />
  );
}
