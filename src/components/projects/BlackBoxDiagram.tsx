import { Lock, Server, ShieldAlert, Terminal } from "lucide-react";

const BlackBoxDiagram = () => {
  return (
    <div className="w-full sm:aspect-[16/10] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-5 sm:p-7 flex flex-col justify-between gap-4 relative overflow-hidden">
      {/* Top Caption Bar — Explicitly Labelled */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border)] pb-3">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
          Architecture Illustration · Endpoint Telemetry Pipeline
        </span>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-accent-text)]">
          Fernet AES-128
        </span>
      </div>

      {/* Pipeline Nodes */}
      <div className="my-auto py-4 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 items-stretch relative">
        {/* Stage 1: Endpoint Agent */}
        <div className="rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-bg)] p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <Terminal size={16} className="text-[var(--color-text-secondary)]" />
            <span className="font-mono text-[10px] text-[var(--color-text-muted)]">01</span>
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-[var(--color-text)]">
              Endpoint Collector
            </p>
            <p className="font-mono text-[11px] text-[var(--color-text-muted)] mt-1 leading-relaxed">
              PyInstaller executable across 15+ tested environments
            </p>
          </div>
        </div>

        {/* Stage 2: Encrypted Transport & Flask Core */}
        <div className="rounded-[var(--radius-control)] border border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-contrast)] p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <Lock size={16} className="text-[var(--color-accent-contrast)]" />
            <span className="font-mono text-[10px] text-[var(--color-accent-contrast)] opacity-80">02</span>
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-[var(--color-accent-contrast)]">
              Flask Telemetry API
            </p>
            <p className="font-mono text-[11px] text-[var(--color-accent-contrast)] opacity-85 mt-1 leading-relaxed">
              Fernet-encrypted ingestion & automated assessment checks
            </p>
          </div>
        </div>

        {/* Stage 3: Threat Triage & Dashboard */}
        <div className="rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-bg)] p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <ShieldAlert size={16} className="text-[var(--color-text-secondary)]" />
            <span className="font-mono text-[10px] text-[var(--color-text-muted)]">03</span>
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-[var(--color-text)]">
              Threat Analysis & UI
            </p>
            <p className="font-mono text-[11px] text-[var(--color-text-muted)] mt-1 leading-relaxed">
              Gemini-assisted triage & centralized monitoring dashboard
            </p>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border)] text-[11px] font-mono text-[var(--color-text-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <Server size={12} className="text-[var(--color-text-muted)]" />
          <span>blackbox-v3.onrender.com</span>
        </span>
        <span>System diagram (non-screenshot)</span>
      </div>
    </div>
  );
};

export default BlackBoxDiagram;
