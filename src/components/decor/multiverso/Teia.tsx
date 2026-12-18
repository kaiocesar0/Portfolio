/** Centro da teia: atrás da cabeça, para os fios puxarem o olhar ao rosto. */
const CX = 478;
const CY = 160;

/** Fios que partem do centro, em graus; irregulares, como uma teia real. */
const RAIOS = [
  4, 27, 47, 72, 95, 118, 139, 161, 180, 199, 220, 243, 268, 291, 315, 338,
];
const VOLTAS = [62, 94, 130, 171, 218, 272, 334, 405, 486, 578];

const ponto = (grau: number, r: number) => {
  const a = (grau * Math.PI) / 180;
  return [CX + Math.cos(a) * r, CY + Math.sin(a) * r] as const;
};
const txt = (p: readonly [number, number]) =>
  `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;

const fios = RAIOS.map((g) => `M${CX} ${CY}L${txt(ponto(g, 700))}`).join("");
/** Cada volta cede para dentro entre dois fios. */
const voltas = VOLTAS.map((r, v) =>
  RAIOS.map((g, i) => {
    const seguinte =
      RAIOS[(i + 1) % RAIOS.length]! + (i === RAIOS.length - 1 ? 360 : 0);
    const raio = r * (1 + 0.05 * Math.sin(i * 2.4 + v));
    const raioSeguinte =
      r * (1 + 0.05 * Math.sin(((i + 1) % RAIOS.length) * 2.4 + v));
    return `M${txt(ponto(g, raio))}Q${txt(ponto((g + seguinte) / 2, r * 0.84))} ${txt(ponto(seguinte, raioSeguinte))}`;
  }).join(""),
).join("");
const TEIA = fios + voltas;

/** Prédios do horizonte: [x, largura, altura]. */
const PREDIOS = [
  [0, 46, 58],
  [40, 34, 84],
  [78, 52, 44],
  [124, 30, 70],
  [150, 60, 36],
  [204, 38, 60],
  [238, 54, 40],
  [286, 36, 52],
  [318, 70, 30],
] as const;

/** Grãos que se soltam: [x, y, raio, atraso em s]. */
const GRAOS = [
  [300, 318, 2.2, 0],
  [336, 352, 1.8, 1.1],
  [258, 334, 1.6, 2.3],
  [280, 380, 2.4, 3.4],
  [214, 300, 1.5, 0.6],
  [352, 300, 1.7, 4.2],
  [236, 400, 1.9, 1.8],
  [318, 404, 1.5, 2.9],
  [352, 112, 1.5, 0.9],
  [340, 140, 1.8, 3.1],
] as const;

/** Noite do Multiverso: a teia com as cores desalinhadas e a cidade. */
export function Teia({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      data-decor="teia"
      viewBox="0 0 640 440"
      preserveAspectRatio="xMidYMid slice"
      width="100%"
      height="100%"
      className={className}
    >
      <defs>
        <linearGradient id="multi-noite" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#1d0d3d" />
          <stop offset="0.55" stopColor="#4a1a66" />
          <stop offset="1" stopColor="#a12a5c" />
        </linearGradient>
        <radialGradient
          id="multi-halo"
          cx={CX}
          cy={CY}
          r="230"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#ff6f86" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ff6f86" stopOpacity="0" />
        </radialGradient>
        {/* A teia some no canto por onde a poeira passa. */}
        <radialGradient
          id="multi-vao"
          cx="170"
          cy="330"
          r="330"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.3" stopColor="#000" />
          <stop offset="1" stopColor="#fff" />
        </radialGradient>
        <mask id="multi-some">
          <rect width="640" height="440" fill="#1c1c1c" />
          <rect width="640" height="440" fill="url(#multi-vao)" opacity="0.9" />
        </mask>
      </defs>
      <rect width="640" height="440" fill="url(#multi-noite)" />
      <rect width="640" height="440" fill="url(#multi-halo)" />
      <g
        fill="none"
        strokeWidth="1"
        strokeLinecap="round"
        mask="url(#multi-some)"
      >
        <path
          d={TEIA}
          stroke="#33d6e8"
          opacity="0.4"
          transform="translate(-2 0)"
        />
        <path
          d={TEIA}
          stroke="#ff5068"
          opacity="0.45"
          transform="translate(2 1)"
        />
        <path d={TEIA} stroke="#f6f0ff" opacity="0.5" />
      </g>
      {PREDIOS.map(([x, largura, altura], i) => (
        <g key={x}>
          <rect
            x={x}
            y={440 - altura}
            width={largura}
            height={altura}
            fill={i % 2 ? "#1a0b33" : "#25104a"}
          />
          {Array.from({ length: Math.floor(altura / 18) - 1 }, (_, l) =>
            (l * 3 + i) % 4 < 2 ? (
              <rect
                key={l}
                x={x + 8 + ((l * 11) % Math.max(1, largura - 20))}
                y={440 - altura + 12 + l * 17}
                width="6"
                height="5"
                fill={(l + i) % 3 ? "#ffd23f" : "#33d6e8"}
                opacity="0.6"
              />
            ) : null,
          )}
        </g>
      ))}
    </svg>
  );
}

/** Poucos grãos em movimento, por cima da foto que já se desfaz. */
export function GraosSoltos({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 440"
      width="100%"
      height="100%"
      className={className}
    >
      {GRAOS.map(([x, y, r, atraso]) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={r}
          fill="#ffdcae"
          opacity="0"
          className="motion-safe:animate-[poeira_5.5s_linear_infinite]"
          style={{ animationDelay: `${atraso}s` }}
        />
      ))}
    </svg>
  );
}
