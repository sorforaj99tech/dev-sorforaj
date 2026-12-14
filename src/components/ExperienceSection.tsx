import Image from "next/image";
import { EXPERIENCE, EXPERIENCE_META } from "@/data/experience";

export function ExperienceSection() {
  const { customizationNote, sidebarImage } = EXPERIENCE_META;

  return (
    <section
      id="experience"
      className="section-band section-band--surface"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <header className="section-header section-header--split">
          <div>
            <span className="kicker">
              <span className="kicker__index">03</span>
              <span>EXPERIENCE LEDGER</span>
            </span>
            <h2
              id="experience-heading"
              className="section-title"
              style={{ marginTop: "0.6rem" }}
            >
              Real work across research, product ops, and community QA.
            </h2>
          </div>
          <p className="section-lead">
            A grounded record of hands-on roles—focused on verifiable product
            contributions, clear writing, and practical Web3 execution rather than
            inflated titles.
          </p>
        </header>

        <div className="experience-layout">
          <aside
            className="experience-sidebar"
            aria-label="Ecosystem snapshot and customization guide"
          >
            <figure className="media-frame media-frame--shadow">
              <div className="media-frame__viewport media-frame__viewport--16x10">
                <Image
                  className="media-frame__img"
                  src={sidebarImage.src}
                  alt={sidebarImage.alt}
                  width={960}
                  height={600}
                />
              </div>
              <figcaption className="media-frame__caption">
                <span className="media-frame__caption-code">{sidebarImage.code}</span>
                <span>{sidebarImage.caption}</span>
              </figcaption>
            </figure>

            <div className="callout">
              <strong>Data Structure Note:</strong> {customizationNote}
            </div>
          </aside>

          <div className="experience-list">
            {EXPERIENCE.map((item) => (
              <article key={item.id} className="experience-item">
                <div className="experience-item__head">
                  <div>
                    <h3 className="experience-item__role">{item.role}</h3>
                    <div className="experience-item__org">{item.organization}</div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.45rem",
                      flexWrap: "wrap"
                    }}
                  >
                    <span className="tag tag--muted">{item.type}</span>
                    <span className="experience-item__period">{item.period}</span>
                  </div>
                </div>

                <p className="experience-item__summary">{item.summary}</p>

                <ul className="experience-item__bullets">
                  {item.contributions.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
