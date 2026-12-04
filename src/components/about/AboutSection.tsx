import { ArrowUpRight, Download } from "lucide-react";
import { profile, education } from "@/data/portfolio";
import Reveal from "@/motion/Reveal";
import TextReveal from "@/motion/TextReveal";

interface AboutSectionProps {
  onOpenResume: () => void;
}

const AboutSection = ({ onOpenResume }: AboutSectionProps) => {
  const currentEdu = education[0];

  const profileRows = [
    { label: "Current Focus", value: profile.focus },
    {
      label: "Education",
      value: `${currentEdu.degree} — ${currentEdu.specialization} (${currentEdu.institution}, ${currentEdu.period})`,
    },
    { label: "Location", value: profile.location },
  ];

  return (
    <section
      id="about"
      className="editorial-section border-b border-[var(--color-border)] bg-[var(--color-bg)]"
    >
      <div className="editorial-container">
        <div className="editorial-grid items-start gap-y-10">
          {/* Left Asymmetric Column — Title */}
          <TextReveal className="col-span-4 md:col-span-3 lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="font-mono text-xs text-[var(--color-accent-text)]">01</span>
              <span className="h-px w-6 bg-[var(--color-border)]" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                Profile
              </span>
            </div>
            <h2 className="type-section text-[var(--color-text)]">
              A little about what I do.
            </h2>
          </TextReveal>

          {/* Right Column — Concise Engineering Bio + Profile Specifications */}
          <Reveal delayMs={90} className="col-span-4 md:col-span-5 lg:col-span-7 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <p className="text-lg sm:text-xl text-[var(--color-text)] leading-relaxed font-normal">
                {profile.tagline}
              </p>
              <p className="text-base text-[var(--color-text-secondary)] leading-relaxed">
                {profile.bio}
              </p>
            </div>

            {/* Clean Specification Table */}
            <dl className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {profileRows.map((row) => (
                <div
                  key={row.label}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                >
                  <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-8 text-sm text-[var(--color-text-secondary)]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Quiet Direct Actions */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-border-hover)] hover:bg-[var(--color-surface-elevated)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                <Download size={15} className="text-[var(--color-accent-text)]" />
                <span>Download Resume</span>
              </button>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight size={13} />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
              >
                <span>{profile.email}</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
