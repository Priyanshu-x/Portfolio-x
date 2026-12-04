import { ReactNode } from "react";
import { motionConfig, toCubicBezier } from "./motionConfig";
import { useScrollReveal } from "./useScrollReveal";

interface TextRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

const TextReveal = ({
  children,
  className = "",
  delayMs = 0,
}: TextRevealProps) => {
  const { ref, isVisible, reducedMotion } = useScrollReveal<HTMLDivElement>({
    threshold: 0.1,
    rootMargin: "0px 0px -24px 0px",
  });

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const durationSec = motionConfig.duration.medium;
  const bezier = toCubicBezier(motionConfig.easing.entrance);
  const offset = motionConfig.distance.small;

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
      }}
    >
      {children}
    </div>
  );
};

export default TextReveal;
