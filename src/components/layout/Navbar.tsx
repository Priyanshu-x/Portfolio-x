import { useEffect, useState, useCallback } from "react";
import { Terminal, LayoutGrid, Menu, Command as CommandIcon, Sun, Moon } from "lucide-react";
import { PortfolioTheme } from "@/hooks/usePortfolioTheme";
import { NAV_ITEMS } from "./navigation";
import MobileMenu from "./MobileMenu";

interface NavbarProps {
  isTerminalMode: boolean;
  onToggleMode: () => void;
  onOpenCommandPalette?: () => void;
  theme: PortfolioTheme;
  onToggleTheme: () => void;
}

const Navbar = ({
  isTerminalMode,
  onToggleMode,
  onOpenCommandPalette,
  theme,
  onToggleTheme,
}: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Track scroll depth for subtle header compression and surface opacity
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section in viewport
  useEffect(() => {
    if (isTerminalMode) return;

    const observedElements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (observedElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    observedElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isTerminalMode]);

  const handleNavigate = useCallback((href: string) => {
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const targetId = href.replace(/^#/, "");
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(targetId);
    }
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,padding] duration-300 ease-out ${
          isScrolled || isTerminalMode
            ? "backdrop-blur-md border-b border-[var(--color-border)] py-3"
            : "bg-transparent border-b border-transparent py-5"
        }`}
        style={
          isScrolled || isTerminalMode
            ? { backgroundColor: "rgba(var(--color-bg-rgb), 0.92)" }
            : undefined
        }
      >
        <div className="editorial-container flex items-center justify-between gap-4">
          {/* PK Monogram */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              if (isTerminalMode) {
                onToggleMode();
              } else {
                handleNavigate("#top");
              }
            }}
            aria-label="Priyanshu Kushwaha — Back to top"
            className="group inline-flex items-center gap-3 rounded-[var(--radius-control)] py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] font-display text-xs font-semibold tracking-tight text-[var(--color-text)] group-hover:border-[var(--color-border-hover)] transition-colors">
              PK
            </span>
            <span className="hidden lg:flex flex-col leading-none">
              <span className="font-display text-[13px] font-medium text-[var(--color-text)]">
                Priyanshu Kushwaha
              </span>
              <span className="font-mono text-[10px] text-[var(--color-text-muted)] mt-1">
                Code · Cloud · Security
              </span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          {!isTerminalMode && (
            <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(item.href);
                    }}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative px-3 py-1.5 text-[13px] font-medium transition-colors rounded-[var(--radius-control)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                      isActive
                        ? "text-[var(--color-text)]"
                        : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-3 right-3 -bottom-0.5 h-[1.5px] bg-[var(--color-accent-text)] transition-opacity duration-200 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>
          )}

          {/* Right Actions: Theme Toggle + Command Palette + Terminal Shortcut + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex h-9 w-9 sm:h-auto sm:w-auto items-center justify-center sm:px-2.5 sm:py-1.5 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              {theme === "dark" ? (
                <Sun size={14} strokeWidth={1.75} />
              ) : (
                <Moon size={14} strokeWidth={1.75} />
              )}
            </button>

            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open command palette"
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] text-xs font-mono text-[var(--color-text-secondary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                <CommandIcon size={13} strokeWidth={1.75} />
                <span className="text-[11px]">K</span>
              </button>
            )}

            <button
              type="button"
              onClick={onToggleMode}
              aria-label={isTerminalMode ? "Switch to portfolio view" : "Open interactive terminal"}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-[var(--radius-control)] border text-xs font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                isTerminalMode
                  ? "border-[var(--color-accent)] bg-[var(--color-surface-elevated)] text-[var(--color-accent-text)]"
                  : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text)]"
              }`}
            >
              {isTerminalMode ? (
                <>
                  <LayoutGrid size={14} strokeWidth={1.75} />
                  <span>Portfolio</span>
                </>
              ) : (
                <>
                  <Terminal size={14} strokeWidth={1.75} />
                  <span>Terminal</span>
                  <kbd className="hidden lg:inline-block ml-1 px-1.5 py-0.5 text-[10px] rounded bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-muted)]">
                    ^`
                  </kbd>
                </>
              )}
            </button>

            {!isTerminalMode && (
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-border-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                <Menu size={18} strokeWidth={1.75} />
              </button>
            )}
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
        isTerminalMode={isTerminalMode}
        onToggleMode={onToggleMode}
        theme={theme}
        onToggleTheme={onToggleTheme}
        onNavigate={handleNavigate}
      />
    </>
  );
};

export default Navbar;
