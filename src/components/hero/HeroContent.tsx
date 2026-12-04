import { ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import HeroActions from "./HeroActions";

interface HeroContentProps {
  onOpenResume: () => void;
  reducedMotion: boolean;
}

const HeroContent = ({ onOpenResume, reducedMotion }: HeroContentProps) => {
  const animClass = reducedMotion ? "" : "hero-stagger";

  return (
    <div className="relative z-20 max-w-[38rem] flex flex-col">
      {/* Supporting line */}
      <div
        className={`inline-flex items-center gap-2.5 mb-3.5 md:mb-5 ${animClass}`}
        style={!reducedMotion ? { animationDelay: "120ms" } : undefined}
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-text)]"
        />
        <span className="font-mono text-xs tracking-wider uppercase text-[var(--color-text-secondary)]">
          Code. Cloud. Security.
        </span>
      </div>

      {/* Dominant Editorial Headline */}
      <h1
        className={`type-hero text-[var(--color-text)] mb-4 md:mb-5 ${animClass}`}
        style={!reducedMotion ? { animationDelay: "220ms" } : undefined}
      >
        Building things that solve real problems.
      </h1>

      {/* Introduction */}
      <p
        className={`text-sm sm:text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-[34rem] mb-6 md:mb-8 ${animClass}`}
        style={!reducedMotion ? { animationDelay: "340ms" } : undefined}
      >
        I'm Priyanshu — a developer exploring the intersection of software engineering, cloud infrastructure and cybersecurity.
      </p>

      {/* Primary & Secondary CTAs */}
      <div
        className={`mb-7 md:mb-10 ${animClass}`}
        style={!reducedMotion ? { animationDelay: "440ms" } : undefined}
      >
        <HeroActions onOpenResume={onOpenResume} />
      </div>

      {/* Quiet Metadata & Social Links */}
      <div
        className={`pt-4 md:pt-6 border-t border-[var(--color-border)]/80 flex flex-wrap items-center gap-x-5 md:gap-x-6 gap-y-2 text-xs font-mono text-[var(--color-text-muted)] ${animClass}`}
        style={!reducedMotion ? { animationDelay: "540ms" } : undefined}
      >
        <span className="inline-flex items-center gap-1.5 text-[var(--color-text-secondary)]">
          <MapPin size={13} className="text-[var(--color-accent-text)]" />
          <span>{profile.location}</span>
        </span>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:text-[var(--color-text)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-sm"
        >
          <span>GitHub</span>
          <ArrowUpRight size={12} />
        </a>

        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:text-[var(--color-text)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-sm"
        >
          <span>LinkedIn</span>
          <ArrowUpRight size={12} />
        </a>

        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-1 hover:text-[var(--color-text)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-sm"
        >
          <span>Email</span>
          <ArrowUpRight size={12} />
        </a>
      </div>
    </div>
  );
};

export default HeroContent;
