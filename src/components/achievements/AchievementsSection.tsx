import { Award } from "lucide-react";
import { achievements } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/motion/Reveal";

const AchievementsSection = () => {
  return (
    <section
      id="achievements"
      className="editorial-section border-b border-[var(--color-border)] bg-[var(--color-bg)]"
    >
      <div className="editorial-container">
        <SectionHeading
          index="05"
          label="Recognition"
          title="Achievements."
          subtitle="National, regional, and university-level cybersecurity and engineering competitions."
        />

        <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {achievements.map((item, idx) => (
            <Reveal
              key={`${item.title}-${item.recognition}`}
              delayMs={idx * 50}
              distance="small"
            >
              <div className="py-6 md:py-7 editorial-grid items-baseline gap-y-2 hover:bg-[var(--color-surface)]/50 transition-colors px-2 -mx-2 rounded-[var(--radius-control)]">
              {/* Year / Status */}
              <div className="col-span-4 md:col-span-2 lg:col-span-2 font-mono text-xs text-[var(--color-text-muted)]">
                {item.year}
              </div>

              {/* Recognition Badge/Label */}
              <div className="col-span-4 md:col-span-3 lg:col-span-4 flex items-center gap-2.5">
                <Award
                  size={15}
                  strokeWidth={1.5}
                  className="text-[var(--color-accent-text)] shrink-0"
                />
                <span className="font-display text-base font-semibold text-[var(--color-text)]">
                  {item.recognition}
                </span>
              </div>

              {/* Event & Details */}
              <div className="col-span-4 md:col-span-3 lg:col-span-6 flex flex-col gap-1">
                <span className="text-sm font-medium text-[var(--color-text)]">
                  {item.title}
                </span>
                <span className="text-xs text-[var(--color-text-secondary)]">
                  {item.organization} — {item.details}
                </span>
              </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
