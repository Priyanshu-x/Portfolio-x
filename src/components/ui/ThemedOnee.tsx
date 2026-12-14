import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import {
  loadAvatarRuntime,
  type AvatarData,
  type AvatarGaze,
  type RuntimeAvatar,
} from "../../../onee-avatar/avatar-runtime";
import {
  avatarData,
  type AnimationName,
} from "../../../onee-avatar/onee.avatar";

export type ThemedOneeAnimation =
  | AnimationName
  | "alert"
  | "natural"
  | "attentive"
  | "hyped";

export type ClickBurstMood = "happy" | "excited" | null;

export interface CursorGazeResult {
  gaze: AvatarGaze | null;
  nx: number;
  ny: number;
  distance: number;
  withinRadius: boolean;
}

/**
 * Computes 3D head orientation and spherical eye offset pointing from an avatar rect
 * toward a viewport coordinate. Shared across BrandLogo and inline companions.
 */
export function computeCursorGaze(
  rect: DOMRect,
  clientX: number,
  clientY: number,
  options: { maxRadius?: number; saturateDistance?: number; falloffAfterRadius?: boolean } = {}
): CursorGazeResult {
  const { maxRadius = 180, saturateDistance = 110, falloffAfterRadius = true } = options;
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const dx = clientX - centerX;
  const dy = clientY - centerY;
  const distance = Math.hypot(dx, dy);
  const withinRadius = distance <= maxRadius;

  if (!withinRadius && !falloffAfterRadius) {
    return { gaze: null, nx: 0, ny: 0, distance, withinRadius };
  }

  const angle = Math.atan2(dy, dx);
  const reach = distance < 1 ? 0 : Math.min(1, distance / saturateDistance);
  const nx = Math.cos(angle) * reach;
  const ny = Math.sin(angle) * reach;

  // Outside maxRadius when falloffAfterRadius is enabled: taper weight gently instead of snapping
  const weight = withinRadius
    ? 1
    : Math.max(0.25, 1 - (distance - maxRadius) / Math.max(maxRadius, 360));

  return {
    nx,
    ny,
    distance,
    withinRadius,
    gaze: {
      headY: nx * 24,
      headX: -ny * 15,
      headZ: -nx * 5,
      eyeX: nx * 13,
      eyeY: ny * 9,
      weight,
    },
  };
}

/**
 * Escalates avatar mood from joyful ("happy") to very excited ("excited")
 * when the user clicks repeatedly on or near an avatar element.
 */
export function useClickBurstReaction(
  targetRef: RefObject<HTMLElement | null>,
  options: {
    radius?: number;
    disabled?: boolean;
    onInteract?: (info: { mood: Exclude<ClickBurstMood, null>; gaze: AvatarGaze | null; inside: boolean }) => void;
  } = {}
): ClickBurstMood {
  const { radius = 200, disabled = false, onInteract } = options;
  const [burstMood, setBurstMood] = useState<ClickBurstMood>(null);
  const clicksRef = useRef<number[]>([]);
  const timerRef = useRef<number | null>(null);
  const onInteractRef = useRef(onInteract);
  onInteractRef.current = onInteract;

  useEffect(() => {
    if (disabled) {
      setBurstMood(null);
      return;
    }

    const handlePointerDown = (e: PointerEvent) => {
      const el = targetRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      const result = computeCursorGaze(rect, e.clientX, e.clientY, {
        maxRadius: radius,
        saturateDistance: Math.min(140, radius * 0.6),
        falloffAfterRadius: false,
      });

      if (!inside && !result.withinRadius) return;

      const now = Date.now();
      const recent = clicksRef.current.filter((t) => now - t <= 1800);
      recent.push(now);
      clicksRef.current = recent;

      const nextMood: Exclude<ClickBurstMood, null> =
        recent.length >= 3 || (inside && recent.length >= 2) ? "excited" : "happy";

      // Trigger happy on direct hit or multiple rapid near clicks (avoid stealing focus on single distant page clicks)
      if (!inside && recent.length < 2) return;

      setBurstMood(nextMood);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(
        () => {
          timerRef.current = null;
          setBurstMood(null);
        },
        nextMood === "excited" ? 2800 : 1800
      );

      onInteractRef.current?.({ mood: nextMood, gaze: result.gaze, inside });
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [targetRef, radius, disabled]);

  return burstMood;
}

/**
 * Periodically surfaces an ambient expression from a pool while paused is false,
 * returning cleanly to null after holdMs.
 */
export function useAmbientExpressionCycle(
  pool: readonly ThemedOneeAnimation[],
  options: { intervalMs?: number; holdMs?: number; paused?: boolean } = {}
): ThemedOneeAnimation | null {
  const { intervalMs = 6000, holdMs = 2300, paused = false } = options;
  const [peek, setPeek] = useState<ThemedOneeAnimation | null>(null);
  const indexRef = useRef(0);
  const poolRef = useRef(pool);
  poolRef.current = pool;

  useEffect(() => {
    if (paused || poolRef.current.length === 0) {
      setPeek(null);
      return;
    }

    let holdTimer: number | null = null;
    const interval = window.setInterval(() => {
      const items = poolRef.current;
      const next = items[indexRef.current % items.length];
      indexRef.current += 1;
      setPeek(next);
      holdTimer = window.setTimeout(() => {
        setPeek(null);
      }, holdMs);
    }, intervalMs);

    return () => {
      window.clearInterval(interval);
      if (holdTimer !== null) window.clearTimeout(holdTimer);
    };
  }, [intervalMs, holdMs, paused]);

  return peek;
}

const buildThemedAvatarData = (
  body: string,
  eyes: string,
  alertBody: string
): AvatarData<ThemedOneeAnimation> => ({
  ...avatarData,
  avatar: {
    ...avatarData.avatar,
    colors: { body, eyes },
  },
  expressions: {
    ...avatarData.expressions,
    // Balanced forward-facing resting expression without random sideways head turns
    "expression-natural": {
      id: "expression-natural",
      headX: 2,
      headY: 3,
      headZ: 0,
      widthLeft: 17,
      widthRight: 20,
      heightLeft: 38,
      heightRight: 36,
      spacing: 43,
      positionXLeft: 0,
      positionXRight: 0,
      positionYLeft: 14,
      positionYRight: 14,
      leftAngle: 4,
      rightAngle: -4,
      perspective: 1,
      eyeMotion: "none",
      bodyMotion: "slowDrift",
    },
    // Neutral centered awake expression so cursor gaze owns all head/eye direction
    "expression-attentive": {
      id: "expression-attentive",
      headX: 0,
      headY: 0,
      headZ: 0,
      widthLeft: 18,
      widthRight: 21,
      heightLeft: 48,
      heightRight: 46,
      spacing: 43,
      positionXLeft: 0,
      positionXRight: 0,
      positionYLeft: 8,
      positionYRight: 8,
      leftAngle: 2,
      rightAngle: -2,
      perspective: 1,
      eyeMotion: "none",
      bodyMotion: "none",
    },
    // Overjoyed animated expressions when user hovers over Send Message
    "expression-hyped-a": {
      ...avatarData.expressions["expression-11"],
      id: "expression-hyped-a",
      eyeMotion: "microSaccades",
      bodyMotion: "shake",
    },
    "expression-hyped-b": {
      ...avatarData.expressions["expression-02"],
      id: "expression-hyped-b",
      eyeMotion: "microSaccades",
      bodyMotion: "slowDrift",
    },
    "expression-hyped-c": {
      ...avatarData.expressions["expression-20"],
      id: "expression-hyped-c",
      eyeMotion: "microSaccades",
      bodyMotion: "shake",
    },
    // Studio expression 25 adapted with Bloodstone palette + crisp cream eyes
    "expression-alert": {
      id: "expression-alert",
      headX: 10.473974503042374,
      headY: 5.087293619785961,
      headZ: 4.698252132317348,
      widthLeft: 27.126562499999995,
      widthRight: 27.126562499999995,
      heightLeft: 63.028125,
      heightRight: 63.028125,
      spacing: 68.7,
      positionXLeft: 0,
      positionXRight: 0,
      positionYLeft: 0,
      positionYRight: 0,
      leftAngle: -36.244531249999994,
      rightAngle: 27.730078125000002,
      perspective: 1,
      eyeMotion: "none",
      bodyMotion: "shake",
      bodyColor: alertBody,
      eyeColor: "#FFF9EB",
    },
  },
  animations: {
    ...avatarData.animations,
    natural: {
      name: "natural",
      description: "Calm centered resting pose with gentle breath and natural blinks.",
      playbackMode: "loop",
      blink: {
        enabled: true,
        initialDelayMs: 2400,
        minIntervalMs: 3600,
        maxIntervalMs: 6800,
        durationMs: 260,
      },
      steps: [
        {
          expressionId: "expression-natural",
          holdMs: 4200,
          transitionMs: 420,
          transition: "smooth",
        },
      ],
    },
    attentive: {
      name: "attentive",
      description: "Focused awake state built to track cursor gaze without random head turns.",
      playbackMode: "loop",
      blink: {
        enabled: true,
        initialDelayMs: 2000,
        minIntervalMs: 2800,
        maxIntervalMs: 5400,
        durationMs: 220,
      },
      steps: [
        {
          expressionId: "expression-attentive",
          holdMs: 3200,
          transitionMs: 280,
          transition: "snappy",
        },
      ],
    },
    hyped: {
      name: "hyped",
      description: "Overjoyed, extra-animated excited burst when ready to send a new message.",
      playbackMode: "loop",
      blink: {
        enabled: true,
        initialDelayMs: 900,
        minIntervalMs: 1400,
        maxIntervalMs: 2400,
        durationMs: 180,
      },
      steps: [
        {
          expressionId: "expression-hyped-a",
          holdMs: 380,
          transitionMs: 220,
          transition: "bounce",
        },
        {
          expressionId: "expression-hyped-b",
          holdMs: 420,
          transitionMs: 220,
          transition: "bounce",
        },
        {
          expressionId: "expression-hyped-c",
          holdMs: 380,
          transitionMs: 220,
          transition: "bounce",
        },
      ],
    },
    alert: {
      name: "alert",
      description: "Bloodstone alert state derived from studio expression 25.",
      playbackMode: "loop",
      blink: {
        enabled: true,
        initialDelayMs: 1800,
        minIntervalMs: 2600,
        maxIntervalMs: 4400,
        durationMs: 240,
      },
      steps: [
        {
          expressionId: "expression-alert",
          holdMs: 2400,
          transitionMs: 320,
          transition: "snappy",
        },
      ],
    },
  },
});

const lightAvatarData = buildThemedAvatarData("#95AAA3", "#2A0A10", "#5D0D18");
const darkAvatarData = buildThemedAvatarData("#B8C7C1", "#171510", "#7E1725");

export type { AnimationName, AvatarGaze };

interface ThemedOneeProps {
  animation?: ThemedOneeAnimation;
  playing?: boolean;
  loop?: boolean;
  size?: number;
  /** Explicit 3D gaze target; takes precedence over automatic followCursor tracking */
  gaze?: AvatarGaze | null;
  /** Automatically look toward global cursor movements (true or pixel radius) */
  followCursor?: boolean | number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Renders the procedural Onee avatar synchronized with Light/Dark portfolio tokens,
 * custom natural/attentive/alert states, and optional real-time 3D cursor gaze tracking.
 */
const ThemedOnee = ({
  animation = "natural",
  playing = true,
  loop,
  size = 40,
  gaze,
  followCursor = false,
  className = "",
  style,
}: ThemedOneeProps) => {
  const hostRef = useRef<HTMLSpanElement>(null);
  const controllerRef = useRef<RuntimeAvatar<ThemedOneeAnimation> | null>(null);
  const animationRef = useRef(animation);
  const playingRef = useRef(playing);
  const gazeRef = useRef<AvatarGaze | null | undefined>(gaze);
  animationRef.current = animation;
  playingRef.current = playing;
  gazeRef.current = gaze;

  const [isDark, setIsDark] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : false
  );

  // Sync automatically with Light <-> Dark theme toggles
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setIsDark(root.classList.contains("dark"));
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof URL.createObjectURL !== "function") return;

    let disposed = false;
    let avatar: RuntimeAvatar<ThemedOneeAnimation> | null = null;
    const themedData = isDark ? darkAvatarData : lightAvatarData;

    void loadAvatarRuntime<ThemedOneeAnimation>(themedData).then((runtime) => {
      if (disposed || !hostRef.current) return;
      avatar = runtime.createAvatar(hostRef.current, {
        animation: animationRef.current,
        autoplay: playingRef.current,
        loop,
        size: "100%",
        onAnimationEnd: () => {},
      });
      if (gazeRef.current !== undefined) {
        avatar.setGaze?.(gazeRef.current);
      }
      controllerRef.current = avatar;
    });

    return () => {
      disposed = true;
      avatar?.destroy();
      controllerRef.current = null;
    };
  }, [isDark, loop]);

  useEffect(() => {
    const avatar = controllerRef.current;
    if (!avatar) return;
    if (playing) {
      avatar.play(animation);
    } else {
      avatar.pause();
    }
  }, [animation, playing]);

  // Apply controlled external gaze whenever provided
  useEffect(() => {
    if (gaze === undefined) return;
    controllerRef.current?.setGaze?.(gaze);
  }, [gaze]);

  // Automatic cursor-following mode for inline companions
  useEffect(() => {
    if (!followCursor || gaze !== undefined || !playing) return;
    const maxRadius = typeof followCursor === "number" ? followCursor : 520;

    const handleMouseMove = (e: MouseEvent) => {
      const el = hostRef.current;
      const avatar = controllerRef.current;
      if (!el || !avatar) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const result = computeCursorGaze(rect, e.clientX, e.clientY, {
        maxRadius,
        saturateDistance: Math.min(220, maxRadius * 0.42),
        falloffAfterRadius: true,
      });
      avatar.setGaze?.(result.gaze);
    };

    const handleMouseLeave = () => {
      controllerRef.current?.setGaze?.(null);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      controllerRef.current?.setGaze?.(null);
    };
  }, [followCursor, gaze, playing]);

  return (
    <span
      ref={hostRef}
      className={`inline-block shrink-0 ${className}`}
      style={{ width: `${size}px`, height: `${size}px`, ...style }}
    />
  );
};

export default ThemedOnee;
