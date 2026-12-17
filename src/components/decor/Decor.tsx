import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { TemaId } from "@/themes/ids";

/**
 * Lugares da página que recebem arte própria de cada universo.
 * - topo: ornamento ao lado do nome (no Lote, o carimbo)
 * - vitrine: fundo da faixa com os prints, logo abaixo do topo
 * - sobre: painel ao lado do texto "Sobre"
 * - experiencia: faixa acima da Experiência
 * - contato: ornamento do contato (no Sutil, a igrejinha)
 */
export type Peca = "topo" | "vitrine" | "sobre" | "experiencia" | "contato";

type Pecas = Partial<Record<Peca, ComponentType>>;

// Cada peça é carregada com next/dynamic: só a arte do tema ativo entra
// na renderização.
const artes: Partial<Record<TemaId, Pecas>> = {
  sutil: {
    vitrine: dynamic(() => import("./sutil/Ondas")),
    sobre: dynamic(() => import("./sutil/Azulejo")),
    experiencia: dynamic(() => import("./sutil/Ponte")),
    contato: dynamic(() => import("./sutil/Igrejinha")),
  },
  lote: {
    topo: dynamic(() => import("./lote/Selo")),
  },
  oficina: {
    topo: dynamic(() => import("./oficina/Engrenagem")),
    experiencia: dynamic(() => import("./oficina/Divisor")),
    contato: dynamic(() => import("./oficina/Igrejinha")),
  },
  multiverso: {
    topo: dynamic(() => import("./multiverso/Cidade")),
    sobre: dynamic(() => import("./multiverso/Spray")),
    contato: dynamic(() => import("./multiverso/Igrejinha")),
  },
};

export function temPeca(tema: TemaId, peca: Peca): boolean {
  return Boolean(artes[tema]?.[peca]);
}

export function Decor({ tema, peca }: { tema: TemaId; peca: Peca }) {
  const Arte = artes[tema]?.[peca];
  return Arte ? <Arte /> : null;
}
