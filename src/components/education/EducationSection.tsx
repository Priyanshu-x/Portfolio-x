import { ArrowUpRight, GraduationCap, ShieldCheck } from "lucide-react";
import { education, certifications } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/motion/Reveal";

const EducationSection = () => {
  return (
    <section
      id="education"
      className="editorial-section border-b border-[var(--color-border)] bg-[var(--color-bg)]"
    >
      <div className="editorial-container">
        <SectionHeading
          index="06"
          label="Background & Credentials"
          title="Education & Certifications."
        />

        <div className="editorial-grid items-start gap-y-10">
          {/* Education Block (Left 6 Cols) */}
          <Reveal className="col-span-4 md:col-span-4 lg:col-span-6 flex flex-col gap-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
              <GraduationCap size={15} className="text-[var(--color-accent-text)]" />
              <span>Academic Degree</span>
            </div>

            {education.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-7 flex flex-col gap-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[var(--color-text-muted)]">{edu.period}</span>
                  <span className="px-2.5 py-0.5 rounded border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-accent-text)]">
                    {edu.performance}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--color-text)] tracking-tight">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                    {edu.specialization} · {edu.institution}
                  </p>
                </div>

                <ul className="pt-4 border-t border-[var(--color-border)] flex flex-col gap-2">
                  {edu.highlights.map((h) => (
                    <li
                      key={h}
                      className="text-sm text-[var(--color-text-secondary)] flex items-start gap-2.5 leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 rounded-full bg-[var(--color-accent-text)] shrink-0"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>

          {/* Certifications & Lab Practice Block (Right 6 Cols) */}
          <Reveal delayMs={90} className="col-span-4 md:col-span-4 lg:col-span-6 flex flex-col gap-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
              <ShieldCheck size={15} className="text-[var(--color-accent-text)]" />
              <span>Certifications & Security Labs</span>
            </div>

            <div className="flex flex-col gap-4">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 flex flex-col gap-2.5 hover:border-[var(--color-border-hover)] transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-muted)]">
                        {cert.issuer}
                      </span>
                      <h3 className="font-display text-base font-semibold text-[var(--color-text)] mt-0.5">
                        {cert.name}
                      </h3>
                    </div>

                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 shrink-0 font-mono text-xs text-[var(--color-accent-text)] hover:text-[var(--color-text)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-sm"
                      >
                        <span>Profile</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>

                  {cert.note && (
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                      {cert.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
