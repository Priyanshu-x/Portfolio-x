import { FileSearch, Tag, PackageCheck } from "lucide-react";

const WfaOverviewVisual = () => {
  return (
    <div className="w-full sm:aspect-[16/10] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-5 sm:p-7 flex flex-col justify-between gap-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border)] pb-3">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
          Verified Release Record · Digital Forensics
        </span>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-success)]">
          v2.1.0 Shipped
        </span>
      </div>

      {/* Central Release Card */}
      <div className="my-auto py-4 flex flex-col gap-4">
        <div className="flex items-start gap-3.5">
          <div className="h-10 w-10 shrink-0 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] flex items-center justify-center text-[var(--color-accent-text)]">
            <FileSearch size={18} strokeWidth={1.75} />
          </div>
          <div>
            <p className="font-display text-base font-semibold text-[var(--color-text)]">
              WhatsApp Forensic Analyzer
            </p>
            <p className="text-xs text-[var(--color-text-secondary)] mt-1 leading-relaxed max-w-md">
              Packaged forensic analysis software distributed through versioned GitHub releases. Visual preview intentionally omits uncaptured UI mockups.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--color-text-muted)] uppercase">
              <Tag size={12} />
              <span>Release History</span>
            </div>
            <p className="font-mono text-xs text-[var(--color-text)] mt-1.5">
              v2.0.0 → v2.1.0
            </p>
          </div>

          <div className="rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--color-text-muted)] uppercase">
              <PackageCheck size={12} />
              <span>Repository</span>
            </div>
            <p className="font-mono text-xs text-[var(--color-text)] mt-1.5 truncate">
              Priyanshu-x/WFA-Releases
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border)] text-[11px] font-mono text-[var(--color-text-muted)]">
        <span>Release documentation view</span>
        <span>No fabricated screenshots</span>
      </div>
    </div>
  );
};

export default WfaOverviewVisual;
