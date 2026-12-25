import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/layout/Navbar";
import ScrollProgress from "@/components/layout/ScrollProgress";
import CommandPalette from "@/components/layout/CommandPalette";
import NormalMode from "@/components/portfolio/NormalMode";
import TerminalMode from "@/components/portfolio/TerminalMode";
import ResumeModal from "@/components/portfolio/ResumeModal";
import CursorAmbientLight from "@/motion/CursorAmbientLight";
import FloatingTechBackground from "@/motion/FloatingTechBackground";
import { usePortfolioTheme } from "@/hooks/usePortfolioTheme";

const Index = () => {
  const { theme, toggleTheme } = usePortfolioTheme();
  const [isTerminalMode, setIsTerminalMode] = useState(() => {
    return localStorage.getItem("portfolioMode") === "terminal";
  });
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);

  useEffect(() => {
    localStorage.setItem("portfolioMode", isTerminalMode ? "terminal" : "normal");
  }, [isTerminalMode]);

  const toggleMode = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setIsTerminalMode((prev) => !prev);
      setTimeout(() => setIsTransitioning(false), 100);
    }, 220);
  }, []);

  const navigateSection = useCallback((href: string) => {
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const targetId = href.replace(/^#/, "");
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  // Keyboard shortcut: Ctrl + ` to toggle Terminal, Esc to exit Terminal
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        toggleMode();
      }
      if (e.key === "Escape" && isTerminalMode && !commandOpen && !showResumeModal) {
        toggleMode();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isTerminalMode, toggleMode, commandOpen, showResumeModal]);

  return (
    <div
      id="top"
      className={`min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] relative ${
        isTransitioning ? "animate-morph" : ""
      }`}
    >
      <CursorAmbientLight disabled={isTerminalMode} />
      <FloatingTechBackground disabled={isTerminalMode} />
      <ScrollProgress disabled={isTerminalMode} />
      <Navbar
        isTerminalMode={isTerminalMode}
        onToggleMode={toggleMode}
        onOpenCommandPalette={() => setCommandOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      {isTerminalMode ? (
        <TerminalMode onToggleTheme={toggleTheme} />
      ) : (
        <NormalMode
          onOpenTerminal={() => {
            if (!isTerminalMode) toggleMode();
          }}
          onOpenResume={() => setShowResumeModal(true)}
        />
      )}
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onNavigateSection={navigateSection}
        onOpenResume={() => setShowResumeModal(true)}
        onToggleTerminal={toggleMode}
        isTerminalMode={isTerminalMode}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <ResumeModal
        isOpen={showResumeModal}
        onClose={() => setShowResumeModal(false)}
      />
    </div>
  );
};

export default Index;
