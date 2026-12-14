import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import ThemedOnee, {
  computeCursorGaze,
  useAmbientExpressionCycle,
  useClickBurstReaction,
  type AvatarGaze,
  type ThemedOneeAnimation,
} from "./ThemedOnee";

interface BrandLogoProps {
  size?: number;
  mode?: "navbar" | "footer";
  className?: string;
}

const PROXIMITY_RADIUS = 180;
const CLICK_PROXIMITY_RADIUS = 200;
const RESET_DELAY_MS = 1500;
const WAKING_DURATION_MS = 320;
const NAVBAR_AMBIENT_INTERVAL_MS = 8500;
const NAVBAR_AMBIENT_HOLD_MS = 2200;
const FOOTER_AMBIENT_INTERVAL_MS = 5200;
const FOOTER_AMBIENT_HOLD_MS = 2500;
const MAX_TILT_DEG = 8;
const TILT_SPRING = { type: "spring" as const, stiffness: 300, damping: 20 };

const NAVBAR_PEEK_POOL: readonly ThemedOneeAnimation[] = [
  "happy",
  "listening",
  "drowsy",
];

const FOOTER_PEEK_POOL: readonly ThemedOneeAnimation[] = [
  "happy",
  "curious",
  "playful",
  "listening",
  "shy",
];

type LifecycleMood = "natural" | "waking" | "attentive" | "drowsy";

/**
 * Portfolio brand mark powered by the themed procedural Onee avatar.
 * In "navbar" mode: follows cursor gaze and tilt within 180px, rests naturally with
 * subtle expressions, and celebrates clicks. In "footer" mode: minimal and cursor-free,
 * cycling engaging expressions on a regular interval plus click reactions.
 */
const BrandLogo = ({ size = 38, mode = "navbar", className = "" }: BrandLogoProps) => {
  const isNavbarMode = mode === "navbar";
  const containerRef = useRef<HTMLDivElement>(null);
  const wakeTimerRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const isAwakeRef = useRef(false);
  const moodRef = useRef<LifecycleMood>("natural");
  const shouldReduceMotion = useReducedMotion();

  const [isAwake, setIsAwake] = useState(false);
  const [mood, setMoodState] = useState<LifecycleMood>("natural");
  const [gaze, setGaze] = useState<AvatarGaze | null>(null);

  const setMood = (next: LifecycleMood) => {
    moodRef.current = next;
    setMoodState(next);
  };

  const rawTilt = useMotionValue(0);
  const tilt = useSpring(rawTilt, TILT_SPRING);

  const clearWakeTimer = () => {
    if (wakeTimerRef.current !== null) {
      window.clearTimeout(wakeTimerRef.current);
      wakeTimerRef.current = null;
    }
  };

  const clearResetTimer = () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  };

  const triggerWake = () => {
    clearResetTimer();
    if (!isAwakeRef.current) {
      isAwakeRef.current = true;
      setIsAwake(true);
      setMood("waking");
      clearWakeTimer();
      wakeTimerRef.current = window.setTimeout(() => {
        wakeTimerRef.current = null;
        if (isAwakeRef.current) {
          setMood("attentive");
        }
      }, WAKING_DURATION_MS);
    } else if (moodRef.current === "drowsy" || moodRef.current === "natural") {
      setMood("attentive");
    }
  };

  const scheduleReset = () => {
    if (resetTimerRef.current !== null || !isAwakeRef.current) return;
    setMood("drowsy");
    setGaze(null);
    rawTilt.set(0);
    resetTimerRef.current = window.setTimeout(() => {
      resetTimerRef.current = null;
      clearWakeTimer();
      isAwakeRef.current = false;
      setIsAwake(false);
      setMood("natural");
    }, RESET_DELAY_MS);
  };

  const clickBurst = useClickBurstReaction(containerRef, {
    radius: CLICK_PROXIMITY_RADIUS,
    disabled: Boolean(shouldReduceMotion),
    onInteract: ({ gaze: clickGaze }) => {
      if (isNavbarMode) {
        triggerWake();
        if (clickGaze) {
          setGaze(clickGaze);
        }
      }
    },
  });

  // Proximity wake-up & 3D cursor gaze tracking (navbar logo only)
  useEffect(() => {
    if (shouldReduceMotion || !isNavbarMode) {
      setGaze(null);
      rawTilt.set(0);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const result = computeCursorGaze(rect, e.clientX, e.clientY, {
        maxRadius: PROXIMITY_RADIUS,
        saturateDistance: 105,
        falloffAfterRadius: false,
      });

      if (result.withinRadius) {
        triggerWake();
        setGaze(result.gaze);

        const centerX = rect.left + rect.width / 2;
        const dx = e.clientX - centerX;
        const tiltVal = Math.max(
          -MAX_TILT_DEG,
          Math.min(MAX_TILT_DEG, (dx / PROXIMITY_RADIUS) * MAX_TILT_DEG)
        );
        rawTilt.set(tiltVal);
      } else if (isAwakeRef.current) {
        scheduleReset();
      }
    };

    const handleMouseLeave = () => {
      if (isAwakeRef.current) {
        scheduleReset();
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      clearWakeTimer();
      clearResetTimer();
    };
  }, [shouldReduceMotion, isNavbarMode, rawTilt]);

  const ambientPeek = useAmbientExpressionCycle(
    isNavbarMode ? NAVBAR_PEEK_POOL : FOOTER_PEEK_POOL,
    {
      intervalMs: isNavbarMode
        ? NAVBAR_AMBIENT_INTERVAL_MS
        : FOOTER_AMBIENT_INTERVAL_MS,
      holdMs: isNavbarMode ? NAVBAR_AMBIENT_HOLD_MS : FOOTER_AMBIENT_HOLD_MS,
      paused: Boolean(shouldReduceMotion) || isAwake || clickBurst !== null,
    }
  );

  const handleDirectHover = () => {
    if (shouldReduceMotion || !isNavbarMode) return;
    triggerWake();
  };

  const active = isAwake || clickBurst !== null || Boolean(shouldReduceMotion);
  const resolvedAnimation: ThemedOneeAnimation = shouldReduceMotion
    ? "natural"
    : clickBurst ?? ambientPeek ?? mood;

  const targetScale =
    clickBurst === "excited"
      ? 1.15
      : clickBurst === "happy"
        ? 1.1
        : isAwake
          ? 1.07
          : 1;

  return (
    <motion.div
      ref={containerRef}
      data-brand-logo
      data-state={active ? "awake" : "resting"}
      data-mood={resolvedAnimation}
      onMouseEnter={handleDirectHover}
      style={shouldReduceMotion ? undefined : { rotate: tilt }}
      animate={{ scale: targetScale }}
      transition={TILT_SPRING}
      className={`relative inline-flex shrink-0 items-center justify-center select-none ${className}`}
    >
      <ThemedOnee
        size={size}
        animation={resolvedAnimation}
        gaze={shouldReduceMotion ? null : gaze}
        playing={!shouldReduceMotion}
      />
    </motion.div>
  );
};

export default BrandLogo;
