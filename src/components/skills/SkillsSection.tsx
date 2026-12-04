import {
  Cloud,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Shield,
  Wrench,
} from "lucide-react";
import { skills } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/motion/Reveal";

const categoryIcons: Record<string, React.ElementType> = {
  "Programming Languages": Code2,
  "Frontend Development": Layout,
  "Backend Development": Server,
  Databases: Database,
  "Cloud & Infrastructure": Cloud,
  Cybersecurity: Shield,
  "Tools & Platforms": Wrench,
  "Core Areas": Cpu,
};

const SkillsSection = () => {
  const entries = Object.entries(skills);

  return (
    <section
      id="skills"
      className="editorial-section border-b border-[var(--color-border)] bg-[var(--color-bg)]"
    >
      <div className="editorial-container">
        <SectionHeading
          index="03"
          label="Technical Capabilities"
          title="Technical Capabilities."
          subtitle="Core languages, frameworks, infrastructure, and security tools applied across shipped software and lab environments."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {entries.map(([category, items], idx) => {
            const Icon = categoryIcons[category] ?? Cpu;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <Reveal
                key={category}
                delayMs={idx * 45}
                distance="small"
                className="h-full"
              >
                <div className="h-full group rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6 flex flex-col gap-5 hover:border-[var(--color-border-hover)] transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-[11px] text-[var(--color-accent-text)]">
                        {num}
                      </span>
                      <Icon
                        size={16}
                        strokeWidth={1.5}
                        className="text-[var(--color-text-muted)] group-hover:text-[var(--color-text)] transition-colors"
                      />
                    </div>
                    <h3 className="font-display text-base font-semibold text-[var(--color-text)] tracking-tight">
                      {category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] group-hover:text-[var(--color-text)] transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
