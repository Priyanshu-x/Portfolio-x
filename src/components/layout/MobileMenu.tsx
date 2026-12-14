import { useEffect, useRef } from "react";
import { X, Terminal, LayoutGrid, ArrowUpRight, Sun, Moon } from "lucide-react";
import { PortfolioTheme } from "@/hooks/usePortfolioTheme";
import { profile } from "@/data/portfolio";
import BrandLogo from "@/components/ui/BrandLogo";
import { NAV_ITEMS } from "./navigation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  isTerminalMode: boolean;
  onToggleMode: () => void;
  theme: PortfolioTheme;
  onToggleTheme: () => void;
  onNavigate: (href: string) => void;
}

const MobileMenu = ({
  isOpen,
  onClose,
  activeSection,
  isTerminalMode,
  onToggleMode,
  theme,
  onToggleTheme,
  onNavigate,
}: MobileMenuProps) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 md:hidden backdrop-blur-md flex flex-col justify-between px-5 py-6"
      style={{ backgroundColor: "rgba(var(--color-bg-rgb), 0.97)" }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
        <div className="inline-flex items-center gap-2.5">
          <BrandLogo size={30} mode="footer" />
          <span className="font-display text-sm font-semibold tracking-tight text-[var(--color-text)]">
            {profile.name}
          </span>
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-border-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
          <X size={18} strokeWidth={1.75} />
        </button>
      </div>

      {/* Navigation Links */}
      <nav aria-label="Mobile sections" className="my-auto py-8">
        <ul className="flex flex-col divide-y divide-[var(--color-border)]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.href);
                    onClose();
                  }}
                  className={`flex items-center justify-between py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-sm ${
                    isActive
                      ? "text-[var(--color-text)]"
                      : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[var(--color-text-muted)]">
                      {item.index}
                    </span>
                    <span className="font-display text-2xl font-medium tracking-tight">
                      {item.label}
                    </span>
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-text)]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Controls & Links */}
      <div className="border-t border-[var(--color-border)] pt-5 flex flex-col gap-3">
        <button
          type="button"
          onClick={onToggleTheme}
          className="w-full inline-flex items-center justify-between px-4 py-3 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] text-sm font-mono text-[var(--color-text)] hover:border-[var(--color-border-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
          <span className="inline-flex items-center gap-2.5">
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            <span>{theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}</span>
          </span>
          <span className="text-xs text-[var(--color-text-muted)]">
            {theme === "dark" ? "Light" : "Dark"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            onClose();
            onToggleMode();
          }}
          className="w-full inline-flex items-center justify-between px-4 py-3 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] text-sm font-mono text-[var(--color-text)] hover:border-[var(--color-border-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
          <span className="inline-flex items-center gap-2.5">
            {isTerminalMode ? <LayoutGrid size={16} /> : <Terminal size={16} />}
            <span>{isTerminalMode ? "Exit Terminal Mode" : "Open Terminal Mode"}</span>
          </span>
          <span className="text-xs text-[var(--color-text-muted)]">Ctrl + `</span>
        </button>

        <div className="flex items-center justify-between text-xs font-mono text-[var(--color-text-muted)]">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--color-text)] transition-colors"
          >
            GitHub <ArrowUpRight size={13} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--color-text)] transition-colors"
          >
            LinkedIn <ArrowUpRight size={13} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1 hover:text-[var(--color-text)] transition-colors"
          >
            Email <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
