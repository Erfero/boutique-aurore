type Props = {
  palette: string[];
  name: string;
  category?: string;
  className?: string;
  compact?: boolean;
};

export default function ProductVisual({ palette, name, category, className = "", compact = false }: Props) {
  const gradient =
    palette.length > 1
      ? `linear-gradient(135deg, ${palette.join(", ")})`
      : `linear-gradient(135deg, ${palette[0]}, var(--surface-alt))`;

  return (
    <div
      className={`relative flex items-end overflow-hidden rounded-2xl ${className}`}
      style={{ backgroundImage: gradient }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_15%,rgba(255,255,255,0.35),transparent_55%)]" />
      {category && !compact && (
        <span className="absolute top-4 left-4 text-[11px] uppercase tracking-[0.18em] text-white/85 font-medium">
          {category}
        </span>
      )}
      {!compact && (
        <p className="relative z-10 p-5 font-display text-white text-xl leading-snug drop-shadow-sm">
          {name}
        </p>
      )}
    </div>
  );
}