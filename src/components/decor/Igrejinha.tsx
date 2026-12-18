/** Silhueta da igrejinha da Pampulha (arcos), dos designs. */
const ARCOS = [
  "M20 212 C20 64 80 18 150 18 C220 18 280 64 280 212 Z",
  "M286 212 C286 128 312 104 330 104 C348 104 374 128 374 212 Z",
  "M378 212 C378 128 404 104 422 104 C440 104 466 128 466 212 Z",
  "M470 212 C470 150 486 132 498 132 C510 132 526 150 526 212 Z",
];

/** Preenchida: fundo da seção de contato do Sutil. */
export function IgrejinhaSilhueta({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 540 220" className={className}>
      <g fill="var(--sutil-cafe-sombra)">
        {ARCOS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <path
        d="M60 212 C60 96 100 60 150 60 C200 60 240 96 240 212 Z"
        fill="var(--sutil-cafe)"
        opacity="0.55"
      />
      <rect
        x="0"
        y="210"
        width="540"
        height="2"
        fill="var(--sutil-cafe-sombra)"
      />
    </svg>
  );
}

/** Contorno discreto: assinatura do rodapé nos outros universos. */
export function IgrejinhaContorno({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 220"
      width="120"
      height="48"
      className={className}
    >
      <g fill="none" stroke="currentColor" strokeWidth="10">
        {ARCOS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
