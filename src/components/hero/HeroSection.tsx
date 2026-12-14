import { useEffect, useRef, useState } from "react";
import { Wind } from "lucide-react";
import { HERO_BULBS, BulbSpec } from "./bulbData";
import HangingBulbsScene from "./HangingBulbsScene";
import HeroContent from "./HeroContent";
import WavyGridBackground from "./WavyGridBackground";
import { useReducedMotion } from "@/motion/useReducedMotion";
import ThemedOnee, {
  useAmbientExpressionCycle,
  useClickBurstReaction,
  type ThemedOneeAnimation,
} from "@/components/ui/ThemedOnee";

const HERO_AMBIENT_POOL: readonly ThemedOneeAnimation[] = [
  "curious",
  "playful",
  "happy",
];

interface HeroSectionProps {
  onOpenResume: () => void;
}

const HeroSection = ({ onOpenResume }: HeroSectionProps) => {
  const reducedMotion = useReducedMotion();
  const companionRef = useRef<HTMLDivElement>(null);
  const [hoveredBulb, setHoveredBulb] = useState<BulbSpec | null>(null);
  const [selectedBulb, setSelectedBulb] = useState<BulbSpec | null>(null);
  const [swingTrigger, setSwingRequest] = useState<{ id: string; seq: number } | null>(null);
  const [windExcited, setWindExcited] = useState(false);

  const activeBulb = hoveredBulb ?? selectedBulb;
  const clickBurst = useClickBurstReaction(companionRef, {
    radius: 140,
    disabled: reducedMotion,
  });
  const ambientPeek = useAmbientExpressionCycle(HERO_AMBIENT_POOL, {
    intervalMs: 6800,
    holdMs: 2200,
    paused: reducedMotion || windExcited || clickBurst !== null || activeBulb !== null,
  });

  useEffect(() => {
    if (!windExcited) return;
    const timer = window.setTimeout(() => setWindExcited(false), 2200);
    return () => window.clearTimeout(timer);
  }, [windExcited]);

  const handleSwingAll = () => {
    setWindExcited(true);
    setSwingRequest((prev) => ({
      id: "__all__",
      seq: (prev?.seq ?? 0) + 1,
    }));
  };

  const telemetryAnimation: ThemedOneeAnimation = windExcited
    ? "excited"
    : clickBurst
      ? clickBurst
      : activeBulb
        ? ["kalilinux", "redhat", "linux"].includes(activeBulb.id)
          ? "proud"
          : "curious"
        : ambientPeek ?? "natural";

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
          swingTrigger={swingTrigger}
          onHoverBulb={setHoveredBulb}
          onSelectBulb={(bulb) =>
            setSelectedBulb((prev) => (prev?.id === bulb.id ? null : bulb))
          }
        />
      </div>

      {/* Layer 3 — Editorial Typography & Actions */}
      <div className="editorial-container relative z-20 pointer-events-none pt-[32svh] md:pt-0">
        {/* Mobile Tap Inspection Strip positioned directly beneath bulbs and above headline */}
        <div className="md:hidden mb-4 pb-3 border-b border-[var(--color-border)]/60 pointer-events-auto">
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
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
            {HERO_BULBS.slice(0, 6).map((bulb) => {
              const isSelected = selectedBulb?.id === bulb.id;
              return (
                <button
                  key={bulb.id}
                  type="button"
                  onClick={() => {
                    setSelectedBulb((prev) => (prev?.id === bulb.id ? null : bulb));
                    setSwingRequest((prev) => ({
                      id: bulb.id,
                      seq: (prev?.seq ?? 0) + 1,
                    }));
                  }}
                  className={`px-1.5 sm:px-2 py-1 rounded text-[11px] font-mono border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                    isSelected
                      ? "border-[var(--color-accent)] bg-[var(--color-surface-elevated)] text-[var(--color-text)]"
                      : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)]"
                  }`}
                >
                  {bulb.fallbackGlyph}
                </button>
              );
            })}

            <button
              type="button"
              onClick={handleSwingAll}
              title="Swing all bulbs"
              aria-label="Swing all suspended bulbs"
              className="ml-auto sm:ml-0 inline-flex h-[26px] px-2 items-center justify-center rounded border border-[var(--color-border-hover)] bg-[var(--color-surface-elevated)] text-[var(--color-accent-text)] hover:border-[var(--color-accent)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              <Wind size={13} strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="editorial-grid items-end">
          <div className="col-span-4 md:col-span-6 lg:col-span-7 pointer-events-none">
            <div className="pointer-events-auto w-fit max-w-full">
              <HeroContent
                onOpenResume={onOpenResume}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>

          {/* Interactive Node Telemetry Readout & Swing All Trigger (Desktop / Tablet right corner) */}
          <div className="hidden md:flex md:col-span-2 lg:col-span-5 justify-end items-center gap-2.5 pointer-events-none">
            <button
              type="button"
              onClick={handleSwingAll}
              title="Swing all bulbs"
              aria-label="Swing all suspended bulbs"
              className="pointer-events-auto inline-flex h-[38px] w-[38px] items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-accent-text)] hover:border-[var(--color-border-hover)] hover:bg-[var(--color-surface-elevated)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              <Wind size={15} strokeWidth={1.85} />
            </button>

            <div
              ref={companionRef}
              className="pointer-events-auto rounded-[var(--radius-control)] border border-[var(--color-border)] backdrop-blur-sm px-3 py-2 max-w-xs flex items-center gap-2.5"
              style={{ backgroundColor: "rgba(var(--color-surface-rgb), 0.9)" }}
            >
              <ThemedOnee
                size={28}
                animation={telemetryAnimation}
                playing={!reducedMotion}
              />
              {activeBulb ? (
                <div className="flex items-center gap-2 min-w-0">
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
                  {windExcited
                    ? "Breeze across the stack!"
                    : "Hover or click a bulb to inspect stack"}
                </p>
              )}
            </div>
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
