/**
 * Janela da moldura, no quadro de 640 x 440: um retângulo de cantos
 * chanfrados. O retrato usa o mesmo recorte.
 */
export const JANELA = { x: 178, y: 46, largura: 284, altura: 366, chanfro: 28 };

/** Contorno chanfrado da janela, afastado `folga` para fora. */
function contorno(folga: number) {
  const x0 = JANELA.x - folga;
  const y0 = JANELA.y - folga;
  const x1 = JANELA.x + JANELA.largura + folga;
  const y1 = JANELA.y + JANELA.altura + folga;
  const c = JANELA.chanfro + folga * 0.4;
  return `M${x0 + c} ${y0}H${x1 - c}L${x1} ${y0 + c}V${y1 - c}L${x1 - c} ${y1}H${x0 + c}L${x0} ${y1 - c}V${y0 + c}Z`;
}

const DENTES = Array.from({ length: 12 }, (_, i) => i * 30);

function Engrenagem({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke="#d4a24c">
      <circle r={r} strokeWidth="3" />
      <circle r={r * 0.72} strokeWidth="1.5" />
      <circle r={r * 0.2} strokeWidth="3" />
      {DENTES.map((g) => (
        <g key={g} transform={`rotate(${g})`}>
          <path d={`M-7 ${-r}l3 -13h8l3 13`} strokeWidth="3" />
          <path d={`M0 ${-r * 0.2}V${-r * 0.72}`} strokeWidth="1.5" />
        </g>
      ))}
    </g>
  );
}

/** Fundo da oficina: engrenagens apagadas e a luz que vem da janela. */
export function FundoDaOficina({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 440"
      width="100%"
      height="100%"
      className={className}
    >
      <defs>
        <radialGradient id="oficina-luz" cx="50%" cy="42%" r="62%">
          <stop offset="0" stopColor="#6fe3da" />
          <stop offset="0.28" stopColor="#2b8f93" />
          <stop offset="0.62" stopColor="#17414e" />
          <stop offset="1" stopColor="#0c1a23" />
        </radialGradient>
      </defs>
      <rect width="640" height="440" fill="url(#oficina-luz)" />
      <g opacity="0.34">
        <Engrenagem x={52} y={92} r={74} />
        <Engrenagem x={596} y={352} r={92} />
        <Engrenagem x={120} y={392} r={46} />
        <Engrenagem x={540} y={66} r={44} />
      </g>
    </svg>
  );
}

/** Lâminas que saem de cada lado da moldura: [y, comprimento, altura]. */
const LAMINAS = [
  [112, 62, 13],
  [142, 98, 15],
  [176, 138, 18],
  [214, 98, 15],
  [244, 62, 13],
] as const;

function Asa() {
  const base = JANELA.x - 16;
  return (
    <g stroke="#f0d08a" strokeWidth="1.5" strokeLinejoin="round">
      {LAMINAS.map(([y, c, h]) => (
        <g key={y}>
          <path
            d={`M${base} ${y - h}L${base - c * 0.78} ${y - h * 0.7}L${base - c} ${y}L${base - c * 0.78} ${y + h * 0.7}L${base} ${y + h}Z`}
            fill="url(#oficina-ouro)"
          />
          <path
            d={`M${base} ${y - h * 0.5}L${base - c * 0.7} ${y - h * 0.3}L${base - c * 0.84} ${y}L${base - c * 0.7} ${y + h * 0.3}L${base} ${y + h * 0.5}Z`}
            fill="#123441"
            stroke="#8a6224"
          />
        </g>
      ))}
    </g>
  );
}

function Gema({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M0 ${-r * 1.5}L${r * 1.15} 0L0 ${r * 1.5}L${-r * 1.15} 0Z`}
        fill="url(#oficina-ouro)"
        stroke="#5b3d12"
      />
      <path
        d={`M0 ${-r}L${r * 0.75} 0L0 ${r}L${-r * 0.75} 0Z`}
        fill="#2fc4be"
      />
      <path d={`M0 ${-r}L${r * 0.75} 0H${-r * 0.75}Z`} fill="#a6fff4" />
    </g>
  );
}

/**
 * Moldura de latão com gemas, lâminas laterais e cantos chanfrados. Fica
 * por cima do retrato; o miolo é vazado.
 */
export function Moldura({ className }: { className?: string }) {
  const cantos = [
    [JANELA.x + 6, JANELA.y + 6],
    [JANELA.x + JANELA.largura - 6, JANELA.y + 6],
    [JANELA.x + 6, JANELA.y + JANELA.altura - 6],
    [JANELA.x + JANELA.largura - 6, JANELA.y + JANELA.altura - 6],
  ] as const;
  return (
    <svg
      aria-hidden="true"
      data-decor="moldura"
      viewBox="0 0 640 440"
      width="100%"
      height="100%"
      className={className}
    >
      <defs>
        <linearGradient id="oficina-ouro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7dfa1" />
          <stop offset="0.35" stopColor="#c08a35" />
          <stop offset="0.6" stopColor="#7c5520" />
          <stop offset="1" stopColor="#e2b65f" />
        </linearGradient>
      </defs>
      <Asa />
      <g transform="translate(640 0) scale(-1 1)">
        <Asa />
      </g>
      <path
        d={`${contorno(18)}${contorno(0)}`}
        fillRule="evenodd"
        fill="url(#oficina-ouro)"
        stroke="#3d2a0e"
        strokeWidth="1.5"
      />
      <path
        d={`${contorno(12.5)}${contorno(5)}`}
        fillRule="evenodd"
        fill="#123441"
        stroke="#f7dfa1"
        strokeWidth="1"
      />
      <path d={contorno(8.8)} fill="none" stroke="#45d3cb" strokeWidth="1.6" />
      <path
        d={contorno(-5)}
        fill="none"
        stroke="#e8c27a"
        strokeWidth="1"
        opacity="0.7"
      />
      {/* Crista: três degraus e a gema */}
      <g stroke="#3d2a0e" strokeWidth="1.2" strokeLinejoin="round">
        <path
          d="M222 30L262 30L286 12L320 2L354 12L378 30L418 30L388 46L252 46Z"
          fill="url(#oficina-ouro)"
        />
        <path
          d="M262 37L292 20L320 12L348 20L378 37L366 43H274Z"
          fill="#123441"
          stroke="#f7dfa1"
        />
      </g>
      <Gema x={320} y={31} r={15} />
      {cantos.map(([x, y]) => (
        <Gema key={`${x}-${y}`} x={x} y={y} r={7} />
      ))}
      <Gema x={JANELA.x - 9} y={176} r={9} />
      <Gema x={JANELA.x + JANELA.largura + 9} y={176} r={9} />
    </svg>
  );
}
