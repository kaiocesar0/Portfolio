/** Igrejinha da Pampulha (Oscar Niemeyer), escondida no contato. */
export default function Igrejinha() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 540 220"
      className="block h-auto w-full"
    >
      <g fill="#f0692c">
        <path d="M20 212 C20 64 80 18 150 18 C220 18 280 64 280 212 Z" />
        <path d="M286 212 C286 128 312 104 330 104 C348 104 374 128 374 212 Z" />
        <path d="M378 212 C378 128 404 104 422 104 C440 104 466 128 466 212 Z" />
        <path d="M470 212 C470 150 486 132 498 132 C510 132 526 150 526 212 Z" />
      </g>
      <g fill="#ff7a3d">
        <path
          d="M60 212 C60 96 100 60 150 60 C200 60 240 96 240 212 Z"
          opacity="0.55"
        />
      </g>
      <rect x="0" y="210" width="540" height="2" fill="#f0692c" />
    </svg>
  );
}
