"use client";

import { useState } from "react";
import { PROFILE } from "@/data/profile";
import { SOCIALS } from "@/data/socials";

const FOOTER_INDEX = [
  { index: "00", label: "Overview", href: "#main-content" },
  { index: "01", label: "About & Thesis", href: "#about" },
  { index: "02", label: "Project Stories", href: "#projects" },
  { index: "03", label: "Experience Ledger", href: "#experience" },
  { index: "04", label: "CT Field Notes", href: "#notes" },
  { index: "05", label: "Social Linkup", href: "#links" }
];

export function SocialsFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIALS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section
        id="links"
        className="section-band section-band--muted"
        aria-labelledby="links-heading"
      >
        <div className="container">
          <header className="section-header section-header--split">
            <div>
              <span className="kicker">
                <span className="kicker__index">05</span>
                <span>SOCIAL LINKUP &amp; COLLABORATION</span>
              </span>
              <h2
                id="links-heading"
                className="section-title"
                style={{ marginTop: "0.6rem" }}
              >
                Find me on the timeline or reach out directly.
              </h2>
            </div>
            <p className="section-lead">{SOCIALS.availabilityNote}</p>
          </header>

          <div className="links-grid">
            <div className="social-cards">
              {SOCIALS.channels.map((channel) => (
                <a
                  key={channel.platform}
                  className="card-interactive social-card"
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        marginBottom: "0.22rem"
                      }}
                    >
                      <span className="social-card__platform">{channel.platform}</span>
                      <span
                        className="tag tag--muted"
                        style={{ padding: "0.1rem 0.38rem", fontSize: "0.66rem" }}
                      >
                        {channel.badge}
                      </span>
                    </div>
                    <div className="social-card__handle">{channel.handle}</div>
                    <p
                      style={{
                        fontSize: "0.82rem",
                        color: "var(--ink-secondary)",
                        marginTop: "0.28rem"
                      }}
                    >
                      {channel.description}
                    </p>
                  </div>
                  <span className="social-card__arrow" aria-hidden="true">
                    -&gt;
                  </span>
                </a>
              ))}
            </div>

            <aside
              className="collab-box"
              aria-label="Direct contact and collaboration inquiry"
            >
              <span className="kicker">
                <span className="kicker__index">INQUIRY</span>
                <span>DIRECT CHANNEL</span>
              </span>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 700, lineHeight: 1.22 }}>
                Need a grounded second pair of eyes on a Web3 product or testnet launch?
              </h3>
              <p style={{ fontSize: "0.94rem", color: "var(--ink-secondary)" }}>
                Available for early product UX teardowns, Arc/EVM testnet QA
                coordination, market-structure research briefs, and community operations.
              </p>

              <div className="collab-box__email-row">
                <span>{SOCIALS.email}</span>
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={handleCopyEmail}
                >
                  {copied ? "Copied!" : "Copy Email"}
                </button>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem" }}>
                <a
                  className="btn btn--primary"
                  href={SOCIALS.primaryDmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Message on X -&gt;
                </a>
                <a
                  className="btn btn--lime"
                  href={`mailto:${SOCIALS.email}?subject=CT%20Collaboration%20%2F%20Product%20Inquiry`}
                >
                  Send Email
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <footer className="site-footer" aria-label="Site footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <div className="footer-brand__mark">
                <span className="footer-brand__badge">{PROFILE.brandCode}</span>
                <span>{PROFILE.name.toUpperCase()}</span>
                <span style={{ color: "rgba(244, 241, 234, 0.55)" }}>
                  {PROFILE.handle}
                </span>
              </div>

              <p className="footer-brand__copy">
                CT builder, on-chain researcher, and product operator focused on legible
                consumer Web3 interfaces, market structure analysis, and verifiable
                execution.
              </p>

              <div className="footer-status-pill">
                <span className="live-dot" aria-hidden="true" />
                <span>ACTIVE · ARC TESTNET &amp; EVM · UTC+06:00</span>
              </div>

              <a className="footer-top-btn" href="#main-content">
                Back to Top ^
              </a>
            </div>

            <nav className="footer-col" aria-label="Footer navigation">
              <h3 className="footer-col__title">01 / Sitemap Index</h3>
              <ul className="footer-links">
                {FOOTER_INDEX.map((item) => (
                  <li key={item.href}>
                    <a className="footer-link" href={item.href}>
                      <span>{item.label}</span>
                      <span className="footer-link__idx">{item.index}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="footer-col">
              <h3 className="footer-col__title">02 / Verified Channels</h3>
              <ul className="footer-links">
                {SOCIALS.channels.slice(0, 4).map((channel) => (
                  <li key={channel.platform}>
                    <a
                      className="footer-link"
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{channel.platform}</span>
                      <span className="footer-link__idx">{channel.handle}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a className="footer-link" href={`mailto:${SOCIALS.email}`}>
                    <span>Email</span>
                    <span className="footer-link__idx">{SOCIALS.email}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-colophon">
            <div>
              <span className="footer-accent">SIGNAL OVER NOISE</span>
              <span> · &copy; 2026 {PROFILE.name}. All rights reserved.</span>
            </div>
            <div className="footer-colophon__meta">
              <span>STACK: NEXT.JS 15 / TYPESCRIPT / ZERO DB</span>
              <span>EDITION: 2026.12</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
