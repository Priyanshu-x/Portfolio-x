export interface BulbSpec {
  id: string;
  label: string;
  domain: string;
  iconSlug: string;
  fallbackGlyph: string;
  color: string;
  /** Desktop artistic cluster coordinates in scene space (right-stage weighted) */
  desktopPos: { x: number; cableLength: number; z: number; scale: number };
  /** Mobile compact sculptural cluster coordinates */
  mobilePos?: { x: number; cableLength: number; z: number; scale: number };
  phase: number;
  swaySpeed: number;
  staggerDelayMs: number;
}

/**
 * Palette Trial 01 Bulb Tints:
 * Bloodstone (#5D0D18), Deep Sage (#3D665C), Oxblood Ink (#2A0A10), Warm Crimson (#7A1422), Mineral Sage (#586B65)
 */
export const HERO_BULBS: BulbSpec[] = [
  {
    id: "react",
    label: "React & TypeScript",
    domain: "Frontend Systems",
    iconSlug: "react",
    fallbackGlyph: "Re",
    color: "#5D0D18",
    desktopPos: { x: 2.35, cableLength: 2.85, z: 0.75, scale: 1.15 },
    mobilePos: { x: -0.05, cableLength: 1.55, z: 0.6, scale: 0.92 },
    phase: 0.2,
    swaySpeed: 0.75,
    staggerDelayMs: 80,
  },
  {
    id: "python",
    label: "Python",
    domain: "Automation & Security Tooling",
    iconSlug: "python",
    fallbackGlyph: "Py",
    color: "#3D665C",
    desktopPos: { x: 1.45, cableLength: 3.45, z: 0.25, scale: 1.04 },
    mobilePos: { x: -1.15, cableLength: 1.85, z: 0.15, scale: 0.86 },
    phase: 1.1,
    swaySpeed: 0.68,
    staggerDelayMs: 140,
  },
  {
    id: "kalilinux",
    label: "Kali Linux",
    domain: "Penetration Testing",
    iconSlug: "kalilinux",
    fallbackGlyph: "KL",
    color: "#2A0A10",
    desktopPos: { x: 3.85, cableLength: 2.25, z: 0.35, scale: 1.04 },
    mobilePos: { x: 1.15, cableLength: 1.35, z: 0.25, scale: 0.85 },
    phase: 2.3,
    swaySpeed: 0.72,
    staggerDelayMs: 200,
  },
  {
    id: "docker",
    label: "Docker",
    domain: "Containerized Infrastructure",
    iconSlug: "docker",
    fallbackGlyph: "Dk",
    color: "#586B65",
    desktopPos: { x: 3.2, cableLength: 3.85, z: -0.45, scale: 0.96 },
    mobilePos: { x: -0.62, cableLength: 1.05, z: -0.4, scale: 0.76 },
    phase: 0.7,
    swaySpeed: 0.62,
    staggerDelayMs: 260,
  },
  {
    id: "redhat",
    label: "Red Hat Linux",
    domain: "Enterprise Systems",
    iconSlug: "redhat",
    fallbackGlyph: "RH",
    color: "#7A1422",
    desktopPos: { x: 1.55, cableLength: 1.95, z: -0.55, scale: 0.9 },
    mobilePos: { x: 0.65, cableLength: 0.95, z: -0.35, scale: 0.76 },
    phase: 3.0,
    swaySpeed: 0.84,
    staggerDelayMs: 310,
  },
  {
    id: "linux",
    label: "Linux Kernel & OS",
    domain: "System Hardening",
    iconSlug: "linux",
    fallbackGlyph: "Lx",
    color: "#2A0A10",
    desktopPos: { x: 4.7, cableLength: 3.1, z: -0.15, scale: 0.92 },
    mobilePos: { x: 1.68, cableLength: 2.0, z: -0.2, scale: 0.74 },
    phase: 1.8,
    swaySpeed: 0.7,
    staggerDelayMs: 360,
  },
  {
    id: "wireshark",
    label: "Wireshark",
    domain: "Packet & Network Forensics",
    iconSlug: "wireshark",
    fallbackGlyph: "WS",
    color: "#3D665C",
    desktopPos: { x: 1.05, cableLength: 2.05, z: -0.95, scale: 0.8 },
    phase: 2.7,
    swaySpeed: 0.8,
    staggerDelayMs: 410,
  },
  {
    id: "metasploit",
    label: "Metasploit",
    domain: "Vulnerability Verification",
    iconSlug: "metasploit",
    fallbackGlyph: "Ms",
    color: "#5D0D18",
    desktopPos: { x: 2.65, cableLength: 1.65, z: -1.1, scale: 0.82 },
    phase: 4.1,
    swaySpeed: 0.88,
    staggerDelayMs: 460,
  },
  {
    id: "googlecloud",
    label: "Cloud Infrastructure",
    domain: "GCP & AWS Foundations",
    iconSlug: "googlecloud",
    fallbackGlyph: "CL",
    color: "#586B65",
    desktopPos: { x: 4.2, cableLength: 1.7, z: -1.0, scale: 0.8 },
    phase: 0.5,
    swaySpeed: 0.86,
    staggerDelayMs: 510,
  },
  {
    id: "nodedotjs",
    label: "Node.js",
    domain: "Backend APIs & Realtime",
    iconSlug: "nodedotjs",
    fallbackGlyph: "JS",
    color: "#3D665C",
    desktopPos: { x: 1.9, cableLength: 4.15, z: -1.2, scale: 0.78 },
    phase: 3.6,
    swaySpeed: 0.58,
    staggerDelayMs: 560,
  },
  {
    id: "github",
    label: "Git & GitHub",
    domain: "CI/CD & Open Source",
    iconSlug: "github",
    fallbackGlyph: "GH",
    color: "#2A0A10",
    desktopPos: { x: 5.15, cableLength: 2.25, z: -0.85, scale: 0.78 },
    phase: 2.0,
    swaySpeed: 0.77,
    staggerDelayMs: 610,
  },
];
