import { useEffect, useId, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

interface BrandLogoProps {
  size?: number;
  className?: string;
}

const PROXIMITY_RADIUS = 180;
const RESET_DELAY_MS = 1500;
const MAX_EYE_OFFSET = 5;
const MAX_TILT_DEG = 8;

const EYE_SPRING = { type: "spring" as const, stiffness: 300, damping: 20 };

const BODY_PATH =
  "M 4.5 9.5 A 1.5 1.5 0 0 1 6 8 H 22.5 C 29.8 8 33.5 11.7 33.5 19 V 26 C 33.5 32.8 29.8 36.5 22.5 36.5 H 14.5 C 7.8 36.5 4.5 32.8 4.5 26 V 9.5 Z";

const WAVE_PATH =
  "M 3.5 24.8 Q 11.5 21.4 19 24.8 T 34.5 24.8 V 38 H 3.5 Z";

/**
 * Proximity-triggered eye-tracking brand mascot.
 * Rests as a half-filled Misty Sage liquid companion, wakes when the cursor
 * approaches within 180px, tracks the cursor with clamped gaze & tilt,
 * and closes back to rest 1.5s after the cursor leaves proximity.
 */
const BrandLogo = ({ size = 34, className = "" }: BrandLogoProps) => {
  const clipId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const resetTimerRef = useRef<number | null>(null);
  const isAwakeRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  const [isAwake, setIsAwake] = useState(false);

  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);
  const rawTilt = useMotionValue(0);

  const eyeX = useSpring(rawEyeX, EYE_SPRING);
  const eyeY = useSpring(rawEyeY, EYE_SPRING);
  const tilt = useSpring(rawTilt, EYE_SPRING);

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
      rawEyeX.set(0);
      rawEyeY.set(0);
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

        const angle = Math.atan2(dy, dx);
        const reach = Math.min(1, distance / 64);
        const offsetMag = reach * MAX_EYE_OFFSET;

        rawEyeX.set(Math.cos(angle) * offsetMag);
        rawEyeY.set(Math.sin(angle) * offsetMag);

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
  }, [shouldReduceMotion, rawEyeX, rawEyeY, rawTilt]);

  const handleDirectHover = () => {
    if (shouldReduceMotion) return;
    clearResetTimer();
    if (!isAwakeRef.current) {
      setAwakeState(true);
    }
  };

  const visualActive = isAwake || Boolean(shouldReduceMotion);

  return (
    <motion.div
      ref={containerRef}
      data-brand-logo
      data-state={visualActive ? "awake" : "resting"}
      onMouseEnter={handleDirectHover}
      style={shouldReduceMotion ? undefined : { rotate: tilt }}
      animate={{ scale: isAwake ? 1.05 : 1 }}
      transition={EYE_SPRING}
      className={`relative inline-flex shrink-0 items-center justify-center select-none ${className}`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="overflow-visible"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={BODY_PATH} />
          </clipPath>
        </defs>

        {/* Resting surface vessel + morphing active solid fill */}
        <g clipPath={`url(#${clipId})`}>
          <rect
            x="4.5"
            y="8"
            width="29"
            height="28.5"
            fill="var(--color-surface)"
          />

          <motion.rect
            x="4.5"
            y="8"
            width="29"
            height="28.5"
            fill="var(--color-text)"
            initial={false}
            animate={{ opacity: visualActive ? 1 : 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Misty Sage wavy liquid level */}
          <motion.path
            d={WAVE_PATH}
            fill="var(--color-logo-wave)"
            initial={false}
            animate={{ y: visualActive ? 2.6 : 0 }}
            transition={EYE_SPRING}
          />
        </g>

        {/* Crisp chamfered frame outline */}
        <path
          d={BODY_PATH}
          stroke="var(--color-text)"
          strokeWidth="2"
          fill="none"
        />

        {/* Twin pill eyes tracking cursor */}
        <motion.g
          style={shouldReduceMotion ? undefined : { x: eyeX, y: eyeY }}
        >
          <g transform="translate(15.6, 16.6)">
            <motion.rect
              x="-1.7"
              y="-3.7"
              width="3.4"
              height="7.4"
              rx="1.7"
              fill={visualActive ? "var(--color-bg)" : "var(--color-text)"}
              initial={false}
              animate={
                visualActive
                  ? { scaleY: 1, scaleX: 1, opacity: 1 }
                  : { scaleY: 0.18, scaleX: 1.05, opacity: 0.72 }
              }
              transition={EYE_SPRING}
            />
          </g>
          <g transform="translate(22.8, 16.6)">
            <motion.rect
              x="-1.7"
              y="-3.7"
              width="3.4"
              height="7.4"
              rx="1.7"
              fill={visualActive ? "var(--color-bg)" : "var(--color-text)"}
              initial={false}
              animate={
                visualActive
                  ? { scaleY: 1, scaleX: 1, opacity: 1 }
                  : { scaleY: 0.18, scaleX: 1.05, opacity: 0.72 }
              }
              transition={EYE_SPRING}
            />
          </g>
        </motion.g>

        {/* Bloodstone 4-point spark anchored cleanly at top-right shoulder */}
        <g transform="translate(33.6, 6.6)">
          <motion.path
            d="M 0 -5.1 Q 0.5 -0.5 5 0 Q 0.5 0.5 0 5.1 Q -0.5 0.5 -5 0 Q -0.5 -0.5 0 -5.1 Z"
            fill="var(--color-accent-text)"
            initial={false}
            animate={
              visualActive
                ? { scale: 1.12, rotate: 45, opacity: 1 }
                : { scale: 0.8, rotate: 0, opacity: 0.65 }
            }
            transition={EYE_SPRING}
          />
        </g>
      </svg>
    </motion.div>
  );
};

export default BrandLogo;
