import Image from "next/image";
import { PROFILE } from "@/data/profile";

export function Hero() {
  const {
    eyebrowStatus,
    headline,
    headlineHighlight,
    summary,
    portrait,
    metaCard,
    statusStrip,
    handle
  } = PROFILE;

  const highlightIdx = headline.indexOf(headlineHighlight);
  const beforeHighlight =
    highlightIdx >= 0 ? headline.slice(0, highlightIdx) : headline;
  const afterHighlight =
    highlightIdx >= 0 ? headline.slice(highlightIdx + headlineHighlight.length) : "";

  return (
    <section className="section-band" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div>
          <div className="hero-eyebrow">
            <span className="live-dot" aria-hidden="true" />
            <span>{eyebrowStatus}</span>
            <span style={{ color: "var(--accent-cobalt)", fontWeight: 600 }}>
              {handle}
            </span>
          </div>

          <h1 id="hero-heading" className="hero-title">
            {highlightIdx >= 0 ? (
              <>
                {beforeHighlight}
                <span className="hero-title__highlight">{headlineHighlight}</span>
                {afterHighlight}
              </>
            ) : (
              headline
            )}
          </h1>

          <p className="hero-subtitle">{summary}</p>

          <div className="hero-cta-row">
            <a className="btn btn--primary" href="#projects">
              View Projects -&gt;
            </a>
            <a className="btn btn--secondary" href="#links">
              Social Linkup
            </a>
          </div>

          <div className="status-strip" role="region" aria-label="Current builder status">
            {statusStrip.map((cell) => (
              <div key={cell.label} className="status-cell">
                <span className="status-cell__label">{cell.label}</span>
                <span className="status-cell__value">{cell.value}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="hero-aside" aria-label="Portrait and field dossier">
          <figure className="media-frame media-frame--shadow">
            <div className="media-frame__viewport media-frame__viewport--1x1">
              <Image
                className="media-frame__img media-frame__img--top"
                src={portrait.src}
                alt={portrait.alt}
                width={800}
                height={800}
                priority
              />
            </div>
            <figcaption className="media-frame__caption">
              <span className="media-frame__caption-code">{portrait.code}</span>
              <span>{portrait.caption}</span>
            </figcaption>
          </figure>

          <div className="hero-meta-card">
            <div className="kicker" style={{ marginBottom: "0.25rem" }}>
              <span className="kicker__index">DOSSIER</span>
              <span>OPERATOR SNAPSHOT</span>
            </div>
            {metaCard.map((row) => (
              <div key={row.label} className="hero-meta-row">
                <span style={{ color: "var(--ink-secondary)" }}>{row.label}</span>
                <span style={{ fontWeight: 600, textAlign: "right" }}>{row.value}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
