"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/profile";
import { SOCIALS } from "@/data/socials";

const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#notes", label: "CT Notes" },
  { href: "#links", label: "Links" }
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.querySelector<HTMLElement>(item.href)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand-mark" href="#main-content" aria-label={`${PROFILE.name} home`}>
          <span className="brand-mark__badge">{PROFILE.brandCode}</span>
          <span>{PROFILE.name.toUpperCase()}</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              className={`nav-link${activeHref === item.href ? " is-active" : ""}`}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            className="btn btn--lime btn--sm"
            href={SOCIALS.primaryDmUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {SOCIALS.primaryDmLabel} -&gt;
          </a>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav id="mobile-nav" className="nav-mobile" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              className={`nav-link${activeHref === item.href ? " is-active" : ""}`}
              href={item.href}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
