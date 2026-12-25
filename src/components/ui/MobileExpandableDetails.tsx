import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface MobileExpandableDetailsProps {
  expandLabel: string;
  collapseLabel: string;
  children: ReactNode;
}

/**
 * Progressive disclosure wrapper for mobile screens (< 768px): keeps dense
 * details collapsed behind an accessible toggle on phones while preserving
 * full visibility on tablet and desktop breakpoints.
 */
const MobileExpandableDetails = ({
  expandLabel,
  collapseLabel,
  children,
}: MobileExpandableDetailsProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="md:hidden inline-flex items-center justify-between gap-2 w-full px-3.5 py-2 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] font-mono text-xs text-[var(--color-text-secondary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
      >
        <span>{open ? collapseLabel : expandLabel}</span>
        <ChevronDown
          size={14}
          className={`shrink-0 text-[var(--color-text-muted)] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div className={`${open ? "flex" : "hidden"} md:flex flex-col gap-5`}>
        {children}
      </div>
    </div>
  );
};

export default MobileExpandableDetails;
