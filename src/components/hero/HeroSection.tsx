import { useState } from "react";
import { HERO_BULBS, BulbSpec } from "./bulbData";
import HangingBulbsScene from "./HangingBulbsScene";
import HeroContent from "./HeroContent";
import WavyGridBackground from "./WavyGridBackground";
import { useReducedMotion } from "@/motion/useReducedMotion";

interface HeroSectionProps {
  onOpenResume: () => void;
}

const HeroSection = ({ onOpenResume }: HeroSectionProps) => {
  const reducedMotion = useReducedMotion();
  const [hoveredBulb, setHoveredBulb] = useState<BulbSpec | null>(null);
  const [selectedBulb, setSelectedBulb] = useState<BulbSpec | null>(null);

  const activeBulb = hoveredBulb ?? selectedBulb;

  return (
    <section
      aria-label="Introduction"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[var(--color-bg)] flex items-end lg:items-center pt-20 pb-6 md:pt-24 md:pb-12 lg:py-24"
    >
      {/* Layer 1 — Environment: warm canvas depth & wavy grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 62% 54% at 72% 36%, var(--color-hero-glow) 0%, transparent 74%)",
        }}
      />
      <WavyGridBackground />

      {/* Layer 2 — Hanging Technology Bulbs 3D Sculpture */}
      <div className="absolute inset-x-0 top-0 h-[40svh] md:h-full z-10">
        <HangingBulbsScene
          reducedMotion={reducedMotion}
          selectedId={selectedBulb?.id ?? null}
          onHoverBulb={setHoveredBulb}
          onSelectBulb={(bulb) =>
            setSelectedBulb((prev) => (prev?.id === bulb.id ? null : bulb))
          }
        />
        {/* Smooth mobile bottom fade so upper 3D bulbs blend cleanly behind typography */}
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-x-0 bottom-0 h-24 pointer-events-none z-20"
          style={{
            background:
              "linear-gradient(to top, var(--color-bg) 12%, rgb(var(--color-bg-rgb) / 0.85) 55%, transparent 100%)",
          }}
        />
      </div>

      {/* Layer 3 — Editorial Typography & Actions */}
      <div className="editorial-container relative z-20 pointer-events-none pt-[24svh] md:pt-0">
        <div className="editorial-grid items-end">
          <div className="col-span-4 md:col-span-6 lg:col-span-7 pointer-events-none">
            <div className="pointer-events-auto w-fit max-w-full">
              <HeroContent
                onOpenResume={onOpenResume}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>

          {/* Interactive Node Telemetry Readout (Desktop / Tablet right corner) */}
          <div className="hidden md:flex md:col-span-2 lg:col-span-5 justify-end items-end pointer-events-none">
            <div
              className="pointer-events-auto rounded-[var(--radius-control)] border border-[var(--color-border)] backdrop-blur-sm px-3.5 py-2.5 max-w-xs"
              style={{ backgroundColor: "rgb(var(--color-surface-rgb) / 0.9)" }}
            >
              {activeBulb ? (
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: activeBulb.color }}
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[var(--color-text)] truncate">
                      {activeBulb.label}
                    </p>
                    <p className="font-mono text-[10px] text-[var(--color-text-muted)] truncate">
                      {activeBulb.domain}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="font-mono text-[11px] text-[var(--color-text-muted)]">
                  Hover or click a bulb to inspect stack
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Tap Inspection Strip (accessible non-3D fallback selector) */}
        <div className="md:hidden mt-6 pt-4 border-t border-[var(--color-border)]/60 pointer-events-auto">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
              Suspended Stack
            </span>
            {activeBulb && (
              <span className="font-mono text-[11px] text-[var(--color-accent-text)]">
                {activeBulb.label}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {HERO_BULBS.slice(0, 6).map((bulb) => {
              const isSelected = selectedBulb?.id === bulb.id;
              return (
                <button
                  key={bulb.id}
                  type="button"
                  onClick={() =>
                    setSelectedBulb((prev) => (prev?.id === bulb.id ? null : bulb))
                  }
                  className={`px-2 py-1 rounded text-[11px] font-mono border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                    isSelected
                      ? "border-[var(--color-accent)] bg-[var(--color-surface-elevated)] text-[var(--color-text)]"
                      : "border-[var(--color-border)] bg-[var(--color-surface)]/80 text-[var(--color-text-muted)]"
                  }`}
                >
                  {bulb.fallbackGlyph}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subtle bottom edge boundary */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-[var(--color-border)]/70 z-20"
      />
    </section>
  );
};

export default HeroSection;
