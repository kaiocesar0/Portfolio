/** Azulejo da Pampulha (BH), de Portinari: o padrão azul do README. */
export function Azulejo({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      data-decor="azulejo"
      width="100%"
      height="100%"
      className={className}
    >
      <defs>
        <pattern
          id="sutil-azulejo"
          width="96"
          height="96"
          patternUnits="userSpaceOnUse"
        >
          <rect width="96" height="96" fill="var(--sutil-mg)" />
          <rect
            x="0.5"
            y="0.5"
            width="95"
            height="95"
            fill="none"
            stroke="var(--sutil-mg-linha)"
          />
          <path
            d="M0 24 A24 24 0 0 0 24 0 M72 0 A24 24 0 0 0 96 24 M96 72 A24 24 0 0 0 72 96 M24 96 A24 24 0 0 0 0 72"
            fill="none"
            stroke="var(--sutil-mg-azulejo)"
            strokeWidth="6"
          />
          <path
            d="M48 22 L74 48 L48 74 L22 48 Z"
            fill="var(--sutil-mg-azulejo)"
          />
          <circle cx="48" cy="48" r="8" fill="var(--sutil-mg)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#sutil-azulejo)" />
    </svg>
  );
}
