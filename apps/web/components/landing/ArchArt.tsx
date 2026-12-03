// Архитектурные «кадры» для карточек сценариев — пока нет фотографий.
// Шесть композиций: фасадная сетка, башня снизу, террасы, аркада, шатёр, сфера над горизонтом.
// Когда появятся фото, карточка получит photo и покажет его вместо иллюстрации.

const LINE = "#C4CDD8";
const ICE = "#A8D5FF";

export function ArchArt({ variant }: { variant: number }) {
  const v = variant % 6;
  return (
    <svg viewBox="0 0 300 380" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`sky${v}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141B26" />
          <stop offset="0.7" stopColor="#0C1628" />
          <stop offset="1" stopColor="#1B2C44" />
        </linearGradient>
        <radialGradient id={`glow${v}`} cx="0.7" cy="0.85" r="0.7">
          <stop offset="0" stopColor={ICE} stopOpacity="0.35" />
          <stop offset="1" stopColor={ICE} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="380" fill={`url(#sky${v})`} />
      <rect width="300" height="380" fill={`url(#glow${v})`} />
      {v === 0 &&
        Array.from({ length: 13 }).map((_, r) =>
          Array.from({ length: 8 }).map((__, c) => (
            <rect key={`${r}-${c}`} x={28 + c * 31} y={40 + r * 26} width={22} height={16} fill={(r * 7 + c * 3) % 11 === 0 ? ICE : "none"}
              fillOpacity={0.7} stroke={LINE} strokeOpacity={0.18} />
          )),
        )}
      {v === 1 && (
        <g>
          <path d="M70 380 L130 20 L170 20 L230 380 Z" fill="#101C2E" stroke={LINE} strokeOpacity="0.3" />
          {Array.from({ length: 16 }).map((_, k) => {
            const y = 40 + k * 22;
            const f = (y - 20) / 360;
            return <line key={k} x1={130 - 60 * f} y1={y} x2={170 + 60 * f} y2={y} stroke={k % 5 === 2 ? ICE : LINE} strokeOpacity={k % 5 === 2 ? 0.8 : 0.2} />;
          })}
        </g>
      )}
      {v === 2 &&
        Array.from({ length: 7 }).map((_, k) => (
          <g key={k}>
            <rect x={20 + k * 14} y={90 + k * 40} width={260 - k * 28} height={30} fill="#111D30" stroke={LINE} strokeOpacity="0.25" />
            <rect x={20 + k * 14} y={90 + k * 40} width={260 - k * 28} height={1.5} fill={ICE} opacity={0.5} />
          </g>
        ))}
      {v === 3 && (
        <g>
          {Array.from({ length: 5 }).map((_, k) => (
            <path key={k} d={`M${20 + k * 56} 380 V200 a28 28 0 0 1 56 0 V380`} fill="none" stroke={LINE} strokeOpacity="0.35" />
          ))}
          {Array.from({ length: 5 }).map((_, k) => (
            <path key={`b${k}`} d={`M${30 + k * 56} 380 V205 a18 18 0 0 1 36 0 V380`} fill={k === 2 ? ICE : "none"} fillOpacity="0.18" stroke={LINE} strokeOpacity="0.15" />
          ))}
        </g>
      )}
      {v === 4 && (
        <g>
          <path d="M20 380 C 90 250, 120 140, 150 60 C 180 140, 210 250, 280 380 Z" fill="#101C2E" stroke={LINE} strokeOpacity="0.4" />
          {[0.2, 0.4, 0.6, 0.8].map((k) => (
            <path key={k} d={`M${20 + 130 * k} 380 L150 60 L${280 - 130 * k} 380`} fill="none" stroke={LINE} strokeOpacity="0.14" />
          ))}
          <circle cx="150" cy="60" r="4" fill={ICE} />
        </g>
      )}
      {v === 5 && (
        <g>
          <line x1="0" y1="290" x2="300" y2="290" stroke={LINE} strokeOpacity="0.3" />
          <circle cx="150" cy="170" r="62" fill="none" stroke={LINE} strokeOpacity="0.35" />
          <circle cx="150" cy="170" r="44" fill={ICE} fillOpacity="0.16" />
          <path d="M140 290 L146 232 L154 232 L160 290" fill="#101C2E" stroke={LINE} strokeOpacity="0.3" />
          {Array.from({ length: 9 }).map((_, k) => (
            <rect key={k} x={10 + k * 33} y={290 - (k % 3) * 18 - 30} width={22} height={(k % 3) * 18 + 30} fill="#0F1A2B" stroke={LINE} strokeOpacity="0.15" />
          ))}
        </g>
      )}
    </svg>
  );
}
