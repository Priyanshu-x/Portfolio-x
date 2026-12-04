import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

interface CursorAmbientLightProps {
  disabled?: boolean;
}

const CursorAmbientLight = ({ disabled = false }: CursorAmbientLightProps) => {
  const reducedMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHover(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (disabled || reducedMotion || !canHover) return;

    const spot = spotRef.current;
    if (!spot) return;

    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let active = false;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      spot.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        currentX = targetX;
        currentY = targetY;
        spot.style.opacity = "1";
      }
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleLeave = () => {
      active = false;
      spot.style.opacity = "0";
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [disabled, reducedMotion, canHover]);

  if (disabled || reducedMotion || !canHover) return null;

  return (
    <div
      ref={spotRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-[480px] h-[480px] rounded-full pointer-events-none z-0 opacity-0 transition-opacity duration-300"
      style={{
        background:
          "radial-gradient(circle, rgba(var(--color-sage-rgb), 0.16) 0%, rgba(var(--color-accent-rgb), 0.03) 42%, transparent 70%)",
      }}
    />
  );
};

export default CursorAmbientLight;
