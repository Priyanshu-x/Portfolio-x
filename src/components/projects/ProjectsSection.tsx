import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { projects } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/motion/Reveal";
import FeaturedProject from "./FeaturedProject";

const ProjectsSection = () => {
  const featured = projects.filter((p) => p.featured);
  const additional = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="editorial-section border-b border-[var(--color-border)] bg-[var(--color-bg)]"
    >
      <div className="editorial-container">
        <SectionHeading
          index="02"
          label="Selected Work"
          title="Selected Work."
          subtitle="Experiments, systems and tools built to solve real problems."
        />

        {/* Flagship Engineering Case Studies */}
        <div className="border-b border-[var(--color-border)]">
          {featured.map((project, idx) => (
            <FeaturedProject
              key={project.title}
              project={project}
              reversed={idx % 2 === 1}
            />
          ))}
        </div>

        {/* Additional Shipped Systems (File-Board, Chattr, FocusLock) */}
        <div className="mt-16 md:mt-20">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
              More Shipped Systems
            </h3>
            <span className="font-mono text-xs text-[var(--color-text-muted)]">
              {additional.length} projects
            </span>
          </div>

          <div className="editorial-grid gap-y-8">
            {additional.map((project, idx) => {
              const isPortrait = project.imageOrientation === "portrait";
              return (
                <Reveal
                  key={project.title}
                  delayMs={idx * 60}
                  distance="small"
                  className={`${
                    isPortrait
                      ? "col-span-4 md:col-span-8 lg:col-span-12"
                      : "col-span-4 md:col-span-4 lg:col-span-6"
                  } h-full`}
                >
                  <article className="h-full rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 flex flex-col justify-between gap-6 hover:border-[var(--color-border-hover)] transition-colors">
                  {isPortrait ? (
                    /* Dedicated horizontal spread for vertical mobile screenshot (FocusLock) */
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      <div className="md:col-span-4 flex justify-center">
                        {project.image && (
                          <div className="w-44 aspect-[9/19] rounded-[18px] border border-[var(--color-border-hover)] bg-[var(--color-bg)] p-1.5 overflow-hidden">
                            <img
                              src={project.image}
                              alt={`${project.title} Android screenshot`}
                              loading="lazy"
                              className="w-full h-full object-cover rounded-[12px]"
                            />
                          </div>
                        )}
                      </div>
                      <div className="md:col-span-8 flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-xs text-[var(--color-accent-text)]">
                            {project.number} / {project.category}
                          </span>
                          <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                            {project.status}
                          </span>
                        </div>
                        <h4 className="font-display text-2xl font-semibold text-[var(--color-text)] tracking-tight">
                          {project.title}
                        </h4>
                        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="font-mono text-[11px] px-2 py-0.5 rounded border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        {project.github && (
                          <div className="pt-2">
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 font-mono text-xs text-[var(--color-text)] hover:text-[var(--color-accent-text)] transition-colors"
                            >
                              <FolderGit2 size={14} />
                              <span>View Repository</span>
                              <ArrowUpRight size={13} />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    /* Landscape web application preview card */
                    <>
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-xs text-[var(--color-accent-text)]">
                            {project.number} / {project.category}
                          </span>
                          <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                            {project.status}
                          </span>
                        </div>

                        {project.image && (
                          <div className="group/img w-full aspect-[16/10] rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden">
                            <img
                              src={project.image}
                              alt={`${project.title} screenshot`}
                              loading="lazy"
                              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/img:scale-[1.02]"
                            />
                          </div>
                        )}

                        <h4 className="font-display text-xl font-semibold text-[var(--color-text)] tracking-tight">
                          {project.title}
                        </h4>

                        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex flex-col gap-4 pt-3 border-t border-[var(--color-border)]">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="font-mono text-[11px] px-2 py-0.5 rounded border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-4">
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text)] hover:text-[var(--color-accent-text)] transition-colors"
                            >
                              <span>Live Demo</span>
                              <ArrowUpRight size={13} />
                            </a>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
                            >
                              <FolderGit2 size={13} />
                              <span>GitHub</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
