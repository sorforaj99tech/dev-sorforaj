"use client";

import { useState } from "react";
import { NOTES } from "@/data/notes";
import type { FieldDispatch } from "@/data/types";
import { Modal } from "./Modal";

export function NotesSection() {
  const topics = ["All", ...Array.from(new Set(NOTES.map((note) => note.topic)))];
  const [activeTopic, setActiveTopic] = useState<string>("All");
  const [selectedNote, setSelectedNote] = useState<FieldDispatch | null>(null);

  const filtered =
    activeTopic === "All"
      ? NOTES
      : NOTES.filter((note) => note.topic === activeTopic);

  return (
    <section id="notes" className="section-band" aria-labelledby="notes-heading">
      <div className="container">
        <header className="section-header section-header--split">
          <div>
            <span className="kicker">
              <span className="kicker__index">04</span>
              <span>CT NOTES &amp; FIELD DISPATCHES</span>
            </span>
            <h2
              id="notes-heading"
              className="section-title"
              style={{ marginTop: "0.6rem" }}
            >
              Short essays on mechanics, UX friction, and narrative cycles.
            </h2>
          </div>
          <p className="section-lead">
            Direct notes distilled from daily timeline observation, orderbook checks,
            and live testnet sprints. Click any entry to open the full dispatch.
          </p>
        </header>

        <div className="projects-controls">
          <div className="filter-bar" role="group" aria-label="Filter dispatches by topic">
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                className="filter-pill"
                aria-pressed={activeTopic === topic}
                onClick={() => setActiveTopic(topic)}
              >
                {topic}
              </button>
            ))}
          </div>
          <span className="projects-count">
            {filtered.length} dispatch{filtered.length === 1 ? "" : "es"}
          </span>
        </div>

        <div className="notes-list">
          {filtered.map((note) => (
            <article key={note.id} className="note-row">
              <div className="note-row__meta">
                <span style={{ fontWeight: 600, color: "var(--ink-primary)" }}>
                  {note.index} · {note.date}
                </span>
                <span>{note.readTime}</span>
                <div>
                  <span className="tag">{note.topic}</span>
                </div>
              </div>

              <div>
                <h3 className="note-row__title">{note.title}</h3>
                <p className="note-row__excerpt">{note.excerpt}</p>
              </div>

              <div>
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={() => setSelectedNote(note)}
                >
                  Read Dispatch -&gt;
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedNote)}
        kicker={
          selectedNote
            ? `FIELD DISPATCH ${selectedNote.index} // ${selectedNote.topic.toUpperCase()}`
            : ""
        }
        title={selectedNote?.title ?? ""}
        onClose={() => setSelectedNote(null)}
      >
        {selectedNote ? (
          <>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
                alignItems: "center",
                paddingBottom: "0.85rem",
                borderBottom: "var(--border-1)"
              }}
            >
              <span className="tag tag--status-active">{selectedNote.topic}</span>
              <span className="tag tag--muted">{selectedNote.date}</span>
              <span className="tag tag--muted">{selectedNote.readTime}</span>
            </div>
            <div style={{ display: "grid", gap: "1rem" }}>
              {selectedNote.body.map((paragraph, idx) => (
                <p
                  key={idx}
                  style={{
                    fontSize: "1rem",
                    lineHeight: 1.68,
                    color: "var(--ink-primary)"
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </>
        ) : null}
      </Modal>
    </section>
  );
}
