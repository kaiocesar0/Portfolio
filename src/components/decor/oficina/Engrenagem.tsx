/**
 * Mecanismo de latão à direita do topo. Só aparece em telas largas (≥ 1240px),
 * onde o texto tem uma margem direita reservada para ele.
 */
export default function Engrenagem() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      className="pointer-events-none absolute top-[70px] right-[-150px] hidden h-auto w-[420px] min-[1240px]:block"
    >
      <g fill="none" stroke="#2f5363" strokeWidth="2">
        <circle cx="200" cy="200" r="190" />
        <circle cx="200" cy="200" r="150" />
        <circle cx="200" cy="200" r="110" />
        <path d="M200 10 C260 120 260 280 200 390 M200 10 C140 120 140 280 200 390 M10 200 C120 140 280 140 390 200 M10 200 C120 260 280 260 390 200" />
      </g>
      <circle cx="200" cy="200" r="10" fill="#2f8f9c" />
    </svg>
  );
}
