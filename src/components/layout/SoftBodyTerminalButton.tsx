import { useCallback, useEffect, useRef, useState } from "react";
import { LayoutGrid, Terminal } from "lucide-react";
import { useReducedMotion } from "@/motion/useReducedMotion";

interface SoftBodyTerminalButtonProps {
  isTerminalMode: boolean;
  onToggleMode: () => void;
}

interface MeshPoint {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const SAMPLE_COUNT = 44;
const INFLUENCE_RADIUS = 70;
const STIFFNESS = 0.14;
const DAMPING = 0.74;
const PULL_STRENGTH = 0.46;
const PARALLAX_FACTOR = 0.07; // 7% (within 6%-8% range)
const CORNER_RADIUS = 8;

/**
 * Evenly samples N points by arc length around a rounded rectangle perimeter.
 */
function sampleRoundedRectPerimeter(
  w: number,
  h: number,
  radius: number,
  count: number
): MeshPoint[] {
  const r = Math.max(2, Math.min(radius, w / 2 - 0.5, h / 2 - 0.5));
  const straightW = Math.max(0, w - 2 * r);
  const straightH = Math.max(0, h - 2 * r);
  const arcLen = (Math.PI / 2) * r;
  const totalLen = 2 * straightW + 2 * straightH + 4 * arcLen;

  if (totalLen <= 0) return [];

  const segments = [
    straightW, // top
    arcLen,    // top-right
    straightH, // right
    arcLen,    // bottom-right
    straightW, // bottom
    arcLen,    // bottom-left
    straightH, // left
    arcLen,    // top-left
  ];

  const points: MeshPoint[] = [];

  for (let i = 0; i < count; i++) {
    let s = (i / count) * totalLen;
    let x = 0;
    let y = 0;

    // 0: top straight (r -> w - r, y = 0)
    if (s <= segments[0]) {
      x = r + s;
      y = 0;
    } else if ((s -= segments[0]) <= segments[1]) {
      // 1: top-right corner
      const theta = -Math.PI / 2 + (s / arcLen) * (Math.PI / 2);
      x = w - r + Math.cos(theta) * r;
      y = r + Math.sin(theta) * r;
    } else if ((s -= segments[1]) <= segments[2]) {
      // 2: right straight
      x = w;
      y = r + s;
    } else if ((s -= segments[2]) <= segments[3]) {
      // 3: bottom-right corner
      const theta = (s / arcLen) * (Math.PI / 2);
      x = w - r + Math.cos(theta) * r;
      y = h - r + Math.sin(theta) * r;
    } else if ((s -= segments[3]) <= segments[4]) {
      // 4: bottom straight
      x = w - r - s;
      y = h;
    } else if ((s -= segments[4]) <= segments[5]) {
      // 5: bottom-left corner
      const theta = Math.PI / 2 + (s / arcLen) * (Math.PI / 2);
      x = r + Math.cos(theta) * r;
      y = h - r + Math.sin(theta) * r;
    } else if ((s -= segments[5]) <= segments[6]) {
      // 6: left straight
      x = 0;
      y = h - r - s;
    } else {
      // 7: top-left corner
      s -= segments[6];
      const theta = Math.PI + (s / arcLen) * (Math.PI / 2);
      x = r + Math.cos(theta) * r;
      y = r + Math.sin(theta) * r;
    }

    points.push({ baseX: x, baseY: y, x, y, vx: 0, vy: 0 });
  }

  return points;
}

/**
 * Connects sampled perimeter points into a smooth closed quadratic Bezier spline.
 */
function buildClosedSplinePath(points: MeshPoint[]): string {
  const n = points.length;
  if (n < 3) return "";

  const last = points[n - 1];
  const first = points[0];
  const startX = (last.x + first.x) / 2;
  const startY = (last.y + first.y) / 2;

  let d = `M ${startX.toFixed(2)} ${startY.toFixed(2)}`;
  for (let i = 0; i < n; i++) {
    const curr = points[i];
    const next = points[(i + 1) % n];
    const midX = (curr.x + next.x) / 2;
    const midY = (curr.y + next.y) / 2;
    d += ` Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}, ${midX.toFixed(2)} ${midY.toFixed(2)}`;
  }

  return `${d} Z`;
}

/**
 * Interactive >_ Terminal toggle button with a 2D soft-body elastic SVG perimeter mesh,
 * 70px quadratic cursor bulge, spring wobble physics, and subtle inner content parallax.
 */
const SoftBodyTerminalButton = ({
  isTerminalMode,
  onToggleMode,
}: SoftBodyTerminalButtonProps) => {
  const reducedMotion = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const contentRef = useRef<HTMLSpanElement>(null);

  const [size, setSize] = useState<{ width: number; height: number }>({
    width: 120,
    height: 36,
  });

  const pointsRef = useRef<MeshPoint[]>([]);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const parallaxRef = useRef<{ x: number; y: number; vx: number; vy: number }>({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
  });
  const rafRef = useRef<number | null>(null);
  const sizeRef = useRef(size);
  sizeRef.current = size;

  const paintFrame = useCallback(() => {
    const pts = pointsRef.current;
    if (pathRef.current && pts.length > 0) {
      pathRef.current.setAttribute("d", buildClosedSplinePath(pts));
    }
    if (contentRef.current) {
      const { x, y } = parallaxRef.current;
      contentRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    }
  }, []);

  const stepPhysics = useCallback(() => {
    const pts = pointsRef.current;
    const mouse = mouseRef.current;
    const { width, height } = sizeRef.current;
    let maxEnergy = 0;

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      let targetX = p.baseX;
      let targetY = p.baseY;

      if (mouse.active) {
        const dx = mouse.x - p.baseX;
        const dy = mouse.y - p.baseY;
        const dist = Math.hypot(dx, dy);

        if (dist < INFLUENCE_RADIUS && dist > 0.001) {
          const norm = 1 - dist / INFLUENCE_RADIUS;
          const falloff = norm * norm;
          targetX = p.baseX + dx * falloff * PULL_STRENGTH;
          targetY = p.baseY + dy * falloff * PULL_STRENGTH;
        }
      }

      const ax = (targetX - p.x) * STIFFNESS;
      const ay = (targetY - p.y) * STIFFNESS;
      p.vx = (p.vx + ax) * DAMPING;
      p.vy = (p.vy + ay) * DAMPING;
      p.x += p.vx;
      p.y += p.vy;

      const energy =
        Math.abs(p.vx) +
        Math.abs(p.vy) +
        Math.abs(targetX - p.x) +
        Math.abs(targetY - p.y);
      if (energy > maxEnergy) maxEnergy = energy;
    }

    // Inner content parallax (6%-8% of cursor offset from button center)
    const par = parallaxRef.current;
    const targetPx = mouse.active
      ? Math.max(-7, Math.min(7, (mouse.x - width / 2) * PARALLAX_FACTOR))
      : 0;
    const targetPy = mouse.active
      ? Math.max(-5, Math.min(5, (mouse.y - height / 2) * PARALLAX_FACTOR))
      : 0;

    par.vx = (par.vx + (targetPx - par.x) * STIFFNESS) * DAMPING;
    par.vy = (par.vy + (targetPy - par.y) * STIFFNESS) * DAMPING;
    par.x += par.vx;
    par.y += par.vy;

    const parEnergy =
      Math.abs(par.vx) +
      Math.abs(par.vy) +
      Math.abs(targetPx - par.x) +
      Math.abs(targetPy - par.y);
    if (parEnergy > maxEnergy) maxEnergy = parEnergy;

    paintFrame();

    if (mouse.active || maxEnergy > 0.02) {
      rafRef.current = window.requestAnimationFrame(stepPhysics);
    } else {
      // Snap cleanly to rest
      for (let i = 0; i < pts.length; i++) {
        pts[i].x = pts[i].baseX;
        pts[i].y = pts[i].baseY;
        pts[i].vx = 0;
        pts[i].vy = 0;
      }
      par.x = 0;
      par.y = 0;
      par.vx = 0;
      par.vy = 0;
      paintFrame();
      rafRef.current = null;
    }
  }, [paintFrame]);

  const startLoop = useCallback(() => {
    if (reducedMotion || rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(stepPhysics);
  }, [reducedMotion, stepPhysics]);

  // Measure button & rebuild perimeter mesh on resize / label switches
  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;

    const updateBounds = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const w = Math.round(rect.width * 10) / 10;
      const h = Math.round(rect.height * 10) / 10;
      setSize({ width: w, height: h });
      pointsRef.current = sampleRoundedRectPerimeter(w, h, CORNER_RADIUS, SAMPLE_COUNT);
      paintFrame();
    };

    updateBounds();
    const ro = new ResizeObserver(updateBounds);
    ro.observe(el);

    return () => {
      ro.disconnect();
    };
  }, [isTerminalMode, paintFrame]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
    startLoop();
  };

  const handleMouseLeave = () => {
    mouseRef.current.active = false;
    startLoop();
  };

  const initialPath = buildClosedSplinePath(
    sampleRoundedRectPerimeter(size.width, size.height, CORNER_RADIUS, SAMPLE_COUNT)
  );

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onToggleMode}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={isTerminalMode ? "Switch to portfolio view" : "Open interactive terminal"}
      className={`relative inline-flex h-9 items-center justify-center rounded-[var(--radius-control)] px-3 py-1.5 text-xs font-mono select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
        isTerminalMode
          ? "text-[var(--color-accent-text)]"
          : "text-[var(--color-text)]"
      }`}
    >
      {/* 2D Soft-Body Perimeter Mesh */}
      <svg
        aria-hidden="true"
        width={size.width}
        height={size.height}
        viewBox={`0 0 ${size.width} ${size.height}`}
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <path
          ref={pathRef}
          d={initialPath}
          strokeWidth={1.25}
          strokeLinejoin="round"
          className={
            isTerminalMode
              ? "fill-[var(--color-surface-elevated)] stroke-[var(--color-accent)] transition-colors duration-200"
              : "fill-[#E8EDE9] stroke-[#9BA8A1] dark:fill-[var(--color-surface)] dark:stroke-[var(--color-border)] transition-colors duration-200"
          }
        />
      </svg>

      {/* Crisp Inner Content with Subtle Cursor Parallax */}
      <span
        ref={contentRef}
        className="relative z-10 inline-flex items-center gap-2 pointer-events-none will-change-transform"
      >
        {isTerminalMode ? (
          <>
            <LayoutGrid size={14} strokeWidth={1.75} />
            <span>Portfolio</span>
          </>
        ) : (
          <>
            <Terminal size={14} strokeWidth={1.75} />
            <span>Terminal</span>
            <kbd className="hidden lg:inline-block ml-1 px-1.5 py-0.5 text-[10px] rounded bg-[#FDF9F0] border border-[#9BA8A1]/70 text-[#3C4F49] dark:bg-[var(--color-bg)] dark:border-[var(--color-border)] dark:text-[var(--color-text-muted)]">
              ^`
            </kbd>
          </>
        )}
      </span>
    </button>
  );
};

export default SoftBodyTerminalButton;
