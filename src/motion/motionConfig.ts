export const motionConfig = {
  duration: {
    fast: 0.18,
    normal: 0.28,
    medium: 0.55,
    slow: 0.8,
    cinematic: 1.2,
  },
  easing: {
    standard: [0.22, 1, 0.36, 1] as const,
    smooth: [0.4, 0, 0.2, 1] as const,
    entrance: [0.16, 1, 0.3, 1] as const,
  },
  distance: {
    small: 8,
    medium: 18,
    large: 32,
  },
} as const;

export type MotionEasingKey = keyof typeof motionConfig.easing;
export type MotionDurationKey = keyof typeof motionConfig.duration;
export type MotionDistanceKey = keyof typeof motionConfig.distance;

export const toCubicBezier = (tuple: readonly [number, number, number, number]) =>
  `cubic-bezier(${tuple[0]}, ${tuple[1]}, ${tuple[2]}, ${tuple[3]})`;
