import Image from "next/image";
import { PROFILE } from "@/data/profile";

export function About() {
  const { about } = PROFILE;

  return (
    <section
      id="about"
      className="section-band section-band--surface"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <header className="section-header section-header--split">
          <div>
            <span className="kicker">
              <span className="kicker__index">01</span>
              <span>ABOUT &amp; OPERATING THESIS</span>
            </span>
            <h2 id="about-heading" className="section-title" style={{ marginTop: "0.6rem" }}>
              {about.title}
            </h2>
          </div>
          <p className="section-lead">{about.lead}</p>
        </header>

        <div className="about-grid">
          <figure className="media-frame media-frame--shadow">
            <div className="media-frame__viewport media-frame__viewport--4x3">
              <Image
                className="media-frame__img"
                src={about.workspaceImage.src}
                alt={about.workspaceImage.alt}
                width={960}
                height={720}
              />
            </div>
            <figcaption className="media-frame__caption">
              <span className="media-frame__caption-code">{about.workspaceImage.code}</span>
              <span>{about.workspaceImage.caption}</span>
            </figcaption>
          </figure>

          <div className="about-copy">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
            <div className="callout" style={{ marginTop: "0.4rem" }}>
              <strong>Builder lens:</strong> Good on-chain research does not end at a
              thread—it feeds directly into better interfaces, clearer error states, and
              tighter community feedback loops.
            </div>
          </div>
        </div>

        <div className="principles-grid">
          {about.principles.map((item) => (
            <article key={item.index} className="principle-card">
              <span className="kicker">
                <span className="kicker__index">{item.index}</span>
                <span>OPERATING RULE</span>
              </span>
              <h3 className="principle-card__title">{item.title}</h3>
              <p className="principle-card__body">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
