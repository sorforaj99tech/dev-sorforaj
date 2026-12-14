"use client";

import { useEffect, useRef } from "react";

interface ModalProps {
  isOpen: boolean;
  kicker?: string;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function Modal({ isOpen, kicker, title, onClose, children }: ModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <article className="modal-panel">
        <header className="modal-header">
          <div>
            {kicker ? <span className="kicker">{kicker}</span> : null}
            <h3
              id="modal-title"
              style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "0.25rem" }}
            >
              {title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={onClose}
            aria-label="Close modal"
          >
            Close [ESC]
          </button>
        </header>
        <div className="modal-body">{children}</div>
      </article>
    </div>
  );
}
