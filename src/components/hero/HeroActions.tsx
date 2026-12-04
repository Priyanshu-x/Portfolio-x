import { ArrowDownRight, Download } from "lucide-react";

interface HeroActionsProps {
  onOpenResume: () => void;
}

const HeroActions = ({ onOpenResume }: HeroActionsProps) => {
  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const projectsEl = document.getElementById("projects");
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3.5">
      <a
        href="#projects"
        onClick={handleScrollToProjects}
        className="group inline-flex h-11 items-center gap-2.5 px-5 rounded-[var(--radius-control)] bg-[var(--color-accent)] text-[var(--color-accent-contrast)] text-sm font-semibold tracking-tight hover:bg-[var(--color-accent-hover)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
      >
        <span>Explore Projects</span>
        <ArrowDownRight
          size={16}
          strokeWidth={2}
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
        />
      </a>

      <button
        type="button"
        onClick={onOpenResume}
        className="inline-flex h-11 items-center gap-2.5 px-5 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] text-sm font-medium tracking-tight hover:border-[var(--color-border-hover)] hover:bg-[var(--color-surface-elevated)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
      >
        <span>Download Resume</span>
        <Download size={15} strokeWidth={1.75} className="text-[var(--color-text-secondary)]" />
      </button>
    </div>
  );
};

export default HeroActions;
