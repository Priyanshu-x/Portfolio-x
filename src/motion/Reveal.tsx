import { ReactNode } from "react";
import {
  motionConfig,
  MotionDistanceKey,
  MotionDurationKey,
  MotionEasingKey,
  toCubicBezier,
} from "./motionConfig";
import { useScrollReveal } from "./useScrollReveal";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  duration?: MotionDurationKey;
  easing?: MotionEasingKey;
  distance?: MotionDistanceKey;
}

const Reveal = ({
  children,
  className = "",
  delayMs = 0,
  duration = "medium",
  easing = "standard",
  distance = "medium",
}: RevealProps) => {
  const { ref, isVisible, reducedMotion } = useScrollReveal<HTMLDivElement>();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const offset = motionConfig.distance[distance];
  const durationSec = motionConfig.duration[duration];
  const bezier = toCubicBezier(motionConfig.easing[easing]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translate3d(0, 0, 0)" : `translate3d(0, ${offset}px, 0)`,
        transitionProperty: "opacity, transform",
        transitionDuration: `${durationSec}s`,
        transitionTimingFunction: bezier,
        transitionDelay: `${delayMs}ms`,
        willChange: isVisible ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </div>
  );
};

export default Reveal;
