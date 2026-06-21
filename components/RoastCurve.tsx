const points = [
  { t: 0, temp: 200, label: "Charge" },
  { t: 2, temp: 165 },
  { t: 4, temp: 175 },
  { t: 6, temp: 195 },
  { t: 8, temp: 215 },
  { t: 9.5, temp: 196, label: "First Crack" },
  { t: 11, temp: 205, label: "Drop" },
];

const W = 440;
const H = 220;
const padX = 28;
const padY = 24;
const maxT = 11;
const minTemp = 160;
const maxTemp = 220;

function x(t: number) {
  return padX + (t / maxT) * (W - padX * 2);
}
function y(temp: number) {
  return H - padY - ((temp - minTemp) / (maxTemp - minTemp)) * (H - padY * 2);
}

const path = points
  .map((p, i) => `${i === 0 ? "M" : "L"} ${x(p.t).toFixed(1)} ${y(p.temp).toFixed(1)}`)
  .join(" ");

export default function RoastCurve() {
  const firstCrack = points.find((p) => p.label === "First Crack")!;

  return (
    <div className="relative mx-auto w-full max-w-md border border-paper/15 bg-ink-light/80 p-7 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-8">
      <div className="flex items-center justify-between border-b border-dashed border-paper/20 pb-4">
        <p className="label-eyebrow text-amber">Roast Log — Lot 0142</p>
        <p className="label-eyebrow text-paper/35">Ethiopia · Guji</p>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-5 w-full" role="img" aria-label="Roast temperature curve from charge to drop, with first crack marked">
        {/* gridlines */}
        {[170, 185, 200, 215].map((t) => (
          <line
            key={t}
            x1={padX}
            y1={y(t)}
            x2={W - padX}
            y2={y(t)}
            stroke="#F5F1E8"
            strokeOpacity="0.07"
            strokeWidth="1"
          />
        ))}

        {/* curve */}
        <path d={path} fill="none" stroke="#C8632E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* first crack marker */}
        <line
          x1={x(firstCrack.t)}
          y1={padY}
          x2={x(firstCrack.t)}
          y2={H - padY}
          stroke="#7A8B7F"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle cx={x(firstCrack.t)} cy={y(firstCrack.temp)} r="4" fill="#7A8B7F" />

        {/* end point */}
        <circle cx={x(11)} cy={y(205)} r="3.5" fill="#F5F1E8" />
      </svg>

      <div className="mt-3 flex justify-between font-mono text-[0.65rem] text-paper/35">
        <span>0:00</span>
        <span className="text-sage">9:30 First Crack</span>
        <span>11:00 Drop</span>
      </div>

      <p className="mt-6 border-t border-dashed border-paper/20 pt-4 text-xs text-paper/45">
        Logged by hand on every batch. Roast development time held at 13%
        for this lot — lighter, brighter, more citrus.
      </p>
    </div>
  );
}
