import { experience } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/motion/Reveal";
import MobileExpandableDetails from "@/components/ui/MobileExpandableDetails";

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="editorial-section border-b border-[var(--color-border)]"
    >
      <div className="editorial-container">
        <SectionHeading
          index="04"
          label="Experience"
          title="Experience."
          subtitle="Applied software engineering, authentication hardening, and security practice."
        />

        <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {experience.map((item, idx) => (
            <Reveal key={`${item.company}-${item.role}`} delayMs={idx * 70}>
              <article className="py-8 md:py-10 editorial-grid items-start gap-y-5">
              {/* Left Period & Metadata Column */}
              <div className="col-span-4 md:col-span-3 lg:col-span-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--color-text-muted)]">
                  <span className="text-[var(--color-accent-text)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>/</span>
                  <span>{item.period}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">
                  {item.company}
                </h3>
                {!item.verified && (
                  <span className="inline-flex w-fit font-mono text-[10px] px-2 py-0.5 rounded border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)]">
                    Details pending certificate check
                  </span>
                )}
              </div>

              {/* Right Role & Technical Responsibilities Column */}
              <div className="col-span-4 md:col-span-5 lg:col-span-8 flex flex-col gap-4">
                <h4 className="font-display text-xl font-medium text-[var(--color-text)] tracking-tight">
                  {item.role}
                </h4>
                <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
                  {item.description}
                </p>

                <MobileExpandableDetails
                  expandLabel="View key responsibilities"
                  collapseLabel="Hide responsibilities"
                >
                  <ul className="flex flex-col gap-2 pt-1">
                    {item.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="text-sm text-[var(--color-text-secondary)] flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="font-mono text-xs text-[var(--color-accent-text)] mt-0.5">
                          $
                        </span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </MobileExpandableDetails>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
