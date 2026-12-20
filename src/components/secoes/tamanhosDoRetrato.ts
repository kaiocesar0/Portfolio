import type { TemaId } from "@/themes/ids";

/**
 * `sizes` do retrato em cada universo. A troca de universo adianta a imagem e
 * precisa pedir o mesmo arquivo que o topo vai usar.
 */
export const TAMANHOS_DO_RETRATO: Record<TemaId, string> = {
  sutil: "(min-width: 1024px) 330px, 60vw",
  lote: "(min-width: 1024px) 330px, 60vw",
  oficina: "(min-width: 1024px) 320px, 58vw",
  multiverso: "(min-width: 1024px) 560px, 100vw",
};
