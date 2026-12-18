import type { ReactNode } from "react";
import type { TemaId } from "@/themes/ids";

/**
 * Gesto curto em volta do botão de trocar universo, para despertar a
 * curiosidade de quem visita: cada universo tem o seu. Fica atrás do botão,
 * num contêiner `relative`. O ritmo e os movimentos estão em `globals.css`
 * (`.emblema-*`); com menos movimento, nada aparece.
 */
export function EfeitoDoEmblema({ tema }: { tema: TemaId }) {
  return (
    <span
      aria-hidden="true"
      data-efeito={tema}
      className="pointer-events-none absolute inset-0"
    >
      {EFEITOS[tema]}
    </span>
  );
}

const EFEITOS: Record<TemaId, ReactNode> = {
  // Ondas do mar, com o amarelo do sol no meio.
  sutil: (
    <>
      <span className="emblema-onda border-destaque" />
      <span className="emblema-onda border-destaque-2 [--passo:260ms]" />
      <span className="emblema-onda border-destaque [--passo:520ms]" />
    </>
  ),
  // A fumacinha do café.
  lote: (
    <svg
      viewBox="0 0 48 34"
      fill="none"
      stroke="var(--c-destaque-2)"
      strokeWidth="3.5"
      strokeLinecap="round"
      className="absolute bottom-[calc(100%-4px)] left-0 w-full overflow-visible"
    >
      <path
        className="emblema-fumaca [--passo:180ms]"
        d="M13 32c-5-5 5-9 0-14s3-7 1-10"
      />
      <path className="emblema-fumaca" d="M24 30c-5-6 5-10 0-16s4-8 1-12" />
      <path
        className="emblema-fumaca [--passo:320ms]"
        d="M35 32c-5-5 5-9 0-14s3-7 1-10"
      />
    </svg>
  ),
  // O emblema vira engrenagem: os dentes saem de trás dele, giram e voltam.
  oficina: (
    <svg
      viewBox="-36 -36 72 72"
      fill="none"
      stroke="var(--c-destaque)"
      className="emblema-engrenagem absolute -inset-3"
    >
      <circle r="25" strokeWidth="4" />
      <circle r="28.5" strokeWidth="7" pathLength="24" strokeDasharray="1 1" />
    </svg>
  ),
  // Cores desalinhadas, como impressão fora de registro.
  multiverso: (
    <>
      <span className="emblema-copia bg-[#35e0ff]" />
      <span className="emblema-copia bg-destaque-2 [--lado:-1]" />
    </>
  ),
};
