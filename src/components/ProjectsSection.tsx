"use client";

import { useState } from "react";
import Image from "next/image";
import { PROJECTS } from "@/data/projects";
import type { ProjectStatus, ProjectStory } from "@/data/types";
import { Modal } from "./Modal";

type FilterOption = "All" | ProjectStatus;
const FILTERS: FilterOption[] = ["All", "Active", "Shipped", "Research"];

function getStatusClass(status: ProjectStatus): string {
  if (status === "Active") return "tag--status-active";
  if (status === "Shipped") return "tag--status-shipped";
  return "tag--status-research";
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectStory | null>(null);
  const [secondaryViewIds, setSecondaryViewIds] = useState<Record<string, boolean>>({});

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.status === activeFilter);

  const togglePreview = (projectId: string) => {
    setSecondaryViewIds((prev) => ({
      ...prev,
      [projectId]: !prev[projectId]
    }));
  };

  return (
    <section id="projects" className="section-band" aria-labelledby="projects-heading">
      <div className="container">
        <header className="section-header section-header--split">
          <div>
            <span className="kicker">
              <span className="kicker__index">02</span>
              <span>PROJECT STORIES &amp; CASE STUDIES</span>
            </span>
            <h2
              id="projects-heading"
              className="section-title"
              style={{ marginTop: "0.6rem" }}
            >
              Work shipped, torn down, and stress-tested.
            </h2>
          </div>
          <p className="section-lead">
            Every build or research artifact starts with a concrete UX or
            market-structure bottleneck—here is what was built, the trade-offs taken, and
            what actually held up.
          </p>
        </header>

        <div className="projects-controls">
          <div className="filter-bar" role="group" aria-label="Filter projects by status">
            {FILTERS.map((filter) => {
              const count =
                filter === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.status === filter).length;
              return (
                <button
                  key={filter}
                  type="button"
                  className="filter-pill"
                  aria-pressed={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter} ({count})
                </button>
              );
            })}
          </div>
          <span className="projects-count">
            Showing {filtered.length} of {PROJECTS.length} case studies
          </span>
        </div>

        <div className="projects-stack">
          {filtered.map((project) => {
            const useSecondary = Boolean(
              project.secondaryImage && secondaryViewIds[project.id]
            );
            const activeAsset =
              useSecondary && project.secondaryImage
                ? project.secondaryImage
                : project.image;

            return (
              <article key={project.id} className="project-story">
                <div className="project-story__media">
                  {project.secondaryImage ? (
                    <div className="project-story__gallery-strip">
                      <span className="mono" style={{ color: "var(--ink-secondary)" }}>
                        PREVIEW GALLERY (2)
                      </span>
                      <button
                        type="button"
                        className="tag"
                        style={{ cursor: "pointer", fontWeight: 600 }}
                        onClick={() => togglePreview(project.id)}
                      >
                        {useSecondary ? "Switch to App UI" : "Switch to Brand View"}
                      </button>
                    </div>
                  ) : null}

                  <div className="media-frame__viewport media-frame__viewport--4x3">
                    <Image
                      className="media-frame__img"
                      src={activeAsset.src}
                      alt={activeAsset.alt}
                      width={960}
                      height={720}
                    />
                  </div>
                  <div className="media-frame__caption">
                    <span className="media-frame__caption-code">{activeAsset.code}</span>
                    <span>{activeAsset.caption}</span>
                  </div>
                </div>

                <div className="project-story__content">
                  <div className="project-story__top">
                    <div className="project-story__id-title">
                      <span className="project-story__index">{project.index}</span>
                      <h3 className="project-story__title">{project.title}</h3>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
                      <span className="tag tag--muted">{project.timeframe}</span>
                      <span className={`tag ${getStatusClass(project.status)}`}>
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <div className="project-story__tags">
                    <span className="tag" style={{ fontWeight: 600 }}>
                      {project.category}
                    </span>
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag tag--muted">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="story-grid">
                    <div className="story-block">
                      <span className="story-block__label">01 / Context &amp; Problem</span>
                      <p className="story-block__text">{project.story.context}</p>
                    </div>
                    <div className="story-block">
                      <span className="story-block__label">02 / What Was Built</span>
                      <p className="story-block__text">{project.story.built}</p>
                    </div>
                    <div className="story-block">
                      <span className="story-block__label">03 / Key Trade-Offs</span>
                      <p className="story-block__text">{project.story.tradeoffs}</p>
                    </div>
                    <div className="story-block">
                      <span className="story-block__label">04 / Outcome &amp; Learning</span>
                      <p className="story-block__text">{project.story.outcome}</p>
                    </div>
                  </div>

                  <div className="project-story__footer">
                    <div className="project-story__links">
                      {project.links.map((link) =>
                        link.action === "open-modal" ? (
                          <button
                            key={link.label}
                            type="button"
                            className="btn btn--primary btn--sm"
                            onClick={() => setSelectedProject(project)}
                          >
                            {link.label} -&gt;
                          </button>
                        ) : (
                          <a
                            key={link.label}
                            className="btn btn--secondary btn--sm"
                            href={link.href ?? "#"}
                            target={link.external ? "_blank" : undefined}
                            rel={link.external ? "noopener noreferrer" : undefined}
                          >
                            {link.label}
                          </a>
                        )
                      )}
                    </div>
                    <span
                      className="mono"
                      style={{ fontSize: "0.74rem", color: "var(--ink-secondary)" }}
                    >
                      CASE {project.index} / {project.category.toUpperCase()}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedProject)}
        kicker={
          selectedProject
            ? `CASE STUDY ${selectedProject.index} // ${selectedProject.category.toUpperCase()}`
            : ""
        }
        title={selectedProject?.title ?? ""}
        onClose={() => setSelectedProject(null)}
      >
        {selectedProject ? (
          <>
            <figure className="media-frame">
              <div className="media-frame__viewport media-frame__viewport--16x10">
                <Image
                  className="media-frame__img"
                  src={selectedProject.image.src}
                  alt={selectedProject.image.alt}
                  width={960}
                  height={600}
                />
              </div>
              <figcaption className="media-frame__caption">
                <span className="media-frame__caption-code">
                  {selectedProject.image.code}
                </span>
                <span>{selectedProject.image.caption}</span>
              </figcaption>
            </figure>

            {selectedProject.secondaryImage ? (
              <figure className="media-frame">
                <div className="media-frame__viewport media-frame__viewport--16x10">
                  <Image
                    className="media-frame__img"
                    src={selectedProject.secondaryImage.src}
                    alt={selectedProject.secondaryImage.alt}
                    width={960}
                    height={600}
                  />
                </div>
                <figcaption className="media-frame__caption">
                  <span className="media-frame__caption-code">
                    {selectedProject.secondaryImage.code}
                  </span>
                  <span>{selectedProject.secondaryImage.caption}</span>
                </figcaption>
              </figure>
            ) : null}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              <span className={`tag ${getStatusClass(selectedProject.status)}`}>
                {selectedProject.status}
              </span>
              {selectedProject.stack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="story-grid">
              <div className="story-block">
                <span className="story-block__label">Context &amp; Problem</span>
                <p className="story-block__text">{selectedProject.story.context}</p>
              </div>
              <div className="story-block">
                <span className="story-block__label">Built &amp; Researched</span>
                <p className="story-block__text">{selectedProject.story.built}</p>
              </div>
              <div className="story-block">
                <span className="story-block__label">Key Trade-Offs</span>
                <p className="story-block__text">{selectedProject.story.tradeoffs}</p>
              </div>
              <div className="story-block">
                <span className="story-block__label">Outcome &amp; Learnings</span>
                <p className="story-block__text">{selectedProject.story.outcome}</p>
              </div>
            </div>

            <div
              style={{
                padding: "1rem",
                border: "var(--border-1)",
                background: "var(--bg-white)",
                display: "grid",
                gap: "0.65rem"
              }}
            >
              <span className="kicker">EXECUTION &amp; ARCHITECTURE NOTES</span>
              <ul style={{ display: "grid", gap: "0.45rem", fontSize: "0.92rem" }}>
                {selectedProject.deepDive.architecture.map((line, idx) => (
                  <li key={idx} style={{ paddingLeft: "1.1rem", position: "relative" }}>
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        color: "var(--accent-cobalt)",
                        fontFamily: "var(--font-mono)"
                      }}
                    >
                      -&gt;
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
              <p
                className="mono"
                style={{
                  fontSize: "0.76rem",
                  color: "var(--ink-secondary)",
                  borderTop: "var(--border-1)",
                  paddingTop: "0.6rem"
                }}
              >
                Note: {selectedProject.deepDive.metricsNote}
              </p>
            </div>
          </>
        ) : null}
      </Modal>
    </section>
  );
}
