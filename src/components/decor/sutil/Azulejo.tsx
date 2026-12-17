/** Azulejo da Pampulha no painel da foto. */
export default function Azulejo() {
  return (
    <svg
      aria-hidden="true"
      width="100%"
      height="100%"
      className="absolute inset-0"
    >
      <defs>
        <pattern
          id="sutil-azulejo"
          width="96"
          height="96"
          patternUnits="userSpaceOnUse"
        >
          <rect width="96" height="96" fill="#f5f7fb" />
          <rect
            x="0.5"
            y="0.5"
            width="95"
            height="95"
            fill="none"
            stroke="#c9d6ee"
            strokeWidth="1"
          />
          <path
            d="M0 24 A24 24 0 0 0 24 0 M72 0 A24 24 0 0 0 96 24 M96 72 A24 24 0 0 0 72 96 M24 96 A24 24 0 0 0 0 72"
            fill="none"
            stroke="#1d4fa3"
            strokeWidth="6"
          />
          <path d="M48 22 L74 48 L48 74 L22 48 Z" fill="#1d4fa3" />
          <circle cx="48" cy="48" r="8" fill="#f5f7fb" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#sutil-azulejo)" />
    </svg>
  );
}
