import { HERO_BULBS, BulbSpec } from "./bulbData";

interface HangingBulbsFallbackProps {
  selectedId: string | null;
  onSelectBulb: (bulb: BulbSpec) => void;
}

const HangingBulbsFallback = ({
  selectedId,
  onSelectBulb,
}: HangingBulbsFallbackProps) => {
  const bulbs = HERO_BULBS.slice(0, 7);

  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      aria-label="Hanging technology bulbs visual"
    >
      <svg
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-full opacity-90"
      >
        <defs>
          {bulbs.map((bulb) => (
            <radialGradient key={`grad-${bulb.id}`} id={`bulb-glow-${bulb.id}`} cx="50%" cy="55%" r="55%">
              <stop offset="0%" stopColor={bulb.color} stopOpacity="0.28" />
              <stop offset="65%" stopColor={bulb.color} stopOpacity="0.06" />
              <stop offset="100%" stopColor={bulb.color} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>

        {bulbs.map((bulb, i) => {
          const x = 610 + i * 78;
          const cableLen = 110 + ((i * 53) % 165);
          const r = 24 + (i % 2) * 5;
          const cy = cableLen + 14 + r;
          const isSelected = selectedId === bulb.id;

          return (
            <g
              key={bulb.id}
              className="pointer-events-auto cursor-pointer"
              onClick={() => onSelectBulb(bulb)}
            >
              {/* Soft Ambient Halo */}
              <circle
                cx={x}
                cy={cy}
                r={r * 2.5}
                fill={`url(#bulb-glow-${bulb.id})`}
                opacity={isSelected ? 1 : 0.7}
              />

              {/* Thin Suspension Cable */}
              <line
                x1={x}
                y1={0}
                x2={x}
                y2={cableLen}
                stroke="#4D242B"
                strokeWidth="1.5"
              />

              {/* Machined Socket Collar */}
              <rect
                x={x - 9}
                y={cableLen}
                width={18}
                height={14}
                rx={2}
                fill="#2A0A10"
                stroke="#9FB2AC"
                strokeWidth="1"
              />

              {/* Glass Bulb Shell */}
              <circle
                cx={x}
                cy={cy}
                r={r}
                fill="#9FB2AC"
                fillOpacity={isSelected ? 0.35 : 0.2}
                stroke={bulb.color}
                strokeOpacity={isSelected ? 0.95 : 0.55}
                strokeWidth={isSelected ? 1.75 : 1.25}
              />

              {/* Internal Tech Glyph */}
              <text
                x={x}
                y={cy + 4}
                textAnchor="middle"
                fill={bulb.color}
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="500"
              >
                {bulb.fallbackGlyph}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default HangingBulbsFallback;
