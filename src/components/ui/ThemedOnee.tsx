import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  loadAvatarRuntime,
  type AvatarData,
  type RuntimeAvatar,
} from "../../../onee-avatar/avatar-runtime";
import {
  avatarData,
  type AnimationName,
} from "../../../onee-avatar/onee.avatar";

const lightAvatarData: AvatarData<AnimationName> = {
  ...avatarData,
  avatar: {
    ...avatarData.avatar,
    colors: {
      body: "#95AAA3", // Misty Sage tuned for crisp contrast on Vanilla Custard
      eyes: "#2A0A10", // Oxblood Ink
    },
  },
};

const darkAvatarData: AvatarData<AnimationName> = {
  ...avatarData,
  avatar: {
    ...avatarData.avatar,
    colors: {
      body: "#B8C7C1", // Frosted Misty Sage matching Dark Mode hanging bulbs
      eyes: "#171510", // Warm Espresso Ink
    },
  },
};

export type { AnimationName };

interface ThemedOneeProps {
  animation?: AnimationName;
  playing?: boolean;
  loop?: boolean;
  size?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Renders the procedural Onee avatar synchronized with Light/Dark portfolio tokens.
 */
const ThemedOnee = ({
  animation = "idle",
  playing = true,
  loop,
  size = 40,
  className = "",
  style,
}: ThemedOneeProps) => {
  const hostRef = useRef<HTMLSpanElement>(null);
  const controllerRef = useRef<RuntimeAvatar<AnimationName> | null>(null);
  const animationRef = useRef(animation);
  const playingRef = useRef(playing);
  animationRef.current = animation;
  playingRef.current = playing;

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
    let avatar: RuntimeAvatar<AnimationName> | null = null;
    const themedData = isDark ? darkAvatarData : lightAvatarData;

    void loadAvatarRuntime<AnimationName>(themedData).then((runtime) => {
      if (disposed || !hostRef.current) return;
      avatar = runtime.createAvatar(hostRef.current, {
        animation: animationRef.current,
        autoplay: playingRef.current,
        loop,
        size: "100%",
        onAnimationEnd: () => {},
      });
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

  return (
    <span
      ref={hostRef}
      className={`inline-block shrink-0 ${className}`}
      style={{ width: `${size}px`, height: `${size}px`, ...style }}
    />
  );
};

export default ThemedOnee;
