import { registro } from "@/themes/registry";
import type { TemaId } from "@/themes/ids";

/** Bolinha com as duas cores do universo. A do tema atual ganha um anel. */
export function Bolinha({ tema, atual }: { tema: TemaId; atual: boolean }) {
  const [fundo, metade] = registro[tema].cores;
  const r = atual ? 8 : 7;
  return (
    <svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26">
      <circle
        cx="13"
        cy="13"
        r={r}
        fill={fundo}
        stroke="rgba(255,255,255,.55)"
        strokeWidth="1"
      />
      <path d={`M13 ${13 - r} A${r} ${r} 0 0 1 13 ${13 + r} Z`} fill={metade} />
      {atual && (
        <circle
          cx="13"
          cy="13"
          r="12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      )}
    </svg>
  );
}
