import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";
import Reveal from "@/motion/Reveal";
import MobileExpandableDetails from "@/components/ui/MobileExpandableDetails";
import BlackBoxDiagram from "./BlackBoxDiagram";
import WfaOverviewVisual from "./WfaOverviewVisual";
import ProjectScreenshotFeed from "./ProjectScreenshotFeed";

interface FeaturedProjectProps {
  project: ProjectItem;
  reversed?: boolean;
}

const FeaturedProject = ({ project, reversed = false }: FeaturedProjectProps) => {
  const screenshots = project.images?.length
    ? project.images
    : project.image
      ? [project.image]
      : [];

  const renderVisual = () => {
    if (project.visualType === "architecture") {
      return <BlackBoxDiagram />;
    }
    if (project.visualType === "release-brief") {
      return <WfaOverviewVisual />;
    }
    if (screenshots.length > 0) {
      return (
        <ProjectScreenshotFeed
          images={screenshots}
          title={project.title}
          roundedClassName="rounded-[var(--radius-card)]"
        />
      );
    }
    return null;
  };

  return (
    <Reveal distance="medium" duration="medium">
      <article className="py-12 md:py-16 border-t border-[var(--color-border)]">
      {/* Top Meta Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-[var(--color-accent-text)]">PROJECT {project.number}</span>
          <span className="text-[var(--color-border-hover)]">/</span>
          <span className="uppercase tracking-wider text-[var(--color-text-muted)]">
            {project.category}
          </span>
        </div>

        <span className="font-mono text-[11px] px-2.5 py-1 rounded border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)]">
          {project.status}
        </span>
      </div>

      {/* Alternating Asymmetric Spread */}
      <div className="editorial-grid items-start gap-y-8">
        {/* Visual Column (7 cols on desktop) */}
        <div
          className={`col-span-4 md:col-span-8 lg:col-span-7 ${
            reversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          {renderVisual()}
          {project.visualCaption && (
            <p className="font-mono text-[11px] text-[var(--color-text-muted)] mt-2.5">
              {project.visualCaption}
            </p>
          )}
        </div>

        {/* Details Column (5 cols on desktop) */}
        <div
          className={`col-span-4 md:col-span-8 lg:col-span-5 flex flex-col gap-5 ${
            reversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <h3 className="type-project text-[var(--color-text)]">{project.title}</h3>

          <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
            {project.description}
          </p>

          <MobileExpandableDetails
            expandLabel="Read problem & highlights"
            collapseLabel="Hide problem & highlights"
          >
            {/* Problem Statement */}
            <div className="pt-4 border-t border-[var(--color-border)]">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] mb-1.5">
                Problem
              </h4>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {project.problem}
              </p>
            </div>

            {/* Implementation Highlights */}
            <div className="pt-4 border-t border-[var(--color-border)]">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] mb-2">
                Highlights
              </h4>
              <ul className="flex flex-col gap-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-[var(--color-text-secondary)] flex items-start gap-2 leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 rounded-full bg-[var(--color-accent-text)] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MobileExpandableDetails>

          {/* Tech Stack */}
          <div className="pt-4 border-t border-[var(--color-border)]">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] mb-2.5">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] px-2.5 py-1 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="pt-3 flex flex-wrap items-center gap-4">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius-control)] bg-[var(--color-accent)] text-[var(--color-accent-contrast)] text-xs font-semibold hover:bg-[var(--color-accent-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                <span>Live Demo</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] text-xs font-mono hover:border-[var(--color-border-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                <FolderGit2 size={14} className="text-[var(--color-text-secondary)]" />
                <span>GitHub</span>
                <ArrowUpRight
                  size={13}
                  className="text-[var(--color-text-muted)] transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
              </a>
            )}
          </div>
        </div>
      </div>
      </article>
    </Reveal>
  );
};

export default FeaturedProject;
