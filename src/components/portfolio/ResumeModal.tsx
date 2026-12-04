import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, Shield, Code2, Download } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ResumeModal = ({ isOpen, onClose }: ResumeModalProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ backgroundColor: "rgba(42, 10, 16, 0.55)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-7 relative shadow-2xl">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close resume selector"
          className="absolute top-5 right-5 inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:border-[var(--color-border-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
          <X size={16} strokeWidth={1.75} />
        </button>

        <div className="mb-6 pr-8">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-accent-text)]">
            Curriculum Vitae
          </span>
          <h3
            id="resume-modal-title"
            className="font-display text-xl font-semibold text-[var(--color-text)] tracking-tight mt-1"
          >
            Select role track
          </h3>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1.5 leading-relaxed">
            Choose the resume tailored to the engineering or security role you are evaluating.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <a
            href="/Resume Cyber.pdf"
            download="Priyanshu_Kushwaha_Cybersecurity_Resume.pdf"
            onClick={onClose}
            className="group flex items-center justify-between gap-4 p-4 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-bg)] hover:border-[var(--color-accent)]/60 hover:bg-[var(--color-surface-elevated)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="h-10 w-10 shrink-0 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-accent-text)] flex items-center justify-center">
                <Shield size={18} strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <h4 className="font-display text-sm font-semibold text-[var(--color-text)]">
                  Cybersecurity & Cloud
                </h4>
                <p className="text-xs text-[var(--color-text-muted)] truncate mt-0.5">
                  Endpoint telemetry, vulnerability assessment, hardening
                </p>
              </div>
            </div>
            <Download
              size={16}
              className="shrink-0 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent-text)] transition-colors"
            />
          </a>

          <a
            href="/Resume FSD.pdf"
            download="Priyanshu_Kushwaha_FullStack_Resume.pdf"
            onClick={onClose}
            className="group flex items-center justify-between gap-4 p-4 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-bg)] hover:border-[var(--color-accent)]/60 hover:bg-[var(--color-surface-elevated)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="h-10 w-10 shrink-0 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] group-hover:text-[var(--color-accent-text)] flex items-center justify-center transition-colors">
                <Code2 size={18} strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <h4 className="font-display text-sm font-semibold text-[var(--color-text)]">
                  Full-Stack Engineering
                </h4>
                <p className="text-xs text-[var(--color-text-muted)] truncate mt-0.5">
                  React, Node.js, Python, Docker, relational & NoSQL
                </p>
              </div>
            </div>
            <Download
              size={16}
              className="shrink-0 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent-text)] transition-colors"
            />
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ResumeModal;
