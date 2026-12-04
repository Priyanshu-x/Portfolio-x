import { ArrowUp, ArrowUpRight, Terminal } from "lucide-react";
import { profile } from "@/data/portfolio";
import { NAV_ITEMS } from "./navigation";

interface FooterProps {
  onOpenTerminal?: () => void;
}

const Footer = ({ onOpenTerminal }: FooterProps) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)]">
      <div className="editorial-container py-12 md:py-16">
        <div className="editorial-grid items-start gap-y-10">
          {/* Identity Column */}
          <div className="col-span-4 md:col-span-4 lg:col-span-5 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] font-display text-xs font-semibold text-[var(--color-text)]">
                PK
              </span>
              <span className="font-display text-sm font-medium text-[var(--color-text)]">
                {profile.name}
              </span>
            </div>
            <p className="text-sm text-[var(--color-text-muted)] max-w-sm leading-relaxed">
              Software engineering, cloud infrastructure, and cybersecurity systems.
            </p>
            <p className="font-mono text-xs text-[var(--color-text-muted)] mt-1">
              {profile.location}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="col-span-2 md:col-span-2 lg:col-span-3 flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-muted)]">
              Sections
            </span>
            <ul className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* External & Utility Column */}
          <div className="col-span-2 md:col-span-2 lg:col-span-4 flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-muted)]">
              Connect
            </span>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
                >
                  <span>Email</span>
                  <ArrowUpRight size={14} className="text-[var(--color-text-muted)]" />
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={14} className="text-[var(--color-text-muted)]" />
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} className="text-[var(--color-text-muted)]" />
                </a>
              </li>
              {onOpenTerminal && (
                <li className="pt-1">
                  <button
                    type="button"
                    onClick={onOpenTerminal}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--color-text-muted)] hover:text-[var(--color-accent-text)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-sm"
                  >
                    <Terminal size={13} />
                    <span>Launch Terminal Mode</span>
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Legal / Utility Bar */}
        <div className="mt-12 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-xs text-[var(--color-text-muted)]">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-sm"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
