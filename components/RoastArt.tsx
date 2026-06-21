const palettes = [
  ["#C8632E", "#15191A"],
  ["#7A8B7F", "#15191A"],
  ["#3D4A42", "#1F2526"],
  ["#D97B45", "#1F2526"],
] as const;

export default function RoastArt({
  index = 0,
  label,
  className = "",
}: {
  index?: number;
  label?: string;
  className?: string;
}) {
  const [a, b] = palettes[index % palettes.length];

  return (
    <div
      className={`grain relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at 70% 25%, ${a}50 0%, transparent 55%), linear-gradient(155deg, ${b} 0%, #15191A 100%)`,
      }}
    >
      <svg viewBox="0 0 200 200" className="h-2/3 w-2/3 opacity-90" fill="none">
        <ellipse cx="100" cy="100" rx="46" ry="62" stroke="#F5F1E8" strokeOpacity="0.5" strokeWidth="1.5" />
        <path d="M100 40 C 88 70, 88 130, 100 160" stroke="#F5F1E8" strokeOpacity="0.45" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="80" stroke="#F5F1E8" strokeOpacity="0.12" strokeWidth="1" />
        <circle cx="100" cy="100" r="92" stroke="#F5F1E8" strokeOpacity="0.06" strokeWidth="1" />
      </svg>
      {label && (
        <span className="label-eyebrow absolute bottom-5 left-5 text-paper/55">
          {label}
        </span>
      )}
    </div>
  );
}
