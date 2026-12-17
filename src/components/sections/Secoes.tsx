import type { ComponentType } from "react";
import type { TemaId } from "@/themes/ids";
import * as lote from "./lote";
import * as multiverso from "./multiverso";
import * as oficina from "./oficina";
import * as sutil from "./sutil";
import { Universos } from "./Universos";

type Secao = ComponentType<{ tema: TemaId }>;
type Variante = Record<
  "Hero" | "Projetos" | "Sobre" | "Experiencia" | "Contato",
  Secao
>;

/**
 * As seções são as mesmas nos quatro universos, na mesma ordem. A estrutura
 * de cada uma muda por tema, então cada universo tem a sua variante.
 */
const variantes: Record<TemaId, Variante> = {
  sutil,
  lote,
  oficina,
  multiverso,
};

export function Secoes({ tema }: { tema: TemaId }) {
  const { Hero, Projetos, Sobre, Experiencia, Contato } = variantes[tema];
  return (
    <>
      <Hero tema={tema} />
      <Projetos tema={tema} />
      <Sobre tema={tema} />
      <Universos tema={tema} />
      <Experiencia tema={tema} />
      <Contato tema={tema} />
    </>
  );
}
