import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

interface FloatingTechBackgroundProps {
  disabled?: boolean;
}

type GlyphKind =
  | "shield"
  | "lock"
  | "key"
  | "target"
  | "hex"
  | "cube"
  | "nodes"
  | "crosshair";

interface TokenSpec {
  kind: "text" | "glyph";
  label?: string;
  glyph?: GlyphKind;
  accent?: boolean;
  size: number;
}

interface Particle {
  spec: TokenSpec;
  x: number;
  y: number;
  vx: number;
  vy: number;
  ox: number;
  oy: number;
  ovx: number;
  ovy: number;
  angle: number;
  vAngle: number;
  alpha: number;
  phase: number;
}

const TOKEN_CATALOG: readonly TokenSpec[] = [
  // Binary & hex anchors
  { kind: "text", label: "0", size: 13 },
  { kind: "text", label: "1", size: 13 },
  { kind: "text", label: "01", size: 12 },
  { kind: "text", label: "10", size: 12 },
  { kind: "text", label: "0x1A", accent: true, size: 11 },
  { kind: "text", label: "0xFF", size: 11 },

  // Linux & shell commands
  { kind: "text", label: "ls", size: 12 },
  { kind: "text", label: "cd", size: 12 },
  { kind: "text", label: "pwd", size: 11.5 },
  { kind: "text", label: "sudo", accent: true, size: 11.5 },
  { kind: "text", label: "rm -rf", accent: true, size: 11 },
  { kind: "text", label: "chmod", size: 11 },
  { kind: "text", label: "grep", size: 11.5 },
  { kind: "text", label: "ssh", accent: true, size: 11.5 },
  { kind: "text", label: "cat", size: 11.5 },
  { kind: "text", label: "ps", size: 11.5 },

  // Code & shell anchors
  { kind: "text", label: "</>", size: 12 },
  { kind: "text", label: "::", size: 12 },
  { kind: "text", label: "$_", size: 12 },

  // Cybersecurity, crypto & network telemetry
  { kind: "text", label: ":443", accent: true, size: 11 },
  { kind: "text", label: "AES", accent: true, size: 11 },
  { kind: "text", label: "SHA", size: 11 },
  { kind: "text", label: "TLS", accent: true, size: 11 },
  { kind: "text", label: "RSA", size: 11 },
  { kind: "text", label: "CVE", accent: true, size: 11 },
  { kind: "text", label: "SYN", size: 11 },
  { kind: "text", label: "ACK", size: 11 },
  { kind: "text", label: "nmap", accent: true, size: 11 },
  { kind: "text", label: "GPG", size: 11 },
  { kind: "glyph", glyph: "shield", accent: true, size: 16 },
  { kind: "glyph", glyph: "lock", accent: true, size: 15 },
  { kind: "glyph", glyph: "key", accent: true, size: 16 },
  { kind: "glyph", glyph: "target", accent: true, size: 15 },

  // Cloud, infra & architectural marks
  { kind: "glyph", glyph: "hex", size: 16 },
  { kind: "glyph", glyph: "cube", size: 15 },
  { kind: "glyph", glyph: "nodes", size: 17 },
  { kind: "glyph", glyph: "crosshair", size: 13 },
];

const MARGIN = 44;
const DEFLECT_RADIUS = 135;
const DEFLECT_MAX_OFFSET = 38;

const pseudoRandom = (seed: number): number => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

function computeParticleCount(width: number, height: number): number {
  const areaCount = Math.round((width * height) / 44000);
  if (width < 640) {
    return Math.max(12, Math.min(18, areaCount));
  }
  return Math.max(20, Math.min(34, areaCount));
}

function createParticles(width: number, height: number): Particle[] {
  const count = computeParticleCount(width, height);
  const cols = Math.max(3, Math.ceil(Math.sqrt(count * (width / Math.max(height, 1)))));
  const rows = Math.max(3, Math.ceil(count / cols));
  const cellW = width / cols;
  const cellH = height / rows;

  const particles: Particle[] = [];
  for (let i = 0; i < count; i += 1) {
    const r1 = pseudoRandom(i * 5 + 1);
    const r2 = pseudoRandom(i * 5 + 2);
    const r3 = pseudoRandom(i * 5 + 3);
    const r4 = pseudoRandom(i * 5 + 4);
    const r5 = pseudoRandom(i * 5 + 5);

    const spec =
      TOKEN_CATALOG[(i * 7 + Math.floor(r1 * TOKEN_CATALOG.length)) % TOKEN_CATALOG.length];

    const col = i % cols;
    const row = Math.floor(i / cols) % rows;
    const x = col * cellW + (0.18 + r2 * 0.64) * cellW;
    const y = row * cellH + (0.18 + r3 * 0.64) * cellH;

    // Multi-directional organic drift angles (8-17 px/s)
    const dir = r4 * Math.PI * 2;
    const speed = 7.5 + r5 * 9.5;
    const isGlyph = spec.kind === "glyph";

    particles.push({
      spec,
      x,
      y,
      vx: Math.cos(dir) * speed,
      vy: Math.sin(dir) * speed,
      ox: 0,
      oy: 0,
      ovx: 0,
      ovy: 0,
      angle: (r1 - 0.5) * (isGlyph ? 0.5 : 0.24),
      vAngle: (r2 - 0.5) * (isGlyph ? 0.14 : 0.04),
      alpha: 0.085 + r3 * 0.05, // ~8.5% to 13.5% subtle ambient range
      phase: r5 * Math.PI * 2,
    });
  }

  return particles;
}

function drawGlyph(
  ctx: CanvasRenderingContext2D,
  glyph: GlyphKind,
  size: number
): void {
  const r = size / 2;
  ctx.lineWidth = 1.35;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  switch (glyph) {
    case "shield": {
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.82, -r * 0.55);
      ctx.lineTo(r * 0.72, r * 0.22);
      ctx.quadraticCurveTo(0, r * 0.96, 0, r);
      ctx.quadraticCurveTo(0, r * 0.96, -r * 0.72, r * 0.22);
      ctx.lineTo(-r * 0.82, -r * 0.55);
      ctx.closePath();
      ctx.stroke();
      break;
    }
    case "lock": {
      const bw = r * 1.25;
      const bh = r * 0.95;
      ctx.strokeRect(-bw / 2, -bh * 0.15, bw, bh);
      ctx.beginPath();
      ctx.arc(0, -bh * 0.15, bw * 0.3, Math.PI, 0);
      ctx.stroke();
      break;
    }
    case "key": {
      ctx.beginPath();
      ctx.arc(-r * 0.45, 0, r * 0.34, 0, Math.PI * 2);
      ctx.moveTo(-r * 0.11, 0);
      ctx.lineTo(r * 0.86, 0);
      ctx.moveTo(r * 0.54, 0);
      ctx.lineTo(r * 0.54, r * 0.32);
      ctx.moveTo(r * 0.82, 0);
      ctx.lineTo(r * 0.82, r * 0.28);
      ctx.stroke();
      break;
    }
    case "target": {
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.65, 0, Math.PI * 2);
      ctx.moveTo(0, -r * 0.95);
      ctx.lineTo(0, -r * 0.42);
      ctx.moveTo(0, r * 0.42);
      ctx.lineTo(0, r * 0.95);
      ctx.moveTo(-r * 0.95, 0);
      ctx.lineTo(-r * 0.42, 0);
      ctx.moveTo(r * 0.42, 0);
      ctx.lineTo(r * 0.95, 0);
      ctx.stroke();
      break;
    }
    case "hex": {
      ctx.beginPath();
      for (let side = 0; side < 6; side += 1) {
        const theta = (side * Math.PI) / 3 - Math.PI / 6;
        const px = Math.cos(theta) * r * 0.92;
        const py = Math.sin(theta) * r * 0.92;
        if (side === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      break;
    }
    case "cube": {
      const hr = r * 0.85;
      ctx.beginPath();
      for (let side = 0; side < 6; side += 1) {
        const theta = (side * Math.PI) / 3 - Math.PI / 2;
        const px = Math.cos(theta) * hr;
        const py = Math.sin(theta) * hr;
        if (side === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, hr);
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(-Math.PI / 6) * hr, Math.sin(-Math.PI / 6) * hr);
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos((-5 * Math.PI) / 6) * hr, Math.sin((-5 * Math.PI) / 6) * hr);
      ctx.stroke();
      break;
    }
    case "nodes": {
      const left = -r * 0.72;
      const right = r * 0.72;
      const midY = -r * 0.32;
      ctx.beginPath();
      ctx.moveTo(left, r * 0.35);
      ctx.lineTo(0, midY);
      ctx.lineTo(right, r * 0.35);
      ctx.stroke();

      for (const [cx, cy] of [
        [left, r * 0.35],
        [0, midY],
        [right, r * 0.35],
      ]) {
        ctx.beginPath();
        ctx.arc(cx, cy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case "crosshair": {
      const arm = r * 0.85;
      ctx.beginPath();
      ctx.moveTo(-arm, 0);
      ctx.lineTo(arm, 0);
      ctx.moveTo(0, -arm);
      ctx.lineTo(0, arm);
      ctx.stroke();
      break;
    }
  }
}

/**
 * Full-viewport subtle floating ambient backdrop for Normal Mode:
 * binary bits, Linux shell commands, code syntax, crypto/security telemetry,
 * and cloud wireframes drifting freely with gentle cursor deflection.
 */
const FloatingTechBackground = ({
  disabled = false,
}: FloatingTechBackgroundProps) => {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : false
  );

  // Sync palette with Light <-> Dark theme toggles
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setIsDark(root.classList.contains("dark"));
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (disabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = isDark
      ? { baseRgb: "159, 178, 172", accentRgb: "212, 107, 120", alphaScale: 1.15 }
      : { baseRgb: "44, 64, 58", accentRgb: "93, 13, 24", alphaScale: 2.35 };

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = createParticles(width, height);

    const configureCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    configureCanvas();

    const canHover =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let pointerX = -9999;
    let pointerY = -9999;
    let pointerActive = false;

    const handleMouseMove = (e: MouseEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerActive = true;
    };

    const handleMouseLeave = () => {
      pointerActive = false;
    };

    const handleResize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      const widthChanged = Math.abs(nextW - width) > 24;
      const largeHeightChange = Math.abs(nextH - height) > 140;
      width = nextW;
      height = nextH;
      configureCanvas();
      if (widthChanged || largeHeightChange) {
        particles = createParticles(width, height);
      }
    };

    const renderFrame = (dtSec: number, elapsedSec: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx * dtSec;
          p.y += p.vy * dtSec;
          p.angle += p.vAngle * dtSec;

          // Seamless edge wrap
          if (p.x < -MARGIN) p.x = width + MARGIN;
          else if (p.x > width + MARGIN) p.x = -MARGIN;
          if (p.y < -MARGIN) p.y = height + MARGIN;
          else if (p.y > height + MARGIN) p.y = -MARGIN;

          // Subtle spring cursor deflection when fine pointer approaches
          let targetOx = 0;
          let targetOy = 0;
          if (pointerActive && canHover) {
            const dx = p.x - pointerX;
            const dy = p.y - pointerY;
            const dist = Math.hypot(dx, dy);
            if (dist > 0.5 && dist < DEFLECT_RADIUS) {
              const force = Math.pow((DEFLECT_RADIUS - dist) / DEFLECT_RADIUS, 2);
              const mag = force * DEFLECT_MAX_OFFSET;
              targetOx = (dx / dist) * mag;
              targetOy = (dy / dist) * mag;
            }
          }

          const spring = 1 - Math.exp(-dtSec * 6.5);
          p.ox += (targetOx - p.ox) * spring;
          p.oy += (targetOy - p.oy) * spring;
        }

        const bobY = reducedMotion ? 0 : Math.sin(elapsedSec * 0.7 + p.phase) * 3.5;
        const drawX = p.x + p.ox;
        const drawY = p.y + p.oy + bobY;
        const colorRgb = p.spec.accent ? palette.accentRgb : palette.baseRgb;
        const effectiveAlpha = Math.min(0.36, p.alpha * palette.alphaScale);
        const color = `rgba(${colorRgb}, ${effectiveAlpha.toFixed(3)})`;

        ctx.save();
        ctx.translate(drawX, drawY);
        ctx.rotate(p.angle);
        ctx.fillStyle = color;
        ctx.strokeStyle = color;

        if (p.spec.kind === "text" && p.spec.label) {
          ctx.font = `${isDark ? 500 : 600} ${p.spec.size}px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace`;
          ctx.fillText(p.spec.label, 0, 0);
        } else if (p.spec.glyph) {
          drawGlyph(ctx, p.spec.glyph, p.spec.size);
        }

        ctx.restore();
      }
    };

    // Draw one calm static frame immediately (and stop there if reducedMotion)
    renderFrame(0, 0);
    if (reducedMotion) {
      window.addEventListener("resize", handleResize, { passive: true });
      return () => {
        window.removeEventListener("resize", handleResize);
      };
    }

    let rafId = 0;
    let lastTime = performance.now();
    const startTime = lastTime;

    const tick = (now: number) => {
      const dtSec = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      renderFrame(dtSec, (now - startTime) / 1000);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", handleResize, { passive: true });
    if (canHover) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      document.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      if (canHover) {
        window.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [disabled, isDark, reducedMotion]);

  if (disabled) return null;

  return (
    <canvas
      ref={canvasRef}
      data-floating-tech-bg
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1] select-none"
    />
  );
};

export default FloatingTechBackground;
