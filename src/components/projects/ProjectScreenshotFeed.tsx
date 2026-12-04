import { useState } from "react";

interface ProjectScreenshotFeedProps {
  images: string[];
  title: string;
  aspectClassName?: string;
  roundedClassName?: string;
  imageClassName?: string;
  compactIndicator?: boolean;
}

/**
 * Displays a project's screenshot gallery inside a fixed frame.
 * When multiple screenshots exist, clicking cycles to the next view.
 */
const ProjectScreenshotFeed = ({
  images,
  title,
  aspectClassName = "aspect-[16/10]",
  roundedClassName = "rounded-[var(--radius-card)]",
  imageClassName = "",
  compactIndicator = false,
}: ProjectScreenshotFeedProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) return null;

  const safeIndex = activeIndex % images.length;
  const hasMultiple = images.length > 1;

  const handleNext = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  if (!hasMultiple) {
    return (
      <div
        className={`group/img w-full ${aspectClassName} ${roundedClassName} border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden relative`}
      >
        <img
          src={images[0]}
          alt={`${title} application screenshot`}
          loading="lazy"
          className={`w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/img:scale-[1.02] ${imageClassName}`}
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleNext}
      aria-label={`${title} screenshot ${safeIndex + 1} of ${images.length}. Click to view next screenshot.`}
      className={`group/img block w-full text-left ${aspectClassName} ${roundedClassName} border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden relative cursor-pointer hover:border-[var(--color-border-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]`}
    >
      {images.map((src, idx) => {
        const isActive = idx === safeIndex;
        return (
          <img
            key={src}
            src={src}
            alt={`${title} screenshot ${idx + 1} of ${images.length}`}
            loading={idx === 0 ? "eager" : "lazy"}
            aria-hidden={!isActive}
            className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-300 ease-out group-hover/img:scale-[1.02] ${imageClassName} ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          />
        );
      })}

      {/* Slide indicator & click hint */}
      <div
        className={`absolute z-20 inline-flex items-center rounded-full border border-[var(--color-border)] backdrop-blur-md font-mono text-[10px] text-[var(--color-text)] shadow-sm transition-colors group-hover/img:border-[var(--color-border-hover)] whitespace-nowrap ${
          compactIndicator
            ? "bottom-2 left-1/2 -translate-x-1/2 gap-1.5 px-2 py-0.5"
            : "bottom-2.5 right-2.5 gap-2 px-2.5 py-1"
        }`}
        style={{ backgroundColor: "rgba(var(--color-bg-rgb), 0.9)" }}
      >
        <span className="inline-flex items-center gap-1" aria-hidden="true">
          {images.map((src, idx) => (
            <span
              key={src}
              className={`h-1.5 rounded-full transition-all duration-200 ${
                idx === safeIndex
                  ? "w-3 bg-[var(--color-accent-text)]"
                  : "w-1.5 bg-[var(--color-border-hover)] opacity-45"
              }`}
            />
          ))}
        </span>
        <span>
          {String(safeIndex + 1).padStart(2, "0")}/{String(images.length).padStart(2, "0")}
          {!compactIndicator && " · Next"}
        </span>
      </div>
    </button>
  );
};

export default ProjectScreenshotFeed;
