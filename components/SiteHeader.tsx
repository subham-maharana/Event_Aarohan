"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/listings";
import { BrandLogo } from "./BrandLogo";

export type NavKey = "sims" | "races" | "gyms" | "list";

interface SiteHeaderProps {
  activeNav: NavKey;
  onNavigate?: (hash: string) => void;
}

export function SiteHeader({ activeNav, onNavigate }: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrolled = () => {
      setIsScrolled(window.scrollY > 16);
    };
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  const handleLinkClick = (hash: string) => {
    onNavigate?.(hash);
  };

  return (
    <div className="site-header-wrap">
      <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
        <a
          className="brand-link"
          href="#all"
          aria-label={`${SITE_CONFIG.brandSpoken} ${SITE_CONFIG.productName}`}
          onClick={() => handleLinkClick("#all")}
        >
          <span className="brand-mark" aria-hidden="true">
            <BrandLogo width={15} height={14} stroke="#FFFFFF" secondaryOpacity={0.4} />
          </span>
          <span className="brand-wordmark">{SITE_CONFIG.brandName}</span>
          <span className="brand-divider">{SITE_CONFIG.productName}</span>
        </a>

        <nav className="main-nav" aria-label="Primary navigation">
          <a
            className={`nav-link${activeNav === "sims" ? " is-active" : ""}`}
            href="#all"
            onClick={() => handleLinkClick("#all")}
          >
            Hyrox sims
          </a>
          <a
            className={`nav-link${activeNav === "races" ? " is-active" : ""}`}
            href="#races"
            onClick={() => handleLinkClick("#races")}
          >
            Races
          </a>
          <a
            className={`nav-link${activeNav === "gyms" ? " is-active" : ""}`}
            href="#gyms"
            onClick={() => handleLinkClick("#gyms")}
          >
            Gyms
          </a>
          <a
            className={`nav-link is-cta${activeNav === "list" ? " is-active" : ""}`}
            href="#list"
            onClick={() => handleLinkClick("#list")}
          >
            List your session
          </a>
        </nav>
      </header>
    </div>
  );
}
