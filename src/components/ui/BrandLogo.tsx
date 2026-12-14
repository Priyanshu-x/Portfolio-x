import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import ThemedOnee from "./ThemedOnee";

interface BrandLogoProps {
  size?: number;
  className?: string;
}

const PROXIMITY_RADIUS = 180;
const RESET_DELAY_MS = 1500;
const MAX_TILT_DEG = 8;
const TILT_SPRING = { type: "spring" as const, stiffness: 300, damping: 20 };

/**
 * Portfolio brand mark powered by the themed procedural Onee avatar.
 * Rests asleep outside 180px proximity, wakes with curious expressions and leans
 * gently toward the cursor within 180px, then goes back to sleep after 1.5s away.
 */
const BrandLogo = ({ size = 38, className = "" }: BrandLogoProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const resetTimerRef = useRef<number | null>(null);
  const isAwakeRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  const [isAwake, setIsAwake] = useState(false);

  const rawTilt = useMotionValue(0);
  const tilt = useSpring(rawTilt, TILT_SPRING);

  const setAwakeState = (next: boolean) => {
    isAwakeRef.current = next;
    setIsAwake(next);
  };

  const clearResetTimer = () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  };

  const scheduleReset = () => {
    if (resetTimerRef.current !== null || !isAwakeRef.current) return;
    resetTimerRef.current = window.setTimeout(() => {
      resetTimerRef.current = null;
      setAwakeState(false);
      rawTilt.set(0);
    }, RESET_DELAY_MS);
  };

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.hypot(dx, dy);

      if (distance <= PROXIMITY_RADIUS) {
        clearResetTimer();
        if (!isAwakeRef.current) {
          setAwakeState(true);
        }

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
      clearResetTimer();
    };
  }, [shouldReduceMotion, rawTilt]);

  const handleDirectHover = () => {
    if (shouldReduceMotion) return;
    clearResetTimer();
    if (!isAwakeRef.current) {
      setAwakeState(true);
    }
  };

  const active = isAwake || Boolean(shouldReduceMotion);

  return (
    <motion.div
      ref={containerRef}
      data-brand-logo
      data-state={active ? "awake" : "resting"}
      onMouseEnter={handleDirectHover}
      style={shouldReduceMotion ? undefined : { rotate: tilt }}
      animate={{ scale: isAwake ? 1.08 : 1 }}
      transition={TILT_SPRING}
      className={`relative inline-flex shrink-0 items-center justify-center select-none ${className}`}
    >
      <ThemedOnee
        size={size}
        animation={active ? "curious" : "sleeping"}
        playing={!shouldReduceMotion}
      />
    </motion.div>
  );
};

export default BrandLogo;
