type Props = {
  palette: string[];
  name: string;
  category?: string;
  image?: string;
  className?: string;
  compact?: boolean;
};

export default function ProductVisual({ palette, name, category, image, className = "", compact = false }: Props) {
  const gradient =
    palette.length > 1
      ? `linear-gradient(135deg, ${palette.join(", ")})`
      : `linear-gradient(135deg, ${palette[0]}, var(--surface-alt))`;

  return (
    <div
      className={`relative flex items-end overflow-hidden rounded-2xl ${className}`}
      style={{ backgroundImage: gradient }}
    >
      {image ? (
        <img src={image} alt={name} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_15%,rgba(255,255,255,0.35),transparent_55%)]" />
      )}
      {image && !compact && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0" />
      )}
      {category && !compact && (
        <span className="absolute top-4 left-4 z-10 text-[11px] uppercase tracking-[0.18em] text-white/85 font-medium drop-shadow-sm">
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
