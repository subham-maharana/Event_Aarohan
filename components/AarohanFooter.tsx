import { SITE_CONFIG } from "@/data/listings";
import { BrandLogo } from "./BrandLogo";

interface AarohanFooterProps {
  basePath?: string;
  onNavigate?: (hash: string) => void;
}

export function AarohanFooter({ basePath = "", onNavigate }: AarohanFooterProps) {
  const handleLinkClick = (hash: string) => {
    onNavigate?.(hash);
  };
  const toHref = (hash: string) => `${basePath}${hash}`;

  return (
    <footer className="af">
      <div className="af-inner">
        <div className="af-top">
          <div className="af-brand">
            <a
              className="af-logo-row"
              href={toHref("#all")}
              aria-label={SITE_CONFIG.brandSpoken}
              onClick={() => handleLinkClick("#all")}
            >
              <BrandLogo width={22} height={20} stroke="#F3EFE6" secondaryOpacity={0.45} />
              <span className="af-logo">{SITE_CONFIG.brandName}</span>
            </a>
            <p className="af-tag">Race Prep · HYROX sims</p>
          </div>

          <nav aria-label="Explore">
            <h2>Explore</h2>
            <ul>
              <li>
                <a href={toHref("#all")} onClick={() => handleLinkClick("#all")}>
                  Hyrox sims
                </a>
              </li>
              <li>
                <a href={toHref("#races")} onClick={() => handleLinkClick("#races")}>
                  Races
                </a>
              </li>
              <li>
                <a href={toHref("#gyms")} onClick={() => handleLinkClick("#gyms")}>
                  Gyms
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Cities">
            <h2>Cities</h2>
            <ul>
              <li>
                <a href={toHref("#bangalore")} onClick={() => handleLinkClick("#bangalore")}>
                  Bangalore
                </a>
              </li>
              <li>
                <a href={toHref("#noida")} onClick={() => handleLinkClick("#noida")}>
                  Noida
                </a>
              </li>
              <li>
                <a href={toHref("#delhi-ncr")} onClick={() => handleLinkClick("#delhi-ncr")}>
                  Delhi NCR
                </a>
              </li>
              <li>
                <a href={toHref("#london")} onClick={() => handleLinkClick("#london")}>
                  London
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="For gyms">
            <h2>For gyms</h2>
            <ul>
              <li>
                <a href={toHref("#list")} onClick={() => handleLinkClick("#list")}>
                  List your session
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Where listings come from">
            <h2>Where listings come from</h2>
            <div className="af-sources-list">
              <div>Ticket sites: District, BookMyShow, Luma, India Running, Townscript.</div>
              <div>Instagram: gym and coach posts under the Hyrox city tags.</div>
              <div>Gym websites and messages from organisers.</div>
              <div>
                A listing marked &ldquo;confirm with gym&rdquo; came from a social post without a
                time or booking link.
              </div>
            </div>
          </nav>

          <div className="af-add">
            <h2>Add your sim</h2>
            <a className="af-card" href={toHref("#list")} onClick={() => handleLinkClick("#list")}>
              <strong>Running a sim at your gym?</strong>
              Send the date, time, price and booking link on WhatsApp. We add it the same day, free.
            </a>
          </div>
        </div>

        <div className="af-base">
          <p>© 2026 Aarohan. All rights reserved.</p>
          <p>Aarohan supports HYROX coaching</p>
        </div>

        <p className="af-note">
          Race Prep is a free calendar from Aarohan, which supports HYROX coaching. Not affiliated
          with HYROX. Times and prices come from the linked source; confirm with the gym before you
          travel.
        </p>
      </div>
    </footer>
  );
}
