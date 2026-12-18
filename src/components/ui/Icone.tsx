import type { ReactNode } from "react";
import type { NomeIcone } from "@/content";

/** Desenhos de traço dos designs, em viewBox 0 0 20 20. */
const desenhos: Record<NomeIcone, ReactNode> = {
  local: (
    <>
      <path d="M10 18s6-5.2 6-10A6 6 0 0 0 4 8c0 4.8 6 10 6 10z" />
      <circle cx="10" cy="8" r="2.2" />
    </>
  ),
  maleta: (
    <>
      <rect x="3" y="6" width="14" height="11" rx="2" />
      <path d="M7 6V4.5A1.5 1.5 0 0 1 8.5 3h3A1.5 1.5 0 0 1 13 4.5V6" />
    </>
  ),
  experiencia: (
    <>
      <rect x="3" y="6" width="14" height="11" rx="2" />
      <path d="M7 6V4h6v2M3 11h14" />
    </>
  ),
  grade: (
    <>
      <rect x="3" y="3" width="6" height="6" rx="1" />
      <rect x="11" y="3" width="6" height="6" rx="1" />
      <rect x="3" y="11" width="6" height="6" rx="1" />
      <rect x="11" y="11" width="6" height="6" rx="1" />
    </>
  ),
  medalha: (
    <>
      <circle cx="10" cy="8" r="5" />
      <path d="M7 12.5L6 18l4-2 4 2-1-5.5" />
    </>
  ),
  documento: (
    <>
      <path d="M5 2.5h7l3 3V17.5H5z" />
      <path d="M8 9h5M8 12h5M8 15h3" />
    </>
  ),
  check: <path d="M4 10.5l3.5 3.5L16 5.5" />,
  olho: (
    <>
      <path d="M1.5 10S5 4 10 4s8.5 6 8.5 6-3.5 6-8.5 6S1.5 10 1.5 10z" />
      <circle cx="10" cy="10" r="2.5" />
    </>
  ),
  pausa: <path d="M7 4.5v11M13 4.5v11" />,
  bandeira: <path d="M4 18V3M4 3h10l-2 3.5L14 10H4" />,
  casa: <path d="M3 9.5L10 4l7 5.5V17H3z" />,
  livro: (
    <path d="M3 4h5a2 2 0 0 1 2 2v11a2 2 0 0 0-2-2H3zM17 4h-5a2 2 0 0 0-2 2v11a2 2 0 0 1 2-2h5z" />
  ),
  balao: <path d="M3 4h14v10H8l-4 3v-3H3z" />,
  copiar: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
    </>
  ),
  externo: <path d="M8 4H4v12h12v-4M11 3h6v6M17 3l-8 8" />,
  "seta-baixo": <path d="M10 4v12M5 11l5 5 5-5" />,
  seta: <path d="M3 10h13M11 5l5 5-5 5" />,
  busca: (
    <>
      <circle cx="9" cy="9" r="5.5" />
      <path d="M13 13l4 4" />
    </>
  ),
  play: (
    <>
      <rect x="2" y="4" width="16" height="12" rx="3" />
      <path d="M8.5 7.5v5l4-2.5z" />
    </>
  ),
};

export function Icone({
  nome,
  tamanho = 16,
  className,
}: {
  nome: NomeIcone;
  tamanho?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width={tamanho}
      height={tamanho}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ flex: "none" }}
    >
      {desenhos[nome]}
    </svg>
  );
}
