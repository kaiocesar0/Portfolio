"use client";

import { createContext, useContext } from "react";
import type { TemaId } from "./ids";

type TrocaDeUniverso = {
  trocar: (tema: TemaId) => void;
  /** Universo que está entrando, durante a transição. */
  destino: TemaId | null;
};

/** Preenchido pelo ProvedorDaTroca, no layout. */
export const ContextoDaTroca = createContext<TrocaDeUniverso | null>(null);

export function useTrocarUniverso() {
  const troca = useContext(ContextoDaTroca);
  if (!troca) throw new Error("useTrocarUniverso fora do ProvedorDaTroca");
  return troca;
}

export function hrefDoUniverso(tema: TemaId) {
  return `/universo/${tema}`;
}
