import { SITE_CONFIG } from "@/data/listings";

export function ListSessionPanel() {
  const numericPhone = (SITE_CONFIG.whatsappNumber || "").replace(/[^\d]/g, "");

  return (
    <section
      id="list"
      className="glass-panel list-session-panel"
      aria-labelledby="list-session-heading"
    >
      <div className="list-session-copy">
        <h2 id="list-session-heading" className="list-session-title">
          Running a sim at your gym?
        </h2>
        <p className="list-session-text">
          Send the date, time, price and booking link on WhatsApp. We add it the same day, free.
        </p>
      </div>

      <div>
        {numericPhone ? (
          <a
            className="btn-primary"
            href={`https://wa.me/${numericPhone}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Message on WhatsApp →
          </a>
        ) : (
          <div className="whatsapp-box">{SITE_CONFIG.whatsappUnsetText}</div>
        )}
      </div>
    </section>
  );
}
