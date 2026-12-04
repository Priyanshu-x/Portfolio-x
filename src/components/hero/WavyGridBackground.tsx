import { useMemo } from "react";

const WIDTH = 1440;
const HEIGHT = 900;

function buildHorizontalWavePath(baseY: number, rowIdx: number): string {
  const step = 30;
  const points: string[] = [];

  for (let x = -40; x <= WIDTH + 40; x += step) {
    const wave =
      Math.sin(x * 0.0055 + rowIdx * 0.32) * 18 +
      Math.cos(x * 0.0028 - rowIdx * 0.18) * 8;
    const y = (baseY + wave).toFixed(1);
    points.push(`${x === -40 ? "M" : "L"} ${x} ${y}`);
  }

  return points.join(" ");
}

function buildVerticalWavePath(baseX: number, colIdx: number): string {
  const step = 30;
  const points: string[] = [];

  for (let y = -40; y <= HEIGHT + 40; y += step) {
    const wave =
      Math.sin(y * 0.0065 + colIdx * 0.28) * 16 +
      Math.cos(y * 0.0032 - colIdx * 0.2) * 7;
    const x = (baseX + wave).toFixed(1);
    points.push(`${y === -40 ? "M" : "L"} ${x} ${y}`);
  }

  return points.join(" ");
}

const WavyGridBackground = () => {
  const { horizontalPaths, verticalPaths } = useMemo(() => {
    const hPaths: string[] = [];
    const vPaths: string[] = [];

    for (let y = -40, r = 0; y <= HEIGHT + 40; y += 52, r++) {
      hPaths.push(buildHorizontalWavePath(y, r));
    }

    for (let x = -40, c = 0; x <= WIDTH + 40; x += 56, c++) {
      vPaths.push(buildVerticalWavePath(x, c));
    }

    return { horizontalPaths: hPaths, verticalPaths: vPaths };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{
        maskImage:
          "radial-gradient(ellipse 84% 76% at 62% 44%, #000 32%, transparent 92%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 84% 76% at 62% 44%, #000 32%, transparent 92%)",
      }}
    >
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-[0.11] dark:opacity-[0.075]"
      >
        <g fill="none" stroke="var(--color-grid-line)" strokeWidth="1">
          {horizontalPaths.map((d, idx) => (
            <path key={`h-${idx}`} d={d} />
          ))}
          {verticalPaths.map((d, idx) => (
            <path key={`v-${idx}`} d={d} />
          ))}
        </g>
      </svg>
    </div>
  );
};

export default WavyGridBackground;
