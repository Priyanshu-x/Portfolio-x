import { useEffect, useState, useCallback, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, Command as CommandIcon, Sun, Moon } from "lucide-react";
import { PortfolioTheme } from "@/hooks/usePortfolioTheme";
import BrandLogo from "@/components/ui/BrandLogo";
import { NAV_ITEMS } from "./navigation";
import MobileMenu from "./MobileMenu";
import SoftBodyTerminalButton from "./SoftBodyTerminalButton";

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
  const reducedMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");
  const [hoveredNavId, setHoveredNavId] = useState<string | null>(null);
  const [bulletSpin, setBulletSpin] = useState(0);
  const prevTargetIdxRef = useRef(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const bulletTargetId = hoveredNavId ?? activeSection;

  useEffect(() => {
    if (hoveredNavId !== null) return;
    const activeIdx = NAV_ITEMS.findIndex((item) => item.id === activeSection);
    if (activeIdx >= 0) {
      prevTargetIdxRef.current = activeIdx;
    }
  }, [activeSection, hoveredNavId]);

  const updateHoveredNav = (nextId: string | null) => {
    setHoveredNavId(nextId);
    const resolvedId = nextId ?? activeSection;
    const nextIdx = NAV_ITEMS.findIndex((item) => item.id === resolvedId);
    if (nextIdx >= 0 && nextIdx !== prevTargetIdxRef.current) {
      const dir = nextIdx > prevTargetIdxRef.current ? 1 : -1;
      prevTargetIdxRef.current = nextIdx;
      setBulletSpin((prev) => prev + dir * 240);
    }
  };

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
          {/* Brand Mark */}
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
            <BrandLogo size={34} />
            <span className="hidden lg:flex flex-col leading-none">
              <span className="font-display text-[13px] font-medium text-[var(--color-text)]">
                Priyanshu Kushwaha
              </span>
              <span className="font-mono text-[10px] text-[var(--color-text-muted)] mt-1">
                Code · Cloud · Security
              </span>
            </span>
          </a>

          {/* Desktop Navigation Links — Rolling Roulette Bullet & Slot Text Roll */}
          {!isTerminalMode && (
            <nav
              aria-label="Primary"
              onMouseLeave={() => updateHoveredNav(null)}
              className="hidden md:flex items-center gap-0.5"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                const isHovered = hoveredNavId === item.id;
                const hasBullet = bulletTargetId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    data-nav-id={item.id}
                    data-bullet-active={hasBullet ? "true" : "false"}
                    onMouseEnter={() => updateHoveredNav(item.id)}
                    onFocus={() => updateHoveredNav(item.id)}
                    onBlur={() => updateHoveredNav(null)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(item.href);
                    }}
                    aria-current={isActive ? "location" : undefined}
                    className={`group/nav relative inline-flex items-center pl-4 pr-2.5 py-1.5 text-[13px] font-medium transition-colors rounded-[var(--radius-control)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                      isActive || isHovered
                        ? "text-[var(--color-text)]"
                        : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                    }`}
                  >
                    {hasBullet && (
                      <span
                        aria-hidden="true"
                        className="absolute left-1.5 inset-y-0 flex items-center pointer-events-none"
                      >
                        <motion.span
                          layoutId="navbar-rollet-bullet"
                          data-rollet-bullet
                          animate={
                            reducedMotion ? { rotate: 0 } : { rotate: bulletSpin }
                          }
                          transition={{
                            layout: { type: "spring", stiffness: 420, damping: 28 },
                            rotate: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                          }}
                          className="inline-flex items-center justify-center"
                        >
                          <svg
                            width="7"
                            height="7"
                            viewBox="0 0 8 8"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx="4"
                              cy="4"
                              r="3.2"
                              fill="var(--color-accent-text)"
                            />
                            <circle
                              cx="5.2"
                              cy="2.8"
                              r="0.85"
                              fill="var(--color-bg)"
                            />
                          </svg>
                        </motion.span>
                      </span>
                    )}

                    <span
                      className={`relative inline-flex flex-col h-[1.4em] overflow-hidden leading-[1.4em] transition-transform duration-200 ${
                        hasBullet && !reducedMotion ? "translate-x-0.5" : "translate-x-0"
                      }`}
                    >
                      <span
                        className={`block transition-transform duration-300 ease-out ${
                          isHovered && !reducedMotion
                            ? "-translate-y-full"
                            : "translate-y-0"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`block text-[var(--color-accent-text)] transition-transform duration-300 ease-out ${
                          isHovered && !reducedMotion
                            ? "-translate-y-full"
                            : "translate-y-0"
                        }`}
                      >
                        {item.label}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`absolute left-4 right-2.5 -bottom-0.5 h-[1.5px] bg-[var(--color-accent-text)] transition-opacity duration-200 ${
                        isActive && !hoveredNavId ? "opacity-100" : "opacity-0"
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

            <SoftBodyTerminalButton
              isTerminalMode={isTerminalMode}
              onToggleMode={onToggleMode}
            />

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
