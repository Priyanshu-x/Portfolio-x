import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { HERO_BULBS, BulbSpec } from "./bulbData";
import HangingBulbsFallback from "./HangingBulbsFallback";

interface HangingBulbsSceneProps {
  reducedMotion: boolean;
  selectedId: string | null;
  swingTrigger?: { id: string; seq: number } | null;
  onHoverBulb: (bulb: BulbSpec | null) => void;
  onSelectBulb: (bulb: BulbSpec) => void;
}

interface BulbRuntime {
  spec: BulbSpec;
  pivot: THREE.Group;
  cable: THREE.Mesh;
  socket: THREE.Mesh;
  glass: THREE.Mesh;
  glassMat: THREE.MeshPhongMaterial;
  emblemMat: THREE.MeshBasicMaterial;
  halo: THREE.Sprite;
  haloMat: THREE.SpriteMaterial;
  hitMesh: THREE.Mesh;
  baseCableLen: number;
  baseScale: number;
  impulseVel: number;
  impulseAngle: number;
  hoverAmount: number;
  emblemTex: THREE.CanvasTexture;
}

function createHaloTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.9)");
    grad.addColorStop(0.28, "rgba(255, 255, 255, 0.35)");
    grad.addColorStop(0.65, "rgba(255, 255, 255, 0.08)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function drawFallbackEmblem(
  ctx: CanvasRenderingContext2D,
  spec: BulbSpec
) {
  ctx.clearRect(0, 0, 256, 256);

  // Inner filament ring
  ctx.beginPath();
  ctx.arc(128, 128, 86, 0, Math.PI * 2);
  ctx.strokeStyle = spec.color;
  ctx.globalAlpha = 0.28;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Crisp centered glyph
  ctx.globalAlpha = 0.95;
  ctx.fillStyle = spec.color;
  ctx.font = '600 72px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(spec.fallbackGlyph, 128, 132);
}

function createEmblemTexture(
  spec: BulbSpec,
  isDisposed: () => boolean
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    drawFallbackEmblem(ctx, spec);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;

  // Progressively load crisp brand vector icon onto canvas
  fetch(`https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${spec.iconSlug}.svg`)
    .then((res) => (res.ok ? res.text() : null))
    .then((svgText) => {
      if (!svgText || isDisposed() || !ctx) return;

      let tinted = svgText;
      if (!tinted.includes("fill=")) {
        tinted = tinted.replace("<svg ", `<svg fill="${spec.color}" `);
      } else {
        tinted = tinted.replace(/fill=".*?"/g, `fill="${spec.color}"`);
      }

      const blob = new Blob([tinted], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        if (isDisposed()) return;
        ctx.clearRect(0, 0, 256, 256);

        // Subtle filament ring around emblem
        ctx.beginPath();
        ctx.arc(128, 128, 92, 0, Math.PI * 2);
        ctx.strokeStyle = spec.color;
        ctx.globalAlpha = 0.22;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.globalAlpha = 0.96;
        ctx.drawImage(img, 60, 60, 136, 136);
        tex.needsUpdate = true;
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
      };
      img.src = url;
    })
    .catch(() => {
      // Fallback glyph remains rendered cleanly
    });

  return tex;
}

const HangingBulbsScene = ({
  reducedMotion,
  selectedId,
  swingTrigger,
  onHoverBulb,
  onSelectBulb,
}: HangingBulbsSceneProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  const selectedIdRef = useRef<string | null>(selectedId);
  selectedIdRef.current = selectedId;

  const onHoverRef = useRef(onHoverBulb);
  onHoverRef.current = onHoverBulb;

  const onSelectRef = useRef(onSelectBulb);
  onSelectRef.current = onSelectBulb;

  const triggerSwingRef = useRef<((id: string) => void) | null>(null);

  useEffect(() => {
    if (swingTrigger?.id) {
      triggerSwingRef.current?.(swingTrigger.id);
    }
  }, [swingTrigger]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglUnsupported(true);
      return;
    }

    const isMobileInit = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileInit ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);

    let isDarkTheme = document.documentElement.classList.contains("dark");

    // Restrained studio lighting (3 lights total for performance)
    const ambientLight = new THREE.AmbientLight(
      isDarkTheme ? 0xf4efe2 : 0xfff9eb,
      isDarkTheme ? 1.15 : 0.95
    );
    scene.add(ambientLight);

    const rimLight = new THREE.DirectionalLight(0xfff9eb, 1.35);
    rimLight.position.set(-4, 6, 5);
    scene.add(rimLight);

    const accentFill = new THREE.PointLight(0x9fb2ac, isDarkTheme ? 1.85 : 1.6, 18, 1.5);
    accentFill.position.set(3.2, 0.5, 3.5);
    scene.add(accentFill);

    // Smooth blown-glass teardrop bulb silhouette via SplineCurve + LatheGeometry
    const bulbControlPoints = [
      new THREE.Vector2(0.0, -0.58),
      new THREE.Vector2(0.24, -0.55),
      new THREE.Vector2(0.47, -0.39),
      new THREE.Vector2(0.56, -0.14),
      new THREE.Vector2(0.52, 0.12),
      new THREE.Vector2(0.36, 0.34),
      new THREE.Vector2(0.22, 0.48),
      new THREE.Vector2(0.2, 0.56),
    ];
    const bulbProfile = new THREE.SplineCurve(bulbControlPoints).getPoints(24);
    const glassGeo = new THREE.LatheGeometry(bulbProfile, isMobileInit ? 28 : 40);
    const socketGeo = new THREE.CylinderGeometry(0.19, 0.21, 0.3, 18);
    const collarGeo = new THREE.TorusGeometry(0.205, 0.018, 8, 20);
    const cableGeo = new THREE.CylinderGeometry(0.011, 0.011, 1, 8);
    const emblemGeo = new THREE.PlaneGeometry(0.62, 0.62);
    const hitGeo = new THREE.SphereGeometry(0.75, 10, 10);

    const socketMat = new THREE.MeshStandardMaterial({
      color: isDarkTheme ? 0x12100d : 0x2a0a10,
      metalness: 0.65,
      roughness: 0.36,
    });
    const collarMat = new THREE.MeshStandardMaterial({
      color: 0x9fb2ac,
      metalness: 0.55,
      roughness: 0.32,
    });
    const cableMat = new THREE.MeshStandardMaterial({
      color: isDarkTheme ? 0x352c24 : 0x4d242b,
      metalness: 0.35,
      roughness: 0.65,
    });
    const hitMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    const haloTex = createHaloTexture();

    // Subtle background particle dust (desktop & motion enabled only)
    let particlesMesh: THREE.Points | null = null;
    let particleGeo: THREE.BufferGeometry | null = null;
    let particleMat: THREE.PointsMaterial | null = null;

    if (!isMobileInit && !reducedMotion) {
      const particleCount = 85;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.35) * 14;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
        positions[i * 3 + 2] = -3 + Math.random() * 4.5;
      }
      particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      particleMat = new THREE.PointsMaterial({
        color: isDarkTheme ? 0x9fb2ac : 0x5d0d18,
        size: 0.032,
        transparent: true,
        opacity: isDarkTheme ? 0.2 : 0.24,
        depthWrite: false,
      });
      particlesMesh = new THREE.Points(particleGeo, particleMat);
      scene.add(particlesMesh);
    }

    const activeSpecs = HERO_BULBS;

    const bulbGroup = new THREE.Group();
    scene.add(bulbGroup);

    const runtimes: BulbRuntime[] = activeSpecs.map((spec) => {
      const pivot = new THREE.Group();

      const cable = new THREE.Mesh(cableGeo, cableMat);
      pivot.add(cable);

      const socket = new THREE.Mesh(socketGeo, socketMat);
      pivot.add(socket);

      const collar = new THREE.Mesh(collarGeo, collarMat);
      collar.rotation.x = Math.PI / 2;
      socket.add(collar);
      collar.position.y = -0.14;

      const glassMat = new THREE.MeshPhongMaterial({
        color: new THREE.Color(isDarkTheme ? "#B8C7C1" : "#9FB2AC"),
        emissive: new THREE.Color(isDarkTheme ? "#8FA69F" : spec.color),
        emissiveIntensity: 0.05,
        specular: new THREE.Color("#FFF9EB"),
        shininess: 95,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
      });
      const glass = new THREE.Mesh(glassGeo, glassMat);
      pivot.add(glass);

      const emblemTex = createEmblemTexture(spec, () => disposed);
      const emblemMat = new THREE.MeshBasicMaterial({
        map: emblemTex,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
      });
      const emblem = new THREE.Mesh(emblemGeo, emblemMat);
      emblem.position.z = 0.02;
      glass.add(emblem);

      const haloMat = new THREE.SpriteMaterial({
        map: haloTex,
        color: new THREE.Color(isDarkTheme ? "#9FB2AC" : spec.color),
        transparent: true,
        opacity: 0.14,
        blending: THREE.NormalBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(2.35, 2.35, 1);
      glass.add(halo);

      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.userData = { bulbId: spec.id };
      glass.add(hitMesh);

      bulbGroup.add(pivot);

      return {
        spec,
        pivot,
        cable,
        socket,
        glass,
        glassMat,
        emblemMat,
        halo,
        haloMat,
        hitMesh,
        baseCableLen: 2.5,
        baseScale: 1,
        impulseVel: 0,
        impulseAngle: 0,
        hoverAmount: 0,
        emblemTex,
      };
    });

    const layoutBulbs = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const aspect = w / Math.max(h, 1);
      const isMobile = w < 768;

      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const ceilingY = isMobile ? 2.85 : 4.35;
      const xCompression = isMobile ? 1 : Math.min(1, aspect / 1.55);

      runtimes.forEach((rt) => {
        const cfg = isMobile && rt.spec.mobilePos ? rt.spec.mobilePos : rt.spec.desktopPos;
        rt.baseCableLen = cfg.cableLength;
        rt.baseScale = cfg.scale;

        rt.pivot.position.set(cfg.x * xCompression, ceilingY, cfg.z);

        // Position cable from y=0 down to -cableLen
        rt.cable.scale.set(1, cfg.cableLength, 1);
        rt.cable.position.set(0, -cfg.cableLength / 2, 0);

        // Position socket & glass shell below cable scaled appropriately
        const s = cfg.scale;
        rt.socket.scale.setScalar(s);
        rt.socket.position.set(0, -cfg.cableLength - 0.14 * s, 0);

        rt.glass.scale.setScalar(s);
        rt.glass.position.set(0, -cfg.cableLength - 0.8 * s, 0);
      });
    };

    layoutBulbs();

    // Pointer & Raycaster interaction
    const pointer = new THREE.Vector2(0, 0);
    const targetPointer = new THREE.Vector2(0, 0);
    let prevPointerX = 0;
    const raycaster = new THREE.Raycaster();
    let hoveredId: string | null = null;
    const hitTargets = runtimes.map((rt) => rt.hitMesh);

    const updatePointerFromEvent = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      prevPointerX = targetPointer.x;
      targetPointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      targetPointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const pickBulb = (): BulbRuntime | null => {
      raycaster.setFromCamera(targetPointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length === 0) return null;
      const hitId = hits[0].object.userData?.bulbId as string | undefined;
      return runtimes.find((rt) => rt.spec.id === hitId) ?? null;
    };

    const applySwingImpulse = (bulb: BulbRuntime, pointerDeltaX: number, onEnter: boolean) => {
      if (reducedMotion) return;
      if (Math.abs(pointerDeltaX) > 0.002) {
        bulb.impulseVel = THREE.MathUtils.clamp(
          bulb.impulseVel + pointerDeltaX * 0.45,
          -0.065,
          0.065
        );
      } else if (onEnter) {
        const dir = bulb.spec.phase % 2 > 1 ? -1 : 1;
        bulb.impulseVel = THREE.MathUtils.clamp(
          bulb.impulseVel + dir * 0.028,
          -0.065,
          0.065
        );
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePointerFromEvent(e.clientX, e.clientY);
      if (e.pointerType === "touch") return;

      const deltaX = targetPointer.x - prevPointerX;
      const hit = pickBulb();
      const nextHoveredId = hit ? hit.spec.id : null;
      const isEntering = nextHoveredId !== hoveredId;

      if (hit) {
        applySwingImpulse(hit, deltaX, isEntering);
      }

      if (isEntering) {
        hoveredId = nextHoveredId;
        renderer.domElement.style.cursor = hoveredId ? "pointer" : "default";
        onHoverRef.current(hit ? hit.spec : null);
      }
    };

    const handlePointerLeave = () => {
      targetPointer.set(0, 0);
      if (hoveredId !== null) {
        hoveredId = null;
        renderer.domElement.style.cursor = "default";
        onHoverRef.current(null);
      }
    };

    const handleClick = (e: MouseEvent) => {
      updatePointerFromEvent(e.clientX, e.clientY);
      const hit = pickBulb();
      if (hit) {
        hit.impulseVel += (hit.spec.phase % 2 > 1 ? -1 : 1) * 0.055;
        onSelectRef.current(hit.spec);
      }
    };

    let swingWaveTimers: number[] = [];

    const clearSwingWave = () => {
      swingWaveTimers.forEach((id) => window.clearTimeout(id));
      swingWaveTimers = [];
    };

    triggerSwingRef.current = (bulbId: string) => {
      if (reducedMotion) return;
      clearSwingWave();

      if (bulbId === "__all__") {
        const ordered = [...runtimes].sort(
          (a, b) => a.pivot.position.x - b.pivot.position.x
        );
        ordered.forEach((rt, idx) => {
          const timerId = window.setTimeout(() => {
            if (disposed) return;
            rt.impulseVel = 0.072 + (idx % 3) * 0.006;
          }, idx * 38);
          swingWaveTimers.push(timerId);
        });
        return;
      }

      const target = runtimes.find((rt) => rt.spec.id === bulbId);
      if (!target) return;
      const dir = target.spec.phase % 2 > 1 ? -1 : 1;
      target.impulseVel = dir * 0.078;
    };

    // Pause WebGL loop when scrolled off-screen or tab hidden
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const startTime = performance.now();
    let rafId = 0;

    const animate = (now: number) => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(animate);

      if (!isVisible || document.hidden) return;

      const elapsedMs = now - startTime;
      const t = elapsedMs * 0.001;
      const isMobile = (container.clientWidth || window.innerWidth) < 768;

      // Subtle camera parallax (disabled on mobile & reduced motion)
      if (!isMobile && !reducedMotion) {
        pointer.lerp(targetPointer, 0.045);
        camera.position.set(pointer.x * 0.32, pointer.y * 0.18, 10.5);
        camera.lookAt(0, -0.35, 0);
      } else if (isMobile) {
        camera.position.set(0, 0.25, 11.4);
        camera.lookAt(0, -0.15, 0);
      } else {
        camera.position.set(0, 0, 10.5);
        camera.lookAt(0, -0.35, 0);
      }

      if (particlesMesh && !reducedMotion) {
        particlesMesh.rotation.y = Math.sin(t * 0.08) * 0.04;
        particlesMesh.position.y = Math.sin(t * 0.25) * 0.12;
      }

      runtimes.forEach((rt) => {
        // Staggered entrance illumination
        const entranceProgress = reducedMotion
          ? 1
          : THREE.MathUtils.clamp((elapsedMs - rt.spec.staggerDelayMs) / 480, 0, 1);

        const isActive =
          hoveredId === rt.spec.id || selectedIdRef.current === rt.spec.id;
        rt.hoverAmount += ((isActive ? 1 : 0) - rt.hoverAmount) * 0.12;

        // Restrained pendulum sway + hover/tap impulse damping
        if (!reducedMotion) {
          const sway =
            Math.sin(t * rt.spec.swaySpeed + rt.spec.phase) *
            (isMobile ? 0.022 : 0.032);
          rt.impulseVel += -rt.impulseAngle * 0.038;
          rt.impulseVel *= 0.972;
          rt.impulseAngle += rt.impulseVel;

          rt.pivot.rotation.z = sway + rt.impulseAngle;
          rt.pivot.rotation.x = Math.cos(t * rt.spec.swaySpeed * 0.7 + rt.spec.phase) * 0.015;
        } else {
          rt.pivot.rotation.set(0, 0, 0);
        }

        // Illumination curve
        const lit = entranceProgress * (1 + rt.hoverAmount * 0.55);
        rt.glassMat.emissiveIntensity = (isDarkTheme ? 0.09 : 0.04) + 0.08 * lit;
        rt.glassMat.opacity =
          (isDarkTheme ? 0.34 : 0.24) +
          0.14 * entranceProgress +
          (isDarkTheme ? 0.09 : 0.08) * rt.hoverAmount;
        rt.emblemMat.opacity = 0.35 + 0.65 * entranceProgress;
        rt.haloMat.opacity =
          ((isDarkTheme ? 0.11 : 0.13) + 0.14 * rt.hoverAmount) * entranceProgress;
      });

      renderer.render(scene, camera);
    };

    const syncThemeMaterials = () => {
      isDarkTheme = document.documentElement.classList.contains("dark");
      ambientLight.color.setHex(isDarkTheme ? 0xf4efe2 : 0xfff9eb);
      ambientLight.intensity = isDarkTheme ? 1.15 : 0.95;
      accentFill.intensity = isDarkTheme ? 1.85 : 1.6;
      socketMat.color.setHex(isDarkTheme ? 0x12100d : 0x2a0a10);
      cableMat.color.setHex(isDarkTheme ? 0x352c24 : 0x4d242b);
      if (particleMat) {
        particleMat.color.setHex(isDarkTheme ? 0x9fb2ac : 0x5d0d18);
        particleMat.opacity = isDarkTheme ? 0.2 : 0.24;
      }
      runtimes.forEach((rt) => {
        rt.glassMat.color.set(isDarkTheme ? "#B8C7C1" : "#9FB2AC");
        rt.glassMat.emissive.set(isDarkTheme ? "#8FA69F" : rt.spec.color);
        rt.haloMat.color.set(isDarkTheme ? "#9FB2AC" : rt.spec.color);
      });
    };

    const themeObserver = new MutationObserver(() => {
      syncThemeMaterials();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const handleResize = () => {
      const isMob = (container.clientWidth || window.innerWidth) < 768;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMob ? 1.5 : 2));
      layoutBulbs();
    };

    window.addEventListener("resize", handleResize);
    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerleave", handlePointerLeave);
    renderer.domElement.addEventListener("click", handleClick);

    rafId = window.requestAnimationFrame(animate);

    return () => {
      disposed = true;
      clearSwingWave();
      triggerSwingRef.current = null;
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("pointerleave", handlePointerLeave);
      renderer.domElement.removeEventListener("click", handleClick);

      runtimes.forEach((rt) => {
        rt.glassMat.dispose();
        rt.emblemMat.dispose();
        rt.haloMat.dispose();
        rt.emblemTex.dispose();
      });
      glassGeo.dispose();
      socketGeo.dispose();
      collarGeo.dispose();
      cableGeo.dispose();
      emblemGeo.dispose();
      hitGeo.dispose();
      socketMat.dispose();
      collarMat.dispose();
      cableMat.dispose();
      hitMat.dispose();
      haloTex.dispose();
      particleGeo?.dispose();
      particleMat?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  if (webglUnsupported) {
    return (
      <HangingBulbsFallback
        selectedId={selectedId}
        onSelectBulb={onSelectBulb}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-10"
      aria-label="Interactive 3D hanging technology bulbs sculpture"
    />
  );
};

export default HangingBulbsScene;
