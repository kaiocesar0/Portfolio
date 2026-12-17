/** Calçadão de Copacabana atrás dos prints do topo, com o sol amarelo. */
export default function Ondas() {
  return (
    <>
      <svg
        aria-hidden="true"
        width="100%"
        height="100%"
        className="absolute inset-0"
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
              stroke="#0d0d0d"
              strokeWidth="28"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sutil-onda)" />
      </svg>
      <div
        aria-hidden="true"
        className="absolute top-[-60px] right-[6%] size-[220px] rounded-full bg-(--sec-vitrine-sol)"
      />
    </>
  );
}
