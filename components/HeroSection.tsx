"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import bgDoubles from "@/data/01.jpg";
import bgSled from "@/data/02.jpg";
import bgArena from "@/data/04.jpg";
import bgLunges from "@/data/05.jpg";
import bgTeam from "@/data/07.jpg";
import bgGym from "@/data/06.jpg";
import { CITY_FILTERS, GYMS, RACES, SESSIONS, type CityId } from "@/data/listings";

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  city: CityId;
  onCityChange: (cityId: CityId, hash: string) => void;
  onSearchSubmit: () => void;
}

const HERO_SLIDES: ReadonlyArray<{
  id: string;
  label: string;
  src: StaticImageData;
  position: string;
}> = [
    { id: "sled", label: "Sled push lane", src: bgSled, position: "center center" },
    { id: "arena", label: "Race arena", src: bgArena, position: "center center" },
    { id: "doubles", label: "Doubles run", src: bgDoubles, position: "center 28%" },
    { id: "team", label: "Team sled relays", src: bgTeam, position: "center 22%" },
    { id: "lunges", label: "Sandbag lunges", src: bgLunges, position: "center 22%" },
    { id: "gym", label: "Training turf", src: bgGym, position: "center center" },
  ];

export function HeroSection({
  searchQuery,
  onSearchChange,
  city,
  onCityChange,
  onSearchSubmit,
}: HeroSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState<number[]>([0, 1]);
  const [isPaused, setIsPaused] = useState(false);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const nextIdx = (slideIndex + 1) % HERO_SLIDES.length;
    setLoadedSlides((prev) => {
      if (prev.includes(slideIndex) && prev.includes(nextIdx)) return prev;
      const merged = new Set(prev);
      merged.add(slideIndex);
      merged.add(nextIdx);
      return Array.from(merged);
    });
  }, [slideIndex]);

  useEffect(() => {
    if (isPaused) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el || typeof window === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      el.style.transform = "";
      return;
    }

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      if (window.innerWidth <= 1024) {
        el.style.transform = "";
        return;
      }
      const offset = Math.min(window.scrollY * 0.14, 72);
      el.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearchSubmit();
  };

  return (
    <section className="hero-fullbleed" aria-labelledby="hero-heading">
      <div ref={carouselRef} className="hero-carousel" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero-slide${index === slideIndex ? " is-active" : ""}`}
          >
            {loadedSlides.includes(index) ? (
              <Image
                src={slide.src}
                alt=""
                fill
                priority={index === 0}
                sizes="100vw"
                className="hero-bg-photo"
                style={{ objectPosition: slide.position }}
              />
            ) : null}
          </div>
        ))}
      </div>

      <div className="hero-bg-scrim hero-bg-scrim--dark" aria-hidden="true" />
      <div className="hero-center-blur" aria-hidden="true" />

      <div className="hero-fullbleed-inner">
        <div className="hero-copy hero-copy--centered hero-copy--tall">
          <div className="hero-text-center">
            <div className="hero-eyebrow">Race Prep · HYROX sims in India &amp; London</div>
            <h1 id="hero-heading" className="hero-title hero-title--display">
              Hyrox sims near you, in one place
            </h1>
            <p className="hero-subtitle hero-subtitle--centered">
              Find HYROX simulation sessions, official races and training gyms. Compare dates, venues and prices before booking directly with the organiser.
            </p>
          </div>

          <form
            className="hero-search-form hero-search-form--narrow"
            role="search"
            aria-label="Search events and locations"
            onSubmit={handleSubmit}
          >
            <div className="hero-search-field">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                className="hero-search-icon"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M20 20l-3.5-3.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <input
                id="hero-search"
                type="search"
                enterKeyHint="search"
                className="hero-search-input"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search events or area..."
                aria-label="Search events, gyms, races or locations"
              />
            </div>

            <div className="hero-search-divider" aria-hidden="true" />

            <div className="hero-location-field">
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                className="hero-search-icon"
                aria-hidden="true"
              >
                <path
                  d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="12" cy="10" r="2" stroke="currentColor" strokeWidth="2" />
              </svg>
              <select
                className="hero-location-select"
                value={city}
                onChange={(e) => {
                  const nextId = e.target.value as CityId;
                  const matched = CITY_FILTERS.find((f) => f.id === nextId);
                  onCityChange(nextId, matched?.hash || "#all");
                }}
                aria-label="Filter by city or location"
              >
                {CITY_FILTERS.map((filter) => (
                  <option key={filter.id} value={filter.id}>
                    {filter.label}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn-primary hero-search-btn">
              Search
            </button>
          </form>

          <div className="hero-stats hero-stats--centered" aria-label="Directory summary">
            <div className="stat-tile">
              <span className="stat-value">{SESSIONS.length}</span>
              <span className="stat-label">sessions listed</span>
            </div>
            <div className="stat-tile">
              <span className="stat-value">{RACES.length}</span>
              <span className="stat-label">upcoming races</span>
            </div>
            <div className="stat-tile">
              <span className="stat-value">{GYMS.length}</span>
              <span className="stat-label">gyms that run sims</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-carousel-controls" role="group" aria-label="Hero image carousel controls">
        <div className="hero-dots">
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              className="hero-dot"
              aria-label={`Show ${slide.label} (${index + 1} of ${HERO_SLIDES.length})`}
              aria-pressed={index === slideIndex}
              onClick={() => setSlideIndex(index)}
            />
          ))}
        </div>

        <button
          type="button"
          className="hero-pause-btn"
          aria-label={isPaused ? "Play background carousel" : "Pause background carousel"}
          aria-pressed={isPaused}
          onClick={() => setIsPaused((prev) => !prev)}
        >
          {isPaused ? (
            <svg viewBox="0 0 14 14" width="11" height="11" fill="currentColor" aria-hidden="true">
              <polygon points="3,2 12,7 3,12" />
            </svg>
          ) : (
            <svg viewBox="0 0 14 14" width="11" height="11" fill="currentColor" aria-hidden="true">
              <rect x="3" y="2.5" width="2.8" height="9" rx="0.8" />
              <rect x="8.2" y="2.5" width="2.8" height="9" rx="0.8" />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
}
