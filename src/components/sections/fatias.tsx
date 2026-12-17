import type { CSSProperties, ReactNode } from "react";
import type { TemaId } from "@/themes/ids";

export type Fatia = {
  /** Fundo e texto do quadro: as cores do próprio universo. */
  fundo: string;
  texto: string;
  /** Classe da fonte de exibição do universo. */
  fonte: string;
  /** Estilo do nome: tamanho no desktop e, em --fzm, no celular. */
  nome: CSSProperties & { "--fzm": string };
  maiusculas?: boolean;
  motivo: ReactNode;
};

const fonteSaira = { fontFamily: "var(--ff-saira), sans-serif" };

export const fatias: Record<TemaId, Fatia> = {
  lote: {
    fundo: "#c8a46e",
    texto: "#2a1a0f",
    fonte: "font-saira font-normal",
    maiusculas: true,
    nome: { fontSize: "clamp(64px,14vw,196px)", "--fzm": "12vw" },
    motivo: (
      <svg aria-hidden="true" viewBox="0 0 120 120" width="64" height="64">
        <circle
          cx="60"
          cy="60"
          r="52"
          fill="none"
          stroke="#7d1a13"
          strokeWidth="5"
        />
        <circle
          cx="60"
          cy="60"
          r="40"
          fill="none"
          stroke="#7d1a13"
          strokeWidth="2"
        />
        <text
          x="60"
          y="56"
          textAnchor="middle"
          fontSize="18"
          fill="#7d1a13"
          style={fonteSaira}
        >
          LOTE
        </text>
        <text
          x="60"
          y="78"
          textAnchor="middle"
          fontSize="14"
          fill="#7d1a13"
          style={fonteSaira}
        >
          SC · 2026
        </text>
      </svg>
    ),
  },
  sutil: {
    fundo: "#ffffff",
    texto: "#0d0d0d",
    fonte: "font-unbounded font-extrabold",
    nome: { fontSize: "clamp(48px,10.2vw,140px)", "--fzm": "8.4vw" },
    motivo: (
      <svg aria-hidden="true" viewBox="0 0 180 120" width="96" height="64">
        <defs>
          <pattern
            id="fatia-onda"
            width="60"
            height="22"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M-15 11 Q0 3 15 11 T45 11 T75 11"
              fill="none"
              stroke="#0d0d0d"
              strokeWidth="9"
            />
          </pattern>
        </defs>
        <rect x="0" y="10" width="180" height="44" fill="url(#fatia-onda)" />
        <g fill="#1d4fa3">
          <rect
            x="0"
            y="66"
            width="44"
            height="44"
            fill="#f5f7fb"
            stroke="#c9d6ee"
          />
          <path d="M22 75 L35 88 L22 101 L9 88 Z" />
          <rect
            x="46"
            y="66"
            width="44"
            height="44"
            fill="#f5f7fb"
            stroke="#c9d6ee"
          />
          <path d="M68 75 L81 88 L68 101 L55 88 Z" />
        </g>
        <g fill="none" stroke="#0f5f73" strokeWidth="3">
          <path d="M100 110 L100 64 M150 110 L150 64 M92 92 Q125 70 160 92" />
          <line x1="92" y1="100" x2="176" y2="100" />
        </g>
      </svg>
    ),
  },
  oficina: {
    fundo: "#10202a",
    texto: "#efe3cf",
    fonte: "font-marcellus font-normal",
    nome: { fontSize: "clamp(64px,14.4vw,204px)", "--fzm": "12.2vw" },
    motivo: (
      <svg aria-hidden="true" viewBox="0 0 120 120" width="64" height="64">
        <g fill="none" stroke="#d4a24c" strokeWidth="3">
          <circle cx="60" cy="60" r="30" />
          <circle cx="60" cy="60" r="10" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((graus) => (
            <rect
              key={graus}
              x="56"
              y="14"
              width="8"
              height="14"
              transform={`rotate(${graus} 60 60)`}
            />
          ))}
        </g>
      </svg>
    ),
  },
  multiverso: {
    fundo: "#140a26",
    texto: "#f6f0ff",
    fonte: "font-unbounded font-black",
    nome: {
      fontSize: "clamp(46px,9.4vw,130px)",
      "--fzm": "7.8vw",
      textShadow: "-2px 0 0 rgba(51,214,232,.6),2px 0 0 rgba(232,56,79,.65)",
    },
    motivo: (
      <svg aria-hidden="true" viewBox="0 0 180 120" width="96" height="64">
        <rect x="20" y="30" width="34" height="90" fill="#2b1146" />
        <rect x="62" y="10" width="40" height="110" fill="#3a1857" />
        <rect x="110" y="44" width="30" height="76" fill="#2b1146" />
        <rect x="146" y="24" width="30" height="96" fill="#3a1857" />
        <g fill="#ffd23f">
          <rect x="28" y="44" width="8" height="6" />
          <rect x="70" y="24" width="8" height="6" />
          <rect x="84" y="50" width="8" height="6" />
          <rect x="118" y="60" width="8" height="6" />
          <rect x="152" y="40" width="8" height="6" />
        </g>
        <g fill="#33d6e8">
          <rect x="38" y="70" width="8" height="6" />
          <rect x="160" y="76" width="8" height="6" />
        </g>
        <rect x="0" y="96" width="70" height="4" fill="#e8384f" />
        <rect x="110" y="104" width="60" height="3" fill="#33d6e8" />
      </svg>
    ),
  },
};
