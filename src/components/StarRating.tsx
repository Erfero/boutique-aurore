function Star({ size, filled }: { size: number; filled: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill={filled ? "var(--accent)" : "none"}
      stroke="var(--accent)"
      strokeWidth="1.2"
    >
      <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8L10 1.5Z" />
    </svg>
  );
}

export default function StarRating({
  rating,
  size = 14,
  interactive = false,
  onChange,
}: {
  rating: number;
  size?: number;
  interactive?: boolean;
  onChange?: (value: number) => void;
}) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating.toFixed(1)} sur 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const value = i + 1;
        const filled = i < Math.round(rating);
        return interactive ? (
          <button
            key={i}
            type="button"
            onClick={() => onChange?.(value)}
            aria-label={`${value} étoile${value > 1 ? "s" : ""}`}
            className="cursor-pointer transition-transform hover:scale-125"
          >
            <Star size={size} filled={filled} />
          </button>
        ) : (
          <span key={i}>
            <Star size={size} filled={filled} />
          </span>
        );
      })}
    </div>
  );
}
