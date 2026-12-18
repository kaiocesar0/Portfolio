import type { TemaId } from "@/themes/ids";
import { registro } from "@/themes/registry";
import { SIMBOLO_PEQUENO } from "./caminhos";

/**
 * KC no círculo, nas cores de um universo (versão "pequeno" do kit, para
 * tamanhos de até 24 px). Usado no botão "Trocar universo". O atual ganha
 * um anel na cor do texto do botão.
 */
export function Avatar({
  tema,
  atual = false,
  tamanho = 30,
}: {
  tema: TemaId;
  atual?: boolean;
  tamanho?: number;
}) {
  const { k, c, fundo } = registro[tema].marca;
  return (
    <svg
      aria-hidden="true"
      data-avatar={tema}
      data-atual={atual || undefined}
      width={tamanho}
      height={tamanho}
      viewBox="-24 -24 304 304"
      style={{ flex: "none" }}
    >
      <circle cx="128" cy="128" r="128" fill={fundo} />
      <g
        transform={`translate(128 128) scale(${SIMBOLO_PEQUENO.escala}) translate(-128 -128)`}
      >
        <path fill={c} d={SIMBOLO_PEQUENO.c} />
        <path fill={k} d={SIMBOLO_PEQUENO.k} />
      </g>
      {atual && (
        <circle
          cx="128"
          cy="128"
          r="144"
          fill="none"
          stroke="currentColor"
          strokeWidth="18"
        />
      )}
    </svg>
  );
}
