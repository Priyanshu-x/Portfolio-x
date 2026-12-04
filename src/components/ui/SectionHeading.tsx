import TextReveal from "@/motion/TextReveal";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
}

const SectionHeading = ({ index, label, title, subtitle }: SectionHeadingProps) => {
  return (
    <TextReveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-2.5 mb-3">
        <span className="font-mono text-xs text-[var(--color-accent-text)]">{index}</span>
        <span className="h-px w-6 bg-[var(--color-border)]" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
          {label}
        </span>
      </div>
      <h2 className="type-section text-[var(--color-text)] max-w-3xl">{title}</h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-[var(--color-text-secondary)] mt-3 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </TextReveal>
  );
};

export default SectionHeading;
