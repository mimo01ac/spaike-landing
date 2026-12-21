type WordmarkSize = "sm" | "md" | "lg" | "xl" | "hero";

const wordmarkSizes: Record<WordmarkSize, string> = {
  sm: "text-lg",
  md: "text-2xl",
  lg: "text-4xl md:text-5xl",
  xl: "text-5xl md:text-6xl",
  hero: "text-5xl md:text-7xl",
};

export function SpaikeWordmark({
  size = "md",
  inverted = false,
}: {
  size?: WordmarkSize;
  inverted?: boolean;
}) {
  return (
    <span
      className={`${wordmarkSizes[size]} font-sans font-bold tracking-tight leading-none inline-flex items-baseline ${
        inverted ? "text-cream" : "text-ink"
      }`}
    >
      <span>Sp</span>
      <span className="text-amber">AI</span>
      <span>ke</span>
    </span>
  );
}
