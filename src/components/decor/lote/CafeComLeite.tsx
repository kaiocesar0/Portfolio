const CREME = "#f3e2b8";
const CARAMELO = "#b9793f";
const LEITE = "#fdf6e6";

/** Faixa ondulada que atravessa o quadro, como leite entrando no café. */
function faixa(y: number, espessura: number, amplitude: number, fase: number) {
  const borda = (extra: number, aperto: number) =>
    Array.from({ length: 34 }, (_, i) => {
      const x = i * 20 - 10;
      const onda =
        Math.sin(x / 74 + fase) * amplitude +
        Math.sin(x / 31 + fase * 1.7) * amplitude * 0.22;
      const largura = extra * (0.62 + 0.38 * Math.sin(x / 120 + fase * aperto));
      return `${x} ${(y + onda - x * 0.1 + largura).toFixed(1)}`;
    });
  return `M${borda(0, 1).join("L")}L${borda(espessura, 2.3).reverse().join("L")}Z`;
}

const FAIXAS = [
  { d: faixa(40, 30, 20, 0.4), cor: CARAMELO },
  { d: faixa(98, 34, 22, 1.3), cor: CREME },
  { d: faixa(176, 22, 20, 2.1), cor: CARAMELO },
  { d: faixa(232, 38, 24, 2.9), cor: CREME },
  { d: faixa(318, 24, 20, 3.8), cor: CARAMELO },
  { d: faixa(374, 40, 22, 4.6), cor: CREME },
  { d: faixa(462, 26, 20, 5.5), cor: CARAMELO },
];

/** Grãos de café: [x, y, rotação, escala]. */
const GRAOS = [
  [38, 64, -28, 1],
  [30, 300, 34, 1.15],
  [448, 284, 18, 1.1],
  [500, 322, -40, 0.9],
  [596, 292, 62, 1],
] as const;

/** Café com leite (Lote): o leite se misturando e a xícara vista de cima. */
export function CafeComLeite({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      data-decor="cafe"
      viewBox="0 0 640 440"
      preserveAspectRatio="xMidYMid slice"
      width="100%"
      height="100%"
      className={className}
    >
      <rect width="640" height="440" fill="#4a2814" />
      {FAIXAS.map((f) => (
        <path key={f.d} d={f.d} fill={f.cor} />
      ))}
      {/* Pires e xícara */}
      <circle cx="530" cy="122" r="116" fill="#2a1a0f" opacity="0.35" />
      <circle cx="526" cy="112" r="116" fill={LEITE} />
      <circle
        cx="526"
        cy="112"
        r="100"
        fill="none"
        stroke="#7d1a13"
        strokeWidth="3"
      />
      <path
        d="M594 158 q44 4 38 38 q-8 26 -54 -6"
        fill="none"
        stroke="#fffdf7"
        strokeWidth="15"
        strokeLinecap="round"
      />
      <circle cx="526" cy="112" r="86" fill="#fffdf7" />
      <circle cx="526" cy="112" r="76" fill="#5d3119" />
      <circle cx="526" cy="112" r="70" fill="#8f5228" />
      {/* Latte art: tulipa */}
      <g fill={LEITE} transform="translate(526 112) rotate(-24)">
        <path d="M0 58 C-60 34 -62 -4 -34 -12 C-16 -16 -4 -4 0 8 C4 -4 16 -16 34 -12 C62 -4 60 34 0 58Z" />
        <path
          d="M0 34 C-42 14 -44 -18 -24 -25 C-11 -29 -3 -20 0 -10 C3 -20 11 -29 24 -25 C44 -18 42 14 0 34Z"
          stroke="#8f5228"
          strokeWidth="5"
        />
        <path
          d="M0 4 C-28 -10 -30 -36 -15 -41 C-7 -43 -2 -37 0 -30 C2 -37 7 -43 15 -41 C30 -36 28 -10 0 4Z"
          stroke="#8f5228"
          strokeWidth="5"
        />
      </g>
      {GRAOS.map(([x, y, giro, escala]) => (
        <g
          key={`${x}-${y}`}
          transform={`translate(${x} ${y}) rotate(${giro}) scale(${escala})`}
        >
          <ellipse cx="2" cy="4" rx="20" ry="14" fill="#1c0f07" opacity="0.4" />
          <ellipse rx="20" ry="14" fill="#2f1809" />
          <path
            d="M-18 -2 Q-6 -8 0 0 T18 2"
            fill="none"
            stroke="#8f5228"
            strokeWidth="2.5"
          />
        </g>
      ))}
    </svg>
  );
}
