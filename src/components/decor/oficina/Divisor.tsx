/** Filete de latão com losango, acima da Experiência. */
export default function Divisor() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      width="100%"
      height="60"
      className="mt-14 block"
    >
      <line x1="0" y1="30" x2="660" y2="30" stroke="#d4a24c" strokeWidth="2" />
      <line
        x1="780"
        y1="30"
        x2="1440"
        y2="30"
        stroke="#d4a24c"
        strokeWidth="2"
      />
      <path
        d="M720 8 L742 30 L720 52 L698 30 Z"
        fill="none"
        stroke="#d4a24c"
        strokeWidth="2"
      />
      <circle cx="720" cy="30" r="6" fill="#3fd0e0" />
      <circle cx="676" cy="30" r="4" fill="#d4a24c" />
      <circle cx="764" cy="30" r="4" fill="#d4a24c" />
    </svg>
  );
}
