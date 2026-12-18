/** Calçadão de Copacabana (RJ): o padrão de ondas preto e branco. */
export function Ondas({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      data-decor="ondas"
      width="100%"
      height="100%"
      className={className}
    >
      <defs>
        <pattern
          id="sutil-onda"
          width="160"
          height="56"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M-40 28 Q0 6 40 28 T120 28 T200 28"
            fill="none"
            stroke="var(--c-texto)"
            strokeWidth="28"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#sutil-onda)" />
    </svg>
  );
}
