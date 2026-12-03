// Ночной город: три слоя башен (даль → близь), туман над горизонтом, редкие горящие окна.
// Узнаваемые силуэты Астаны — башня-игла со сферой и шатёр — стилизованы, без копирования зданий.
// Чистый SVG, детерминированный (seed), без JS на клиенте. Слои двигаются от курсора и прокрутки через CSS.

type Tower = { x: number; w: number; h: number; lit: [number, number, number][] };

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function layer(seed: number, count: number, minH: number, maxH: number, minW: number, maxW: number, litRate: number): Tower[] {
  const r = rng(seed);
  const out: Tower[] = [];
  let x = -40;
  for (let i = 0; i < count && x < 1640; i++) {
    const w = minW + r() * (maxW - minW);
    const h = minH + Math.pow(r(), 1.6) * (maxH - minH);
    const lit: [number, number, number][] = [];
    const cols = Math.max(2, Math.floor(w / 11));
    const rows = Math.floor(h / 15);
    for (let c = 0; c < cols; c++)
      for (let row = 2; row < rows; row++) if (r() < litRate) lit.push([c, row, 0.35 + r() * 0.6]);
    out.push({ x, w, h, lit });
    x += w + 4 + r() * 26;
  }
  return out;
}

const FAR = layer(7, 60, 120, 300, 30, 70, 0);
const MID = layer(19, 40, 160, 390, 44, 96, 0.025);
const NEAR = layer(41, 22, 220, 520, 70, 150, 0.045);
const H = 760;

function Towers({ towers, fill, edge, windows }: { towers: Tower[]; fill: string; edge?: boolean; windows?: boolean }) {
  return (
    <>
      {towers.map((t, i) => {
        const y = H - t.h;
        const cols = Math.max(2, Math.floor(t.w / 11));
        const cw = t.w / cols;
        return (
          <g key={i}>
            <rect x={t.x} y={y} width={t.w} height={t.h} fill={fill} />
            {edge && <rect x={t.x} y={y} width={1.2} height={t.h} fill="url(#edge)" />}
            {edge && <rect x={t.x} y={y} width={t.w} height={1} fill="#C4CDD8" opacity={0.25} />}
            {windows &&
              t.lit.map(([c, row, o], k) => (
                <rect key={k} x={t.x + c * cw + cw * 0.28} y={y + row * 15} width={cw * 0.44} height={7} fill={k % 7 === 0 ? "#F7F8FA" : "#A8D5FF"} opacity={o} />
              ))}
          </g>
        );
      })}
    </>
  );
}

export function CitySkyline({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <svg viewBox={`0 0 1600 ${H}`} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="edge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#A8D5FF" stopOpacity="0.9" />
            <stop offset="1" stopColor="#A8D5FF" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="horizon" cx="0.62" cy="1" r="0.75">
            <stop offset="0" stopColor="#A8D5FF" stopOpacity="0.32" />
            <stop offset="0.45" stopColor="#3A5A80" stopOpacity="0.16" />
            <stop offset="1" stopColor="#080F1E" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sphere" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#F7F8FA" />
            <stop offset="0.35" stopColor="#A8D5FF" />
            <stop offset="1" stopColor="#1F3550" />
          </radialGradient>
          <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#080F1E" stopOpacity="0" />
            <stop offset="1" stopColor="#080F1E" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="tent" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#C4CDD8" stopOpacity="0.5" />
            <stop offset="1" stopColor="#141B26" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        <rect width="1600" height={H} fill="url(#horizon)" />

        <g className="sky-layer" style={{ ["--d" as string]: 0.4 }}>
          <Towers towers={FAR} fill="#0F1A2B" />
        </g>

        <g className="sky-layer" style={{ ["--d" as string]: 0.8 }}>
          {/* шатёр */}
          <path d="M210 760 C 300 610, 330 520, 352 470 C 374 520, 404 610, 494 760 Z" fill="#101B2C" stroke="url(#tent)" strokeWidth="1.2" />
          {[0.25, 0.5, 0.75].map((k) => (
            <path key={k} d={`M${210 + 142 * k} 760 L352 470 L${494 - 142 * k} 760`} fill="none" stroke="#C4CDD8" strokeOpacity="0.12" />
          ))}
          <Towers towers={MID} fill="#121E30" windows />
          {/* башня-игла со сферой */}
          <g transform="translate(1020 0)">
            <path d="M-6 760 L-2 330 L2 330 L6 760 Z" fill="#16243A" />
            {[-26, -14, 14, 26].map((dx) => (
              <path key={dx} d={`M${dx} 760 Q ${dx * 0.3} 520 0 330`} fill="none" stroke="#C4CDD8" strokeOpacity="0.35" strokeWidth="1.4" />
            ))}
            <circle cx="0" cy="300" r="30" fill="url(#sphere)" />
            <circle cx="0" cy="300" r="46" fill="#A8D5FF" opacity="0.08" />
          </g>
        </g>

        <g className="sky-layer" style={{ ["--d" as string]: 1.4 }}>
          <Towers towers={NEAR} fill="#0A1221" edge windows />
        </g>

        <rect y={H * 0.55} width="1600" height={H * 0.45} fill="url(#fog)" />
      </svg>
    </div>
  );
}
